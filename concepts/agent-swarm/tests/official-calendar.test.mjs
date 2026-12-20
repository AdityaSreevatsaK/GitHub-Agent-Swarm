import test from 'node:test';
import assert from 'node:assert/strict';
import {queryWindows,normaliseContributionResponses,validateOfficialSnapshot,fetchOfficialCalendar} from '../official-calendar.mjs';
import {officialBloomScene,renderBloomSvg,renderBloomGif,bloomGifFrame} from '../signal-bloom.mjs';
import {readGifMetadata} from '../gif.mjs';
const login='AdityaSreevatsaK',asOf='2026-12-20',fetchedAt=asOf+'T12:00:00Z';
const totals=[0,1,2,3,6,7,14,15,24,25,49,50,99,100,250];
function responses(){
 let index=0;
 return queryWindows(asOf).map(({from,to})=>{
  const days=[];
  for(let t=Date.parse(from+'T00:00:00Z');t<=Date.parse(to+'T00:00:00Z');t+=86400000){
   const count=totals[index++]||0;
   days.push({date:new Date(t).toISOString().slice(0,10),weekday:new Date(t).getUTCDay(),contributionCount:count,contributionLevel:count?'FOURTH_QUARTILE':'NONE'});
  }
  return {data:{user:{login,contributionsCollection:{restrictedContributionsCount:0,hasAnyRestrictedContributions:false,contributionCalendar:{weeks:[{contributionDays:days}]}}}}};
 });
}
const normalise=r=>normaliseContributionResponses(r,{login,asOf,fetchedAt});
test('official calendar preserves exact dates and counts without invented events',()=>{
 const snap=validateOfficialSnapshot(normalise(responses())),scene=officialBloomScene(snap);
 assert.equal(scene.metric,'official');assert.equal(scene.metric_total,totals.reduce((a,b)=>a+b,0));
 assert.deepEqual(scene.days.slice(0,totals.length).map(d=>d.count),totals);
 assert.deepEqual(scene.days.slice(0,totals.length).map(d=>d.level),[0,1,1,2,2,3,3,4,4,5,5,6,6,7,7]);
 assert(scene.days.every(d=>!('events' in d)&&!('kind_counts' in d)));
 assert(scene.drones.every(d=>scene.days.some(day=>day.date===d.date&&day.count>0)));
 for(const theme of ['dark','light']){
  const svg=renderBloomSvg(scene,{theme,animated:false});
  assert.match(svg,/GITHUB CONTRIBUTIONS/);assert.match(svg,/>100\+<\/text>/);
  assert(!svg.includes('OBSERVED PUBLIC EVENTS'));
  assert.equal(bloomGifFrame(scene,{theme}).length,800*250);
  const meta=readGifMetadata(renderBloomGif(scene,{theme,frames:4}));
  assert.equal(meta.duration_centi,1400);
 }
});
test('rejects private, missing visibility, incomplete dates, wrong account and corrupt stored totals',()=>{
 for(const change of [
  c=>{c.restrictedContributionsCount=1;},
  c=>{c.hasAnyRestrictedContributions=true;},
  c=>{delete c.restrictedContributionsCount;},
  c=>{c.contributionCalendar.weeks[0].contributionDays.pop();},
 ]){
  const r=responses();change(r[0].data.user.contributionsCollection);assert.throws(()=>normalise(r));
 }
 const r=responses();r[0].data.user.login='other';assert.throws(()=>normalise(r));
 const s=normalise(responses());s.displayed_contributions++;assert.throws(()=>validateOfficialSnapshot(s));
});
test('collector uses exact GraphQL fields and rejects broad token scopes',async()=>{
 let index=0;
 const result=await fetchOfficialCalendar({login,asOf,token:'mock',fetchImpl:async(url,req)=>{
  assert.equal(url,'https://api.github.com/graphql');assert.equal(req.method,'POST');
  assert.match(JSON.parse(req.body).query,/restrictedContributionsCount/);
  return {ok:true,status:200,headers:new Headers(),json:async()=>responses()[index++]};
 }});
 assert.equal(result.visibility,'public_only');
 await assert.rejects(fetchOfficialCalendar({login,asOf,token:'mock',fetchImpl:async()=>({ok:true,status:200,headers:new Headers({'x-oauth-scopes':'repo, read:user'}),json:async()=>responses()[0]})}),/broad personal token/);
});

test('profile-visible anonymous counts require explicit opt-in and never expose repository data',()=>{
 const r=responses(),scope=r[0].data.user.contributionsCollection;
 scope.restrictedContributionsCount=2;scope.hasAnyRestrictedContributions=true;
 assert.throws(()=>normalise(r),/explicit opt-in/);
 const snapshot=normaliseContributionResponses(r,{login,asOf,fetchedAt,allowProfileAggregates:true});
 assert.equal(snapshot.visibility,'public_profile_aggregate');
 assert(!('restrictedContributionsCount' in snapshot));
 assert(!('repositories' in snapshot));
 assert.match(renderBloomSvg(officialBloomScene(snapshot)),/anonymous private activity/);
 scope.hasAnyRestrictedContributions=false;
 assert.throws(()=>normaliseContributionResponses(r,{login,asOf,fetchedAt,allowProfileAggregates:true}),/Unverified/);
});
