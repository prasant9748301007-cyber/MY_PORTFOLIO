import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

function resolveBasePath() {
  if (process.env.VITE_BASE_PATH) {
    return process.env.VITE_BASE_PATH;
  }

  const repo = process.env.GITHUB_REPOSITORY;
  if (repo) {
    const [owner, name] = repo.split('/');
    if (name && owner && name.toLowerCase() === `${owner.toLowerCase()}.github.io`) {
      return '/';
    }
    if (name) {
      return `/${name}/`;
    }
  }

  return '/MY_PORTFOLIO/';
}

export default defineConfig({
  plugins: [react()],
  base: resolveBasePath(),
});
