import { defineConfig } from 'vite'
export default defineConfig({
  build: {
    rolldownOptions: {
      input: {studio: "index.html", gallery: "gallery.html"},
      output: {
        codeSplitting: { groups: [
          {name: 'webgl', test: /three.core/},
          {name: 'renderer', test: /three.module/}
        ] }
      }
    }
  }
})
