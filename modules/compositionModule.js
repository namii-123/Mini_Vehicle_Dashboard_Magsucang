export const add = (a, b) => a + b;
export const subtract = (a, b) => a - b;
export const clamp = (value, min, max) => Math.min(Math.max(value, min), max);
export const toFixed = (num, dec = 1) => parseFloat(num.toFixed(dec));
