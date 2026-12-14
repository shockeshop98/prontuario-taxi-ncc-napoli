// Exercise the real packager against isolated public and private input paths.
import fs from 'node:fs';import os from 'node:os';import path from 'node:path';import assert from 'node:assert/strict';import {spawnSync} from 'node:child_process';
const source=fs.readFileSync(new URL('../scripts/package-pages.mjs',import.meta.url),'utf8'),temporary=fs.mkdtempSync(path.join(os.tmpdir(),'prontuario-package-test-'));
try{
 const cases=[['RAPPORTO_REVISIONE_1.8.20.md',true],['RAPPORTO_REVISIONE_1.8.2.md',false],['RAPPORTO_REVISIONE_1.8.3.md',false],['allegati/EGAF_Art86_originale.pdf',false],['verbale_cartaceo.jpg',false],['Revisione ultime schede ncc e taxi.txt',false]];
 for(const [n,[file,publish]]of cases.entries()){
  const root=path.join(temporary,String(n));fs.mkdirSync(path.join(root,'scripts'),{recursive:true});fs.writeFileSync(path.join(root,'scripts/package-pages.mjs'),source);
  fs.writeFileSync(path.join(root,'index.html'),'const DATA={"sources":[]};\n');fs.writeFileSync(path.join(root,'sw.js'),"const CORE = ['index.html'];\n");fs.writeFileSync(path.join(root,'version.json'),JSON.stringify({version:'1.8.20',build_id:'test'}));fs.writeFileSync(path.join(root,'pages-files.json'),JSON.stringify(['index.html','sw.js','version.json',file]));fs.mkdirSync(path.dirname(path.join(root,file)),{recursive:true});fs.writeFileSync(path.join(root,file),'synthetic test document');
  const result=spawnSync(process.execPath,[path.join(root,'scripts/package-pages.mjs')],{encoding:'utf8'});
  if(publish){assert.equal(result.status,0,result.stderr);assert.ok(fs.existsSync(path.join(root,'_site',file)));const report=JSON.parse(fs.readFileSync(path.join(root,'_site/publication-manifest.json')));assert.equal(report.files.length,4);assert.ok(report.files.some(f=>f.path===file));}
  else{assert.notEqual(result.status,0,file+' must be denied');assert.match(result.stderr,/Percorso non pubblicabile/);assert.equal(fs.existsSync(path.join(root,'_site',file)),false,file+' must never be copied');}
 }
 console.log('Pacchetto Pages: rapporto 1.8.20 ammesso; rapporti personali 1.8.2/3, foto, input ed EGAF esclusi.');
}finally{fs.rmSync(temporary,{recursive:true,force:true});}
