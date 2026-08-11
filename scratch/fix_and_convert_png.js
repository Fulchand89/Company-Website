const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const targetDirs = [
  path.join(__dirname, '../public/assets/images/service/web'),
  path.join(__dirname, '../public/assets/images/service/app')
];

function sanitizeSvg(svgText) {
  // Replace raw & with &amp; if not already &amp;, &lt;, &gt;, &quot;, &apos;
  return svgText.replace(/&(?!(amp|lt|gt|quot|apos);)/g, '&amp;');
}

async function processFile(fullPath) {
  const content = fs.readFileSync(fullPath, 'utf8');
  if (content.trim().startsWith('<svg')) {
    const fixedSvg = sanitizeSvg(content);
    const svgBuffer = Buffer.from(fixedSvg, 'utf8');
    try {
      const pngBuffer = await sharp(svgBuffer)
        .resize(800, 500)
        .png({ quality: 90 })
        .toBuffer();

      fs.writeFileSync(fullPath, pngBuffer);
      console.log(`✓ Converted to PNG: ${path.basename(fullPath)} (${pngBuffer.length} bytes)`);
    } catch (err) {
      console.error(`✗ Failed for ${path.basename(fullPath)}:`, err.message);
    }
  } else {
    console.log(`- Already binary PNG: ${path.basename(fullPath)}`);
  }
}

async function run() {
  for (const dir of targetDirs) {
    if (fs.existsSync(dir)) {
      const files = fs.readdirSync(dir);
      for (const file of files) {
        if (file.endsWith('.png')) {
          await processFile(path.join(dir, file));
        }
      }
    }
  }
  console.log('\nAll image files processed successfully!');
}

run();
