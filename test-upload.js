import fs from 'fs';
import path from 'path';

async function testUpload() {
  const filePath = path.join(process.cwd(), 'public/uploads/a09253c2-ed17-4649-b752-137cbe8ebbcb.png');
  const fileBuffer = fs.readFileSync(filePath);
  
  const blob = new Blob([fileBuffer], { type: 'image/png' });
  
  const form = new FormData();
  form.append('file', blob, 'test-image.png');

  try {
    const res = await fetch('http://127.0.0.1:3000/api/upload', {
      method: 'POST',
      body: form,
    });
    
    console.log('Status:', res.status);
    const data = await res.json();
    console.log('Response:', data);
  } catch (err) {
    console.error('Error:', err);
  }
}

testUpload();
