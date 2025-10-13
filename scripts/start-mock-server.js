#!/usr/bin/env node

import { spawn } from 'child_process'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const isDev = process.env.NODE_ENV !== 'production'
const mockServerEnabled = process.env.ENABLE_MOCK_SERVER !== 'false'

if (mockServerEnabled) {
  console.log('🚀 Starting mock server...')

  const mockServer = spawn('npx', ['tsx', 'mock-server.ts'], {
    cwd: path.resolve(__dirname, '..'),
    stdio: 'inherit',
    shell: true,
  })

  mockServer.on('error', err => {
    console.error('Failed to start mock server:', err)
  })

  mockServer.on('exit', code => {
    console.log(`Mock server exited with code ${code}`)
  })

  // Handle process termination
  process.on('SIGINT', () => {
    console.log('\n🛑 Shutting down mock server...')
    mockServer.kill('SIGINT')
    process.exit(0)
  })

  process.on('SIGTERM', () => {
    console.log('\n🛑 Shutting down mock server...')
    mockServer.kill('SIGTERM')
    process.exit(0)
  })
} else {
  console.log('⚠️  Mock server disabled')
}
