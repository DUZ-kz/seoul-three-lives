import {readFile,writeFile,mkdir,copyFile} from 'node:fs/promises';
let html=await readFile('dist/index.html','utf8');
for(const m of [...html.matchAll(/<script type="module" crossorigin src="([^"]+)"><\/script>/g)]){const js=await readFile('dist/'+m[1].replace(/^\.\//,''),'utf8');html=html.replace(m[0],()=>'<script type="module">'+js.replace(/<\/script/gi,'<\\/script')+'</script>');}
for(const m of [...html.matchAll(/<link rel="stylesheet" crossorigin href="([^"]+)">/g)]){const css=await readFile('dist/'+m[1].replace(/^\.\//,''),'utf8');html=html.replace(m[0],()=>'<style>'+css+'</style>');}
await mkdir('delivery',{recursive:true});await writeFile('delivery/Seoul.html',html);
await copyFile('node_modules/@fontsource/libre-baskerville/LICENSE','delivery/Libre-Baskerville-LICENSE.txt');await copyFile('node_modules/@fontsource/public-sans/LICENSE','delivery/Public-Sans-LICENSE.txt');
