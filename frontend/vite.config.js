import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Configure Vite to use the React plugin.
export default defineConfig({
  plugins: [react()],
});
