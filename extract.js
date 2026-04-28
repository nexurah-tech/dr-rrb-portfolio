const fs = require('fs');
const path = require('path');
const mammoth = require('mammoth');

async function main() {
  const docsDir = path.join(__dirname, 'assets', 'docs');
  const files = fs.readdirSync(docsDir).filter(f => f.endsWith('.docx'));
  const data = [];

  for (const filename of files) {
    const filePath = path.join(docsDir, filename);
    const result = await mammoth.extractRawText({ path: filePath });
    let text = result.value || "";
    
    // Split by newlines, trim and filter out empties
    const paragraphs = text.split('\n').map(p => p.trim()).filter(Boolean);
    
    const title = filename.replace('.docx', '').replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
    
    data.push({
      title,
      paragraphs
    });
  }

  // Ensure lib/data directory exists
  const outDir = path.join(__dirname, 'lib', 'data');
  if (!fs.existsSync(outDir)) {
    fs.mkdirSync(outDir, { recursive: true });
  }

  fs.writeFileSync(path.join(outDir, 'conditions.json'), JSON.stringify(data, null, 2), 'utf-8');
  console.log('Extraction complete');
}

main().catch(console.error);
