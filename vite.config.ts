import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { resolve } from 'path';
import dts from 'vite-plugin-dts';

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue(),dts({
    insertTypesEntry: true,
    entryRoot: 'src' 
  })
],
  build: {
    lib: {
      entry: resolve(__dirname, 'src/index.ts'),
      name: 'levis-typography',
      fileName:`levis-typography`,
    },
  
    rollupOptions: {
      // make sure to externalize deps that shouldn't be bundled
      // into your library
      external: ['vue'],
      output: {
        // Provide global variables to use in the UMD build
        // for externalized deps
        globals: {
          vue: 'Vue',
        },
      },
    },
  },
})
