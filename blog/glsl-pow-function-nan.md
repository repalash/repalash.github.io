# GLSL pow function and NaN

> GLSL pow(x, y) returns NaN when x is negative, or when x is 0 and y is negative; abs or clamp inputs first. A missing clamp caused a rendering artifact in webgi.

- Author: Palash Bansal (https://repalash.com/about)
- Published: 2025-01-03
- Tags: glsl, math, nan, pow
- Canonical: https://repalash.com/blog/glsl-pow-function-nan

---

After spending some time hunting down a weird artifact in my [webgi](https://webgi.dev) rendering pipeline,
found the cause to be a simple `pow` operation added in a random commit to tweak the colors a bit.

The `pow` function in GLSL is defined as `pow(x, y) = x^y`, and it returns `NaN` when `x` is negative or `x` is `0` and `y` is `-ve`.

In general, we `abs` or `clamp` the directions and colors before passing to `pow`, but missed in case of refraction brdf.
