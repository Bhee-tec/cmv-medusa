import { loadEnv, defineConfig } from '@medusajs/framework/utils'
console.log('[BEFORE LOAD ENV]', {
  JWT_SECRET: !!process.env.JWT_SECRET,
  REDIS_URL: !!process.env.REDIS_URL,
  DATABASE_URL: !!process.env.DATABASE_URL,
})

loadEnv(process.env.NODE_ENV || 'development', process.cwd())

console.log('[AFTER LOAD ENV]', {
  JWT_SECRET: !!process.env.JWT_SECRET,
  REDIS_URL: !!process.env.REDIS_URL,
  DATABASE_URL: !!process.env.DATABASE_URL,
})