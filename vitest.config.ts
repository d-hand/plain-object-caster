import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    // 'node' для серверной логики, 'jsdom' для браузерной
    environment: 'node', 
    include: ['src/**/*.test.ts'],
  },
})