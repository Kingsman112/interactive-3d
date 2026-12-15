import { defineConfig } from 'vite'
export default defineConfig({
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: { groups: [
          {name: 'webgl', test: /three.core/},
          {name: 'renderer', test: /three.module/}
        ] }
      }
    }
  }
})
