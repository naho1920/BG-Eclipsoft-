const fs = require('fs');
const path = require('path');

function walk(dir) {
    let results = [];
    const list = fs.readdirSync(dir);
    list.forEach(file => {
        file = path.join(dir, file);
        const stat = fs.statSync(file);
        if (stat && stat.isDirectory()) {
            results = results.concat(walk(file));
        } else {
            if (file.endsWith('.jsx') || file.endsWith('.css') || file.endsWith('.js')) {
                results.push(file);
            }
        }
    });
    return results;
}

const targetPath = path.join(__dirname, 'src');
console.log(`Starting refactor in ${targetPath}`);

const files = walk(targetPath);
let modifiedCount = 0;

files.forEach(file => {
    let content = fs.readFileSync(file, 'utf8');
    let originalContent = content;
    
    // Update texts
    content = content.replace(/Banco de Guayaquil/gi, 'Banco del Austro');
    content = content.replace(/Banco Gu\./g, 'Banco Au.');
    
    // Update colors
    content = content.replace(/#D2006E/gi, '#08186C');
    content = content.replace(/#A80058/gi, '#05104A');
    content = content.replace(/#f01282/gi, '#122bf0'); // Another pink shade from rebrand.js (used in top-bar icon)? Let's check rebrand.js.
    // In rebrand.js: `text-[#F01282]` -> maybe it survived?
    // Let's also check for other pink colors. We'll update the most obvious ones.

    if (content !== originalContent) {
        fs.writeFileSync(file, content, 'utf8');
        console.log(`Updated ${file}`);
        modifiedCount++;
    }
});

console.log(`Refactor completed. modified ${modifiedCount} files.`);
