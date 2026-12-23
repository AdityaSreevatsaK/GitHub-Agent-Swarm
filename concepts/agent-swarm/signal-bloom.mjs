// Signal Bloom: deterministic, non-destructive swarm animation for GitHub-style
// source-observed events. This is a visual metaphor, not autonomous operation.
import { escapeText } from './calendar.mjs';
import { lzwEncode } from './gif.mjs';
import { validateOfficialSnapshot } from './official-calendar.mjs';

export const BLOOM_PERIOD = 14;
export const BLOOM_METRICS = ['events','commits'];
const GRID = {x:99,y:128,dx:17.25,dy:16.6,size:12.4};
const MONTHS=['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC'];
const DAY=86400000;
const W=800,H=250;
const THEMES={
 dark:{bg:'#06121f',panel:'#0d2234',stroke:'#274359',empty:'#152b3d',text:'#edfaff',muted:'#a6c3cf',low:'#3bd2b7',mid:'#73ebcc',high:'#ffb96b',peak:'#ef81ee',amber:'#ffdc85',nova:'#a69dff',supernova:'#ffb7f3'},
 light:{bg:'#f1f5f1',panel:'#ffffff',stroke:'#bacfd0',empty:'#e1eae5',text:'#173244',muted:'#4c6777',low:'#2e9e87',mid:'#138b7c',high:'#c87526',peak:'#ae478c',amber:'#a76c09',nova:'#6552ba',supernova:'#d03878'}
};
const PALETTE={
 dark:['#06121f','#edfaff','#a6c3cf','#0d2234','#274359','#3bd2b7','#73ebcc','#ffb96b','#ef81ee','#152b3d','#ffffff','#276e6a','#449a8b','#996b4a','#8b568d','#284a58','#536d7a','#bcefe2','#fbe1af','#ffd3fd','#315066','#ffdc85','#a69dff','#a9b8da','#65adbf','#163448','#d4f4eb','#ffb7f3','#34516a','#778da4','#cdb882','#edf3ff'],
 light:['#f1f5f1','#173244','#4c6777','#ffffff','#bacfd0','#2e9e87','#138b7c','#c87526','#ae478c','#e1eae5','#ffffff','#99c9bd','#6cb3a5','#d9ad80','#d4a5c8','#d1e0dd','#698c90','#e0f3e9','#ffe3b7','#f9d6ef','#b8cacf','#a76c09','#6552ba','#d2dded','#7eb6c3','#e9f1ee','#edf9f3','#d03878','#d1dbdd','#93a2b5','#decdac','#ffffff']
};
const limit=(v,a,b)=>Math.max(a,Math.min(b,v));
const smooth=v=>{const x=limit(v,0,1);return x*x*(3-2*x)};
const stamp=(date)=>Date.parse(date+'T00:00:00Z');
const atDate=(start,step)=>new Date(stamp(start)+step*DAY).toISOString().slice(0,10);
// Fixed absolute bands: busy days remain distinguishable without rescaling other days.
// Each band drives the classifier, SVG and GIF appearance, and both legends.
const STYLE={
 low:{tone:'low',palette:5,radius:4.5,gifRadius:3,petals:4},
 mid:{tone:'mid',palette:6,radius:6.8,gifRadius:4,petals:5},
 high:{tone:'high',palette:7,radius:9.3,gifRadius:5,petals:6},
 amber:{tone:'amber',palette:21,radius:9.8,gifRadius:5,petals:7},
 peak:{tone:'peak',palette:8,radius:11.2,gifRadius:7,petals:8},
 nova:{tone:'nova',palette:22,radius:11.2,gifRadius:7,petals:9},
 supernova:{tone:'supernova',palette:27,radius:11.2,gifRadius:7,petals:10}
};
const BANDS={
 events:[[1,'1-2','low'],[3,'3-6','mid'],[7,'7-14','high'],[15,'15-24','amber'],[25,'25-49','peak'],[50,'50-99','nova'],[100,'100+','supernova']],
 commits:[[1,'1','low'],[2,'2','mid'],[3,'3-4','high'],[5,'5+','peak']]
};
BANDS.official=BANDS.events;
function tier(count,metric){return BANDS[metric].filter(([min])=>count>=min).length;}
const styleFor=(metric,level)=>STYLE[BANDS[metric][level-1][2]];
const cx=d=>GRID.x+d.week*GRID.dx+GRID.size/2;
const cy=d=>GRID.y+d.weekday*GRID.dy+GRID.size/2;
const startOf=d=>.75+8.75*d.week/52+.08*d.weekday/6;
const activation=(d,t)=>smooth((t-startOf(d))/.54);
function xml(s){return escapeText(String(s));}

