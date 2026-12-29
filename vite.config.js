import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import handler from './api/greetings.js'

const localApi = {
  name: 'local-api',
  configureServer(server) {
    server.middlewares.use('/api/greetings', (req, res) => {
      res.status = (code) => { res.statusCode = code; return res }
      res.json = (body) => {
        res.setHeader('Content-Type', 'application/json; charset=utf-8')
        res.end(JSON.stringify(body))
      }
      handler(req, res)
    })
  },
}

export default defineConfig({
  plugins: [react(), localApi],
  css: {
    modules: {
      localsConvention: "camelCase"
    }
  }
})
