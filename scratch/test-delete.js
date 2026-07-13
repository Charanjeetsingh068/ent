const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
async function main() {
  const blog = await prisma.blog.create({
    data: {
      title: 'Test Delete Blog',
      description: 'Desc',
      category: 'SEO',
      readTime: '5 min',
      image: '/img.png',
      content: 'Content'
    }
  });
  console.log('Created blog ID:', blog.id);
  
  const res = await fetch('http://localhost:3000/api/blogs/' + blog.id + '/', { method: 'DELETE' });
  const text = await res.text();
  console.log('Delete status:', res.status);
  console.log('Delete response:', text);
}
main().catch(console.error).finally(() => prisma.$disconnect());
