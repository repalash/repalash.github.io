# Example code previewer

> A small live code previewer for web pages with syntax highlighting, multiple file tabs and CodePen prefill, loaded from a CDN or the example-code-previewer npm package.

- Author: Palash Bansal (https://repalash.com/about)
- Published: 2023-05-20
- Tags: javascript, typescript
- Canonical: https://repalash.com/blog/example-code-previewer

---

Super simple live code previewer for web pages.

Github https://repalash.com/example-code-previewer/

[![NPM Package](https://img.shields.io/npm/v/example-code-previewer.svg)](https://www.npmjs.com/package/example-code-previewer)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

![Example code viewer](https://raw.githubusercontent.com/repalash/example-code-previewer/master/examples/hero-image.jpg)

A minimal code viewer for html with support for syntax highlighting, multiple files, codepen prefill.

Source code on Github: [https://github.com/repalash/example-code-previewer/](https://github.com/repalash/example-code-previewer/)

## Demo

Check out the [simple](https://repalash.github.io/example-code-previewer/examples/simple.html) and [complex](https://repalash.github.io/example-code-previewer/examples/threejs.html) (with [three.js](https://threejs.org)) live demos

## Usage

Use directly in the HTML file with a CDN link
```html
<script type="module">
import {setupCodePreview} from 'https://cdn.jsdelivr.net/gh/repalash/example-code-previewer/dist/index.js'

setupCodePreview(
    document.getElementById('container'),
    ['./script.js', './script.ts'], // scripts
    ['js', 'ts'],
    ['https://github.com/repalash/example-code-previewer/tree/master/examples/script.js', 'https://github.com/repalash/example-code-previewer/tree/master/examples/script.ts'], // links (source/github/gitlab etc)
    (c)=> c + `\n // Append some code here`,
    { // for codepen
        title: 'Example: ' + document.title,
        css: document.getElementById('example-style').textContent,
    },
).then(actions=>{
    // close when the container is clicked
    document.querySelector('#container').addEventListener('click', (e)=> e.target.id==='container' && actions.close())
})
</script>
```

or install from `npm` and import

```bash
npm install example-code-previewer
```
```js
import {setupCodePreview} from 'example-code-previewer'
```