export function bloomScene(scene,{metric='events'}={}){
 if(!BLOOM_METRICS.includes(metric))throw Error('Invalid metric');
 if(!scene||!scene.calendar||!Array.isArray(scene.calendar.days)||typeof scene.calendar.start!=='string')throw Error('Calendar scene required');
 const first=stamp(scene.calendar.start);
 const days=scene.calendar.days.map(d=>{
  const index=Math.round((stamp(d.date)-first)/DAY),week=Math.floor(index/7),weekday=index%7;
  if(index<0||index>=371||d.events<0)throw Error('Invalid recorded calendar day');
  const count=metric==='commits'?(d.kinds?.commit||0):d.events;
  return {date:d.date,week,weekday,count,events:d.events,kind_counts:d.kinds,level:tier(count,metric)};
 }).sort((a,b)=>a.date.localeCompare(b.date));
 const active=days.filter(d=>d.count>0);
 const targets=active.length<=12?active: Array.from({length:12},(_,i)=>active[Math.round(i*(active.length-1)/11)]);
 const drones=targets.map((d,index)=>({date:d.date,week:d.week,weekday:d.weekday,level:d.level,index:index%4,at:Number((startOf(d)+.22).toFixed(4)),x:cx(d),y:cy(d)}));
 return {metric,source:scene.source,login:scene.user.login,generated_at:scene.generated_at,start:scene.calendar.start,end:scene.calendar.end,
   days,active_days:active.length,observed_days:days.length,observed_events:scene.calendar.window_events,metric_total:active.reduce((n,d)=>n+d.count,0),drones,
   notice:'Counts are observed public source events, not official GitHub contributions. Robots and beams are symbolic.'};
}
// Official daily aggregates are a distinct data contract, never manufactured events.
export function officialBloomScene(input){
 const snapshot=validateOfficialSnapshot(input),first=stamp(snapshot.window.from);
 const days=snapshot.calendar_days.map(d=>{
  const index=Math.round((stamp(d.date)-first)/DAY),count=d.contribution_count;
  return {date:d.date,week:Math.floor(index/7),weekday:index%7,count,level:tier(count,'official')};
 });
 const active=days.filter(d=>d.count>0);
 const targets=active.length<=12?active:Array.from({length:12},(_,i)=>active[Math.round(i*(active.length-1)/11)]);
 const drones=targets.map((d,index)=>({date:d.date,week:d.week,weekday:d.weekday,level:d.level,index:index%4,at:Number((startOf(d)+.22).toFixed(4)),x:cx(d),y:cy(d)}));
 return {metric:'official',source:snapshot.source,login:snapshot.user.login,generated_at:snapshot.fetched_at,
  start:snapshot.window.from,end:snapshot.window.to,days,active_days:active.length,visibility:snapshot.visibility,
  metric_total:snapshot.displayed_contributions,drones,
  notice:'Official GitHub contribution-calendar daily aggregates; '+snapshot.visibility+'.'};
}
export function bloomState(scene,time){
 const t=(time%BLOOM_PERIOD+BLOOM_PERIOD)%BLOOM_PERIOD;
 const done=scene.days.filter(d=>d.level>0&&activation(d,t)>.99);
 return {activated_days:done.length,total_days:scene.active_days,metric_total:scene.metric_total,finished:t>=10.2,beacons:scene.drones.filter(x=>Math.abs(t-x.at)<.25).length};
}
function positionFor(drone,t){
 const start=(t-.65)/9.1;
 const p=limit(start,0,1);
 const x=GRID.x+53*GRID.dx*p;
 const y=GRID.y+GRID.dy*(1+drone*1.5)+Math.sin(t*2+drone*2)*3;
 return {x,y};
}
// The animated SVG has its own type sizes, geometry and choreography, because it
// is the README image. Stills and GIFs keep theirs.
const STILL_LAYOUT={subtitle:10,login:13,loginY:41,total:10,totalY:57,month:9,monthY:117,weekday:10,panelHeight:171,legendY:273,legendHeight:45,legendText:10,legendBase:290,legendX:220,legendStep:96,legendDot:3,legendDotMax:6,chip:10};
const MOTION_LAYOUT={subtitle:13,login:16,loginY:40,total:13,totalY:59,month:13,monthY:106,weekday:13,panelHeight:165,legendY:290,legendHeight:32,legendText:13,legendBase:311,legendX:262,legendStep:86,legendDot:4,legendDotMax:8,chip:12};
const PROGRESS={x:72,y:260,width:978,height:24};
// One pass outwards with the blooms, then a tending pass back over the full garden.
const SWEEP={left:96,right:1030,back:10.5,home:13.6};
const PULSE=.25;
const DRONES=[{tone:'low',lag:0},{tone:'mid',lag:44},{tone:'high',lag:8},{tone:'peak',lag:52}];
const LEAD_HOME=144;
const phase=t=>(t/BLOOM_PERIOD).toFixed(5);
function frontAt(t){
 if(t<SWEEP.back)return limit(GRID.x+GRID.size/2+(t-.75)/8.75*52*GRID.dx,SWEEP.left,SWEEP.right);
 return SWEEP.right-(SWEEP.right-SWEEP.left)*limit((t-SWEEP.back)/(SWEEP.home-SWEEP.back),0,1);
}
const returnsAt=x=>SWEEP.back+(SWEEP.home-SWEEP.back)*(SWEEP.right-x)/(SWEEP.right-SWEEP.left);
// Staggered lanes keep the four drones apart; the bob completes whole cycles per loop.
function droneAt(agent,t){
 const {lag}=DRONES[agent];
 return {x:limit(frontAt(t)-lag,LEAD_HOME-lag,SWEEP.right-lag),
  y:GRID.y+GRID.dy*(1+agent*1.5)+Math.sin(t*2*Math.PI*6/BLOOM_PERIOD+agent*2)*6};
}
const TRACK_STEPS=Array.from({length:57},(_,i)=>i*BLOOM_PERIOD/56);
// SMIL attributes for one 14-second loop; frames are [seconds, value] pairs.
const timeline=(frames,extra='')=>`values="${frames.map(f=>f[1]).join(';')}" keyTimes="${frames.map(f=>phase(f[0])).join(';')}" ${extra}dur="${BLOOM_PERIOD}s" repeatCount="indefinite"`;
const fadeOut=`<animate attributeName="opacity" ${timeline([[0,1],[SWEEP.home,1],[BLOOM_PERIOD,0]])}/>`;
function svgDrones(c){
 const drones=DRONES.map(({tone},agent)=>{
  const hue=c[tone],track=TRACK_STEPS.map(t=>{const p=droneAt(agent,t);return [t,p.x.toFixed(1)+' '+p.y.toFixed(1)]});
  // Track values are absolute: they replace the base transform, never add to it.
  return `<g class="drone" transform="translate(${track[0][1]})"><animateTransform attributeName="transform" type="translate" ${timeline(track)}/>`+
   `<g><animateTransform attributeName="transform" type="scale" calcMode="discrete" ${timeline([[0,'1 1'],[SWEEP.back,'-1 1'],[SWEEP.home,'1 1'],[BLOOM_PERIOD,'1 1']])}/><path d="M -8 -9 L -78 0 L -8 9 Z" fill="url(#trail-${tone})"/></g>`+
   `<circle r="21" fill="${hue}" opacity=".18"/><path d="M 0 -15 L 15 0 L 0 15 L -15 0 Z" fill="${c.panel}" stroke="${hue}" stroke-width="3.4" stroke-linejoin="round"/><circle r="5" fill="${hue}"/></g>`;
 });
 return `<g clip-path="url(#garden)">${drones.join('')}</g>`;
}
function motionDefs(metric,c,theme){
 const trails=DRONES.map(({tone})=>`<linearGradient id="trail-${tone}" x1="1" y1="0" x2="0" y2="0"><stop stop-color="${c[tone]}" stop-opacity=".85"/><stop offset="1" stop-color="${c[tone]}" stop-opacity="0"/></linearGradient>`);
 const tiers=BANDS[metric].map(([,,name],i)=>`<g id="bloom-tier-${i+1}">${bloomShape(STYLE[name],i+1,c)}</g>`);
 const glow=theme==='dark'?.42:.34;
 return trails.join('')+tiers.join('')+
  `<linearGradient id="sweep-glow"><stop stop-color="${c.mid}" stop-opacity="0"/><stop offset=".5" stop-color="${c.mid}" stop-opacity="${glow}"/><stop offset="1" stop-color="${c.mid}" stop-opacity="0"/></linearGradient>`+
  `<clipPath id="garden"><rect x="73" y="90" width="976" height="${MOTION_LAYOUT.panelHeight-2}" rx="11"/></clipPath>`;
}
// A soft light column marks the front of the sweep behind the flowers.
function svgSweep(){
 const track=TRACK_STEPS.map(t=>[t,frontAt(t).toFixed(1)+' 0']);
 return `<g clip-path="url(#garden)"><rect x="-70" y="90" width="140" height="${MOTION_LAYOUT.panelHeight-2}" fill="url(#sweep-glow)" transform="translate(${track[0][1]})"><animateTransform attributeName="transform" type="translate" ${timeline(track)}/></rect></g>`;
}
function svgProgress(scene,c,label){
 const {x,y,width,height}=PROGRESS,start=.75,end=10.25,full=width-4;
 const out=[`<rect x="${x}" y="${y}" width="${width}" height="${height}" rx="8" fill="${c.panel}" stroke="${c.stroke}"/>`,
  `<g>${fadeOut}<rect x="${x+2}" y="${y+2}" width="${full}" height="${height-4}" rx="6" fill="${c.low}" opacity=".34"><animate attributeName="width" ${timeline([[0,0],[start,0],[end,full],[BLOOM_PERIOD,full]])}/></rect></g>`];
 // The counter reads the same state as the GIF, at most 2.5 changes a second.
 const texts=[];
 for(let t=0;t<BLOOM_PERIOD;t=Number((t+.4).toFixed(1))){
  const state=bloomState(scene,t);
  const text=state.finished?`GARDEN IN FULL BLOOM  /  ${state.total_days} OBSERVED DAYS`:`BLOOMING ${state.activated_days} / ${state.total_days} OBSERVED DAYS`;
  if(texts.at(-1)?.text!==text)texts.push({text,at:t});
 }
 for(const [i,{text,at}] of texts.entries()){
  const until=texts[i+1]?.at,frames=[...(at>0?[[0,0]]:[]),[at,1],...(until?[[until,0]]:[])];
  out.push(`<g class="bloom-count" opacity="${until?0:1}">${label(x+17,y+17,text,13,c.text)}<animate attributeName="opacity" calcMode="discrete" ${timeline(frames)}/></g>`);
 }
 out.push(label(x+width-14,y+17,'53-WEEK SOURCE WINDOW',13,c.text,'text-anchor="end"'));
 return out.join('');
}
function bloomShape(style,level,c){
 const {radius,petals}=style,colour=c[style.tone];
 const out=[`<circle r="${radius*.79}" fill="${colour}" opacity=".12"/>`];
 for(let i=0;i<petals;i++){
  const angle=i*Math.PI*2/petals-Math.PI/2;
  const px=(Math.cos(angle)*radius*.75).toFixed(2),py=(Math.sin(angle)*radius*.75).toFixed(2);
  out.push(`<ellipse cx="${px}" cy="${py}" rx="${(radius*.23).toFixed(2)}" ry="${(radius*.35).toFixed(2)}" transform="rotate(${(angle*180/Math.PI+90).toFixed(1)} ${px} ${py})" fill="${colour}" opacity="1"/>`);
 }
 out.push(`<circle r="${(radius*.33).toFixed(2)}" fill="${c.text}"/>`,`<circle r="${(radius*.16).toFixed(2)}" fill="${colour}"/>`);
 if(level>=3)out.push(`<circle r="${(radius+1.5).toFixed(2)}" fill="none" stroke="${colour}" stroke-width=".85" opacity=".6"/>`);
 if(style.petals>=8)out.push(`<path d="M 0 -${radius+4} L 0 ${radius+4} M -${radius+4} 0 L ${radius+4} 0" stroke="${colour}" stroke-width="1" opacity=".65"/>`);
 return out.join('');
}
const placed=(d,body,attr='')=>`<g ${attr}transform="translate(${cx(d).toFixed(2)} ${cy(d).toFixed(2)})">${body}</g>`;
// Each flower pops open on its own date, settles, then swells once as the drones return.
// Small tiers settle larger than in the still; big ones slightly smaller, so busy weeks stay legible.
function svgLivingBloom(d,metric){
 const open=startOf(d),back=returnsAt(cx(d)),small=styleFor(metric,d.level).radius<8;
 const rest=small?1.2:.95,pop=small?2.4:1.5;
 const track=[[0,0],[open,0],[open+.35,pop],[open+.7,rest],[back-PULSE,rest],[back,small?1.9:1.35],[back+PULSE,rest],[BLOOM_PERIOD,rest]];
 return placed(d,`<use href="#bloom-tier-${d.level}"><animateTransform attributeName="transform" type="scale" ${timeline(track)}/></use>`,`class="day-cell" data-date="${d.date}" `);
}
export function renderBloomSvg(scene,{theme='dark',animated=true,time=11.3}={}){
 if(!THEMES[theme])throw Error('Invalid theme');
 const c=THEMES[theme],lines=[],layout=animated?MOTION_LAYOUT:STILL_LAYOUT;
 const label=(x,y,s,size=11,color=c.text,attr='')=>`<text x="${x}" y="${y}" fill="${color}" font-family="Verdana,Arial,sans-serif" font-weight="600" font-size="${size}" ${attr}>${xml(s)}</text>`;
 lines.push(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1120 350" width="1120" height="350" role="img" aria-labelledby="bloom-title bloom-desc">`);
 lines.push(`<title id="bloom-title">Signal Bloom for ${xml(scene.login)}</title>`,
 `<desc id="bloom-desc">${scene.metric==='official'?'Official GitHub contribution calendar daily totals':scene.metric==='commits'?'Observed authored public default-branch commit events':'Observed public GitHub events'} bloom as geometric flowers whose sizes vary with activity. ${scene.active_days} observed dates. ${scene.metric==='official'?(scene.visibility==='public_profile_aggregate'?'Profile-visible aggregate counts may include anonymous private activity. No private repository details or invented events.':'Public-only collection; no private repository details or invented events.'):"This is an artistic metaphor, not GitHub's complete contribution graph."}</desc>`);
 lines.push(`<defs><linearGradient id="bloom-sky" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${c.bg}"/><stop offset="1" stop-color="${c.panel}"/></linearGradient>${animated?motionDefs(scene.metric,c,theme):''}</defs>`);
 lines.push(`<rect width="1120" height="350" rx="20" fill="url(#bloom-sky)"/>`,
 `<rect x="18" y="17" width="1084" height="316" rx="17" fill="none" stroke="${c.stroke}"/>`,
 `<circle cx="40" cy="45" r="12" fill="none" stroke="${c.peak}" stroke-width="2"/>`,
 `<circle cx="40" cy="45" r="5" fill="${c.mid}"/>`,
 label(62,48,'SIGNAL BLOOM',24,c.text,'letter-spacing="1.5"'),
 label(62,66,'SWARM DRONES CULTIVATE AN ACTIVITY GARDEN',layout.subtitle,c.muted,'letter-spacing="1.0"'),
 label(1075,layout.loginY,'@'+scene.login,layout.login,c.text,'text-anchor="end"'),
 label(1075,layout.totalY,scene.metric==='official'?`${scene.metric_total} GITHUB CONTRIBUTIONS`:scene.metric==='commits'?`${scene.metric_total} OBSERVED COMMIT EVENTS`:`${scene.metric_total} OBSERVED PUBLIC EVENTS`,layout.total,c.muted,'text-anchor="end"'));
 if(scene.source==='demo')lines.push(`<rect x="891" y="66" width="184" height="16" rx="8" fill="#823a61"/>`,label(983,78,'SYNTHETIC DEMO',layout.chip,'#fff','text-anchor="middle"'));
 lines.push(`<rect x="72" y="89" width="978" height="${layout.panelHeight}" rx="12" fill="${c.panel}" stroke="${c.stroke}"/>`);
 const monthOf=week=>new Date(stamp(atDate(scene.start,week*7))).getUTCMonth();
 let prevMonth=-1;
 for(let week=0;week<53;week++){
  const month=monthOf(week);
  // The larger animated labels would collide when the window opens on a month's last week.
  if(animated&&week===0&&monthOf(1)!==month)continue;
  if(month!==prevMonth){lines.push(label((GRID.x+week*GRID.dx).toFixed(1),layout.monthY,MONTHS[month],layout.month,c.muted));prevMonth=month;}
 }
 for(const [day,name] of [[1,'M'],[3,'W'],[5,'F']])lines.push(label(81,(GRID.y+day*GRID.dy+10).toFixed(1),name,layout.weekday,c.muted));
 const lookup=new Map(scene.days.map(d=>[d.date,d]));
 // Animated flowers sit in their own layer above the sweep and fade together at the loop point.
 const flowers=animated?[]:lines;
 lines.push('<g id="bloom-calendar">');
 for(let week=0;week<53;week++)for(let weekday=0;weekday<7;weekday++){
  const date=atDate(scene.start,week*7+weekday),d=lookup.get(date);
  const x=GRID.x+week*GRID.dx,y=GRID.y+weekday*GRID.dy;
  lines.push(`<rect x="${x.toFixed(2)}" y="${y.toFixed(2)}" width="${GRID.size}" height="${GRID.size}" rx="3" fill="${c.empty}" opacity="${d?.level?'.7':'.85'}"/>`);
  if(!d||!d.level)continue;
  const appear=activation(d,time);
  if(animated)flowers.push(svgLivingBloom(d,scene.metric));
  else if(appear>0)flowers.push(`<g class="day-cell" data-date="${date}" opacity="${appear.toFixed(3)}">${placed(d,bloomShape(styleFor(scene.metric,d.level),d.level,c))}</g>`);
 }
 lines.push('</g>');
 if(animated)lines.push(svgSweep(),`<g id="bloom-flowers">${fadeOut}${flowers.join('')}</g>`);
 // Beams mark actual recorded dates, and are never shown on empty cells.
 const beams=[];
 for(const d of scene.drones){
  const colour=c[styleFor(scene.metric,d.level).tone],y=cy(d),x=cx(d);
  if(animated)beams.push(`<g opacity="0" transform="translate(${x.toFixed(2)} ${y.toFixed(2)})"><path d="M 0 -24 L 0 -6" stroke="${colour}" stroke-width="3.4" stroke-linecap="round"/><circle r="10" fill="none" stroke="${colour}" stroke-width="2.6"><animate attributeName="r" ${timeline([[0,8],[d.at-.2,8],[d.at+.5,26],[BLOOM_PERIOD,26]])}/></circle><animate attributeName="opacity" ${timeline([[0,0],[d.at-.2,0],[d.at,1],[d.at+.5,0],[BLOOM_PERIOD,0]])}/></g>`);
  else if(Math.abs(time-d.at)<.19)beams.push(`<circle cx="${x.toFixed(2)}" cy="${y.toFixed(2)}" r="13" fill="none" stroke="${colour}" stroke-width="1.5"/>`);
 }
 // Four specialised non-destructive pollinator drones move along the grid.
 if(animated)lines.push(...beams,svgDrones(c));
 else{
  if(time<10.7)for(let agent=0;agent<4;agent++){
   const hue=[c.low,c.mid,c.high,c.peak][agent],p=positionFor(agent,time);
   lines.push(`<g transform="translate(${p.x.toFixed(2)} ${p.y.toFixed(2)})"><g><path d="M 0 -8 L 8 0 L 0 8 L -8 0 Z" fill="${c.panel}" stroke="${hue}" stroke-width="2"/><circle r="2.4" fill="${hue}"/><circle cx="-10" cy="0" r="2" fill="${hue}" opacity=".7"/></g></g>`);
  }
  lines.push(...beams);
 }
 if(animated)lines.push(svgProgress(scene,c,label));
 lines.push(`<rect x="72" y="${layout.legendY}" width="978" height="${layout.legendHeight}" rx="10" fill="${c.panel}" stroke="${c.stroke}"/>`);
 lines.push(label(89,layout.legendBase,'BLOOM INTENSITY',layout.legendText,c.muted));
 for(const [index,band] of BANDS[scene.metric].entries()){
  const x=scene.metric==='commits'?layout.legendX+40+index*118:layout.legendX+index*layout.legendStep,dot=Math.min(layout.legendDotMax,index+layout.legendDot);
  lines.push(`<circle cx="${x}" cy="${layout.legendBase-(animated?5:4)}" r="${dot}" fill="${c[STYLE[band[2]].tone]}"/>`,label(x+12,layout.legendBase+(animated?0:1),band[1].replace('-','–'),layout.legendText,c.text));
 }
 lines.push(label(animated?1036:1030,layout.legendBase+(animated?0:1),scene.metric==='official'?'CONTRIBUTIONS':'OBSERVED '+(scene.metric==='commits'?'COMMITS':'EVENTS'),layout.legendText,c.muted,'text-anchor="end"'));
 if(!animated)lines.push(label(89,306,`${scene.active_days} ACTIVE OBSERVED DAYS  /  53-WEEK SOURCE WINDOW`,10,c.muted));
 return lines.join('')+'</svg>';
}

const FONT={
 A:'01110 10001 10001 11111 10001 10001 10001',B:'11110 10001 10001 11110 10001 10001 11110',C:'01111 10000 10000 10000 10000 10000 01111',D:'11110 10001 10001 10001 10001 10001 11110',E:'11111 10000 10000 11110 10000 10000 11111',F:'11111 10000 10000 11110 10000 10000 10000',G:'01111 10000 10000 10111 10001 10001 01111',H:'10001 10001 10001 11111 10001 10001 10001',I:'11111 00100 00100 00100 00100 00100 11111',J:'00111 00010 00010 00010 10010 10010 01100',K:'10001 10010 10100 11000 10100 10010 10001',L:'10000 10000 10000 10000 10000 10000 11111',M:'10001 11011 10101 10101 10001 10001 10001',N:'10001 11001 10101 10011 10001 10001 10001',O:'01110 10001 10001 10001 10001 10001 01110',P:'11110 10001 10001 11110 10000 10000 10000',Q:'01110 10001 10001 10001 10101 10010 01101',R:'11110 10001 10001 11110 10100 10010 10001',S:'01111 10000 10000 01110 00001 00001 11110',T:'11111 00100 00100 00100 00100 00100 00100',U:'10001 10001 10001 10001 10001 10001 01110',V:'10001 10001 10001 10001 01010 01010 00100',W:'10001 10001 10001 10101 10101 10101 01010',X:'10001 10001 01010 00100 01010 10001 10001',Y:'10001 10001 01010 00100 00100 00100 00100',Z:'11111 00001 00010 00100 01000 10000 11111',
 '0':'01110 10001 10001 10001 10001 10001 01110','1':'00100 01100 00100 00100 00100 00100 01110','2':'01110 10001 00001 00110 01000 10000 11111','3':'11110 00001 00001 01110 00001 00001 11110','4':'00010 00110 01010 10010 11111 00010 00010','5':'11111 10000 10000 11110 00001 00001 11110','6':'01110 10000 10000 11110 10001 10001 01110','7':'11111 00001 00010 00100 01000 01000 01000','8':'01110 10001 10001 01110 10001 10001 01110','9':'01110 10001 10001 01111 00001 00001 01110',
 ' ':'00000 00000 00000 00000 00000 00000 00000','-':'00000 00000 00000 11111 00000 00000 00000','/':'00001 00001 00010 00100 01000 10000 10000','.':'00000 00000 00000 00000 00000 00110 00110',':':'00000 00110 00110 00000 00110 00110 00000','+':'00000 00100 00100 11111 00100 00100 00000','@':'01110 10001 10111 10101 10111 10000 01110'
};
export function bloomGifFrame(scene,{theme='dark',time=11.3}={}){
 if(!THEMES[theme])throw Error('Invalid theme');
 const p=new Uint8Array(W*H),sx=W/1120,sy=H/350;
 const pix=(x,y,c)=>{x=Math.round(x);y=Math.round(y);if(x>=0&&x<W&&y>=0&&y<H)p[y*W+x]=c};
 const box=(x,y,w,h,c)=>{x=Math.round(x);y=Math.round(y);w=Math.round(w);h=Math.round(h);const x0=Math.max(0,x),y0=Math.max(0,y),x1=Math.min(W,x+w),y1=Math.min(H,y+h);if(x1>x0)for(let i=y0;i<y1;i++)if(i>=0)p.fill(c,i*W+x0,i*W+x1)};
 const line=(x,y,X,Y,c)=>{let n=Math.ceil(Math.max(Math.abs(X-x),Math.abs(Y-y)));for(let i=0;i<=n;i++)pix(x+(X-x)*i/Math.max(1,n),y+(Y-y)*i/Math.max(1,n),c)};
 const ring=(x,y,r,c,fill=false)=>{x=Math.round(x);y=Math.round(y);r=Math.round(r);for(let dy=-r;dy<=r;dy++)for(let dx=-r;dx<=r;dx++){const d=dx*dx+dy*dy;if(fill?d<=r*r:(d<=r*r&&d>=(r-1.2)*(r-1.2)))pix(x+dx,y+dy,c)}};
 const label=(x,y,str,col=1,scale=1,max=80)=>{for(const [i,ch] of Array.from(String(str).toUpperCase()).slice(0,max).entries()){
   const rows=(FONT[ch]||FONT[' ']).split(' ');for(let ry=0;ry<7;ry++)for(let rx=0;rx<5;rx++)if(rows[ry][rx]==='1')box(x+(i*6+rx)*scale,y+ry*scale,scale,scale,col);
 }};
 const scaleX=x=>x*sx,scaleY=y=>y*sy;
 box(12,11,776,40,3);box(17,17,5,28,8);
 label(30,20,'SIGNAL BLOOM',1,2);label(30,40,'SWARM DRONES CULTIVATE YOUR ACTIVITY',2,1);
 label(552,19,'@'+scene.login,1,1,37);
 label(552,34,scene.metric_total+' '+(scene.metric==='official'?'GITHUB CONTRIBUTIONS':scene.metric==='commits'?'COMMIT EVENTS':'PUBLIC EVENTS'),2,1,37);
 box(51,61,698,130,3);
 label(69,67,'53 WEEK ACTIVITY GARDEN',2,1);
 if(scene.source==='demo')label(638,68,'DEMO DATA',8,1);
 const byDate=new Map(scene.days.map(d=>[d.date,d]));
 let m=-1;for(let week=0;week<53;week++){
  const month=new Date(stamp(atDate(scene.start,week*7))).getUTCMonth();
  if(month!==m){label(scaleX(GRID.x+week*GRID.dx),82,MONTHS[month],2,1);m=month}
 }
 for(const [y,txt] of [[103,'M'],[126,'W'],[150,'F']])label(58,y,txt,2);
 for(let week=0;week<53;week++)for(let weekday=0;weekday<7;weekday++){
  const d=byDate.get(atDate(scene.start,week*7+weekday));
  const x=scaleX(GRID.x+week*GRID.dx),y=scaleY(GRID.y+weekday*GRID.dy),xx=x+4,yy=y+4;
  box(x,y,9,9,9);
  if(!d||!d.level)continue;
  const a=activation(d,time);if(a<=0)continue;
  const style=styleFor(scene.metric,d.level),radius=style.gifRadius,colour=style.palette;
  const r=Math.max(1,Math.round(radius*a));
  if(style.petals>=8&&a>.7)ring(xx,yy,r+2,colour);
  const petals=style.petals;
  for(let i=0;i<petals;i++){
   const angle=2*Math.PI*i/petals-Math.PI/2;
   const px=xx+Math.cos(angle)*r,py=yy+Math.sin(angle)*r;
   ring(px,py,d.level===1?1:2,colour,true);
  }
  ring(xx,yy,d.level>=3?3:2,10,true);
  pix(xx,yy,colour);
  if(d.level>=3&&a>.92){pix(xx-r-2,yy,colour);pix(xx+r+2,yy,colour)}
 }
 // Drones are beneficial pollinators, sweeping across the observed dates.
 if(time<10.7){for(let agent=0;agent<4;agent++){
   const pt=positionFor(agent,time),x=scaleX(pt.x),y=scaleY(pt.y),col=5+agent;
   line(x,y-5,x+5,y,col);line(x+5,y,x,y+5,col);line(x,y+5,x-5,y,col);line(x-5,y,x,y-5,col);
   ring(x,y,2,10,true);pix(x-8,y,15);pix(x-12,y,15);
 }}
 for(const d of scene.drones){if(Math.abs(time-d.at)>.22)continue;
  const x=scaleX(d.x),y=scaleY(d.y),col=styleFor(scene.metric,d.level).palette;
  ring(x,y,10,col);line(x,y-14,x,y-5,col);
 }
 const state=bloomState(scene,time);
 box(51,195,698,16,3);box(52,196,Math.round(695*limit((time-.75)/9.5,0,1)),14,15);
 label(57,199,state.finished?'GARDEN IN FULL BLOOM':'BLOOMING '+state.activated_days+' / '+state.total_days+' OBSERVED DAYS',1,1,70);
 box(51,214,698,19,3);
 label(59,217,'INTENSITY',2);for(const [index,band] of BANDS[scene.metric].entries()){
  const x=scene.metric==='commits'?158+index*103:139+index*69,r=Math.min(5,index+2);
  ring(x,224,r,STYLE[band[2]].palette,true);
  label(x+12,218,band[1],1);
 }
 label(641,218,scene.metric==='official'?'CONTRIBUTIONS':scene.metric==='commits'?'COMMIT EVENTS':'PUBLIC EVENTS',2);
 return p;
}
export function renderBloomGif(scene,{theme='dark',frames=56}={}){
 if(!THEMES[theme]||!Number.isInteger(frames)||frames<1||frames>140)throw Error('Unsupported GIF settings');
 const bytes=[],put=(...a)=>bytes.push(...a),word=v=>put(v&255,(v>>8)&255),str=t=>{for(const ch of t)put(ch.charCodeAt(0))};
 str('GIF89a');word(W);word(H);put(0xF4,0,0);
 for(const color of PALETTE[theme])put(parseInt(color.slice(1,3),16),parseInt(color.slice(3,5),16),parseInt(color.slice(5,7),16));
 str('!\xFF\x0BNETSCAPE2.0\x03\x01\x00\x00\x00');
 for(let f=0;f<frames;f++){
   const data=bloomGifFrame(scene,{theme,time:f*BLOOM_PERIOD/frames}),compressed=lzwEncode(data,5);
   const delay=Math.round(BLOOM_PERIOD*100*(f+1)/frames)-Math.round(BLOOM_PERIOD*100*f/frames);
   put(0x21,0xF9,4,4);word(delay);put(0,0);
   put(0x2C);word(0);word(0);word(W);word(H);put(0);
   put(5);for(let i=0;i<compressed.length;i+=255){const size=Math.min(255,compressed.length-i);put(size);for(let j=i;j<i+size;j++)bytes.push(compressed[j])}put(0);
 }
 put(0x3B);return Uint8Array.from(bytes);
}
