/* Puzzle · connexion à la base Supabase */
(function(){
'use strict';
var URL='https://pooxfwuyjnyvvuiumaud.supabase.co';
var KEY='eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBvb3hmd3V5am55dnZ1aXVtYXVkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTUwMDk0NjAsImV4cCI6MjExMDU4NTQ2MH0.A8B15ia8SGTXCb9AdQDAHOTjytHNvByMV4e3sa_2uik';
var H={'apikey':KEY,'Authorization':'Bearer '+KEY,'Content-Type':'application/json'};
function uid(){try{if(window.crypto&&crypto.randomUUID)return crypto.randomUUID()}catch(e){}return Date.now().toString(36)+Math.random().toString(36).slice(2)+Math.random().toString(36).slice(2)}
function token(){try{var t=localStorage.getItem('puzzle-token');if(!t||t.length<32){t=uid()+'-'+uid();localStorage.setItem('puzzle-token',t)}return t}catch(e){return null}}
function rpc(fn,args){var t=token();if(!t)return Promise.resolve(null);args.p_token=t;
 return fetch(URL+'/rest/v1/rpc/'+fn,{method:'POST',headers:H,body:JSON.stringify(args),keepalive:true})
  .then(function(r){return r.ok?r.json().catch(function(){return true}):null}).catch(function(){return null})}
var queue=Promise.resolve();
function call(name,a){a=a||{};
 var m={
  member:['upsert_member',{p_name:a.name||null,p_phone:a.phone?String(a.phone).replace(/\D/g,''):null,p_commune:a.commune||null,p_goals:a.goals||null}],
  settings:['update_member_settings',{p_privacy:a.privacy||null,p_interview:a.interview||null}],
  need:['publish_need',{p_category:a.category,p_description:a.description,p_commune:a.commune||null,p_timing:a.timing||null,p_budget:a.budget||null}],
  booking:['create_booking',{p_provider:a.provider,p_date:a.date,p_time:a.time,p_address:a.address||null,p_note:a.note||null}],
  message:['send_message',{p_kind:a.kind,p_provider:a.provider==null?null:a.provider,p_dating:a.dating||null,p_body:a.body}],
  fav:['toggle_favorite',{p_provider:a.provider}],
  like:['record_like',{p_profile:a.profile,p_liked:!!a.liked}],
  report:['report_profile',{p_target:a.target||'inconnu',p_reason:a.reason||'Autre'}],
  eplike:['toggle_episode_like',{p_episode:a.episode}],
  epalert:['toggle_episode_alert',{p_episode:a.episode}],
  suggest:['suggest_emission',{p_kind:a.kind||'Sujet',p_name:a.name||null,p_phone:a.phone||null,p_message:a.message}],
  cgv:['accept_terms',{p_version:a.version}],
  private:['save_private_profile',{p_data:a}],
  logout:['delete_my_data',{}]
 }[name];
 if(!m)return Promise.resolve(null);
 queue=queue.then(function(){return rpc(m[0],m[1])}).then(function(r){if(name==='logout'){try{localStorage.removeItem('puzzle-token')}catch(e){}}return r});
 return queue;
}
function photo(dataUrl){var t=token();if(!t)return Promise.reject(new Error('Session introuvable sur cet appareil'));
 var job=queue.then(function(){return fetch(URL+'/functions/v1/member-photo',{method:'POST',headers:H,body:JSON.stringify(dataUrl?{token:t,image:dataUrl}:{token:t,remove:true})})
  .then(function(r){return r.json().catch(function(){return {}}).then(function(j){if(!r.ok)throw new Error(j.error||'Envoi impossible, réessayez');return j.url||null})})});
 queue=job.catch(function(){});return job}
function get(path){return fetch(URL+'/rest/v1/'+path,{headers:H}).then(function(r){if(!r.ok)throw new Error(r.status);return r.json()})}
var load=Promise.all([
 get('providers?select=*,reviews(author_name,comment)&order=id'),
 get('dating_profiles?select=*&order=id'),
 get('emission_episodes?select=*&order=sort').catch(function(){return null})
]).then(function(res){
 var pros=[];res[0].forEach(function(p){pros[p.id]={id:p.id,n:p.full_name,job:p.job,cat:p.category,q:p.commune,
  rate:Number(p.rating).toFixed(1).replace('.',','),rev:p.reviews_count,jobs:p.missions,exp:p.experience_years?p.experience_years+' ans':'—',
  about:p.about||'',sk:p.skills||[],price:p.price_label||'Sur devis',look:p.look||{s:0,shirt:'#0064A2',bg:'#E1EEF7'},
  reviews:(p.reviews||[]).map(function(r){return [r.author_name,r.comment]})}});
 var people=res[1].map(function(d){return {id:d.id,n:d.first_name,age:d.age,job:d.job||'',q:d.commune||'',mutual:d.mutual_demo?1:0,bio:d.bio||'',tags:d.interests||[],look:d.look||{s:0,shirt:'#048E1E',bg:'#E2F3E5'}}});
 var vb=URL+'/storage/v1/object/public/emission/';
 var eps=(res[2]||[]).map(function(e){return {id:e.id,n:e.sort||e.id,slug:e.slug,t:e.title,sum:e.summary||'',cat:e.category,dur:e.duration_s,src:e.video_url||(e.video_path?vb+e.video_path.split('/').map(encodeURIComponent).join('/'):null),yt:e.youtube_id,st:e.status,at:e.published_at,views:e.views||0,likes:e.likes||0,look:e.look||{}}});
 return {pros:pros,people:people,episodes:eps,live:true};
}).catch(function(){return null});
var ready=Promise.race([load,new Promise(function(r){setTimeout(function(){r(null)},3500)})]);
function view(id){return fetch(URL+'/rest/v1/rpc/record_episode_view',{method:'POST',headers:H,body:JSON.stringify({p_episode:id}),keepalive:true}).catch(function(){})}
window.PuzzleDB={call:call,ready:ready,view:view,photo:photo};
})();
