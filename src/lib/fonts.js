/**
 * Fonts load in the browser via <link> in layout.jsx (not next/font at build time).
 * This avoids Google font downloads during `next build` on EC2 with flaky outbound network.
 */
export const fontSans = { className: '', variable: '' };
export const fontVariables = '';