// Minimal YAML front matter reader for DESIGN.md files.
// Supports the subset used by the freedesignmd/v2 schema: nested block maps,
// block sequences, flow maps/sequences, quoted and plain scalars, and | / > block scalars.

export function readFrontmatter(source) {
  const text = source.replace(/^\uFEFF/, '');
  const match = text.match(/^---\r?\n([\s\S]*?)\r?\n---[ \t]*(?:\r?\n|$)/);
  if (!match) return { data: {}, yaml: '', body: text };
  return { data: parseYaml(match[1]), yaml: match[1], body: text.slice(match[0].length) };
}

export function parseYaml(yaml) {
  const lines = yaml
    .split(/\r?\n/)
    .map((raw) => ({ raw, indent: raw.search(/\S/), text: raw.trim() }))
    .filter((line) => line.text && !line.text.startsWith('#'));
  if (!lines.length) return {};
  return parseBlock(lines, 0, lines[0].indent)[0] ?? {};
}

function isSeqItem(text) {
  return text === '-' || text.startsWith('- ');
}

function parseBlock(lines, i, indent) {
  return isSeqItem(lines[i].text) ? parseSeq(lines, i, indent) : parseMap(lines, i, indent);
}

function splitKey(text) {
  const quoted = text.match(/^(["'])((?:\\.|(?!\1).)*)\1\s*:(?:\s+|$)(.*)$/);
  if (quoted) return { key: quoted[2], rest: quoted[3].trim() };
  if (/^[[{"'|>]/.test(text)) return null;
  const plain = text.match(/^([^:#]+?)\s*:(?:\s+|$)(.*)$/);
  return plain ? { key: plain[1], rest: plain[2].trim() } : null;
}

function parseMap(lines, i, indent) {
  const out = {};
  while (i < lines.length && lines[i].indent === indent && !isSeqItem(lines[i].text)) {
    const entry = splitKey(lines[i].text);
    if (!entry) throw new Error(`Cannot parse front matter line: "${lines[i].text}"`);
    i += 1;
    const { key, rest } = entry;
    if (rest === '' || rest.startsWith('#')) {
      if (i < lines.length && lines[i].indent > indent) [out[key], i] = parseBlock(lines, i, lines[i].indent);
      else out[key] = null;
    } else if (/^[|>][+-]?$/.test(rest)) {
      const parts = [];
      while (i < lines.length && lines[i].indent > indent) parts.push(lines[i++].text);
      out[key] = rest.startsWith('|') ? parts.join('\n') : parts.join(' ');
    } else {
      out[key] = parseInline(rest);
    }
  }
  return [out, i];
}

function parseSeq(lines, i, indent) {
  const out = [];
  while (i < lines.length && lines[i].indent === indent && isSeqItem(lines[i].text)) {
    const rest = lines[i].text === '-' ? '' : lines[i].text.slice(2).trim();
    i += 1;
    if (rest === '') {
      if (i < lines.length && lines[i].indent > indent) {
        let value;
        [value, i] = parseBlock(lines, i, lines[i].indent);
        out.push(value);
      } else out.push(null);
    } else if (splitKey(rest)) {
      const childIndent = indent + 2;
      const group = [{ raw: rest, indent: childIndent, text: rest }];
      while (i < lines.length && lines[i].indent > indent) group.push(lines[i++]);
      out.push(parseMap(group, 0, childIndent)[0]);
    } else {
      out.push(parseInline(rest));
    }
  }
  return [out, i];
}

function toScalar(token) {
  if (token === '' || token === '~' || token === 'null') return null;
  if (token === 'true') return true;
  if (token === 'false') return false;
  if (/^-?\d+(\.\d+)?$/.test(token)) return Number(token);
  return token;
}

export function parseInline(src) {
  let pos = 0;
  const skip = () => {
    while (pos < src.length && /\s/.test(src[pos])) pos += 1;
  };
  const fail = (message) => {
    throw new Error(`${message} in "${src}"`);
  };
  const doubleQuoted = () => {
    let end = pos + 1;
    while (end < src.length && src[end] !== '"') end += src[end] === '\\' ? 2 : 1;
    if (end >= src.length) fail('Unterminated string');
    const value = JSON.parse(src.slice(pos, end + 1));
    pos = end + 1;
    return value;
  };
  const singleQuoted = () => {
    let value = '';
    pos += 1;
    while (pos < src.length) {
      if (src[pos] === "'") {
        if (src[pos + 1] === "'") {
          value += "'";
          pos += 2;
          continue;
        }
        pos += 1;
        return value;
      }
      value += src[pos++];
    }
    return fail('Unterminated string');
  };
  const key = () => {
    skip();
    if (src[pos] === '"') return doubleQuoted();
    if (src[pos] === "'") return singleQuoted();
    const start = pos;
    while (pos < src.length && src[pos] !== ':') pos += 1;
    return src.slice(start, pos).trim();
  };
  const value = (stops) => {
    skip();
    const ch = src[pos];
    if (ch === '{') {
      pos += 1;
      const obj = {};
      skip();
      if (src[pos] === '}') {
        pos += 1;
        return obj;
      }
      for (;;) {
        const name = key();
        skip();
        if (src[pos] !== ':') fail(`Expected ":" after "${name}"`);
        pos += 1;
        obj[name] = value(',}');
        skip();
        if (src[pos] === ',') {
          pos += 1;
          continue;
        }
        if (src[pos] === '}') {
          pos += 1;
          return obj;
        }
        fail('Expected "," or "}"');
      }
    }
    if (ch === '[') {
      pos += 1;
      const arr = [];
      skip();
      if (src[pos] === ']') {
        pos += 1;
        return arr;
      }
      for (;;) {
        arr.push(value(',]'));
        skip();
        if (src[pos] === ',') {
          pos += 1;
          continue;
        }
        if (src[pos] === ']') {
          pos += 1;
          return arr;
        }
        fail('Expected "," or "]"');
      }
    }
    if (ch === '"') return doubleQuoted();
    if (ch === "'") return singleQuoted();
    const start = pos;
    while (pos < src.length && !stops.includes(src[pos])) {
      if (!stops && src[pos] === '#' && /\s/.test(src[pos - 1] ?? '')) break;
      pos += 1;
    }
    return toScalar(src.slice(start, pos).trim());
  };
  const result = value('');
  skip();
  if (pos < src.length && src[pos] !== '#') fail(`Unexpected "${src.slice(pos)}"`);
  return result;
}
