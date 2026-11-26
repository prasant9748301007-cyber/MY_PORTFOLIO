# Prasant Khadka — Developer Portfolio

Personal portfolio website built with React, Vite, HTML, CSS, and JavaScript.

## Local Development

```bash
npm install
npm run dev
```

## Testing & Production Build

```bash
npm test
npm run build
npm run preview
```

## Updating Content

All personal information, skills, education, and project entries live in [`src/data/portfolio.js`](src/data/portfolio.js):

1. **Email Address**: Update `PERSONAL_INFO.email` in `src/data/portfolio.js`.
2. **Profile Photo**: Place your image in `public/` (e.g., `public/profile.jpg`) and update `PERSONAL_INFO.profileImage` to `'/profile.jpg'`.
3. **Projects & Skills**: Add or edit entries in `PROJECTS` and `SKILL_CATEGORIES`.
4. **Deploy Changes**: Commit and push to the `main` branch. The GitHub Actions workflow in `.github/workflows/deploy.yml` automatically runs tests, builds `dist/`, and deploys to GitHub Pages.
