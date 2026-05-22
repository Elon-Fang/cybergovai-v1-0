import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: '/cybergovai-v1-0/',
  plugins: [react()],
});
