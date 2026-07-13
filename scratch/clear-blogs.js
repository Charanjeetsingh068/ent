const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  console.log('Clearing all blogs from the database...');
  const result = await prisma.blog.deleteMany({});
  console.log(`Successfully deleted ${result.count} blogs.`);
}

main()
  .catch((e) => {
    console.error('Error clearing blogs:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
