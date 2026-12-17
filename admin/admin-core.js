/* Puzzle · Administration — noyau (connexion, accès aux données, composants) */
(function(){
'use strict';
var SB='https://pooxfwuyjnyvvuiumaud.supabase.co';
var KEY='eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBvb3hmd3V5am55dnZ1aXVtYXVkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTUwMDk0NjAsImV4cCI6MjExMDU4NTQ2MH0.A8B15ia8SGTXCb9AdQDAHOTjytHNvByMV4e3sa_2uik';
var SITE='https://puzzle-guinee.vercel.app';
var P=window.PZ={SB:SB,SITE:SITE};

/* ---------- utilitaires ---------- */
var $=P.$=function(s,r){return (r||document).querySelector(s)};
var $$=P.$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
var esc=P.esc=function(v){return v==null?'':String(v).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})};
P.norm=function(s){return String(s==null?'':s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'')};
P.fmtDate=function(d,withTime){if(!d)return '—';var x=new Date(d);if(isNaN(x))return esc(d);return x.toLocaleDateString('fr-FR',{day:'2-digit',month:'short',year:'numeric'})+(withTime?' · '+x.toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'}):'')};
P.ago=function(d){if(!d)return '—';var s=(Date.now()-new Date(d))/1000;if(s<60)return 'à l\'instant';if(s<3600)return 'il y a '+Math.floor(s/60)+' min';if(s<86400)return 'il y a '+Math.floor(s/3600)+' h';if(s<86400*30)return 'il y a '+Math.floor(s/86400)+' j';return P.fmtDate(d)};
P.phone=function(p){p=String(p||'').replace(/\D/g,'');return p?'+224 '+p.replace(/(\d{3})(\d{2})(\d{2})(\d{2})/,'$1 $2 $3 $4'):'—'};
P.pill=function(txt,c){return '<span class="pill '+(c||'n')+'">'+esc(txt)+'</span>'};
P.initials=function(n){n=String(n||'?').trim().split(/\s+/);return esc(((n[0]||'?')[0]+((n[1]||'')[0]||'')).toUpperCase())};

/* ---------- icônes ---------- */
var I=P.I={home:'M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z',users:'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21c0-4 3-6 7-6s7 2 7 6M16 3.5a4 4 0 0 1 0 7M18 15c2.5.5 4 2.5 4 6',tool:'M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.5-.5-.5-2.5z',heart:'M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z',brief:'M4 7h16v12H4zM9 7V5h6v2M4 12h16',cal:'M4 6h16v14H4zM4 10h16M9 3v4M15 3v4',chat:'M4 5h16v11H8l-4 4z',flag:'M5 21V4h11l-2 4 2 4H5',tv:'M3 6h18v12H3zM8 21h8M10.5 9.5v5l4-2.5z',doc:'M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h5',shield:'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z',list:'M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01',out:'M15 4h4v16h-4M10 8l-4 4 4 4M6 12h10',x:'M6 6l12 12M18 6L6 18',search:'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM20 20l-4-4',plus:'M12 5v14M5 12h14',refresh:'M20 11a8 8 0 0 0-14.9-3M4 4v4h4M4 13a8 8 0 0 0 14.9 3M20 20v-4h-4',download:'M12 4v11M7 10l5 5 5-5M5 20h14',check:'M5 12l5 5L20 7',edit:'M4 20h4L19 9l-4-4L4 16zM13 7l4 4',trash:'M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3',lock:'M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4',eye:'M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',ban:'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM5.6 5.6l12.8 12.8',mic:'M12 3a3 3 0 0 1 3 3v6a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3zM5 11a7 7 0 0 0 14 0M12 18v3',ext:'M14 4h6v6M20 4l-9 9M18 14v6H4V6h6',star:'M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.5 6.7 19.4l1.2-6L3.4 9.3l6-.7z',clock:'M12 7v5l3 2M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z',key:'M15 7a4 4 0 1 1-3.5 6L4 20.5V17h3v-3h3l1.5-1.5A4 4 0 0 1 15 7z',wallet:'M3 7h16a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM3 7l12-4v4M16 13h2',in:'M12 3v12M7 10l5 5 5-5M4 21h16',outm:'M12 21V9M7 14l5-5 5 5M4 3h16',swap:'M4 8h14l-4-4M20 16H6l4 4',print:'M7 9V3h10v6M7 17H4v-7h16v7h-3M7 14h10v7H7z',copy:'M9 9h11v11H9zM5 15H4V4h11v1',bank:'M3 10l9-6 9 6M5 10v8M9 10v8M15 10v8M19 10v8M3 21h18'};
var ic=P.ic=function(n,s,extra){s=s||18;return '<svg width="'+s+'" height="'+s+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"'+(extra||'')+'><path d="'+I[n]+'"/></svg>'};
var PZ='M20 20H40C40 10 60 10 60 20H80V40C90 40 90 60 80 60V80H60C60 70 40 70 40 80H20V60C30 60 30 40 20 40Z';
P.PZ=PZ;P.logo=function(s,c){return '<svg width="'+s+'" height="'+s+'" viewBox="10 0 80 90" aria-hidden="true"><path d="'+PZ+'" fill="'+(c||'#FDDE09')+'"/></svg>'};

/* ---------- avatars (identiques au site) ---------- */
var HAIR={short:'M33 49C32 31 68 31 67 49C63 40 57 37 50 37C43 37 37 40 33 49Z',scarf:'M29 58C26 26 74 26 71 58C69 45 62 38 50 38C38 38 31 45 29 58Z'};
var HAT={cap:'M33 45C33 27 67 27 67 45ZM48 41H78C78 46 74 47 70 47H48Z',helmet:'M30 47C30 22 70 22 70 47ZM27 45H73V50H27Z',knot:'M62 31a5 5 0 1 0 10 0a5 5 0 1 0-10 0Z'};
var BIB='M34 120V95H66V120ZM35 95L39 81H44L41 95ZM65 95L61 81H56L59 95Z',BEARD='M34 56C36 76 64 76 66 56C61 67 39 67 34 56Z';
var SKIN=[['#6B4329','#5A3721'],['#8A5A3B','#774B30'],['#4E3020','#40271A']];
P.av=function(l,fit){l=l||{};if(l.photo)return '<img src="'+esc(l.photo)+'" alt="" style="width:100%;height:100%;object-fit:cover;display:block">';var sk=SKIN[l.s||0]||SKIN[0],sc=l.head==='scarf',bg=l.bg||'#E1EEF7',shirt=l.shirt||'#0064A2';
 var hat=sc?HAT.knot:(l.head==='cap'?HAT.cap:(l.head==='helmet'?HAT.helmet:''));
 return '<svg viewBox="0 0 100 120" preserveAspectRatio="'+(fit==='meet'?'xMidYMax meet':'xMidYMin slice')+'" aria-hidden="true"><rect width="100" height="120" fill="'+esc(bg)+'"/><circle cx="50" cy="54" r="40" fill="#fff" fill-opacity=".22"/>'+
 '<path d="M10 120C10 90 28 80 50 80C72 80 90 90 90 120Z" fill="'+esc(shirt)+'"/>'+(l.bib?'<path d="'+BIB+'" fill="'+esc(l.bib)+'"/>':'')+
 '<rect x="43" y="66" width="14" height="18" rx="5" fill="'+sk[1]+'"/><circle cx="33" cy="54" r="4" fill="'+sk[1]+'"/><circle cx="67" cy="54" r="4" fill="'+sk[1]+'"/>'+
 '<ellipse cx="50" cy="52" rx="17" ry="20" fill="'+sk[0]+'"/>'+(l.beard?'<path d="'+BEARD+'" fill="#1E1A17"/>':'')+
 '<circle cx="44" cy="51" r="1.9" fill="#1E1A17"/><circle cx="56" cy="51" r="1.9" fill="#1E1A17"/><path d="M44 60Q50 65 56 60" fill="none" stroke="'+(l.beard?'#F5EDE6':'#1E1A17')+'" stroke-width="1.8" stroke-linecap="round"/>'+
 '<path d="'+(sc?HAIR.scarf:HAIR.short)+'" fill="'+esc(sc?(l.hc||'#048E1E'):'#1E1A17')+'"/>'+(hat?'<path d="'+hat+'" fill="'+esc(l.hc||'#FDDE09')+'"/>':'')+'</svg>'};

/* ---------- session ---------- */
var SKEY='pz-admin-session',S=null,refreshTimer=null,idleTimer=null,IDLE=30*60*1000;
function loadSession(){try{S=JSON.parse(sessionStorage.getItem(SKEY)||'null')}catch(e){S=null}}
function saveSession(s){S=s;try{if(s)sessionStorage.setItem(SKEY,JSON.stringify(s));else sessionStorage.removeItem(SKEY)}catch(e){}schedule()}
function schedule(){clearTimeout(refreshTimer);if(!S)return;var ms=Math.max(5000,(S.expires_at*1000)-Date.now()-90000);refreshTimer=setTimeout(function(){refresh().catch(function(){P.logout('Session expirée, reconnectez-vous.')})},ms)}
function authFetch(path,body,token){var h={'apikey':KEY,'Content-Type':'application/json'};if(token)h.Authorization='Bearer '+token;
 return fetch(SB+'/auth/v1/'+path,{method:'POST',headers:h,body:JSON.stringify(body||{})}).then(function(r){return r.text().then(function(t){var j={};try{j=t?JSON.parse(t):{}}catch(e){}if(!r.ok)throw new Error(authMsg(j));return j})})}
function authMsg(j){var m=(j.error_description||j.msg||j.message||j.error||'').toString(),c=(j.error_code||j.code||'').toString();
 if(/invalid login|invalid_credentials/i.test(m+c))return 'E-mail ou mot de passe incorrect.';
 if(/not confirmed/i.test(m+c))return 'Adresse e-mail pas encore confirmée : ouvrez le lien reçu par e-mail.';
 if(/already registered|already exists/i.test(m))return 'Ce compte existe déjà : utilisez « Se connecter ».';
 if(/password/i.test(m)&&/(characters|weak|short)/i.test(m))return 'Mot de passe trop faible : 10 caractères minimum, avec lettres et chiffres.';
 if(/rate limit|too many/i.test(m+c))return 'Trop de tentatives. Patientez quelques minutes.';
 return m||'Une erreur est survenue.'}
function withExpiry(j){if(!j.expires_at)j.expires_at=Math.floor(Date.now()/1000)+(j.expires_in||3600);return {access_token:j.access_token,refresh_token:j.refresh_token,expires_at:j.expires_at,email:(j.user&&j.user.email)||(S&&S.email)}}
P.signIn=function(email,pw){return authFetch('token?grant_type=password',{email:email,password:pw}).then(function(j){saveSession(withExpiry(j));return S})};
P.signUp=function(email,pw){return authFetch('signup?redirect_to='+encodeURIComponent(location.origin+'/'),{email:email,password:pw})};
/* Lien de connexion direct par e-mail (sans mot de passe) et réinitialisation */
P.magicLink=function(email){return authFetch('otp?redirect_to='+encodeURIComponent(location.origin+'/'),{email:email,create_user:false})};
P.recover=function(email){return authFetch('recover?redirect_to='+encodeURIComponent(location.origin+'/'),{email:email})};
P.setPassword=function(pw){if(!S)return Promise.reject(new Error('Session absente'));
 return fetch(SB+'/auth/v1/user',{method:'PUT',headers:{'apikey':KEY,'Authorization':'Bearer '+S.access_token,'Content-Type':'application/json'},body:JSON.stringify({password:pw})}).then(function(r){return r.text().then(function(t){var j={};try{j=t?JSON.parse(t):{}}catch(e){}if(!r.ok)throw new Error(authMsg(j));return j})})};
/* Retour d'un lien reçu par e-mail : la session arrive dans l'adresse (#access_token=…) */
P.fromLink=function(){var h=location.hash.replace(/^#/,'');if(!/(access_token|error_description)=/.test(h))return null;var q=new URLSearchParams(h);
 history.replaceState(null,'',location.pathname+location.search);
 if(q.get('error_description'))return {error:/expired|invalid/i.test(q.get('error_code')+q.get('error_description'))?'Ce lien a expiré ou a déjà servi. Demandez-en un nouveau.':q.get('error_description')};
 saveSession({access_token:q.get('access_token'),refresh_token:q.get('refresh_token'),expires_at:+q.get('expires_at')||Math.floor(Date.now()/1000)+(+q.get('expires_in')||3600),email:null});
 try{var p=JSON.parse(atob(q.get('access_token').split('.')[1].replace(/-/g,'+').replace(/_/g,'/')));S.email=p.email;saveSession(S)}catch(e){}
 return {type:q.get('type')||'magiclink'}};
function refresh(){if(!S||!S.refresh_token)return Promise.reject(new Error('no session'));return authFetch('token?grant_type=refresh_token',{refresh_token:S.refresh_token}).then(function(j){saveSession(withExpiry(j));return S})}
P.logout=function(msg){var t=S&&S.access_token;saveSession(null);P.role=null;if(t)authFetch('logout',{},t).catch(function(){});P.onLogout&&P.onLogout(msg)};
P.session=function(){return S};
function bumpIdle(){clearTimeout(idleTimer);if(S)idleTimer=setTimeout(function(){P.logout('Déconnexion automatique après 30 minutes d\'inactivité.')},IDLE)}
['click','keydown','mousemove'].forEach(function(e){document.addEventListener(e,bumpIdle,{passive:true})});

/* ---------- données (PostgREST) ---------- */
function api(path,opt,retried){opt=opt||{};if(!S)return Promise.reject(new Error('Non connecté'));
 var h={'apikey':KEY,'Authorization':'Bearer '+S.access_token,'Content-Type':'application/json'};if(opt.prefer)h.Prefer=opt.prefer;
 return fetch(SB+'/rest/v1/'+path,{method:opt.method||'GET',headers:h,body:opt.body!=null?JSON.stringify(opt.body):undefined}).then(function(r){
  if(r.status===401&&!retried)return refresh().then(function(){return api(path,opt,true)},function(){P.logout('Session expirée, reconnectez-vous.');throw new Error('Session expirée')});
  return r.text().then(function(t){var j=null;try{j=t?JSON.parse(t):null}catch(e){}if(!r.ok){var m=(j&&(j.message||j.hint))||('Erreur '+r.status);if(r.status===403||/permission|row-level/i.test(m))m='Action refusée : droits insuffisants.';throw new Error(m)}return j})})}
P.api=api;
P.list=function(table,query){return api(table+'?'+(query||'select=*'))};
/* Photos de profil : réduction dans le navigateur puis envoi dans le stockage « photos » */
P.shrink=function(file,max){return new Promise(function(ok,ko){if(!file||!/^image\//.test(file.type))return ko(new Error('Choisissez une image (JPEG, PNG…)'));
 var u=URL.createObjectURL(file),im=new Image();im.onload=function(){var k=Math.min(1,(max||800)/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);
  c.getContext('2d').drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);c.toBlob(function(b){b?ok(b):ko(new Error('Image illisible'))},'image/jpeg',.85)};im.onerror=function(){URL.revokeObjectURL(u);ko(new Error('Image illisible'))};im.src=u})};
P.uploadPhoto=function(blob,folder,retried){if(!S)return Promise.reject(new Error('Non connecté'));
 var path=folder+'/'+(window.crypto&&crypto.randomUUID?crypto.randomUUID():Date.now().toString(36)+Math.random().toString(36).slice(2))+'.jpg';
 return fetch(SB+'/storage/v1/object/photos/'+path,{method:'POST',headers:{'apikey':KEY,'Authorization':'Bearer '+S.access_token,'Content-Type':'image/jpeg'},body:blob}).then(function(r){
  if(r.status===401&&!retried)return refresh().then(function(){return P.uploadPhoto(blob,folder,true)});
  if(!r.ok)return r.text().then(function(t){throw new Error('Envoi de la photo impossible ('+r.status+')')});
  return SB+'/storage/v1/object/public/photos/'+path})};
P.insert=function(table,row){return api(table,{method:'POST',body:row,prefer:'return=representation'}).then(function(r){return r&&r[0]})};
P.update=function(table,filter,patch){return api(table+'?'+filter,{method:'PATCH',body:patch,prefer:'return=representation'}).then(function(r){if(!r||!r.length)throw new Error('Aucune ligne modifiée (droits insuffisants ?)');return r[0]})};
P.remove=function(table,filter){return api(table+'?'+filter,{method:'DELETE',prefer:'return=representation'}).then(function(r){if(!r||!r.length)throw new Error('Rien n\'a été supprimé (droits insuffisants ?)');return r})};
P.rpc=function(fn,args){return api('rpc/'+fn,{method:'POST',body:args||{}})};
P.eq=function(k,v){return k+'=eq.'+encodeURIComponent(v)};

/* ---------- interface : messages, confirmation, panneau ---------- */
P.toast=function(msg,err){var t=document.createElement('div');t.className='toast'+(err?' err':'');t.innerHTML=ic(err?'x':'check',16)+'<span>'+esc(msg)+'</span>';$('#toasts').appendChild(t);setTimeout(function(){t.classList.add('out');setTimeout(function(){t.remove()},300)},err?5000:2800)};
P.fail=function(e){P.toast(e&&e.message?e.message:String(e),true)};
P.confirm=function(o){return new Promise(function(res){var ov=document.createElement('div');ov.className='ov';ov.style.zIndex=69;var d=document.createElement('div');d.className='dlg';d.setAttribute('role','alertdialog');
 d.innerHTML='<h3>'+esc(o.title||'Confirmer')+'</h3>'+(o.text?'<p class="muted" style="line-height:1.5">'+o.text+'</p>':'')+
 (o.reason?'<label class="fld">'+esc(o.reason)+'<textarea class="inp" id="dlgr" maxlength="300" style="height:70px"></textarea></label>':'')+
 (o.typed?'<label class="fld">Pour confirmer, tapez <b style="color:var(--r)">'+esc(o.typed)+'</b><input class="inp" id="dlgt" autocomplete="off"></label>':'')+
 '<div class="row"><button class="btn btn-o" data-x="0">Annuler</button><button class="btn '+(o.danger?'btn-r':'btn-p')+'" data-x="1"'+(o.typed?' disabled':'')+'>'+esc(o.ok||'Confirmer')+'</button></div>';
 document.body.appendChild(ov);document.body.appendChild(d);var okb=d.querySelector('[data-x="1"]'),ti=d.querySelector('#dlgt');
 if(ti){ti.addEventListener('input',function(){okb.disabled=ti.value.trim()!==o.typed});setTimeout(function(){ti.focus()},50)}else setTimeout(function(){okb.focus()},50);
 function close(v){var r=d.querySelector('#dlgr');ov.remove();d.remove();document.removeEventListener('keydown',kd);res(v?(o.reason?{reason:(r&&r.value.trim())||null}:true):false)}
 function kd(e){if(e.key==='Escape')close(false)}document.addEventListener('keydown',kd);
 ov.addEventListener('click',function(){close(false)});d.addEventListener('click',function(e){var b=e.target.closest('[data-x]');if(b&&!b.disabled)close(b.getAttribute('data-x')==='1')})})};
var drawerEl=null;
P.drawer=function(title,body,foot,wide){P.closeDrawer();var ov=document.createElement('div');ov.className='ov';ov.id='dov';var d=document.createElement('aside');d.className='drawer'+(wide?' wide':'');d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');
 d.innerHTML='<div class="dh"><h2>'+title+'</h2><button class="x" data-close aria-label="Fermer">'+ic('x',18)+'</button></div><div class="db">'+body+'</div>'+(foot?'<div class="df">'+foot+'</div>':'');
 document.body.appendChild(ov);document.body.appendChild(d);drawerEl=d;ov.addEventListener('click',P.closeDrawer);d.querySelector('[data-close]').addEventListener('click',P.closeDrawer);
 setTimeout(function(){var f=d.querySelector('.db input:not([type=hidden]),.db select,.db textarea');if(f)f.focus()},80);return d};
P.closeDrawer=function(){var o=$('#dov');if(o)o.remove();if(drawerEl){drawerEl.remove();drawerEl=null}};
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&drawerEl&&!$('.dlg'))P.closeDrawer()});
P.kv=function(rows){return '<div class="kv">'+rows.map(function(r){return '<div>'+esc(r[0])+'</div><div>'+(r[1]==null||r[1]===''?'<span class="muted">—</span>':r[1])+'</div>'}).join('')+'</div>'};

/* ---------- formulaires ---------- */
P.formHtml=function(fields,v){v=v||{};return '<div class="form">'+fields.map(function(f){var val=v[f.k],id='f_'+f.k,req=f.req?' required':'',cls=f.full?' full':'',lab=esc(f.label)+(f.req?' *':'');
 if(f.type==='section')return '<div class="full sec" style="margin-top:6px"><h3>'+esc(f.label)+'</h3></div>';
 if(f.type==='bool')return '<label class="chk'+cls+'" style="align-self:end;height:40px"><input type="checkbox" name="'+f.k+'"'+(val?' checked':'')+'> '+esc(f.label)+'</label>';
 var inp;
 if(f.type==='textarea')inp='<textarea class="inp" id="'+id+'" name="'+f.k+'"'+req+(f.max?' maxlength="'+f.max+'"':'')+'>'+esc(val)+'</textarea>';
 else if(f.type==='select')inp='<select class="inp" id="'+id+'" name="'+f.k+'"'+req+'>'+(f.req?'':'<option value="">—</option>')+f.options.map(function(o){o=Array.isArray(o)?o:[o,o];return '<option value="'+esc(o[0])+'"'+(String(val)===String(o[0])?' selected':'')+'>'+esc(o[1])+'</option>'}).join('')+'</select>';
 else if(f.type==='tags')inp='<input class="inp" id="'+id+'" name="'+f.k+'" value="'+esc((val||[]).join(', '))+'" placeholder="Séparez par des virgules">';
 else if(f.type==='datetime'){var dv=val?new Date(val):null;inp='<input class="inp" type="datetime-local" id="'+id+'" name="'+f.k+'" value="'+(dv&&!isNaN(dv)?new Date(dv-dv.getTimezoneOffset()*60000).toISOString().slice(0,16):'')+'">'}
 else inp='<input class="inp" id="'+id+'" name="'+f.k+'" type="'+(f.type||'text')+'" value="'+esc(val==null?(f.type==='color'?(f.def||'#0064A2'):''):val)+'"'+req+(f.min!=null?' min="'+f.min+'"':'')+(f.max!=null?' max="'+f.max+'"':'')+(f.step?' step="'+f.step+'"':'')+(f.pattern?' pattern="'+f.pattern+'"':'')+(f.ph?' placeholder="'+esc(f.ph)+'"':'')+'>';
 return '<label class="fld'+cls+'" for="'+id+'">'+lab+inp+(f.help?'<small>'+esc(f.help)+'</small>':'')+'</label>'}).join('')+'</div>'};
P.readForm=function(root,fields){var o={},bad=null;fields.forEach(function(f){if(f.type==='section')return;var el=root.querySelector('[name="'+f.k+'"]');if(!el)return;var v;
 if(f.type==='bool')v=el.checked;
 else if(f.type==='number'){v=el.value.trim()===''?null:Number(el.value);if(v!=null&&isNaN(v))bad=bad||f.label}
 else if(f.type==='tags')v=el.value.split(',').map(function(s){return s.trim()}).filter(Boolean);
 else if(f.type==='datetime')v=el.value?new Date(el.value).toISOString():null;
 else{v=el.value.trim();if(v===''&&f.type!=='color')v=null}
 if(f.req&&(v==null||v===''))bad=bad||f.label;
 if(!bad&&el.checkValidity&&!el.checkValidity())bad=f.label;
 o[f.k]=v});if(bad)throw new Error('Champ à vérifier : '+bad);return o};

/* ---------- tableau générique ---------- */
P.table=function(el,cfg){var st={q:'',f:{},sort:cfg.sort||null,dir:cfg.dir||-1,page:0},rows=[],size=cfg.pageSize||25;
 (cfg.filters||[]).forEach(function(f){st.f[f.k]=f.def||''});
 el.innerHTML='<div class="card"><div class="card-b tools">'+
  '<label class="search">'+ic('search',16)+'<span class="sr">Rechercher</span><input data-q placeholder="'+esc(cfg.ph||'Rechercher…')+'"></label>'+
  (cfg.filters||[]).map(function(f){return '<select class="inp" data-f="'+f.k+'" aria-label="'+esc(f.label)+'"><option value="">'+esc(f.label)+' : tous</option>'+f.options.map(function(o){return '<option value="'+esc(o[0])+'"'+(st.f[f.k]===o[0]?' selected':'')+'>'+esc(o[1])+'</option>'}).join('')+'</select>'}).join('')+
  '<span class="sp"></span><span data-total style="font-weight:800"></span><span class="muted" data-count></span>'+(cfg.csv?'<button class="btn btn-o" data-csv>'+ic('download',15)+' Export CSV</button>':'')+(cfg.tools||'')+
  '</div><div class="tbl-wrap"><table class="tbl"><thead><tr>'+cfg.cols.map(function(c,i){return '<th data-i="'+i+'" class="'+(c.nosort?'nosort':'')+'"'+(c.w?' style="width:'+c.w+'"':'')+'>'+esc(c.label)+'<span class="ar"></span></th>'}).join('')+(cfg.actions?'<th class="nosort"></th>':'')+'</tr></thead><tbody></tbody></table></div><div class="pager"></div></div>';
 var tb=el.querySelector('tbody'),pg=el.querySelector('.pager');
 function view(){var q=P.norm(st.q);var l=rows.filter(function(r){if(q&&P.norm(cfg.search?cfg.search(r):JSON.stringify(r)).indexOf(q)<0)return false;
  return (cfg.filters||[]).every(function(f){var v=st.f[f.k];return !v||f.test(r,v)})});
  if(st.sort!=null){var c=cfg.cols[st.sort],fn=c.sort||function(r){return r[c.k]};l.sort(function(a,b){var x=fn(a),y=fn(b);if(x==null)x='';if(y==null)y='';return (typeof x==='number'&&typeof y==='number'?x-y:String(x).localeCompare(String(y),'fr',{numeric:true}))*st.dir})}
  return l}
 function draw(){var l=view(),pages=Math.max(1,Math.ceil(l.length/size));if(st.page>=pages)st.page=pages-1;var part=l.slice(st.page*size,st.page*size+size);
  el.querySelector('[data-count]').textContent=l.length+' / '+rows.length;if(cfg.total)el.querySelector('[data-total]').innerHTML=cfg.total(l);
  $$('th',el).forEach(function(th){var i=+th.getAttribute('data-i');var a=th.querySelector('.ar');if(a)a.textContent=st.sort===i?(st.dir>0?'▲':'▼'):''});
  tb.innerHTML=part.length?part.map(function(r,i){return '<tr'+(cfg.onRow?' class="click" data-r="'+(st.page*size+i)+'"':'')+'>'+cfg.cols.map(function(c){return '<td>'+(c.render?c.render(r):esc(r[c.k]))+'</td>'}).join('')+(cfg.actions?'<td><div class="acts">'+cfg.actions(r)+'</div></td>':'')+'</tr>'}).join(''):'<tr><td colspan="'+(cfg.cols.length+(cfg.actions?1:0))+'"><div class="empty">'+esc(cfg.empty||'Aucun élément.')+'</div></td></tr>';
  tb._list=l;
  pg.innerHTML='<span>Page '+(st.page+1)+' sur '+pages+'</span><div><button class="btn btn-o btn-sm" data-pg="-1"'+(st.page?'':' disabled')+'>Précédent</button><button class="btn btn-o btn-sm" data-pg="1"'+(st.page<pages-1?'':' disabled')+'>Suivant</button></div>'}
 el.querySelector('[data-q]').addEventListener('input',function(e){st.q=e.target.value;st.page=0;draw()});
 $$('[data-f]',el).forEach(function(s){s.addEventListener('change',function(){st.f[s.getAttribute('data-f')]=s.value;st.page=0;draw()})});
 el.querySelector('thead').addEventListener('click',function(e){var th=e.target.closest('th[data-i]');if(!th||th.classList.contains('nosort'))return;var i=+th.getAttribute('data-i');if(st.sort===i)st.dir*=-1;else{st.sort=i;st.dir=1}draw()});
 pg.addEventListener('click',function(e){var b=e.target.closest('[data-pg]');if(b&&!b.disabled){st.page+=+b.getAttribute('data-pg');draw()}});
 tb.addEventListener('click',function(e){if(e.target.closest('button,a,input,select'))return;var tr=e.target.closest('tr[data-r]');if(tr&&cfg.onRow)cfg.onRow(tb._list[+tr.getAttribute('data-r')])});
 var cb=el.querySelector('[data-csv]');if(cb)cb.addEventListener('click',function(){P.csv(cfg.csv.name,cfg.csv.cols,view())});
 return {set:function(r){rows=r||[];draw()},rows:function(){return rows}}};

P.csv=function(name,cols,rows){function cell(v){v=v==null?'':Array.isArray(v)?v.join(' | '):typeof v==='object'?JSON.stringify(v):String(v);if(/^[=+\-@]/.test(v))v="'"+v;return '"'+v.replace(/"/g,'""')+'"'}
 var lines=[cols.map(function(c){return cell(c[0])}).join(';')].concat(rows.map(function(r){return cols.map(function(c){return cell(c[1](r))}).join(';')}));
 var blob=new Blob(['﻿'+lines.join('\r\n')],{type:'text/csv;charset=utf-8'}),a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name+'-'+new Date().toISOString().slice(0,10)+'.csv';document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},500);P.toast(rows.length+' lignes exportées')};

/* ---------- graphiques (SVG) ---------- */
P.barChart=function(data,series,h){h=h||200;var W=760,pad={l:34,r:8,t:10,b:26},n=data.length||1,max=1;
 data.forEach(function(d){var s=0;series.forEach(function(se){s+=+d[se.k]||0});if(s>max)max=s});
 var step=Math.ceil(max/4)||1;max=step*4;var bw=(W-pad.l-pad.r)/n,ih=h-pad.t-pad.b;
 var g='';for(var i=0;i<=4;i++){var y=pad.t+ih-(ih*i/4);g+='<line x1="'+pad.l+'" x2="'+(W-pad.r)+'" y1="'+y+'" y2="'+y+'" stroke="#EEF2F5"/><text x="'+(pad.l-6)+'" y="'+(y+4)+'" text-anchor="end" font-size="10" fill="#8A97A0">'+(step*i)+'</text>'}
 var b='';data.forEach(function(d,i){var x=pad.l+i*bw+bw*.18,w=bw*.64,acc=0;series.forEach(function(se){var v=+d[se.k]||0;if(!v)return;var hh=ih*v/max;b+='<rect x="'+x.toFixed(1)+'" y="'+(pad.t+ih-acc-hh).toFixed(1)+'" width="'+w.toFixed(1)+'" height="'+hh.toFixed(1)+'" rx="2" fill="'+se.c+'"><title>'+esc(P.fmtDate(d.d))+' · '+esc(se.label)+' : '+v+'</title></rect>';acc+=hh});
  if(i%5===0||i===n-1)b+='<text x="'+(x+w/2).toFixed(1)+'" y="'+(h-8)+'" text-anchor="middle" font-size="10" fill="#8A97A0">'+new Date(d.d).toLocaleDateString('fr-FR',{day:'2-digit',month:'2-digit'})+'</text>'});
 return '<svg viewBox="0 0 '+W+' '+h+'" role="img" aria-label="Graphique">'+g+b+'</svg>'};
P.hbars=function(items,color){var max=Math.max.apply(null,items.map(function(i){return i.n}).concat([1]));return items.length?'<div class="bars">'+items.map(function(i){return '<div class="bar"><span class="ell" title="'+esc(i.c)+'">'+esc(i.c)+'</span><span class="t"><i style="width:'+(i.n/max*100)+'%;background:'+(color||'var(--b)')+'"></i></span><b>'+i.n+'</b></div>'}).join('')+'</div>':'<p class="muted">Pas encore de données.</p>'};

loadSession();schedule();bumpIdle();
})();

