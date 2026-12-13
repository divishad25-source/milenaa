const fs = require('fs');
const path = require('path');
const source = 'C:/Users/divis/Desktop/Des/A';
const out = path.resolve('outputs');
fs.mkdirSync(out,{recursive:true});
let html = fs.readFileSync('work/template.html','utf8');
for (const [key,file] of Object.entries({DIANA:'diana.jpg',OTHER:'emma.png',UNICORN:'unicorn.png',PATRONUS:'uni.JPG'})) {
  const mime = /png$/i.test(file)?'image/png':'image/jpeg';
  html = html.replaceAll(`{{${key}}}`,`data:${mime};base64,${fs.readFileSync(path.join(source,file)).toString('base64')}`);
}
fs.writeFileSync(path.join(out,'index.html'),html);
console.log('Created self-contained outputs/index.html');
