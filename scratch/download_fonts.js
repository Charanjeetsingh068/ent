const fs = require('fs');
const path = require('path');
const https = require('https');

const fontsDir = path.join(__dirname, '..', 'src', 'assets', 'fonts');

// Create public/fonts folder if it doesn't exist
if (!fs.existsSync(fontsDir)) {
  fs.mkdirSync(fontsDir, { recursive: true });
}

const userAgent = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36';

const fontQueries = [
  'family=Inter:wght@400;500;600;700',
  'family=Lexend+Tera:wght@400',
  'family=Open+Sans:wght@400;600;700',
  'family=Poppins:wght@400;500;600;700'
];

const cssUrl = `https://fonts.googleapis.com/css2?${fontQueries.join('&')}&display=swap`;

console.log('Fetching Google Fonts CSS from:', cssUrl);

function downloadFile(url, dest) {
  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      if (res.statusCode !== 200) {
        reject(new Error(`Failed to download: ${res.statusCode}`));
        return;
      }
      const fileStream = fs.createWriteStream(dest);
      res.pipe(fileStream);
      fileStream.on('finish', () => {
        fileStream.close();
        resolve();
      });
    }).on('error', reject);
  });
}

function fetchCss(url) {
  return new Promise((resolve, reject) => {
    const options = {
      headers: {
        'User-Agent': userAgent
      }
    };
    https.get(url, options, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => resolve(data));
    }).on('error', reject);
  });
}

async function run() {
  try {
    const cssContent = await fetchCss(cssUrl);
    console.log('Fetched CSS. Parsing font file URLs...');

    // Regex to match url(...) and font-family / font-style / font-weight / font-display
    const regex = /@font-face\s*\{([^}]+)\}/g;
    let match;
    const fontsToDownload = [];
    let localCss = '';

    while ((match = regex.exec(cssContent)) !== null) {
      const block = match[1];
      const familyMatch = /font-family:\s*['"]?([^'";\n]+)['"]?/.exec(block);
      const weightMatch = /font-weight:\s*([^;\n]+)/.exec(block);
      const styleMatch = /font-style:\s*([^;\n]+)/.exec(block);
      const urlMatch = /src:\s*url\(([^)]+)\)/.exec(block);

      if (familyMatch && urlMatch) {
        const family = familyMatch[1].trim();
        const weight = weightMatch ? weightMatch[1].trim() : '400';
        const style = styleMatch ? styleMatch[1].trim() : 'normal';
        const rawUrl = urlMatch[1].replace(/['"]/g, '').trim();

        // Generate clean filename
        const cleanFamily = family.replace(/\s+/g, '').toLowerCase();
        const ext = path.extname(rawUrl.split('?')[0]) || '.woff2';
        const filename = `${cleanFamily}-${weight}-${style}${ext}`;
        const filepath = path.join(fontsDir, filename);

        fontsToDownload.push({
          url: rawUrl,
          filename,
          filepath,
          family,
          weight,
          style
        });

        // Add locally referenced @font-face block to our new local CSS variable list
        localCss += `
@font-face {
  font-family: '${family}';
  font-style: ${style};
  font-weight: ${weight};
  font-display: swap;
  src: url('./${filename}') format('woff2');
}
`;
      }
    }

    console.log(`Found ${fontsToDownload.length} fonts. Starting downloads...`);

    // Download in series to prevent network issues
    for (let i = 0; i < fontsToDownload.length; i++) {
      const font = fontsToDownload[i];
      console.log(`Downloading [${i + 1}/${fontsToDownload.length}]: ${font.filename}...`);
      try {
        await downloadFile(font.url, font.filepath);
      } catch (err) {
        console.error(`Failed to download ${font.filename}:`, err.message);
      }
    }

    console.log('All downloads completed. Writing local_fonts.css...');
    fs.writeFileSync(path.join(fontsDir, 'local_fonts.css'), localCss);
    console.log('Successfully completed!');
  } catch (err) {
    console.error('Error running script:', err);
  }
}

run();
