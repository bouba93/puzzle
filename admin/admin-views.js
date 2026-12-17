/* Puzzle · Administration — écrans */
(function(){
'use strict';
var P=window.PZ,$=P.$,$$=P.$$,esc=P.esc,ic=P.ic,pill=P.pill,fd=P.fmtDate;
var QUARTIERS=['Kaloum','Dixinn','Matam','Ratoma','Matoto','Coyah','Dubréka','Autre ville'];
var CATS=[];
var stats=null,statsAt=0;
var ROLE_L={super_admin:'Super admin',admin:'Admin',moderateur:'Modérateur'};
function canSensitive(){return P.role==='super_admin'||P.role==='admin'}
function isSuper(){return P.role==='super_admin'}

/* ================= CONNEXION ================= */
function renderLogin(msg,tab){
 tab=tab||'in';
 $('#app').innerHTML='<div class="login"><section class="login-l"><svg class="bgp" width="520" height="520" viewBox="0 0 100 100" aria-hidden="true"><path d="'+P.PZ+'" fill="#fff"/></svg>'+
 '<div class="brand">'+P.logo(30)+'Puzzle <small>ADMIN</small></div><div><h1>Pilotez toute la plateforme depuis un seul endroit.</h1><p>Membres, prestataires, rencontres, besoins, réservations, messages, signalements, émission et conformité : tout est ici, avec un journal de chaque action.</p></div>'+
 '<p style="font-size:12px;color:#6E808D">Accès réservé à l\'équipe Puzzle. Toute connexion est enregistrée.</p></section>'+
 '<section class="login-r"><div class="login-c"><div class="tabs" role="tablist"><button role="tab" class="'+(tab==='in'?'on':'')+'" data-tab="in">Se connecter</button><button role="tab" class="'+(tab==='up'?'on':'')+'" data-tab="up">Activer mon accès</button></div>'+
 (msg?'<div class="note '+(msg.c||'y')+'">'+ic(msg.c==='g'?'check':'lock',16)+'<span>'+esc(msg.t)+'</span></div>':'')+
 (tab==='in'?
  '<h2>Connexion</h2><form id="lf" class="sec" novalidate><label class="fld">Adresse e-mail<input class="inp" type="email" name="email" autocomplete="username" required></label><label class="fld">Mot de passe<input class="inp" type="password" name="pw" autocomplete="current-password" required></label><span class="err" id="lerr" role="alert"></span><button class="btn btn-p btn-w" style="height:44px">Se connecter</button></form>'+
  '<div class="sep">ou</div><button class="btn btn-o btn-w" style="height:44px" data-magic>'+ic('chat',16)+' Recevoir un lien de connexion par e-mail</button><button class="linkbtn" data-forgot>Mot de passe oublié ?</button>'
 :'<h2>Activer mon accès</h2><p class="muted" style="line-height:1.5;font-size:13px">Première connexion ? Choisissez votre mot de passe avec l\'adresse e-mail déclarée comme administrateur. Vous recevrez un e-mail de confirmation à ouvrir avant de vous connecter.</p>'+
  '<form id="uf" class="sec" novalidate><label class="fld">Adresse e-mail<input class="inp" type="email" name="email" autocomplete="username" required></label><label class="fld">Mot de passe<input class="inp" type="password" name="pw" autocomplete="new-password" minlength="10" required><small>10 caractères minimum, avec au moins une lettre et un chiffre.</small></label><label class="fld">Confirmer le mot de passe<input class="inp" type="password" name="pw2" autocomplete="new-password" required></label><span class="err" id="uerr" role="alert"></span><button class="btn btn-p btn-w" style="height:44px">Créer mon accès</button></form>')+
 '</div></section></div>';
 $$('[data-tab]').forEach(function(b){b.addEventListener('click',function(){renderLogin(null,b.getAttribute('data-tab'))})});
 function mailOf(){var e=($('#lf [name=email]')||{}).value;e=(e||'').trim().toLowerCase();if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e)){$('#lerr').textContent='Saisissez d\'abord votre adresse e-mail ci-dessus.';$('#lf [name=email]').focus();return null}return e}
 var mg=$('[data-magic]');if(mg)mg.addEventListener('click',function(){var e=mailOf();if(!e)return;mg.disabled=true;
  P.magicLink(e).then(function(){renderLogin({t:'Si cette adresse a un accès administrateur, un lien de connexion vient d\'y être envoyé. Ouvrez-le sur cet appareil : il vous connecte directement.',c:'g'},'in')},function(x){mg.disabled=false;$('#lerr').textContent=x.message})});
 var fg=$('[data-forgot]');if(fg)fg.addEventListener('click',function(){var e=mailOf();if(!e)return;fg.disabled=true;
  P.recover(e).then(function(){renderLogin({t:'Un e-mail pour choisir un nouveau mot de passe a été envoyé à '+e+'. Ouvrez le lien sur cet appareil.',c:'g'},'in')},function(x){fg.disabled=false;$('#lerr').textContent=x.message})});
 var lf=$('#lf');if(lf)lf.addEventListener('submit',function(e){e.preventDefault();var em=lf.email.value.trim().toLowerCase(),pw=lf.pw.value,er=$('#lerr'),bt=lf.querySelector('button');
  if(!em||!pw){er.textContent='Renseignez votre e-mail et votre mot de passe.';return}bt.disabled=true;bt.innerHTML='<span class="spin"></span>';er.textContent='';
  P.signIn(em,pw).then(function(){return P.rpc('admin_role')}).then(function(r){if(!r){P.logout();renderLogin({t:'Ce compte n\'a pas les droits d\'administration.',c:'r'});return}P.role=r;start()})
  .catch(function(x){er.textContent=x.message;bt.disabled=false;bt.textContent='Se connecter'})});
 var uf=$('#uf');if(uf)uf.addEventListener('submit',function(e){e.preventDefault();var em=uf.email.value.trim().toLowerCase(),pw=uf.pw.value,er=$('#uerr'),bt=uf.querySelector('button');
  if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em)){er.textContent='Adresse e-mail invalide.';return}
  if(pw.length<10||!/[A-Za-z]/.test(pw)||!/\d/.test(pw)){er.textContent='Mot de passe : 10 caractères minimum, avec lettres et chiffres.';return}
  if(pw!==uf.pw2.value){er.textContent='Les deux mots de passe ne correspondent pas.';return}
  bt.disabled=true;bt.innerHTML='<span class="spin"></span>';er.textContent='';
  P.signUp(em,pw).then(function(j){if(j&&j.access_token){renderLogin({t:'Accès créé. Connectez-vous.',c:'g'},'in');return}
   renderLogin({t:'C\'est presque fini : ouvrez l\'e-mail de confirmation envoyé à '+em+', cliquez sur le lien, puis revenez vous connecter ici.',c:'g'},'in')})
  .catch(function(x){er.textContent=x.message;bt.disabled=false;bt.textContent='Créer mon accès'})});
 setTimeout(function(){var f=$('.login-c input');if(f)f.focus()},50);
}
P.onLogout=function(msg){P.closeDrawer();renderLogin(msg?{t:msg,c:'y'}:null)};

