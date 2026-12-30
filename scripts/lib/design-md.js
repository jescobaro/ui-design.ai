// Rewrites the generated parts of DESIGN.md: section 7 from components.css and the section 10 code block from tokens.css.

const BANNER = /\/\*\s*=+\s*\r?\n([\s\S]*?)\r?\n\s*=+\s*\*\//g;
const SECTION_7_INTRO =
  'Every component reads only variables from section 10, so light and dark mode work with no extra code. These are the exact rules in `components.css`. In React/shadcn projects, put the same declarations on the matching component variants.';

// Splits components.css into its banner blocks: title, usage line(s) and the CSS up to the next banner.
export function componentBlocks(css) {
  const text = String(css).replace(/\r\n/g, '\n');
  const matches = [...text.matchAll(BANNER)];
  return matches.map((match, i) => {
    const [title, ...usage] = match[1].split('\n').map((line) => line.trim()).filter(Boolean);
    const end = i + 1 < matches.length ? matches[i + 1].index : text.length;
    return { title, usage: usage.join('\n'), code: text.slice(match.index + match[0].length, end).trim() };
  });
}

// Finds the line range of a numbered "## N." section, ignoring headings inside code fences.
function sectionRange(lines, number) {
  let fenced = false;
  let start = -1;
  for (let i = 0; i < lines.length; i++) {
    if (/^```/.test(lines[i])) fenced = !fenced;
    if (fenced || !/^## /.test(lines[i])) continue;
    if (start >= 0) return { start, end: i };
    if (new RegExp(`^## ${number}\\.`).test(lines[i])) start = i;
  }
  return start >= 0 ? { start, end: lines.length } : null;
}

export function renderSection7(componentsCss, heading = '## 7. Components', intro = SECTION_7_INTRO) {
  const L = [heading, '', intro, ''];
  for (const block of componentBlocks(componentsCss)) {
    L.push(`### ${block.title}`, '');
    if (block.usage) L.push('```html', block.usage, '```', '');
    L.push('```css', block.code, '```', '');
  }
  return L;
}

export function syncDesignMd(markdown, { componentsCss, tokensCss } = {}) {
  const eol = /\r\n/.test(markdown) ? '\r\n' : '\n';
  let lines = String(markdown).replace(/\r\n/g, '\n').split('\n');
  const changes = [];

  if (componentsCss != null && componentBlocks(componentsCss).length) {
    const range = sectionRange(lines, 7);
    if (!range) throw new Error('DESIGN.md has no "## 7." section');
    const body = lines.slice(range.start + 1, range.end);
    const firstText = body.findIndex((line) => line.trim() && !/^#/.test(line));
    const firstSub = body.findIndex((line) => /^### /.test(line));
    const intro = firstText >= 0 && (firstSub < 0 || firstText < firstSub) ? body[firstText] : SECTION_7_INTRO;
    const next = renderSection7(componentsCss, lines[range.start], intro);
    lines = [...lines.slice(0, range.start), ...next, ...lines.slice(range.end)];
    changes.push('section 7');
  }

  if (tokensCss != null) {
    const range = sectionRange(lines, 10);
    if (!range) throw new Error('DESIGN.md has no "## 10." section');
    const open = lines.findIndex((line, i) => i > range.start && i < range.end && line.trim() === '```css');
    if (open < 0) throw new Error('Section 10 has no ```css block for tokens.css');
    const close = lines.findIndex((line, i) => i > open && line.trim() === '```');
    lines = [...lines.slice(0, open + 1), ...String(tokensCss).replace(/\r\n/g, '\n').trimEnd().split('\n'), ...lines.slice(close)];
    changes.push('section 10');
  }

  return { markdown: lines.join('\n').replace(/\n/g, eol), changes };
}
