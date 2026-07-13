const fs = require('fs');
const path = require('path');
const filePath = path.join(__dirname, '../src/app/portfolio/PortfolioClient.tsx');
let content = fs.readFileSync(filePath, 'utf8');
content = content.replace(/link:\s*"https?:\/\/[^"]+"/g, 'link: "#"');
fs.writeFileSync(filePath, content, 'utf8');
console.log("Updated PortfolioClient.tsx");
