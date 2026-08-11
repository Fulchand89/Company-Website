const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const targetDirs = [
  path.join(__dirname, '../public/assets/images/service/web'),
  path.join(__dirname, '../public/assets/images/service/app')
];

async function convertDir(dir) {
  if (!fs.existsSync(dir)) return;
  const files = fs.readdirSync(dir);
  for (const file of files) {
    if (file.endsWith('.png')) {
      const fullPath = path.join(dir, file);
      const content = fs.readFileSync(fullPath);
      const str = content.toString('utf8').trim();
      if (str.startsWith('<svg')) {
        try {
          const pngBuffer = await sharp(content).png().toBuffer();
          fs.writeFileSync(fullPath, pngBuffer);
          console.log(`Converted SVG -> Real PNG Binary: ${path.relative(path.join(__dirname, '..'), fullPath)} (${pngBuffer.length} bytes)`);
        } catch (err) {
          console.error(`Error converting ${file}:`, err.message);
        }
      }
    }
  }
}

async function run() {
  for (const dir of targetDirs) {
    await convertDir(dir);
  }
  console.log('Finished converting all SVG-text PNG files into real PNG binaries!');
}

run();
