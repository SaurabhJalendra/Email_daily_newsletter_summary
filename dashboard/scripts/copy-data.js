const fs = require('fs');
const path = require('path');

// Source: parent directory's data folder
const sourceDir = path.join(__dirname, '../../data');
// Destination: dashboard's data folder
const destDir = path.join(__dirname, '../data');

console.log('📦 Copying data directory for Vercel build...');
console.log(`   Source: ${sourceDir}`);
console.log(`   Destination: ${destDir}`);

try {
  // Check if source exists
  if (!fs.existsSync(sourceDir)) {
    console.error('❌ Source data directory not found!');
    process.exit(1);
  }

  // Remove destination if it exists
  if (fs.existsSync(destDir)) {
    fs.rmSync(destDir, { recursive: true, force: true });
  }

  // Copy directory recursively
  fs.cpSync(sourceDir, destDir, { recursive: true });

  // Count copied files
  const summariesDir = path.join(destDir, 'summaries');
  const files = fs.readdirSync(summariesDir);
  const jsonFiles = files.filter(f => f.endsWith('.json') && f !== 'index.json');

  console.log(`✅ Copied ${jsonFiles.length} summary files successfully!`);

  // Publish stripped per-day summaries as static assets so the page can fetch one
  // day at a time instead of shipping all of them through getStaticProps.
  // originalContent is never displayed; dropping it keeps each file small.
  const publicRoot = path.join(__dirname, '../public/data');
  const publicDir = path.join(publicRoot, 'summaries');
  fs.rmSync(publicRoot, { recursive: true, force: true });
  fs.mkdirSync(publicDir, { recursive: true });
  let publicBytes = 0;
  for (const file of jsonFiles) {
    const data = JSON.parse(fs.readFileSync(path.join(summariesDir, file), 'utf-8'));
    if (data.newsletters) {
      data.newsletters = data.newsletters.map(({ originalContent, ...rest }) => rest);
    }
    const out = JSON.stringify(data);
    publicBytes += Buffer.byteLength(out);
    fs.writeFileSync(path.join(publicDir, file), out);
  }
  console.log(`✅ Wrote ${jsonFiles.length} stripped files to public/data/summaries (${(publicBytes / 1024 / 1024).toFixed(1)} MB)`);

  // Weekly digests live in the wiki (wiki/digests/<YYYY>-W<NN>.md, written by the weekly job).
  // Copy them next to the summaries, plus a slug -> folder map so [[wikilinks]] can point at the wiki page on GitHub.
  const wikiDir = path.join(__dirname, '../../wiki');
  const digestSrc = path.join(wikiDir, 'digests');
  const digestDest = path.join(destDir, 'digests');
  if (fs.existsSync(digestSrc)) {
    fs.mkdirSync(digestDest, { recursive: true });
    const digests = fs.readdirSync(digestSrc).filter((f) => /^\d{4}-W\d{2}\.md$/.test(f));
    for (const f of digests) fs.copyFileSync(path.join(digestSrc, f), path.join(digestDest, f));
    const wikiMap = {};
    for (const folder of ['companies', 'products', 'topics', 'trends', 'digests']) {
      const dir = path.join(wikiDir, folder);
      if (!fs.existsSync(dir)) continue;
      for (const f of fs.readdirSync(dir)) {
        if (f.endsWith('.md')) wikiMap[f.slice(0, -3).toLowerCase()] = folder;
      }
    }
    fs.writeFileSync(path.join(destDir, 'wiki-map.json'), JSON.stringify(wikiMap));
    console.log(`✅ Copied ${digests.length} weekly digests and a map of ${Object.keys(wikiMap).length} wiki pages`);
  } else {
    console.warn('⚠️  wiki/digests not found; the weekly pages will be empty');
  }
} catch (error) {
  console.error('❌ Error copying data:', error.message);
  process.exit(1);
}
