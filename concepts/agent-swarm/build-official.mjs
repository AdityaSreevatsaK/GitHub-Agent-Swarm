import {readFileSync,writeFileSync,mkdirSync,existsSync} from 'node:fs';
import {resolve,dirname,join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {fetchOfficialCalendar,validateOfficialSnapshot} from './official-calendar.mjs';
import {officialBloomScene,renderBloomGif,renderBloomSvg} from './signal-bloom.mjs';
const here=dirname(fileURLToPath(import.meta.url));
const login='AdityaSreevatsaK';
const args=process.argv.slice(2);
let out=join(here,'exports','official'),collect=false,verify=false,ifPresent=false;
for(let i=0;i<args.length;i++){
 if(args[i]==='--out'&&args[i+1])out=resolve(args[++i]);
 else if(args[i]==='--collect')collect=true;
 else if(args[i]==='--verify')verify=true;
 else if(args[i]==='--if-present')ifPresent=true;
 else throw Error('Usage: node build-official.mjs [--collect | --verify] [--out DIR]');
}
if(collect&&verify)throw Error('Collect and verify are mutually exclusive');
if(ifPresent&&(!verify||collect))throw Error('--if-present requires --verify');
const path=join(out,'calendar.json');
if(ifPresent&&!existsSync(path)){console.log('No published official calendar yet');process.exit(0);}
const snapshot=validateOfficialSnapshot(collect?await fetchOfficialCalendar({login,token:process.env.GITHUB_TOKEN}):JSON.parse(readFileSync(path,'utf8')));
if(snapshot.user.login.toLowerCase()!==login.toLowerCase())throw Error('Unexpected owner calendar');
const scene=officialBloomScene(snapshot);
const outputs=new Map([['calendar.json',Buffer.from(JSON.stringify(snapshot,null,2)+'\n')]]);
for(const theme of ['dark','light']){
 outputs.set('bloom-official-'+theme+'.svg',Buffer.from(renderBloomSvg(scene,{theme})));
 outputs.set('bloom-official-'+theme+'-still.svg',Buffer.from(renderBloomSvg(scene,{theme,animated:false,time:11.3})));
 outputs.set('bloom-official-'+theme+'.gif',Buffer.from(renderBloomGif(scene,{theme})));
}
// Render everything before touching output. Workflows generate into an isolated staging directory.
if(!verify)mkdirSync(out,{recursive:true});
for(const [name,bytes] of outputs){
 const file=join(out,name);
 if(verify){if(!readFileSync(file).equals(bytes))throw Error('Outdated official export: '+name);}
 else writeFileSync(file,bytes);
}
console.log((verify?'Verified':'Rendered')+' official calendar: '+scene.days.length+' dates; '+scene.metric_total+' public contributions.');
