const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()

async function main() {
  try {
    const blogs = await prisma.blog.findMany()
    console.log('Connection successful. Blog count:', blogs.length)
    if (blogs.length > 0) {
      console.log('First blog:', JSON.stringify(blogs[0], null, 2))
    }
  } catch (error) {
    console.error('Connection failed:', error)
  } finally {
    await prisma.$disconnect()
  }
}

main()
