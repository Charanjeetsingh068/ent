import fs from 'fs';
import path from 'path';

async function test() {
  try {
    const filePath = path.join(process.cwd(), 'public/uploads/test-image.png');
    // Create a dummy 1x1 pixel PNG
    const dummyPng = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=', 'base64');
    
    const blob = new Blob([dummyPng], { type: 'image/png' });
    
    const form = new FormData();
    form.append('file', blob, 'test.png');

    const res = await fetch('http://127.0.0.1:3000/api/upload', {
      method: 'POST',
      body: form,
    });
    
    console.log('Status:', res.status);
    const data = await res.json();
    console.log('Response:', data);
  } catch (err) {
    console.error('Error:', err.message);
  }
}

test();
