# Classic theme (archived)

The app ships with neobrutalism as the only active theme. This folder preserves the original classic UI and theme toggle for reference or restoration.

## Restore classic theme

1. In `src/index.jsx`, remove `document.body.classList.add("theme-neo-brutalism")` and import `./themes/classic/index.css` instead of (or before) the neo overrides.
2. In `src/App.jsx`, import and render `ThemeToggle` from `./themes/classic/ThemeToggle`.
3. Set `index.html` `<meta name="theme-color" content="#0f172a" />`.
