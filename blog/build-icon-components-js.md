# Script to build Components from svg icons

> A Node script that turns a folder of SVG icons into React, Vue, Svelte and plain SVG components, written for the 13,000+ JetBrains IntelliJ icons.

- Author: Palash Bansal (https://repalash.com/about)
- Published: 2024-01-15
- Tags: icons, node, script, svg, react, svelte, vue, html, jetbrains, gist
- Canonical: https://repalash.com/blog/build-icon-components-js

---

Wrote a simple script to build components for [react](https://reactjs.org/), [svelte](https://svelte.dev/), [vue](https://vuejs.org/), and HTML/SVG from a folder of svg icons.

Written originally for [Intellij Jetbrains Icons](https://intellij-icons.jetbrains.design/) that includes more than 13000 high quality icons from [Jetbrains](https://www.jetbrains.com/). Check the project - https://github.com/repalash/jetbrains-icons-components

[//]: # (TODO - link push to githhub)

It's for use in jetbrains plugins.

## Usage

- Download the script in a folder - `build-icon-components.js`
- Put all your svg icons in a folder named `data`. Keep the structure as you want it for components.
- Run the script with node - `node build-icon-components.js`
- This will create a folder named `libs` with the components that can be exported in a package.json like:
```json
"exports": {
    "./react": "./lib/jsx/index.js",
    "./vue": "./lib/vue/index.js",
    "./svelte": "./lib/svelte/index.js",
    "./svg": "./lib/svg/index.js"
}
```

<details>
<summary>JSX</summary>

```jsx
export default function ({width=16, height=16}) {
    return (
<svg width={width} height={height} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
</svg>
    )
}
```

</details>

<details>
<summary>Vue</summary>

```vue
<script setup>
  defineProps({
    width: {type: Number, default: 16},
    height: {type: Number, default: 16},
  })
</script>
<template>
  <!-- Copyright 2000-2021 JetBrains s.r.o. and contributors. Use of this source code is governed by the Apache 2.0 license that can be found in the LICENSE file. -->
  <svg width={{width}} height={{height}} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
  </svg>
</template>
```

</details>

<details>
<summary>Svelte</summary>

```svelte
<script>
    export let width = 16;
    export let height = 16;
</script>
<!-- Copyright 2000-2021 JetBrains s.r.o. and contributors. Use of this source code is governed by the Apache 2.0 license that can be found in the LICENSE file. -->
<svg width={width} height={height} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
</svg>
```

</details>

<details>
<summary>HTML/SVG</summary>

```html
<svg width={width} height={height} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
</svg>
```

</details>

Code on [Github Gist](https://gist.github.com/repalash/ef22e47579e4e4cc792c4bf1db4b488a) -

<iframe width="100%" height="350" src="data:text/html;charset=utf-8,<head><base target='_blank'/></head><body><script src='https://cors-proxy.r2cache.com/https://gist.github.com/repalash/ef22e47579e4e4cc792c4bf1db4b488a.js'></script></body>"></iframe>