/* ================= STRUCTURE ================= */
var NAV=[
 ['PILOTAGE'],['','Vue d\'ensemble','home'],
 ['UTILISATEURS'],['membres','Membres','users'],['prestataires','Prestataires','tool'],['rencontres','Rencontres','heart'],
 ['ACTIVITÉ'],['besoins','Besoins','brief','needs_open'],['reservations','Réservations','cal','bookings_pending'],['messages','Messages','chat'],['signalements','Signalements','flag','reports_open'],
 ['FINANCES','fin'],['tresorerie','Trésorerie','wallet',null,'fin'],['factures','Factures','doc',null,'fin'],['encaissements','Encaissements','in',null,'fin'],['paiements','Paiements','outm',null,'fin'],
 ['CONTENU'],['emission','Émission','tv','suggestions_new'],['avis','Avis clients','star'],
 ['CONFORMITÉ'],['cgv','CGV','doc'],['journal','Journal des actions','list'],['admins','Administrateurs','key']
];
var TITLES={'':['Vue d\'ensemble','La plateforme en un coup d\'œil'],membres:['Membres','Comptes, vérification et suspension'],prestataires:['Prestataires','Profils affichés dans « Talents & services »'],rencontres:['Rencontres','Profils de l\'espace Rencontres'],besoins:['Besoins','Demandes publiées par les membres'],reservations:['Réservations','Demandes de rendez-vous avec les prestataires'],messages:['Messages','Conversations entre membres et contacts'],signalements:['Signalements','Profils signalés par les membres'],emission:['Émission','Épisodes et propositions de sujets'],avis:['Avis clients','Modération des avis sur les prestataires'],cgv:['Conditions générales','Suivi des acceptations'],tresorerie:['Trésorerie','Soldes, flux et virements entre comptes'],factures:['Factures','Facturation clients et suivi des paiements'],encaissements:['Encaissements','Argent reçu par Puzzle'],paiements:['Paiements','Dépenses et règlements fournisseurs'],journal:['Journal des actions','Toutes les modifications faites par les admins'],admins:['Administrateurs','Comptes et rôles de l\'équipe']};
function shell(){var s=P.session()||{};
 $('#app').innerHTML='<div class="shell"><aside class="side"><div class="brand">'+P.logo(26)+'Puzzle <small>ADMIN</small></div><nav class="nav" aria-label="Menu admin">'+
 NAV.filter(function(n){return (n[4]!=='fin'&&n[1]!=='fin')||canSensitive()}).map(function(n){if(n.length===1||n[1]==='fin')return '<div class="grp">'+n[0]+'</div>';return '<a href="#/'+n[0]+'" data-nav="'+n[0]+'">'+ic(n[2],17)+'<span>'+n[1]+'</span>'+(n[3]?'<span class="cnt" data-cnt="'+n[3]+'"></span>':'')+'</a>'}).join('')+
 '</nav><div class="me"><span class="av">'+P.initials(s.email)+'</span><div style="min-width:0"><b title="'+esc(s.email)+'">'+esc(s.email)+'</b><span>'+esc(ROLE_L[P.role]||P.role)+'</span></div><button data-logout aria-label="Se déconnecter" title="Se déconnecter">'+ic('out',17)+'</button></div></aside>'+
 '<div class="main"><header class="top"><button class="btn btn-o menu-btn" data-menu aria-label="Ouvrir le menu">'+ic('list',17)+'</button><div><h1 id="ttl"></h1><div class="sub" id="sub"></div></div><span class="sp"></span><a class="btn btn-o" href="'+P.SITE+'" target="_blank" rel="noopener">'+ic('ext',15)+'<span class="lbl">Voir le site</span></a><button class="btn btn-o" data-refresh>'+ic('refresh',15)+'<span class="lbl">Actualiser</span></button></header><main class="wrap" id="view"></main></div></div>';
 $('[data-logout]').addEventListener('click',function(){P.logout('Vous êtes déconnecté.')});
 $('[data-refresh]').addEventListener('click',function(){statsAt=0;route()});
 $('[data-menu]').addEventListener('click',function(e){e.stopPropagation();$('.side').classList.toggle('open')});
 document.addEventListener('click',function(e){var sd=$('.side');if(sd&&sd.classList.contains('open')&&(e.target.closest('.nav a')||!e.target.closest('.side')))sd.classList.remove('open')});
}
function loadStats(force){if(!force&&stats&&Date.now()-statsAt<30000)return Promise.resolve(stats);return P.rpc('admin_stats').then(function(s){stats=s;statsAt=Date.now();badges();return s})}
function badges(){if(!stats)return;$$('[data-cnt]').forEach(function(b){var v=stats[b.getAttribute('data-cnt')];b.textContent=v?v:''})}
function loadCats(){return CATS.length?Promise.resolve(CATS):P.list('categories','select=name,sort_order&order=sort_order').then(function(r){CATS=(r||[]).map(function(c){return c.name});return CATS})}
var V={};
var FIN=['tresorerie','factures','encaissements','paiements'];
function route(){var h=location.hash.replace(/^#\/?/,'').split('/'),name=h[0]||'';if(!V[name]||(FIN.indexOf(name)>-1&&!canSensitive()))name='';
 if(!$('.shell'))shell();
 $$('[data-nav]').forEach(function(a){a.classList.toggle('on',a.getAttribute('data-nav')===name)});
 var t=TITLES[name]||['',''];$('#ttl').textContent=t[0];$('#sub').textContent=t[1];document.title=t[0]+' · Puzzle Admin';
 var old=$('#view'),v=old.cloneNode(false);old.replaceWith(v);v.innerHTML='<div class="loading"><span class="spin"></span> Chargement…</div>';P.closeDrawer();
 loadStats().catch(function(){});
 Promise.resolve().then(function(){return V[name](v,h[1])}).catch(function(e){v.innerHTML='<div class="note r">'+ic('x',16)+'<span>'+esc(e.message||e)+'</span></div>'})}
window.addEventListener('hashchange',function(){if(P.session()&&P.role)route()});
function start(){shell();route()}

/* ================= VUE D'ENSEMBLE ================= */
V['']=function(v){return Promise.all([loadStats(true),P.list('admin_audit','select=at,actor_email,action,table_name,row_pk&order=at.desc&limit=8')]).then(function(res){var s=res[0],au=res[1]||[];
 function kpi(label,val,sub,icon,c,href,alert){return '<a class="card kpi'+(alert&&val?' alert':'')+'" href="'+(href||'#/')+'"><span class="ki" style="background:'+c[0]+';color:'+c[1]+'">'+ic(icon,17)+'</span><small>'+label+'</small><b>'+val+'</b><span>'+sub+'</span></a>'}
 var B=['#E1EEF7','#004C7C'],Yc=['#FFF7C2','#6B5900'],Gc=['#E2F3E5','#03701A'],R=['#FCE8E6','#B3261E'];
 v.innerHTML='<div class="kpis">'+
  kpi('Membres',s.members,s.members_7d+' nouveaux cette semaine','users',B,'#/membres')+
  kpi('Actifs (7 jours)',s.active_7d,'membres venus sur Puzzle','eye',Gc,'#/membres')+
  kpi('Prestataires en ligne',s.providers,s.providers_total+' au total','tool',Yc,'#/prestataires')+
  kpi('Profils Rencontres',s.dating,'profils actifs','heart',Gc,'#/rencontres')+
  kpi('Besoins ouverts',s.needs_open,s.needs_total+' publiés au total','brief',B,'#/besoins')+
  kpi('Réservations en attente',s.bookings_pending,s.bookings_total+' au total','cal',Yc,'#/reservations',1)+
  kpi('Signalements à traiter',s.reports_open,'à examiner sous 24 h','flag',R,'#/signalements',1)+
  kpi('Messages (7 jours)',s.messages_7d,s.conversations+' conversations','chat',B,'#/messages')+
  kpi('CGV acceptées',s.terms_ok,'membres ayant accepté','doc',Gc,'#/cgv')+
  kpi('Membres suspendus',s.members_suspended,s.members_verified+' vérifiés','ban',R,'#/membres')+
  kpi('Vues de l\'émission',s.episode_views,s.suggestions_new+' propositions nouvelles','tv',Yc,'#/emission',0)+
 '</div>'+
 '<div class="g2"><section class="card"><div class="card-h"><h2>Inscriptions · 30 derniers jours</h2><span class="legend"><span><i style="background:#0064A2"></i>Nouveaux membres</span></span></div><div class="card-b chart">'+P.barChart(s.signups_30d||[],[{k:'n',label:'Inscriptions',c:'#0064A2'}])+'</div></section>'+
 '<section class="card"><div class="card-h"><h2>À traiter</h2></div><div class="todo" style="margin-top:12px">'+
  [['Signalements',s.reports_open,'#/signalements','flag',R,'Profils signalés par les membres'],['Réservations en attente',s.bookings_pending,'#/reservations','cal',Yc,'À confirmer ou annuler'],['Besoins ouverts',s.needs_open,'#/besoins','brief',B,'Demandes sans solution'],['Propositions émission',s.suggestions_new,'#/emission','mic',Gc,'Sujets et candidatures']].map(function(t){return '<a href="'+t[2]+'"><span class="ti" style="background:'+t[4][0]+';color:'+t[4][1]+'">'+ic(t[3],16)+'</span><span><b>'+t[0]+'</b><span>'+t[5]+'</span></span><span class="n" style="color:'+(t[1]?t[4][1]:'#C9D6E0')+'">'+t[1]+'</span></a>'}).join('')+
 '</div></section></div>'+
 '<section class="card"><div class="card-h"><h2>Activité · 30 derniers jours</h2><span class="legend"><span><i style="background:#0064A2"></i>Messages</span><span><i style="background:#FDDE09"></i>Besoins</span><span><i style="background:#048E1E"></i>Réservations</span></span></div><div class="card-b chart">'+P.barChart(s.activity_30d||[],[{k:'msg',label:'Messages',c:'#0064A2'},{k:'need',label:'Besoins',c:'#FDDE09'},{k:'book',label:'Réservations',c:'#048E1E'}],180)+'</div></section>'+
 '<div class="g3"><section class="card"><div class="card-h"><h2>Membres par commune</h2></div><div class="card-b">'+P.hbars((s.by_commune||[]).slice(0,8))+'</div></section>'+
 '<section class="card"><div class="card-h"><h2>Besoins par catégorie</h2></div><div class="card-b">'+P.hbars((s.by_category||[]).slice(0,8),'#048E1E')+'</div></section>'+
 '<section class="card"><div class="card-h"><h2>Dernières actions admin</h2><a href="#/journal" style="font-weight:700;font-size:13px">Tout voir</a></div><div class="todo" style="margin-top:12px">'+(au.length?au.map(function(a){return '<a href="#/journal"><span class="ti" style="background:#EEF2F5;color:#46525B">'+ic(a.action==='delete'?'trash':a.action==='insert'?'plus':'edit',15)+'</span><span style="min-width:0"><b class="ell" style="max-width:220px">'+esc(ACT_L[a.action]||a.action)+' · '+esc(TBL_L[a.table_name]||a.table_name)+'</b><span>'+esc(a.actor_email)+' · '+P.ago(a.at)+'</span></span></a>'}).join(''):'<div class="empty">Aucune action pour le moment.</div>')+'</div></section></div>'})};
var ACT_L={insert:'Création',update:'Modification',delete:'Suppression'};
var TBL_L={members:'Membre',providers:'Prestataire',reviews:'Avis',dating_profiles:'Profil Rencontres',needs:'Besoin',bookings:'Réservation',conversations:'Conversation',messages:'Message',favorites:'Favori',likes:'Intérêt',reports:'Signalement',notifications:'Notification',emission_episodes:'Épisode',episode_likes:'J\'aime épisode',emission_alerts:'Rappel épisode',emission_suggestions:'Proposition émission',categories:'Catégorie',terms_acceptances:'Acceptation CGV',member_private:'Infos privées',admins:'Administrateur'};

/* ================= MEMBRES ================= */
var GOALS={personnel:'Prestataire',prestataire:'Prestataire',emploi:'Emploi',recruter:'Recruter',partenaire:'Partenaires',rencontre:'Rencontre'};
V.membres=function(v){var t=P.table(v,{ph:'Nom, téléphone, commune…',sort:6,dir:-1,
 search:function(r){return [r.full_name,r.phone,r.commune,r.status_reason].join(' ')},
 filters:[{k:'st',label:'Statut',options:[['actif','Actif'],['suspendu','Suspendu']],test:function(r,x){return r.status===x}},
  {k:'ver',label:'Vérification',options:[['1','Vérifiés'],['0','Non vérifiés']],test:function(r,x){return !!r.is_verified===(x==='1')}},
  {k:'cgv',label:'CGV',options:[['1','Acceptées'],['0','Non acceptées']],test:function(r,x){return !!r.terms_version===(x==='1')}},
  {k:'pf',label:'Profil',options:[['1','Avec nom'],['0','Visiteurs anonymes']],test:function(r,x){return !!r.full_name===(x==='1')}}],
 cols:[{label:'Membre',k:'full_name',render:function(r){return '<div class="who"><span class="ava">'+(r.photo_url?'<img src="'+esc(r.photo_url)+'" alt="" style="width:100%;height:100%;object-fit:cover;border-radius:inherit">':P.initials(r.full_name||'?'))+'</span><span><b>'+(r.full_name?esc(r.full_name):'<span class="muted">Visiteur anonyme</span>')+'</b><span>'+P.phone(r.phone)+'</span></span></div>'}},
  {label:'Commune',k:'commune',render:function(r){return esc(r.commune||'—')}},
  {label:'Objectifs',k:'goals',nosort:1,render:function(r){return (r.goals||[]).map(function(g){return pill(GOALS[g]||g,'b')}).join(' ')||'<span class="muted">—</span>'}},
  {label:'Vérifié',k:'is_verified',render:function(r){return r.is_verified?pill('Vérifié','g'):pill('Non','n')}},
  {label:'Statut',k:'status',render:function(r){return r.status==='suspendu'?pill('Suspendu','r'):pill('Actif','g')}},
  {label:'CGV',k:'terms_version',render:function(r){return r.terms_version?pill('Acceptées','g'):pill('Non','y')}},
  {label:'Inscrit le',k:'created_at',render:function(r){return fd(r.created_at)}},
  {label:'Dernière visite',k:'last_seen_at',render:function(r){return P.ago(r.last_seen_at)}},
  {label:'Activité',nosort:1,render:function(r){var n=cnt(r.needs),b=cnt(r.bookings),c=cnt(r.conversations);return '<span class="muted">'+n+' besoin'+(n>1?'s':'')+' · '+b+' résa · '+c+' conv.</span>'}}],
 onRow:function(r){memberDrawer(r.id,reload)},
 csv:{name:'puzzle-membres',cols:[['Nom',function(r){return r.full_name}],['Téléphone',function(r){return r.phone}],['Commune',function(r){return r.commune}],['Objectifs',function(r){return r.goals}],['Vérifié',function(r){return r.is_verified?'oui':'non'}],['Statut',function(r){return r.status}],['CGV',function(r){return r.terms_version||''}],['Inscrit le',function(r){return r.created_at}],['Dernière visite',function(r){return r.last_seen_at}]]}});
 function reload(){return P.list('members','select=id,full_name,phone,commune,goals,is_verified,status,status_reason,terms_version,terms_accepted_at,created_at,last_seen_at,needs(count),bookings(count),conversations(count)&order=created_at.desc&limit=5000').then(t.set)}
 return reload()};
function cnt(x){return x&&x[0]?x[0].count:0}
function memberDrawer(id,after){
 var q=[P.list('members','select=*&'+P.eq('id',id)),P.list('needs','select=*&'+P.eq('member_id',id)+'&order=created_at.desc'),P.list('bookings','select=*,providers(full_name)&'+P.eq('member_id',id)+'&order=created_at.desc'),
  P.list('conversations','select=id,kind,last_message_at,providers(full_name),dating_profiles(first_name),messages(count)&'+P.eq('member_id',id)+'&order=last_message_at.desc'),
  P.list('reports','select=*&'+P.eq('member_id',id)+'&order=created_at.desc'),P.list('terms_acceptances','select=*&'+P.eq('member_id',id)+'&order=accepted_at.desc'),
  canSensitive()?P.list('member_private','select=*&'+P.eq('member_id',id)):Promise.resolve(null)];
 Promise.all(q).then(function(r){var m=r[0]&&r[0][0];if(!m){P.toast('Membre introuvable',true);return}var pv=r[6]&&r[6][0];
  var body='<div class="who"><span class="ava" style="width:52px;height:52px;flex-basis:52px;font-size:18px">'+P.initials(m.full_name||'?')+'</span><span><b style="font-size:16px">'+esc(m.full_name||'Visiteur anonyme')+'</b><span>'+P.phone(m.phone)+' · '+esc(m.commune||'—')+'</span></span><span style="margin-left:auto;display:flex;gap:6px">'+(m.status==='suspendu'?pill('Suspendu','r'):pill('Actif','g'))+(m.is_verified?pill('Vérifié','g'):pill('Non vérifié','n'))+'</span></div>'+
  (m.status==='suspendu'?'<div class="note r">'+ic('ban',16)+'<span>Suspendu'+(m.status_reason?' : '+esc(m.status_reason):'')+'</span></div>':'')+
  '<div class="sec"><h3>Compte</h3>'+P.kv([['Identifiant','<span class="mono">'+esc(m.id)+'</span>'],['Objectifs',(m.goals||[]).map(function(g){return pill(GOALS[g]||g,'b')}).join(' ')],['Inscrit le',fd(m.created_at,1)],['Dernière visite',P.ago(m.last_seen_at)],['Entretien',esc(m.interview_slot)],['Confidentialité',esc(Object.keys(m.privacy||{}).filter(function(k){return m.privacy[k]}).join(', '))],['CGV',m.terms_version?'Version '+esc(m.terms_version)+' · '+fd(m.terms_accepted_at,1):pill('Non acceptées','y')]])+'</div>'+
  '<div class="sec"><h3>Informations privées</h3>'+(canSensitive()?(pv?P.kv([['Prénom',esc(pv.first_name)],['Nom',esc(pv.last_name)],['Âge',pv.age?pv.age+' ans':''],['Profession',esc(pv.job)],['Expérience',pv.experience_years!=null?pv.experience_years+' ans':''],['Adresse',esc(pv.address)],['Pièce d\'identité',esc([pv.id_type,pv.id_number].filter(Boolean).join(' · '))],['Mode de paiement',esc(pv.pay_mode)],['Banque',esc([pv.bank_name,pv.bank_account].filter(Boolean).join(' · '))],['Assurance',esc([pv.insurer,pv.insurance_number].filter(Boolean).join(' · '))],['Mis à jour',fd(pv.updated_at,1)]]):'<p class="muted">Le membre n\'a pas encore renseigné ces informations.</p>'):'<div class="note y">'+ic('lock',16)+'<span>Réservé aux rôles Admin et Super admin.</span></div>')+'</div>'+
  '<div class="sec"><h3>Besoins ('+r[1].length+')</h3>'+(r[1].length?P.kv(r[1].map(function(n){return [fd(n.created_at),esc(n.category)+' · '+esc(n.description.slice(0,90))+' '+needPill(n.status)]})):'<p class="muted">Aucun.</p>')+'</div>'+
  '<div class="sec"><h3>Réservations ('+r[2].length+')</h3>'+(r[2].length?P.kv(r[2].map(function(b){return [fd(b.booking_date)+' '+esc(b.booking_time),esc(b.providers&&b.providers.full_name)+' '+bookPill(b.status)]})):'<p class="muted">Aucune.</p>')+'</div>'+
  '<div class="sec"><h3>Conversations ('+r[3].length+')</h3>'+(r[3].length?P.kv(r[3].map(function(c){return [P.ago(c.last_message_at),'<a href="#/messages/'+c.id+'">'+esc(convWith(c))+'</a> · '+cnt(c.messages)+' messages']})):'<p class="muted">Aucune.</p>')+'</div>'+
  '<div class="sec"><h3>Signalements envoyés ('+r[4].length+')</h3>'+(r[4].length?P.kv(r[4].map(function(x){return [fd(x.created_at),esc(x.reason)+' · cible '+esc(x.target)]})):'<p class="muted">Aucun.</p>')+'</div>'+
  '<div class="sec"><h3>Historique CGV</h3>'+(r[5].length?P.kv(r[5].map(function(x){return [fd(x.accepted_at,1),'Version '+esc(x.version)]})):'<p class="muted">Aucune acceptation enregistrée.</p>')+'</div>';
  var foot='<button class="btn btn-ro" data-m="del" style="margin-right:auto">'+ic('trash',15)+' Supprimer</button><button class="btn btn-o" data-m="edit">'+ic('edit',15)+' Modifier</button><button class="btn btn-o" data-m="ver">'+ic('check',15)+(m.is_verified?' Retirer la vérification':' Marquer vérifié')+'</button>'+(m.status==='suspendu'?'<button class="btn btn-g" data-m="act">Réactiver</button>':'<button class="btn btn-r" data-m="sus">'+ic('ban',15)+' Suspendre</button>');
  var d=P.drawer(esc(m.full_name||'Visiteur anonyme'),body,foot,true);
  d.addEventListener('click',function(e){var b=e.target.closest('[data-m]');if(!b)return;var a=b.getAttribute('data-m'),f=P.eq('id',id);
   function done(msg){P.toast(msg);statsAt=0;after&&after();memberDrawer(id,after)}
   if(a==='ver')P.update('members',f,{is_verified:!m.is_verified}).then(function(){done(m.is_verified?'Vérification retirée':'Membre vérifié')},P.fail);
   if(a==='act')P.update('members',f,{status:'actif',status_reason:null}).then(function(){done('Compte réactivé')},P.fail);
   if(a==='sus')P.confirm({title:'Suspendre ce compte ?',text:'Le membre ne pourra plus publier, écrire ni réserver tant que son compte est suspendu.',reason:'Motif (visible par l\'équipe)',ok:'Suspendre',danger:1}).then(function(o){if(o)P.update('members',f,{status:'suspendu',status_reason:o.reason}).then(function(){done('Compte suspendu')},P.fail)});
   if(a==='del')P.confirm({title:'Supprimer définitivement ?',text:'Le compte, ses besoins, réservations, conversations, favoris et informations privées seront effacés. Cette action est irréversible.',typed:'SUPPRIMER',ok:'Supprimer',danger:1}).then(function(o){if(o)P.remove('members',f).then(function(){P.closeDrawer();P.toast('Membre supprimé');statsAt=0;after&&after()},P.fail)});
   if(a==='edit'){var F=[{k:'full_name',label:'Nom complet',max:120},{k:'phone',label:'Téléphone',help:'9 chiffres commençant par 6',pattern:'6[0-9]{8}'},{k:'commune',label:'Commune',type:'select',options:QUARTIERS},{k:'interview_slot',label:'Entretien'}];
    var dd=P.drawer('Modifier le membre',P.formHtml(F,m),'<button class="btn btn-o" data-close2>Annuler</button><button class="btn btn-p" data-save>Enregistrer</button>');
    dd.querySelector('[data-close2]').addEventListener('click',function(){memberDrawer(id,after)});
    dd.querySelector('[data-save]').addEventListener('click',function(){try{var o=P.readForm(dd,F)}catch(x){return P.fail(x)}if(o.phone)o.phone=o.phone.replace(/\D/g,'');P.update('members',f,o).then(function(){done('Membre mis à jour')},P.fail)})}
  })}).catch(P.fail)}
function needPill(s){return {publie:pill('Publié','b'),en_cours:pill('En cours','y'),pourvu:pill('Pourvu','g'),annule:pill('Annulé','n')}[s]||pill(s)}
function bookPill(s){return {en_attente:pill('En attente','y'),confirmee:pill('Confirmée','b'),terminee:pill('Terminée','g'),annulee:pill('Annulée','n')}[s]||pill(s)}
function convWith(c){return c.kind==='service'?(c.providers&&c.providers.full_name||'Prestataire'):c.kind==='rencontre'?(c.dating_profiles&&c.dating_profiles.first_name||'Profil Rencontres'):'Équipe Puzzle'}
TBL_L.finance_settings='Paramètres de facturation';TBL_L.finance_accounts='Compte de trésorerie';TBL_L.invoices='Facture';TBL_L.invoice_lines='Ligne de facture';TBL_L.receipts='Encaissement';TBL_L.payments='Paiement';TBL_L.transfers='Virement';
P._h={memberCell:null,needPill:needPill,bookPill:bookPill,convWith:convWith,cnt:cnt,memberDrawer:memberDrawer,loadCats:loadCats,CATS:function(){return CATS},QUARTIERS:QUARTIERS,V:V,ACT_L:ACT_L,TBL_L:TBL_L,ROLE_L:ROLE_L,isSuper:isSuper,canSensitive:canSensitive,stale:function(){statsAt=0},route:route,start:start,renderLogin:renderLogin};
})();
(function(){
'use strict';
var P=window.PZ,H=P._h,V=H.V,$=P.$,$$=P.$$,esc=P.esc,ic=P.ic,pill=P.pill,fd=P.fmtDate,cnt=H.cnt;

/* ---------- apparence (avatar) ---------- */
var LOOK_F=[{type:'section',label:'Apparence de l\'avatar'},
 {k:'lk_s',label:'Teint',type:'select',req:1,options:[['0','Teint 1'],['1','Teint 2'],['2','Teint 3']]},
 {k:'lk_head',label:'Coiffure',type:'select',options:[['scarf','Foulard'],['cap','Casquette'],['helmet','Casque de chantier']]},
 {k:'lk_shirt',label:'Couleur du haut',type:'color',def:'#0064A2'},{k:'lk_hc',label:'Couleur foulard / casquette',type:'color',def:'#FDDE09'},
 {k:'lk_bg',label:'Couleur du fond',type:'color',def:'#E1EEF7'},{k:'lk_beard',label:'Barbe',type:'bool'}];
function lookToForm(l){l=l||{};return {lk_s:String(l.s||0),lk_head:l.head||'',lk_shirt:l.shirt||'#0064A2',lk_hc:l.hc||'#FDDE09',lk_bg:l.bg||'#E1EEF7',lk_beard:!!l.beard,_bib:l.bib}}
function formToLook(o,old){var l={s:+o.lk_s||0,shirt:o.lk_shirt,bg:o.lk_bg};if(o.lk_head){l.head=o.lk_head;l.hc=o.lk_hc}if(o.lk_beard)l.beard=1;if(old&&old.bib)l.bib=old.bib;['lk_s','lk_head','lk_shirt','lk_hc','lk_bg','lk_beard'].forEach(function(k){delete o[k]});return l}
function livePreview(d,fields){var pv=d.querySelector('[data-preview]');if(!pv)return;function up(){try{var o=P.readForm(d,LOOK_F),l=formToLook(o);if(d._photo)l.photo=d._photo;pv.innerHTML=P.av(l,'meet')}catch(e){}}d._repaint=up;d.addEventListener('input',up);d.addEventListener('change',up);up()}
/* Bloc « Photo » des fiches prestataire et Rencontres */
function photoHtml(){return '<div class="sec"><h3>Photo de profil</h3><p class="muted" style="font-size:13px;line-height:1.5;margin:0 0 10px">Utilisez uniquement une vraie photo de la personne, avec son accord. Sans photo, l\'avatar dessiné ci-dessous est affiché.</p><div style="display:flex;flex-wrap:wrap;gap:8px"><button type="button" class="btn btn-o btn-sm" data-ph-pick>'+ic('plus',14)+' Choisir une photo</button><button type="button" class="btn btn-o btn-sm" data-ph-member hidden>Utiliser la photo envoyée par le membre</button><button type="button" class="btn btn-ro btn-sm" data-ph-del hidden>Retirer la photo</button></div></div>'}
function photoWire(d,look,memberId,folder){d._photo=(look&&look.photo)||null;var pick=d.querySelector('[data-ph-pick]'),del=d.querySelector('[data-ph-del]'),mem=d.querySelector('[data-ph-member]');
 function state(){del.hidden=!d._photo;if(d._repaint)d._repaint()}
 pick.addEventListener('click',function(){var f=document.createElement('input');f.type='file';f.accept='image/*';f.addEventListener('change',function(){var file=f.files&&f.files[0];if(!file)return;pick.disabled=true;P.toast('Envoi de la photo…');
  P.shrink(file,800).then(function(b){return P.uploadPhoto(b,folder)}).then(function(u){d._photo=u;pick.disabled=false;state();P.toast('Photo prête : enregistrez la fiche pour la publier')},function(x){pick.disabled=false;P.fail(x)})});f.click()});
 del.addEventListener('click',function(){d._photo=null;state()});
 mem.addEventListener('click',function(){d._photo=mem.getAttribute('data-url');state()});
 if(memberId)P.list('members','select=photo_url&'+P.eq('id',memberId)).then(function(m){if(m&&m[0]&&m[0].photo_url){mem.setAttribute('data-url',m[0].photo_url);mem.hidden=false}}).catch(function(){});
 state()}
function withPhoto(look,d){if(d._photo)look.photo=d._photo;else delete look.photo;return look}

/* ================= PRESTATAIRES ================= */
V.prestataires=function(v){return H.loadCats().then(function(cats){
 var t=P.table(v,{ph:'Nom, métier, commune…',sort:0,dir:1,
  search:function(r){return [r.full_name,r.job,r.category,r.commune,(r.skills||[]).join(' ')].join(' ')},
  filters:[{k:'cat',label:'Catégorie',options:cats.map(function(c){return [c,c]}),test:function(r,x){return r.category===x}},
   {k:'act',label:'En ligne',options:[['1','En ligne'],['0','Masqués']],test:function(r,x){return !!r.is_active===(x==='1')}},
   {k:'ver',label:'Vérification',options:[['1','Vérifiés'],['0','Non vérifiés']],test:function(r,x){return !!r.is_verified===(x==='1')}}],
  tools:'<button class="btn btn-p" data-new>'+ic('plus',15)+' Nouveau prestataire</button>',
  cols:[{label:'Prestataire',k:'full_name',render:function(r){return '<div class="who"><span class="ava">'+P.av(r.look)+'</span><span><b>'+esc(r.full_name)+'</b><span>'+esc(r.job)+'</span></span></div>'}},
   {label:'Catégorie',k:'category',render:function(r){return pill(r.category,'b')}},{label:'Commune',k:'commune'},
   {label:'Note',k:'rating',sort:function(r){return +r.rating},render:function(r){return '<b style="color:#A88900">★</b> '+Number(r.rating).toFixed(1)+' <span class="muted">('+r.reviews_count+')</span>'}},
   {label:'Missions',k:'missions'},{label:'Tarif',k:'price_label'},
   {label:'Vérifié',k:'is_verified',render:function(r){return r.is_verified?pill('Vérifié','g'):pill('Non','n')}},
   {label:'En ligne',k:'is_active',render:function(r){return r.is_active?pill('En ligne','g'):pill('Masqué','n')}}],
  actions:function(r){return '<button class="btn btn-o btn-sm" data-tog="'+r.id+'">'+(r.is_active?'Masquer':'Publier')+'</button>'},
  onRow:function(r){provForm(r)},
  csv:{name:'puzzle-prestataires',cols:[['Id',function(r){return r.id}],['Nom',function(r){return r.full_name}],['Métier',function(r){return r.job}],['Catégorie',function(r){return r.category}],['Commune',function(r){return r.commune}],['Note',function(r){return r.rating}],['Avis',function(r){return r.reviews_count}],['Missions',function(r){return r.missions}],['Tarif',function(r){return r.price_label}],['Compétences',function(r){return r.skills}],['Vérifié',function(r){return r.is_verified}],['En ligne',function(r){return r.is_active}]]}});
 function reload(){return P.list('providers','select=*&order=id').then(t.set)}
 v.querySelector('[data-new]').addEventListener('click',function(){provForm(null)});
 v.addEventListener('click',function(e){var b=e.target.closest('[data-tog]');if(!b)return;var r=t.rows().filter(function(x){return x.id==b.getAttribute('data-tog')})[0];
  P.update('providers',P.eq('id',r.id),{is_active:!r.is_active}).then(function(){P.toast(r.is_active?'Prestataire masqué du site':'Prestataire publié');H.stale();reload()},P.fail)});
 var F=[{k:'full_name',label:'Nom complet',req:1,max:120},{k:'job',label:'Métier affiché',req:1,ph:'Ex. Cuisinier à domicile'},
  {k:'category',label:'Catégorie',type:'select',req:1,options:cats},{k:'commune',label:'Commune',type:'select',req:1,options:H.QUARTIERS},
  {k:'price_label',label:'Tarif affiché',ph:'Sur devis'},{k:'experience_years',label:'Expérience (années)',type:'number',min:0,max:60},
  {k:'rating',label:'Note (0 à 5)',type:'number',min:0,max:5,step:'0.1'},{k:'reviews_count',label:'Nombre d\'avis',type:'number',min:0},
  {k:'missions',label:'Missions réalisées',type:'number',min:0},{k:'skills',label:'Services proposés',type:'tags',full:1},
  {k:'about',label:'À propos',type:'textarea',full:1,max:1000},{k:'is_verified',label:'Profil vérifié par Puzzle',type:'bool'},{k:'is_active',label:'Affiché sur le site',type:'bool'}];
 function provForm(r){var isNew=!r,val=Object.assign({price_label:'Sur devis',rating:0,reviews_count:0,missions:0,is_verified:true,is_active:true,category:cats[0],commune:'Ratoma'},r||{},lookToForm(r&&r.look));
  var all=F.concat(LOOK_F);
  var body='<div style="display:flex;gap:18px;align-items:flex-start"><div class="preview" data-preview></div><div class="muted" style="font-size:13px;line-height:1.5">'+(isNew?'Le prestataire apparaîtra dans « Talents & services » dès qu\'il est enregistré et affiché.':'Identifiant <span class="mono">'+r.id+'</span> · créé le '+fd(r.created_at)+'<br>Les modifications sont visibles sur le site immédiatement.')+'</div></div>'+photoHtml()+P.formHtml(all,val)+(isNew?'':'<div class="sec"><h3>Avis clients</h3><div data-revs><span class="muted">Chargement…</span></div></div>');
  var foot=(isNew?'':'<button class="btn btn-ro" data-del style="margin-right:auto">'+ic('trash',15)+' Supprimer</button>')+'<button class="btn btn-o" data-x>Annuler</button><button class="btn btn-p" data-save>'+(isNew?'Créer':'Enregistrer')+'</button>';
  var d=P.drawer(isNew?'Nouveau prestataire':esc(r.full_name),body,foot,true);livePreview(d);photoWire(d,r&&r.look,r&&r.member_id,'providers');
  d.querySelector('[data-x]').addEventListener('click',P.closeDrawer);
  d.querySelector('[data-save]').addEventListener('click',function(){var o;try{o=P.readForm(d,all)}catch(x){return P.fail(x)}o.look=withPhoto(formToLook(o,r&&r.look),d);
   var p=isNew?P.insert('providers',Object.assign({id:t.rows().reduce(function(m,x){return Math.max(m,x.id)},-1)+1},o)):P.update('providers',P.eq('id',r.id),o);
   p.then(function(){P.closeDrawer();P.toast(isNew?'Prestataire créé':'Prestataire mis à jour');H.stale();reload()},P.fail)});
  var del=d.querySelector('[data-del]');if(del)del.addEventListener('click',function(){P.confirm({title:'Supprimer ce prestataire ?',text:'Ses avis, réservations, conversations et favoris seront aussi supprimés. Pour le retirer temporairement, préférez « Masquer ».',typed:'SUPPRIMER',ok:'Supprimer',danger:1}).then(function(ok){if(ok)P.remove('providers',P.eq('id',r.id)).then(function(){P.closeDrawer();P.toast('Prestataire supprimé');H.stale();reload()},P.fail)})});
  if(!isNew)P.list('reviews','select=*&'+P.eq('provider_id',r.id)+'&order=created_at.desc').then(function(rv){var box=d.querySelector('[data-revs]');if(!box)return;
   box.innerHTML=rv.length?'<div class="kv">'+rv.map(function(x){return '<div>'+esc(x.author_name)+'<br><small>'+fd(x.created_at)+'</small></div><div style="display:flex;gap:10px;align-items:flex-start"><span style="flex:1"><b style="color:#A88900">'+'★'.repeat(x.rating)+'</b> '+esc(x.comment)+'</span><button class="btn btn-ro btn-sm" data-rdel="'+x.id+'">Retirer</button></span></div>'}).join('')+'</div>':'<p class="muted">Aucun avis.</p>';
   box.addEventListener('click',function(e){var b=e.target.closest('[data-rdel]');if(!b)return;P.confirm({title:'Retirer cet avis ?',ok:'Retirer',danger:1}).then(function(ok){if(ok)P.remove('reviews',P.eq('id',b.getAttribute('data-rdel'))).then(function(){b.closest('div').previousElementSibling.remove();b.closest('div').remove();P.toast('Avis retiré')},P.fail)})})}).catch(P.fail)}
 return reload()})};

/* ================= RENCONTRES ================= */
V.rencontres=function(v){
 var t=P.table(v,{ph:'Prénom, métier, commune…',sort:0,dir:1,
  search:function(r){return [r.id,r.first_name,r.job,r.commune,r.bio,(r.interests||[]).join(' ')].join(' ')},
  filters:[{k:'act',label:'Visibilité',options:[['1','Visibles'],['0','Masqués']],test:function(r,x){return !!r.is_active===(x==='1')}},{k:'g',label:'Genre',options:[['femme','Femmes'],['homme','Hommes']],test:function(r,x){return r.gender===x}}],
  tools:'<button class="btn btn-p" data-new>'+ic('plus',15)+' Nouveau profil</button>',
  cols:[{label:'Profil',k:'first_name',render:function(r){return '<div class="who"><span class="ava">'+P.av(r.look)+'</span><span><b>'+esc(r.first_name)+', '+r.age+' ans</b><span>'+esc(r.job||'—')+'</span></span></div>'}},
   {label:'Id',k:'id',render:function(r){return '<span class="mono">'+esc(r.id)+'</span>'}},{label:'Genre',k:'gender',render:function(r){return esc(r.gender||'—')}},{label:'Commune',k:'commune'},
   {label:'Relation',k:'relation_type'},{label:'Intérêts reçus',nosort:1,render:function(r){return cnt(r.likes)}},
   {label:'Vérifié',k:'is_verified',render:function(r){return r.is_verified?pill('Vérifié','g'):pill('Non','n')}},
   {label:'Visible',k:'is_active',render:function(r){return r.is_active?pill('Visible','g'):pill('Masqué','n')}}],
  actions:function(r){return '<button class="btn btn-o btn-sm" data-tog="'+esc(r.id)+'">'+(r.is_active?'Masquer':'Afficher')+'</button>'},
  onRow:function(r){form(r)},
  csv:{name:'puzzle-rencontres',cols:[['Id',function(r){return r.id}],['Prénom',function(r){return r.first_name}],['Âge',function(r){return r.age}],['Genre',function(r){return r.gender}],['Métier',function(r){return r.job}],['Commune',function(r){return r.commune}],['Visible',function(r){return r.is_active}]]}});
 function reload(){return P.list('dating_profiles','select=*,likes(count)&order=id').then(t.set)}
 v.querySelector('[data-new]').addEventListener('click',function(){form(null)});
 v.addEventListener('click',function(e){var b=e.target.closest('[data-tog]');if(!b)return;var r=t.rows().filter(function(x){return x.id===b.getAttribute('data-tog')})[0];
  P.update('dating_profiles',P.eq('id',r.id),{is_active:!r.is_active}).then(function(){P.toast(r.is_active?'Profil masqué':'Profil affiché');H.stale();reload()},P.fail)});
 var F=[{k:'first_name',label:'Prénom',req:1,max:40},{k:'age',label:'Âge',type:'number',req:1,min:18,max:99},{k:'gender',label:'Genre',type:'select',options:[['femme','Femme'],['homme','Homme']]},
  {k:'job',label:'Métier'},{k:'commune',label:'Commune',type:'select',options:H.QUARTIERS},{k:'relation_type',label:'Type de relation',type:'select',req:1,options:['Mariage','Relation sérieuse','Amitié']},
  {k:'interests',label:'Centres d\'intérêt',type:'tags',full:1},{k:'bio',label:'Présentation',type:'textarea',full:1,max:600},
  {k:'is_verified',label:'Profil vérifié',type:'bool'},{k:'is_active',label:'Visible sur le site',type:'bool'},{k:'mutual_demo',label:'Intérêt réciproque automatique (démo)',type:'bool',full:1}];
 function form(r){var isNew=!r,val=Object.assign({relation_type:'Relation sérieuse',is_verified:true,is_active:true,gender:'femme',commune:'Ratoma'},r||{},lookToForm(r&&r.look)),all=F.concat(LOOK_F);
  var d=P.drawer(isNew?'Nouveau profil Rencontres':esc(r.first_name),'<div style="display:flex;gap:18px;align-items:flex-start"><div class="preview" data-preview></div><div class="muted" style="font-size:13px;line-height:1.5">L\'espace Rencontres est réservé aux adultes. Vérifiez l\'identité et l\'âge avant d\'afficher un profil.</div></div>'+photoHtml()+P.formHtml(all,val),
   (isNew?'':'<button class="btn btn-ro" data-del style="margin-right:auto">'+ic('trash',15)+' Supprimer</button>')+'<button class="btn btn-o" data-x>Annuler</button><button class="btn btn-p" data-save>'+(isNew?'Créer':'Enregistrer')+'</button>',true);livePreview(d);photoWire(d,r&&r.look,r&&r.member_id,'rencontres');
  d.querySelector('[data-x]').addEventListener('click',P.closeDrawer);
  d.querySelector('[data-save]').addEventListener('click',function(){var o;try{o=P.readForm(d,all)}catch(x){return P.fail(x)}if(o.age<18)return P.fail('L\'âge minimum est 18 ans.');o.look=withPhoto(formToLook(o,r&&r.look),d);
   var nid='d'+(t.rows().reduce(function(m,x){var n=parseInt(String(x.id).replace(/\D/g,''),10);return isNaN(n)?m:Math.max(m,n)},-1)+1);
   (isNew?P.insert('dating_profiles',Object.assign({id:nid},o)):P.update('dating_profiles',P.eq('id',r.id),o)).then(function(){P.closeDrawer();P.toast(isNew?'Profil créé':'Profil mis à jour');H.stale();reload()},P.fail)});
  var del=d.querySelector('[data-del]');if(del)del.addEventListener('click',function(){P.confirm({title:'Supprimer ce profil ?',text:'Les intérêts et conversations liés seront supprimés.',typed:'SUPPRIMER',ok:'Supprimer',danger:1}).then(function(ok){if(ok)P.remove('dating_profiles',P.eq('id',r.id)).then(function(){P.closeDrawer();P.toast('Profil supprimé');H.stale();reload()},P.fail)})})}
 return reload()};

/* ================= BESOINS ================= */
var NEED_ST=[['publie','Publié'],['en_cours','En cours'],['pourvu','Pourvu'],['annule','Annulé']];
V.besoins=function(v){return H.loadCats().then(function(cats){
 var t=P.table(v,{ph:'Description, catégorie, membre…',sort:0,dir:-1,
  search:function(r){return [r.description,r.category,r.commune,r.members&&r.members.full_name,r.members&&r.members.phone].join(' ')},
  filters:[{k:'st',label:'Statut',options:NEED_ST,test:function(r,x){return r.status===x}},{k:'cat',label:'Catégorie',options:cats.concat(['Partenaire professionnel','Autre']).map(function(c){return [c,c]}),test:function(r,x){return r.category===x}}],
  cols:[{label:'Publié le',k:'created_at',render:function(r){return fd(r.created_at,1)}},
   {label:'Membre',nosort:1,render:function(r){return memberCell(r.members,r.member_id)}},
   {label:'Catégorie',k:'category',render:function(r){return pill(r.category,'b')}},
   {label:'Besoin',k:'description',render:function(r){return '<span class="ell" title="'+esc(r.description)+'">'+esc(r.description)+'</span>'}},
   {label:'Commune',k:'commune'},{label:'Quand',k:'timing'},{label:'Budget',k:'budget'},
   {label:'Statut',k:'status',render:function(r){return statusSelect('needs',r.id,r.status,NEED_ST)}}],
  onRow:function(r){P.drawer('Besoin · '+esc(r.category),P.kv([['Publié le',fd(r.created_at,1)],['Membre',memberCell(r.members,r.member_id)],['Catégorie',esc(r.category)],['Description',esc(r.description)],['Commune',esc(r.commune)],['Quand',esc(r.timing)],['Budget',esc(r.budget)],['Statut',H.needPill(r.status)]]),
   '<button class="btn btn-ro" data-del style="margin-right:auto">'+ic('trash',15)+' Supprimer</button>').querySelector('[data-del]').addEventListener('click',function(){P.confirm({title:'Supprimer ce besoin ?',ok:'Supprimer',danger:1}).then(function(ok){if(ok)P.remove('needs',P.eq('id',r.id)).then(function(){P.closeDrawer();P.toast('Besoin supprimé');H.stale();reload()},P.fail)})})},
  csv:{name:'puzzle-besoins',cols:[['Date',function(r){return r.created_at}],['Membre',function(r){return r.members&&r.members.full_name}],['Téléphone',function(r){return r.members&&r.members.phone}],['Catégorie',function(r){return r.category}],['Description',function(r){return r.description}],['Commune',function(r){return r.commune}],['Quand',function(r){return r.timing}],['Budget',function(r){return r.budget}],['Statut',function(r){return r.status}]]}});
 function reload(){return P.list('needs','select=*,members(full_name,phone)&order=created_at.desc&limit=5000').then(t.set)}
 bindStatus(v,reload);return reload()})};
function memberCell(m,id){return '<a href="#" data-member="'+esc(id)+'" class="who" style="color:inherit"><span><b>'+esc(m&&m.full_name||'Visiteur anonyme')+'</b><span>'+P.phone(m&&m.phone)+'</span></span></a>'}
function statusSelect(table,id,cur,opts){return '<select class="inp" style="height:32px;width:auto;font-size:12px" data-st="'+table+'" data-id="'+esc(id)+'">'+opts.map(function(o){return '<option value="'+o[0]+'"'+(o[0]===cur?' selected':'')+'>'+o[1]+'</option>'}).join('')+'</select>'}
function bindStatus(v,reload){v.addEventListener('change',function(e){var s=e.target.closest('[data-st]');if(!s)return;P.update(s.getAttribute('data-st'),P.eq('id',s.getAttribute('data-id')),{status:s.value}).then(function(){P.toast('Statut mis à jour');H.stale()},function(x){P.fail(x);reload()})});
 v.addEventListener('click',function(e){var a=e.target.closest('[data-member]');if(!a)return;e.preventDefault();H.memberDrawer(a.getAttribute('data-member'))})}

/* ================= RÉSERVATIONS ================= */
var BOOK_ST=[['en_attente','En attente'],['confirmee','Confirmée'],['terminee','Terminée'],['annulee','Annulée']];
V.reservations=function(v){
 var t=P.table(v,{ph:'Client, prestataire, adresse…',sort:0,dir:-1,
  search:function(r){return [r.members&&r.members.full_name,r.members&&r.members.phone,r.providers&&r.providers.full_name,r.address,r.note].join(' ')},
  filters:[{k:'st',label:'Statut',options:BOOK_ST,test:function(r,x){return r.status===x}},{k:'when',label:'Date',options:[['fut','À venir'],['past','Passées']],test:function(r,x){var f=r.booking_date>=new Date().toISOString().slice(0,10);return x==='fut'?f:!f}}],
  cols:[{label:'Demandée le',k:'created_at',render:function(r){return fd(r.created_at,1)}},{label:'Client',nosort:1,render:function(r){return memberCell(r.members,r.member_id)}},
   {label:'Prestataire',nosort:1,render:function(r){return '<b>'+esc(r.providers&&r.providers.full_name)+'</b><br><span class="muted">'+esc(r.providers&&r.providers.job)+'</span>'}},
   {label:'Rendez-vous',k:'booking_date',render:function(r){return '<b>'+fd(r.booking_date)+'</b> à '+esc(r.booking_time)}},
   {label:'Adresse',k:'address',render:function(r){return '<span class="ell">'+esc(r.address)+'</span>'}},{label:'Précisions',k:'note',render:function(r){return '<span class="ell" title="'+esc(r.note)+'">'+esc(r.note||'—')+'</span>'}},
   {label:'Statut',k:'status',render:function(r){return statusSelect('bookings',r.id,r.status,BOOK_ST)}}],
  csv:{name:'puzzle-reservations',cols:[['Demandée le',function(r){return r.created_at}],['Client',function(r){return r.members&&r.members.full_name}],['Téléphone',function(r){return r.members&&r.members.phone}],['Prestataire',function(r){return r.providers&&r.providers.full_name}],['Date',function(r){return r.booking_date}],['Heure',function(r){return r.booking_time}],['Adresse',function(r){return r.address}],['Statut',function(r){return r.status}]]}});
 function reload(){return P.list('bookings','select=*,members(full_name,phone),providers(full_name,job)&order=created_at.desc&limit=5000').then(t.set)}
 bindStatus(v,reload);return reload()};

/* ================= MESSAGES ================= */
V.messages=function(v,openId){
 var t=P.table(v,{ph:'Membre, contact…',sort:4,dir:-1,
  search:function(r){return [r.members&&r.members.full_name,r.members&&r.members.phone,H.convWith(r),r.kind].join(' ')},
  filters:[{k:'k',label:'Type',options:[['service','Service'],['rencontre','Rencontre'],['puzzle','Équipe Puzzle']],test:function(r,x){return r.kind===x}}],
  cols:[{label:'Membre',nosort:1,render:function(r){return memberCell(r.members,r.member_id)}},{label:'Type',k:'kind',render:function(r){return pill({service:'Service',rencontre:'Rencontre',puzzle:'Puzzle'}[r.kind],{service:'b',rencontre:'g',puzzle:'y'}[r.kind])}},
   {label:'Avec',nosort:1,render:function(r){return esc(H.convWith(r))}},{label:'Messages',nosort:1,render:function(r){return cnt(r.messages)}},{label:'Dernier message',k:'last_message_at',render:function(r){return P.ago(r.last_message_at)}}],
  onRow:function(r){thread(r)},empty:'Aucune conversation enregistrée.'});
 function thread(c){P.list('messages','select=*&'+P.eq('conversation_id',c.id)+'&order=created_at').then(function(ms){
  P.drawer('Conversation · '+esc((c.members&&c.members.full_name)||'Visiteur')+' ↔ '+esc(H.convWith(c)),
   '<div class="note y">'+ic('lock',16)+'<span>Conversation privée. Consultez-la seulement pour traiter un signalement ou une demande d\'aide, conformément aux CGV.</span></div><div class="thread">'+(ms.length?ms.map(function(m){return '<div class="msg '+(m.sender==='membre'?'me':m.sender==='systeme'?'sys':'')+'">'+esc(m.body)+'<small>'+fd(m.created_at,1)+'</small></div>'}).join(''):'<p class="muted">Aucun message.</p>')+'</div>',
   '<button class="btn btn-o" data-member="'+esc(c.member_id)+'">'+ic('users',15)+' Voir le membre</button>').addEventListener('click',function(e){var a=e.target.closest('[data-member]');if(a)H.memberDrawer(a.getAttribute('data-member'))})}).catch(P.fail)}
 bindStatus(v,function(){});
 return P.list('conversations','select=*,members(full_name,phone),providers(full_name),dating_profiles(first_name),messages(count)&order=last_message_at.desc&limit=5000').then(function(r){t.set(r);if(openId){var c=r.filter(function(x){return x.id===openId})[0];if(c)thread(c)}})};

/* ================= SIGNALEMENTS ================= */
var REP_ST=[['a_traiter','À traiter'],['traite','Traité'],['rejete','Rejeté']];
V.signalements=function(v){var dp={};
 var t=P.table(v,{ph:'Motif, cible, auteur…',sort:0,dir:-1,
  search:function(r){return [r.reason,r.target,dp[r.target]&&dp[r.target].first_name,r.members&&r.members.full_name].join(' ')},
  filters:[{k:'st',label:'Statut',options:REP_ST,def:'a_traiter',test:function(r,x){return r.status===x}}],
  cols:[{label:'Reçu le',k:'created_at',render:function(r){return fd(r.created_at,1)}},{label:'Signalé par',nosort:1,render:function(r){return r.member_id?memberCell(r.members,r.member_id):'<span class="muted">Compte supprimé</span>'}},
   {label:'Profil visé',k:'target',render:function(r){var p=dp[r.target];return p?'<b>'+esc(p.first_name)+', '+p.age+' ans</b><br><span class="mono muted">'+esc(r.target)+'</span>'+(p.is_active?'':' '+pill('Masqué','n')):'<span class="mono">'+esc(r.target)+'</span>'}},
   {label:'Motif',k:'reason',render:function(r){return pill(r.reason,r.reason==='Demande d\'argent'?'r':'y')}},{label:'Statut',k:'status',render:function(r){return statusSelect('reports',r.id,r.status,REP_ST)}}],
  actions:function(r){var p=dp[r.target];return p&&p.is_active?'<button class="btn btn-ro btn-sm" data-hide="'+esc(r.target)+'" data-rid="'+r.id+'">'+ic('ban',13)+' Masquer le profil</button>':''},
  csv:{name:'puzzle-signalements',cols:[['Date',function(r){return r.created_at}],['Auteur',function(r){return r.members&&r.members.full_name}],['Cible',function(r){return r.target}],['Motif',function(r){return r.reason}],['Statut',function(r){return r.status}]]}});
 function reload(){return Promise.all([P.list('reports','select=*,members(full_name,phone)&order=created_at.desc&limit=5000'),P.list('dating_profiles','select=id,first_name,age,is_active')]).then(function(r){dp={};r[1].forEach(function(p){dp[p.id]=p});t.set(r[0])})}
 v.addEventListener('click',function(e){var b=e.target.closest('[data-hide]');if(!b)return;P.confirm({title:'Masquer ce profil Rencontres ?',text:'Il ne sera plus visible sur le site. Le signalement sera marqué « Traité ».',ok:'Masquer',danger:1}).then(function(ok){if(!ok)return;
  P.update('dating_profiles',P.eq('id',b.getAttribute('data-hide')),{is_active:false}).then(function(){return P.update('reports',P.eq('id',b.getAttribute('data-rid')),{status:'traite'})}).then(function(){P.toast('Profil masqué, signalement traité');H.stale();reload()},P.fail)})});
 bindStatus(v,reload);return reload()};

/* ================= ÉMISSION ================= */
var EP_ST=[['published','Publié'],['upcoming','Prochainement'],['hidden','Masqué']],SUG_ST=[['nouveau','Nouveau'],['contacte','Contacté'],['retenu','Retenu'],['refuse','Refusé']];
V.emission=function(v){v.innerHTML='<div id="eps"></div><h2 style="font-size:16px;font-weight:800;margin-top:6px">Propositions des membres</h2><div id="sugs"></div>';
 var te=P.table($('#eps',v),{ph:'Titre, catégorie…',sort:0,dir:1,
  tools:'<button class="btn btn-p" data-new>'+ic('plus',15)+' Nouvel épisode</button>',
  cols:[{label:'Ordre',k:'sort'},{label:'Épisode',k:'title',render:function(r){return '<b>'+esc(r.title)+'</b><br><span class="mono muted">'+esc(r.slug)+'</span>'}},{label:'Catégorie',k:'category'},
   {label:'Statut',k:'status',render:function(r){return pill({published:'Publié',upcoming:'Prochainement',hidden:'Masqué'}[r.status],{published:'g',upcoming:'y',hidden:'n'}[r.status])}},
   {label:'Vidéo',nosort:1,render:function(r){return r.youtube_id?pill('YouTube','r'):(r.video_url||r.video_path)?pill('Fichier','b'):'<span class="muted">—</span>'}},
   {label:'Vues',k:'views'},{label:'J\'aime',k:'likes'},{label:'Publié le',k:'published_at',render:function(r){return fd(r.published_at)}}],
  onRow:function(r){epForm(r)}});
 var ts=P.table($('#sugs',v),{ph:'Nom, message…',sort:0,dir:-1,
  filters:[{k:'st',label:'Statut',options:SUG_ST,test:function(r,x){return r.status===x}}],
  cols:[{label:'Reçue le',k:'created_at',render:function(r){return fd(r.created_at,1)}},{label:'Type',k:'kind'},{label:'Nom',k:'name',render:function(r){return '<b>'+esc(r.name||'—')+'</b><br><span class="muted">'+P.phone(r.phone)+'</span>'}},
   {label:'Message',k:'message',render:function(r){return '<span class="ell" title="'+esc(r.message)+'">'+esc(r.message)+'</span>'}},{label:'Statut',k:'status',render:function(r){return statusSelect('emission_suggestions',r.id,r.status,SUG_ST)}}],
  csv:{name:'puzzle-propositions-emission',cols:[['Date',function(r){return r.created_at}],['Type',function(r){return r.kind}],['Nom',function(r){return r.name}],['Téléphone',function(r){return r.phone}],['Message',function(r){return r.message}],['Statut',function(r){return r.status}]]}});
 function reload(){return Promise.all([P.list('emission_episodes','select=*&order=sort'),P.list('emission_suggestions','select=*&order=created_at.desc')]).then(function(r){te.set(r[0]);ts.set(r[1])})}
 var ICONS=[['spark','Étincelle'],['tool','Outil'],['user','Personne'],['heart','Cœur'],['shield','Bouclier'],['hand','Poignée de main'],['tv','Télévision'],['mic','Micro']];
 var F=[{k:'title',label:'Titre',req:1,full:1,max:140},{k:'slug',label:'Adresse (slug)',req:1,pattern:'[a-z0-9\\-]+',help:'minuscules, chiffres et tirets'},{k:'category',label:'Catégorie',req:1},
  {k:'summary',label:'Résumé',type:'textarea',full:1,max:600},{k:'status',label:'Statut',type:'select',req:1,options:EP_ST},{k:'sort',label:'Ordre d\'affichage',type:'number',min:0},
  {k:'duration_s',label:'Durée (secondes)',type:'number',min:0},{k:'published_at',label:'Date de publication',type:'datetime'},
  {k:'youtube_id',label:'Identifiant YouTube',help:'Ex. dQw4w9WgXcQ (laisse vide si vidéo hébergée)'},{k:'video_path',label:'Fichier dans le stockage « emission »',ph:'puzzle-presentation.mp4'},{k:'video_url',label:'Ou lien direct de la vidéo',full:1,type:'url'},
  {type:'section',label:'Visuel'},{k:'lk_bg',label:'Fond',type:'color',def:'#0064A2'},{k:'lk_fg',label:'Texte',type:'color',def:'#FFFFFF'},{k:'lk_accent',label:'Pièce de puzzle',type:'color',def:'#FDDE09'},{k:'lk_icon',label:'Icône',type:'select',req:1,options:ICONS}];
 function epForm(r){var isNew=!r,L=(r&&r.look)||{},val=Object.assign({status:'upcoming',category:'Présentation',sort:te.rows().length+1},r||{},{lk_bg:L.bg||'#0064A2',lk_fg:L.fg||'#FFFFFF',lk_accent:L.accent||'#FDDE09',lk_icon:L.icon||'spark'});
  var d=P.drawer(isNew?'Nouvel épisode':esc(r.title),(isNew?'':P.kv([['Vues',r.views],['J\'aime',r.likes],['Lien',r.status==='published'?'<a href="'+P.SITE+'/#/emission/'+esc(r.slug)+'" target="_blank" rel="noopener">Ouvrir sur le site</a>':'Visible une fois publié']]))+P.formHtml(F,val),
   (isNew?'':'<button class="btn btn-ro" data-del style="margin-right:auto">'+ic('trash',15)+' Supprimer</button>')+'<button class="btn btn-o" data-x>Annuler</button><button class="btn btn-p" data-save>'+(isNew?'Créer':'Enregistrer')+'</button>',true);
  d.querySelector('[data-x]').addEventListener('click',P.closeDrawer);
  d.querySelector('[data-save]').addEventListener('click',function(){var o;try{o=P.readForm(d,F)}catch(x){return P.fail(x)}o.look={bg:o.lk_bg,fg:o.lk_fg,accent:o.lk_accent,icon:o.lk_icon};['lk_bg','lk_fg','lk_accent','lk_icon'].forEach(function(k){delete o[k]});
   if(o.status==='published'&&!o.published_at)o.published_at=new Date().toISOString();if(o.summary==null)o.summary='';
   (isNew?P.insert('emission_episodes',o):P.update('emission_episodes',P.eq('id',r.id),o)).then(function(){P.closeDrawer();P.toast(isNew?'Épisode créé':'Épisode mis à jour');reload()},P.fail)});
  var del=d.querySelector('[data-del]');if(del)del.addEventListener('click',function(){P.confirm({title:'Supprimer cet épisode ?',text:'Pour le retirer temporairement, choisissez plutôt le statut « Masqué ».',typed:'SUPPRIMER',ok:'Supprimer',danger:1}).then(function(ok){if(ok)P.remove('emission_episodes',P.eq('id',r.id)).then(function(){P.closeDrawer();P.toast('Épisode supprimé');reload()},P.fail)})})}
 v.querySelector('[data-new]').addEventListener('click',function(){epForm(null)});
 bindStatus(v,reload);return reload()};

/* ================= AVIS ================= */
V.avis=function(v){
 var t=P.table(v,{ph:'Auteur, commentaire, prestataire…',sort:0,dir:-1,
  search:function(r){return [r.author_name,r.comment,r.providers&&r.providers.full_name].join(' ')},
  filters:[{k:'n',label:'Note',options:[['5','5 étoiles'],['4','4 étoiles'],['3','3 étoiles'],['2','2 étoiles'],['1','1 étoile']],test:function(r,x){return String(r.rating)===x}}],
  cols:[{label:'Date',k:'created_at',render:function(r){return fd(r.created_at)}},{label:'Prestataire',nosort:1,render:function(r){return '<b>'+esc(r.providers&&r.providers.full_name)+'</b>'}},{label:'Auteur',k:'author_name'},
   {label:'Note',k:'rating',render:function(r){return '<b style="color:#A88900">'+'★'.repeat(r.rating)+'</b>'}},{label:'Commentaire',k:'comment',render:function(r){return '<span class="ell" title="'+esc(r.comment)+'">'+esc(r.comment)+'</span>'}}],
  actions:function(r){return '<button class="btn btn-ro btn-sm" data-del="'+r.id+'">'+ic('trash',13)+' Retirer</button>'}});
 function reload(){return P.list('reviews','select=*,providers(full_name)&order=created_at.desc&limit=5000').then(t.set)}
 v.addEventListener('click',function(e){var b=e.target.closest('[data-del]');if(!b)return;P.confirm({title:'Retirer cet avis ?',text:'Il ne sera plus affiché sur la fiche du prestataire.',ok:'Retirer',danger:1}).then(function(ok){if(ok)P.remove('reviews',P.eq('id',b.getAttribute('data-del'))).then(function(){P.toast('Avis retiré');reload()},P.fail)})});
 return reload()};

/* ================= CGV ================= */
V.cgv=function(v){return Promise.all([P.list('terms_acceptances','select=*,members(full_name,phone)&order=accepted_at.desc&limit=5000'),P.list('members','select=id,phone,terms_version')]).then(function(r){
 var acc=r[0],mem=r[1],withPhone=mem.filter(function(m){return m.phone}),ok=withPhone.filter(function(m){return m.terms_version}).length,pct=withPhone.length?Math.round(ok/withPhone.length*100):0;
 var byV={};acc.forEach(function(a){byV[a.version]=(byV[a.version]||0)+1});
 v.innerHTML='<div class="kpis"><div class="card kpi"><small>Membres inscrits (avec téléphone)</small><b>'+withPhone.length+'</b><span>doivent accepter les CGV</span></div><div class="card kpi"><small>Ont accepté</small><b>'+ok+'</b><span>'+pct+' % des inscrits</span></div><div class="card kpi"><small>En attente</small><b>'+(withPhone.length-ok)+'</b><span>verront la fenêtre d\'acceptation</span></div><div class="card kpi"><small>Acceptations enregistrées</small><b>'+acc.length+'</b><span>toutes versions</span></div></div>'+
 '<div class="g2"><section class="card"><div class="card-h"><h2>Texte en vigueur</h2></div><div class="card-b" style="display:flex;flex-direction:column;gap:12px"><p style="line-height:1.6">Les CGV s\'affichent à la 4ᵉ étape de l\'inscription et dans une fenêtre bloquante pour les membres qui ne les ont pas encore acceptées. Chaque acceptation est datée et liée au compte.</p><div class="note y">'+ic('edit',16)+'<span>Pour modifier le texte ou publier une nouvelle version, demandez la mise à jour du fichier des CGV du site : tous les membres devront alors accepter la nouvelle version.</span></div><a class="btn btn-o" style="align-self:flex-start" href="'+P.SITE+'/#/cgv" target="_blank" rel="noopener">'+ic('ext',15)+' Lire les CGV sur le site</a></div></section>'+
 '<section class="card"><div class="card-h"><h2>Par version</h2></div><div class="card-b">'+P.hbars(Object.keys(byV).map(function(k){return {c:'Version '+k,n:byV[k]}}),'#048E1E')+'</div></section></div><div id="acc"></div>';
 var t=P.table($('#acc',v),{ph:'Membre, version…',sort:0,dir:-1,search:function(r){return [r.members&&r.members.full_name,r.members&&r.members.phone,r.version].join(' ')},
  cols:[{label:'Acceptées le',k:'accepted_at',render:function(r){return fd(r.accepted_at,1)}},{label:'Membre',nosort:1,render:function(r){return memberCell(r.members,r.member_id)}},{label:'Version',k:'version',render:function(r){return pill(r.version,'g')}}],
  csv:{name:'puzzle-acceptations-cgv',cols:[['Date',function(r){return r.accepted_at}],['Membre',function(r){return r.members&&r.members.full_name}],['Téléphone',function(r){return r.members&&r.members.phone}],['Version',function(r){return r.version}]]},empty:'Aucune acceptation pour le moment.'});
 t.set(acc);bindStatus(v,function(){})})};

/* ================= JOURNAL ================= */
V.journal=function(v){
 var t=P.table(v,{ph:'Admin, table, identifiant…',sort:0,dir:-1,pageSize:40,
  search:function(r){return [r.actor_email,r.table_name,H.TBL_L[r.table_name],r.row_pk,r.action].join(' ')},
  filters:[{k:'a',label:'Action',options:[['insert','Créations'],['update','Modifications'],['delete','Suppressions']],test:function(r,x){return r.action===x}},
   {k:'t',label:'Élément',options:Object.keys(H.TBL_L).map(function(k){return [k,H.TBL_L[k]]}),test:function(r,x){return r.table_name===x}}],
  cols:[{label:'Date',k:'at',render:function(r){return fd(r.at,1)}},{label:'Admin',k:'actor_email'},
   {label:'Action',k:'action',render:function(r){return pill(H.ACT_L[r.action]||r.action,{insert:'g',update:'b',delete:'r'}[r.action])}},
   {label:'Élément',k:'table_name',render:function(r){return esc(H.TBL_L[r.table_name]||r.table_name)}},{label:'Identifiant',k:'row_pk',render:function(r){return '<span class="mono">'+esc(r.row_pk)+'</span>'}},
   {label:'Champs modifiés',nosort:1,render:function(r){return esc(changed(r).join(', ')||'—')}}],
  onRow:function(r){var ch=changed(r);P.drawer(esc(H.ACT_L[r.action]||r.action)+' · '+esc(H.TBL_L[r.table_name]||r.table_name),
   P.kv([['Date',fd(r.at,1)],['Admin',esc(r.actor_email)],['Identifiant','<span class="mono">'+esc(r.row_pk)+'</span>']])+
   (r.action==='update'?'<div class="sec"><h3>Changements</h3>'+(ch.length?P.kv(ch.map(function(k){return [k,'<span style="color:var(--r);text-decoration:line-through">'+esc(fmtv(r.old_data[k]))+'</span> → <b style="color:var(--gd)">'+esc(fmtv(r.new_data[k]))+'</b>']})):'<p class="muted">Aucun champ modifié.</p>')+'</div>':'')+
   (r.old_data?'<div class="sec"><h3>Avant</h3><pre class="json">'+esc(JSON.stringify(r.old_data,null,2))+'</pre></div>':'')+(r.new_data?'<div class="sec"><h3>Après</h3><pre class="json">'+esc(JSON.stringify(r.new_data,null,2))+'</pre></div>':''),null,true)},
  csv:{name:'puzzle-journal-admin',cols:[['Date',function(r){return r.at}],['Admin',function(r){return r.actor_email}],['Action',function(r){return r.action}],['Élément',function(r){return r.table_name}],['Identifiant',function(r){return r.row_pk}],['Champs',function(r){return changed(r)}]]},empty:'Aucune action enregistrée pour le moment.'});
 function changed(r){if(r.action!=='update'||!r.old_data||!r.new_data)return [];return Object.keys(r.new_data).filter(function(k){return JSON.stringify(r.old_data[k])!==JSON.stringify(r.new_data[k])&&k!=='updated_at'})}
 function fmtv(x){return x==null?'∅':typeof x==='object'?JSON.stringify(x):String(x)}
 return P.list('admin_audit','select=*&order=at.desc&limit=3000').then(t.set)};

/* ================= ADMINISTRATEURS ================= */
V.admins=function(v){var sup=H.isSuper();
 var t=P.table(v,{ph:'E-mail…',sort:2,dir:1,
  tools:sup?'<button class="btn btn-p" data-new>'+ic('plus',15)+' Ajouter un admin</button>':'',
  cols:[{label:'E-mail',k:'email',render:function(r){return '<b>'+esc(r.email)+'</b>'+(r.email===(P.session()||{}).email?' '+pill('Vous','y'):'')}},{label:'Rôle',k:'role',render:function(r){return pill(H.ROLE_L[r.role],{super_admin:'r',admin:'b',moderateur:'n'}[r.role])}},
   {label:'Ajouté le',k:'created_at',render:function(r){return fd(r.created_at)}},{label:'Accès',k:'active',render:function(r){return r.active?pill('Actif','g'):pill('Désactivé','n')}}],
  actions:sup?function(r){return '<select class="inp" style="height:30px;width:auto;font-size:12px" data-role="'+esc(r.email)+'">'+Object.keys(H.ROLE_L).map(function(k){return '<option value="'+k+'"'+(k===r.role?' selected':'')+'>'+H.ROLE_L[k]+'</option>'}).join('')+'</select><button class="btn btn-o btn-sm" data-act="'+esc(r.email)+'">'+(r.active?'Désactiver':'Réactiver')+'</button><button class="btn btn-ro btn-sm" data-del="'+esc(r.email)+'">'+ic('trash',13)+'</button>'}:null});
 v.insertAdjacentHTML('afterbegin','<div class="g2"><div class="note">'+ic('key',16)+'<span><b>Rôles.</b> Super admin : tout, y compris la gestion des admins. Admin : tout sauf la gestion des admins. Modérateur : tout sauf les informations privées (pièce d\'identité, banque, assurance) et la gestion des admins.</span></div><div class="note y">'+ic('lock',16)+'<span>Une personne ajoutée ici doit ensuite ouvrir cette page, choisir « Activer mon accès » avec la même adresse e-mail, puis confirmer l\'e-mail reçu.</span></div></div>');
 function reload(){return P.list('admins','select=*&order=created_at').then(t.set)}
 if(sup){v.querySelector('[data-new]').addEventListener('click',function(){var F=[{k:'email',label:'Adresse e-mail',type:'email',req:1,full:1},{k:'role',label:'Rôle',type:'select',req:1,options:Object.keys(H.ROLE_L).map(function(k){return [k,H.ROLE_L[k]]})}];
   var d=P.drawer('Ajouter un administrateur',P.formHtml(F,{role:'moderateur'}),'<button class="btn btn-o" data-x>Annuler</button><button class="btn btn-p" data-save>Ajouter</button>');
   d.querySelector('[data-x]').addEventListener('click',P.closeDrawer);
   d.querySelector('[data-save]').addEventListener('click',function(){var o;try{o=P.readForm(d,F)}catch(x){return P.fail(x)}o.email=o.email.toLowerCase();P.insert('admins',o).then(function(){P.closeDrawer();P.toast('Admin ajouté : il doit maintenant activer son accès');reload()},P.fail)})});
  v.addEventListener('change',function(e){var s=e.target.closest('[data-role]');if(!s)return;P.update('admins',P.eq('email',s.getAttribute('data-role')),{role:s.value}).then(function(){P.toast('Rôle mis à jour')},function(x){P.fail(x);reload()})});
  v.addEventListener('click',function(e){var a=e.target.closest('[data-act]'),d=e.target.closest('[data-del]');
   if(a){var r=t.rows().filter(function(x){return x.email===a.getAttribute('data-act')})[0];P.update('admins',P.eq('email',r.email),{active:!r.active}).then(function(){P.toast(r.active?'Accès désactivé':'Accès réactivé');reload()},P.fail)}
   if(d)P.confirm({title:'Retirer cet administrateur ?',text:esc(d.getAttribute('data-del'))+' perdra immédiatement l\'accès au tableau de bord.',ok:'Retirer',danger:1}).then(function(ok){if(ok)P.remove('admins',P.eq('email',d.getAttribute('data-del'))).then(function(){P.toast('Administrateur retiré');reload()},P.fail)})})}
 return reload()};

/* ================= DÉMARRAGE ================= */
function askNewPassword(){$('#app').innerHTML='<div class="login"><section class="login-r" style="grid-column:1/-1"><div class="login-c"><div class="brand">'+P.logo(28)+'Puzzle <small>ADMIN</small></div><h2>Nouveau mot de passe</h2><p class="muted" style="font-size:13px">Pour '+esc((P.session()||{}).email||'')+'</p><form id="npf" class="sec" novalidate><label class="fld">Nouveau mot de passe<input class="inp" type="password" name="pw" autocomplete="new-password" required><small>10 caractères minimum, avec lettres et chiffres.</small></label><label class="fld">Confirmer<input class="inp" type="password" name="pw2" autocomplete="new-password" required></label><span class="err" id="nperr" role="alert"></span><button class="btn btn-p btn-w" style="height:44px">Enregistrer et entrer</button></form></div></section></div>';
 var f=$('#npf');f.addEventListener('submit',function(e){e.preventDefault();var pw=f.pw.value,er=$('#nperr');if(pw.length<10||!/[A-Za-z]/.test(pw)||!/\d/.test(pw)){er.textContent='Mot de passe : 10 caractères minimum, avec lettres et chiffres.';return}if(pw!==f.pw2.value){er.textContent='Les deux mots de passe ne correspondent pas.';return}
  P.setPassword(pw).then(function(){P.toast('Mot de passe enregistré');boot()},function(x){er.textContent=x.message})})}
function boot(){if(P.session()){P.rpc('admin_role').then(function(r){if(!r){P.logout('Ce compte n\'a pas les droits d\'administration.');return}P.role=r;H.start()},function(){P.logout('Session expirée, reconnectez-vous.')})}
else H.renderLogin()}
var link=P.fromLink();
if(link&&link.error)H.renderLogin({t:link.error,c:'r'});else if(link&&link.type==='recovery')askNewPassword();else boot();
})();
