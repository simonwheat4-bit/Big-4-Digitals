import fs from 'node:fs';
const read=p=>fs.readFileSync(p,'utf8');
const qr=fs.readdirSync('worker/qr').filter(x=>x.endsWith('.js')).map(f=>JSON.stringify(f.slice(0,-3))+':function(require,module,exports){\n'+read('worker/qr/'+f)+'\n}').join(',\n');
const bundle='const HTML='+JSON.stringify(read('worker/app.html'))+';\nconst CSS='+JSON.stringify(read('worker/style.css'))+';\nconst APP_JS='+JSON.stringify(read('worker/marketing.js')+'\n'+read('worker/client.js'))+';\nconst qrModules={'+qr+'};\nconst qrCache={};function qrRequire(id){id=id.replace(/^\\.\\//,"");if(!qrCache[id]){let module={exports:{}};qrCache[id]=module;qrModules[id](qrRequire,module,module.exports)}return qrCache[id].exports}\n'+read('worker/roles.js')+'\n'+read('worker/backend.js');
fs.writeFileSync('worker/index.js',bundle);
