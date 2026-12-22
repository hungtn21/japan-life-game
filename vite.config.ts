import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base tương đối để deploy được vào thư mục con (GitHub Pages)
export default defineConfig({ base: './', plugins: [react()] });
