import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Relative base so the build works on Vercel and in a GitHub Pages subfolder.
export default defineConfig({ base: './', plugins: [react()] });
