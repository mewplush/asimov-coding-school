import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// GitHub Pages (project site) serve em /asimov-coding-school/ — defina
// VITE_BASE=/asimov-coding-school/ no build de produção.
export default defineConfig({
  plugins: [react()],
  base: process.env.VITE_BASE || '/',
});