/* Bouton « afficher / masquer » sur chaque champ de mot de passe */
(function(){
var EYE='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>';
var EYE_OFF='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17.9 17.9A10.4 10.4 0 0 1 12 19C5.5 19 2 12 2 12a18 18 0 0 1 5.1-5.9M9.9 5.2A9.7 9.7 0 0 1 12 5c6.5 0 10 7 10 7a18 18 0 0 1-2.2 3.2M14.1 14.1a3 3 0 1 1-4.2-4.2M2 2l20 20"/></svg>';
function add(inp){if(inp.dataset.pwEye)return;inp.dataset.pwEye='1';
 var w=document.createElement('span');w.className='pw-wrap';inp.parentNode.insertBefore(w,inp);w.appendChild(inp);
 var b=document.createElement('button');b.type='button';b.className='pw-eye';b.innerHTML=EYE;b.setAttribute('aria-label','Afficher le mot de passe');b.title='Afficher le mot de passe';
 b.addEventListener('mousedown',function(e){e.preventDefault()});
 b.addEventListener('click',function(){var show=inp.type==='password';inp.type=show?'text':'password';b.innerHTML=show?EYE_OFF:EYE;
  var l=show?'Masquer le mot de passe':'Afficher le mot de passe';b.setAttribute('aria-label',l);b.title=l;inp.focus()});
 w.appendChild(b)}
function scan(root){(root.querySelectorAll?root:document).querySelectorAll('input[type=password]').forEach(add)}
function start(){scan(document);new MutationObserver(function(m){m.forEach(function(r){r.addedNodes.forEach(function(n){if(n.nodeType!==1)return;if(n.matches&&n.matches('input[type=password]'))add(n);else scan(n)})})}).observe(document.body,{childList:true,subtree:true})}
if(document.body)start();else document.addEventListener('DOMContentLoaded',start);
})();
