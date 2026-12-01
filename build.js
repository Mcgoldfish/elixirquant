import {mkdirSync, copyFileSync} from 'node:fs';
mkdirSync('dist', {recursive: true});
for (const file of ['strategy-links.js','stock-workspace.js','stock-workspace.css','stock-renderer.js','stock-charts.js','candle-model.js','candle-data.json','education.js','published.js','publisher-config.json','favicon.svg','index.html', 'style.css', 'intro.js', 'app.js', 'model.js', 'rules.js','charts.js','historical-data.json']) copyFileSync(file, `dist/${file}`);
mkdirSync('dist/vendor',{recursive:true});
for(const [from,to] of [['dist/echarts.min.js','echarts.min.js'],['LICENSE','LICENSE'],['NOTICE','NOTICE']])copyFileSync(`node_modules/echarts/${from}`,`dist/vendor/${to}`);
console.log('Static public edition built in dist/');

// Version local assets and module imports so each deployment refreshes cached code.
const {readFileSync,writeFileSync,readdirSync}=await import('node:fs');
const {createHash}=await import('node:crypto');
const assetFiles=readdirSync('dist').filter(f=>/\.(js|css)$/.test(f));
const assetVersion=createHash('sha256').update(assetFiles.map(f=>readFileSync('dist/'+f,'utf8')).join('')).digest('hex').slice(0,12);
for(const file of [...assetFiles,'index.html']){let text=readFileSync('dist/'+file,'utf8');text=text.replace(/(['"])(?:\.\/)?([a-zA-Z0-9-]+\.(?:js|css))\1/g,(match,quote,name)=>quote+(match.includes('./')?'./':'')+name+'?v='+assetVersion+quote);writeFileSync('dist/'+file,text);}
