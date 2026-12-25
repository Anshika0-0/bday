# Birthday Surprise — corrected deployment package

## Render Web Service settings

- Root Directory: `a-little-surprise-main` only if this folder is inside a parent repository. If this project folder is the repository root, leave Root Directory blank.
- Build Command: `npm install && npm run build`
- Start Command: `npm start`

The `start` script runs Vite Preview on `0.0.0.0`. The Vite preview host allow-list is enabled in `vite.config.js`.

## Render Static Site (recommended)

- Build Command: `npm install && npm run build`
- Publish Directory: `dist`

No Start Command is needed for a Static Site.

## Notes

- The global CSS no longer hides vertical overflow, so the welcome page's button and the rest of the content can be reached on shorter phone screens.
- The React Vite plugin is enabled alongside Tailwind.
- Keep `public/` and `src/` in the same project root as `package.json`.
