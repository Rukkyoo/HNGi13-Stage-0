(# Profile Card (Responsive)

This is a small, responsive profile card demo built with plain HTML, CSS and JavaScript. It is designed to look good on mobile, tablet, and desktop. The layout stacks content on small screens and places the avatar to the left of the text on wider screens.

Features

- Mobile-first responsive layout (stacked -> two-column at wider breakpoints)
- Controlled bio truncation (4-line clamp) with accessible "Show more" / "Show less" toggle
- Live local time display (updates every second)
- Focus styles and ARIA attributes for keyboard/screen-reader accessibility

Files

- `index.html` — the page markup
- `style.css` — responsive, robust CSS; mobile-first
- `index.js` — small script for bio toggle and live time
- `images/` — contains the avatar image

How to run

1. Open `index.html` in any modern browser. No build tools or server required.
2. For local testing with a simple static server (optional):

   - If you have Python 3 installed:

     ```powershell
     python -m http.server 8000
     ```

   - Then visit `http://localhost:8000` in your browser.

Design choices and notes

- Mobile-first CSS: the stylesheet is written mobile-first with a breakpoint at 720px to switch to a horizontal layout.
- Bio truncation: implemented using the `-webkit-line-clamp` approach for multi-line truncation. A JavaScript toggle adds/removes a class to expand/collapse the bio; the button updates `aria-expanded` for screen readers.
- Accessibility: links and controls have visible focus outlines. The live time uses `aria-live` in the DOM to announce updates to assistive tech.
- Flexibility: the CSS uses fluid widths and `word-break: break-word` to avoid layout breaking on long text or URLs.

Browser support

- The card uses modern, widely-supported CSS and JavaScript. `-webkit-line-clamp` is used for the bio truncation — this works in WebKit-based browsers and Blink (Chrome, Edge, Safari). On older browsers the bio will simply show full text (no truncation).

Testing checklist

- Resize the browser to verify the layout stacks on small widths and switches to horizontal on wider screens.
- Tab through interactive controls: social links and the "Show more" button should receive focus.
- Click the "Show more" button to expand/collapse the bio; verify the button text and `aria-expanded` change.

Next steps / improvements

- Progressive enhancement: detect support for `line-clamp` and provide a CSS-only fallback.
- Add CSS variables for theming and allow dark-mode styles.
- Add unit/visual tests (Jest + jsdom or Playwright) for the expand/collapse behavior and layout snapshots.
- Improve image loading with `loading="lazy"` and srcset for responsive images.

License
This repository is a simple demo — adapt and reuse as you see fit.)
