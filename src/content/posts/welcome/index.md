---
title: Welcome to alefeans
description: What this blog is for, and a quick tour of code, maths and images.
date: 2026-12-22
tags: [meta, software]
draft: false
cover: ./cover.png
coverAlt: Three blue bars of increasing length on a pale background
---

This is a general-purpose notebook: software engineering, music, maths, cybersecurity and whatever else turns up. Posts are plain Markdown files, so writing one is quick.

Code is highlighted in both themes:

```ts
const greet = (name: string) => `Hello, ${name}!`;
console.log(greet('world'));
```

Maths is rendered at build time. Inline, $e^{i\pi} + 1 = 0$, or as a display equation:

$$
\sum_{k=1}^{n} k = \frac{n(n+1)}{2}
$$

And images live next to the post that uses them:

![Three green bars of different lengths, stored beside this post](./picture.png)
