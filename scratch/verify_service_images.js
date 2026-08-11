const fs = require('fs');
const path = require('path');

const publicDir = path.join(__dirname, '../public');
const servicePagesDir = path.join(__dirname, '../src/app/service');

function getFiles(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  list.forEach(file => {
    const fullPath = path.join(dir, file);
    const stat = fs.statSync(fullPath);
    if (stat && stat.isDirectory()) {
      results = results.concat(getFiles(fullPath));
    } else if (file.endsWith('.js') || file.endsWith('.jsx')) {
      results.push(fullPath);
    }
  });
  return results;
}

const serviceFiles = getFiles(servicePagesDir);
// Also include ServiceAppDetailPage.js
serviceFiles.push(path.join(__dirname, '../src/components/ServiceAppDetailPage.js'));

let totalImages = 0;
let missingImages = [];
const imageMap = {};

serviceFiles.forEach(file => {
  const content = fs.readFileSync(file, 'utf8');
  const matches = content.match(/["'](\/assets\/images\/[^"']+)["']/g);
  const relPath = path.relative(path.join(__dirname, '..'), file);

  if (matches) {
    matches.forEach(m => {
      const imgPath = m.replace(/["']/g, '');
      totalImages++;
      const fullDiskPath = path.join(publicDir, imgPath);
      const exists = fs.existsSync(fullDiskPath);

      if (!imageMap[imgPath]) {
        imageMap[imgPath] = [];
      }
      imageMap[imgPath].push(relPath);

      if (!exists) {
        missingImages.push({ imgPath, file: relPath });
      }
    });
  }
});

console.log('=== VERIFICATION SUMMARY ===');
console.log(`Total image path references found: ${totalImages}`);
console.log(`Unique image paths referenced: ${Object.keys(imageMap).length}`);
console.log('\n--- Unique Image Paths & Usage Counts ---');
Object.keys(imageMap).forEach(img => {
  console.log(`${img} -> used ${imageMap[img].length} time(s) across: ${[...new Set(imageMap[img])].join(', ')}`);
});

if (missingImages.length === 0) {
  console.log('\nSUCCESS: ALL referenced image paths exist on disk!');
} else {
  console.error('\nERROR: Missing image paths detected:');
  missingImages.forEach(m => console.error(`Missing: ${m.imgPath} in ${m.file}`));
  process.exit(1);
}
