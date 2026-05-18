/**
 * Marp CLI configuration for the imanect slide template.
 * - `html: true` is required for in-slide <div class="..."> components.
 * - `allowLocalFiles: true` lets Chromium load local @font-face woff2 files
 *   when exporting to PDF/PPTX (without it, Japanese text can render as boxes).
 */
module.exports = {
  themeSet: ['./themes/imanect.css'],
  options: {
    html: true,
  },
  allowLocalFiles: true,
  pdfNotes: false,
};
