import {mkdir,copyFile} from 'node:fs/promises';
await (await import('node:fs/promises')).rm('public',{recursive:true,force:true});
await mkdir('public',{recursive:true});
for(const file of ['index.html','styles.css','app.js','seed.json']) await copyFile(file,`public/${file}`);
