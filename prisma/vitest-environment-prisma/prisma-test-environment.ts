import { prisma } from '@/lib/prisma'
import 'dotenv/config'
import { execSync } from 'node:child_process'
import { randomUUID } from 'node:crypto'
import type { Environment } from 'vitest'
import fs from 'node:fs'

function generateDatabaseUrl() {
  const dbFileName = `test-${randomUUID()}.db`
  return `file:./tmp/${dbFileName}`
}

export default <Environment>{
  name: 'prisma',
  transformMode: 'ssr',
  async setup() {
    const databaseUrl = generateDatabaseUrl()

    // garante que a pasta tmp existe
    if (!fs.existsSync('./tmp')) {
      fs.mkdirSync('./tmp')
    }

    process.env.DATABASE_URL = databaseUrl

    // cria o banco com base no schema
    execSync('npx prisma db push')

    return {
      async teardown() {
        await prisma.$disconnect()
        // remove o arquivo do banco após os testes
        const dbFile = process.env.DATABASE_URL?.replace('file:', '')
        if (dbFile && fs.existsSync(dbFile)) {
          fs.unlinkSync(dbFile)
        }
      },
    }
  },
}
