# Third-party notices

Design Library is released under the [MIT License](LICENSE). It includes or adapts the material below, which
keeps its own license. Downloaded design bundles and installs carry a copy of this file.

## Code

### marked v15.0.12

`app/vendor/marked.min.js`, the Markdown parser used by the gallery's guide pages. Source:
<https://github.com/markedjs/marked>. It is not included in design bundles.

```text
Copyright (c) 2018+, MarkedJS (https://github.com/markedjs/)
Copyright (c) 2011-2018, Christopher Jeffrey (https://github.com/chjj/)

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
```

marked also carries the license of the original Markdown:

```text
Copyright © 2004, John Gruber
http://daringfireball.net/
All rights reserved.

Redistribution and use in source and binary forms, with or without modification, are permitted provided that the
following conditions are met:

* Redistributions of source code must retain the above copyright notice, this list of conditions and the following
  disclaimer.
* Redistributions in binary form must reproduce the above copyright notice, this list of conditions and the
  following disclaimer in the documentation and/or other materials provided with the distribution.
* Neither the name “Markdown” nor the names of its contributors may be used to endorse or promote products derived
  from this software without specific prior written permission.

This software is provided by the copyright holders and contributors “as is” and any express or implied warranties,
including, but not limited to, the implied warranties of merchantability and fitness for a particular purpose are
disclaimed. In no event shall the copyright owner or contributors be liable for any direct, indirect, incidental,
special, exemplary, or consequential damages (including, but not limited to, procurement of substitute goods or
services; loss of use, data, or profits; or business interruption) however caused and on any theory of liability,
whether in contract, strict liability, or tort (including negligence or otherwise) arising in any way out of the use
of this software, even if advised of the possibility of such damage.
```

## Icons

### Lucide

SVG path data inlined in `index.html`, `app/app.js` and every `designs/*/demo.html`. Source: <https://lucide.dev>.

```text
ISC License

Copyright (c) 2026 Lucide Icons and Contributors

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted, provided that the above
copyright notice and this permission notice appear in all copies.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.
```

### Feather

Some Lucide icons (among those used here: `x`, `check`, `chevron-*`, `arrow-*`, `search`, `plus`, `minus`, `download`,
`external-link`, `link`, `terminal`, `moon`, `lock`, `key`, `smartphone`, `calendar`, `clock`) derive from Feather,
<https://feathericons.com>.

```text
The MIT License (MIT)

Copyright (c) 2013-present Cole Bemis

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## Design sources

### freedesignmd

The `DESIGN.md` structure, the `freedesignmd/v2` front matter schema, parts of the template wording
(`templates/design/DESIGN.md`) and the Aurora Finance family (`aurora-polar`, `aurora-desert`, `aurora-storm`, adapted
from “Aurora Glass”) derive from freedesignmd: <https://freedesignmd.com>,
<https://github.com/tammo1007/freedesignmd-library>.

```text
MIT License

Copyright (c) 2026 Tammo Elsner

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

### designmd.app

The Fluid Glass family (`fluid-glass`, `fluid-storm`, `ivory-fluid`) is adapted from
[“Liquid Glass”](https://designmd.app/library/liquid-glass), and the Spatial UI family (`spatial-ui`, `spatial-polar`,
`spatial-relief`) and the Halo Soft editions `halo-spatial` and `halo-relief` are adapted from
[“Spatial UI (VisionOS)”](https://designmd.app/library/spatial-ui-visionos), both by
[designmd.app](https://designmd.app), licensed under
[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Changes: rewritten prose, new names, palettes, tokens,
components and demos. The adaptations are offered under the MIT License; this attribution must be kept.

## Fonts

No font files are included. Designs and the gallery load these families at runtime from Google Fonts
(<https://fonts.google.com>), each under the [SIL Open Font License 1.1](https://openfontlicense.org): DM Mono,
Figtree, Geist, Geist Mono, Inter, Inter Tight, JetBrains Mono, Manrope, Newsreader, Nunito Sans, Plus Jakarta Sans and
Roboto Mono. Loading from Google Fonts sends the visitor's IP address to Google; self-host the fonts if that matters
for your users. SF Pro, Segoe UI and other system fonts are only named in font stacks.

## Visual references

Some designs credit public galleries as visual inspiration in their `based_on` front matter (for example Dribbble tag
pages). No material from them is included.

## Trademarks

Design Library is an independent project and is not affiliated with, sponsored or endorsed by any company named in
it. Apple, visionOS and Apple Vision Pro are trademarks of Apple Inc., registered in the U.S. and other countries and
regions. Google, Dribbble, Tailwind CSS, shadcn/ui and every other product, company and font name mentioned belong to
their owners and are used only to describe compatibility or a visual style. All demo brands, people, accounts, card
numbers, addresses and transactions are fictional; any resemblance to real ones is coincidental.
