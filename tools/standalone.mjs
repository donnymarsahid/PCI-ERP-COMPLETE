import fs from 'node:fs';
import path from 'node:path';
const mime={'.woff2':'font/woff2','.jpg':'image/jpeg','.png':'image/png'};
function asset(ref){return 'data:'+mime[path.extname(ref)]+';base64,'+fs.readFileSync(path.join('web',ref)).toString('base64')}
const css=fs.readFileSync('web/style.css','utf8').replace(/url\((['"]?)(assets\/[^)'"]+)\1\)/g,(_,q,ref)=>'url("'+asset(ref)+'")');
let html=fs.readFileSync('web/index.html','utf8').replace(/<link rel="stylesheet" href="style\.css"\s*\/?>/,'<style>'+css+'</style>');
html=html.replace(/<script src="([^"]+)"><\/script>/g,(_,file)=>{
 const js=fs.readFileSync(path.join('web',file),'utf8').replace(/src="assets\/pci\.png"/g,()=>`src="${asset('assets/pci.png')}"`);
 return '<script>\n'+js.replace(/<\/script/gi,'<\\/script')+'\n</script>';
});
if(/<script src=|<link rel="stylesheet"/.test(html))throw Error('Aset belum disematkan.');
const fontLicense=fs.readFileSync('web/assets/FONT-LICENSE.txt','utf8');
html=html.replace('</head>',()=>'<script type="text/plain" id="font-license">'+fontLicense+'</script></head>');
fs.writeFileSync('PCI ERP.html',html);console.log('PCI ERP.html · '+Math.ceil(Buffer.byteLength(html)/1024)+' KiB');
