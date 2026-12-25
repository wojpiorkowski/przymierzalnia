// Z stylizacje.js robi opisy.json dla serwera: {id:[okazja, opis]}
const fs=require('fs'),D=process.argv[2]||'.';global.window={};require(require('path').resolve(D,'stylizacje.js'));
fs.writeFileSync(D+'/opisy.json','{\n'+window.LOOKS.map(l=>JSON.stringify(l.id)+':'+JSON.stringify([l.tag,l.en])).join(',\n')+'\n}\n');
