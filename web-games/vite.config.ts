import {
  fileURLToPath,
  URL,
} from 'node:url';

import {
  defineConfig,
} from 'vite';
import vue from '@vitejs/plugin-vue';

// https://vite.dev/config/
export default defineConfig({
  server: {
    host: '0.0.0.0', // Это позволяет серверу слушать на всех интерфейсах
    port: 3000, // Укажите нужный порт, если хотите изменить его
    strictPort: true, // Если порт занят, Vite не будет пытаться выбрать другой
    open: false, // Если вы хотите, чтобы браузер не открывался автоматически при запуске
  },
  plugins: [
    vue(),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
      '@assets': fileURLToPath(new URL('./src/assets', import.meta.url)),
    },
  },
  css: {
    preprocessorOptions: {
      scss: {
        api: 'modern-compiler',
        additionalData: `
          @use "@assets/styles/main";
        `,
      },
    },
  },
});
