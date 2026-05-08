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

const targetPath = 'c:/Users/naomi/Downloads/BG Eclipsoft/src';
console.log(`Starting refactor in ${targetPath}`);

const files = walk(targetPath);
let modifiedCount = 0;

files.forEach(file => {
    let content = fs.readFileSync(file, 'utf8');
    let originalContent = content;
    
    // Update texts
    content = content.replace(/Banco Bolivariano/gi, 'Banco de Guayaquil');
    content = content.replace(/Banco Bo\./g, 'Banco Au.'); // Specific abbreviation found in group logic
    
    // Update colors
    content = content.replace(/#0C9997/gi, '#D2006E');
    content = content.replace(/#097A78/gi, '#A80058');
    content = content.replace(/#0a8785/gi, '#A80058');
    
    // Update images
    content = content.replace(/Frame 2147224254\.png/g, 'Bancologo.png');
    
    // Update the specific top-bar div block
    // We match the specific structure exactly as found in the jsx files
    // Note: since we already replaced 'Banco Bolivariano' above, the text now says 'Banco de Guayaquil'
    const divRegex = /<div className="flex items-center space-x-2">\s*<div className="w-8 h-8 bg-white border border-gray-200 rounded flex items-center justify-center shrink-0">\s*<span className="text-\[#(18AFA3|F01282)\] font-bold text-sm font-serif">B<span className="text-\[#(0e786f|BA0061)\]">B<\/span><\/span>\s*<\/div>\s*<span className="font-bold text-\[16px\] text-slate-800">Banco de Guayaquil<\/span>\s*<\/div>/g;
    
    content = content.replace(divRegex, '<img src="/Logoheader.png" alt="Banco de Guayaquil" className="h-10 object-contain" />');
    
    if (content !== originalContent) {
        fs.writeFileSync(file, content, 'utf8');
        console.log(`Updated ${file}`);
        modifiedCount++;
    }
});

console.log(`Refactor completed. modified ${modifiedCount} files.`);
