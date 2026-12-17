(function(){
'use strict';
var $=function(s,r){return (r||document).querySelector(s)};
function esc(v){return v==null?'':String(v).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function norm(s){return String(s||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'')}
function now(){var d=new Date();return ('0'+d.getHours()).slice(-2)+':'+('0'+d.getMinutes()).slice(-2)}
var B='#0064A2',BT='#E1EEF7',BD='#004C7C',Y='#FDDE09',YT='#FFF7C2',YD='#6B5900',G='#048E1E',GT='#E2F3E5',GD='#03701A',INK='#14212B';
var I={home:'M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z',brief:'M4 7h16v12H4zM9 7V5h6v2M4 12h16',heart:'M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z',chat:'M4 5h16v11H8l-4 4z',user:'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c0-4 4-6 8-6s8 2 8 6',bell:'M6 9a6 6 0 0 1 12 0c0 6 2.5 7.5 2.5 7.5h-17S6 15 6 9zM10 20a2 2 0 0 0 4 0',search:'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM20 20l-4-4',check:'M5 12l5 5L20 7',pin:'M12 21s-6-5.3-6-11a6 6 0 0 1 12 0c0 5.7-6 11-6 11zM12 12a2 2 0 1 0 0-4 2 2 0 0 0 0 4z',back:'M15 6l-6 6 6 6',phone:'M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1z',send:'M4 12l16-8-6 16-2-7z',mark:'M6 3h12v18l-6-4-6 4z',x:'M6 6l12 12M18 6L6 18',plus:'M12 5v14M5 12h14',filter:'M4 6h16M7 12h10M10 18h4',shield:'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z',lock:'M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4',clock:'M12 7v5l3 2M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z',cal:'M4 6h16v14H4zM4 10h16M9 3v4M15 3v4',edit:'M4 20h4L19 9l-4-4L4 16zM13 7l4 4',help:'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.7M12 17h.01',out:'M15 4h4v16h-4M10 8l-4 4 4 4M6 12h10',flag:'M5 21V4h11l-2 4 2 4H5',chev:'M9 6l6 6-6 6',tool:'M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.5-.5-.5-2.5z',hand:'M3 7h18v13H3zM8 7V4h8v3M3 13h18',star:'M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.5 6.7 19.4l1.2-6L3.4 9.3l6-.7z',spark:'M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M6 18l2.5-2.5M15.5 8.5L18 6',tv:'M3 6h18v12H3zM8 21h8M10.5 9.5v5l4-2.5z',play:'M8 5v14l11-7z',share:'M18 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM6 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM18 22a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM8.6 13.5l6.8 4M15.4 6.5l-6.8 4',eye:'M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',mic:'M12 3a3 3 0 0 1 3 3v6a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3zM5 11a7 7 0 0 0 14 0M12 18v3',doc:'M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h5'};
function ic(n,s,extra){s=s||22;return '<svg width="'+s+'" height="'+s+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"'+(extra||'')+'><path d="'+I[n]+'"/></svg>'}
var PZ='M20 20H40C40 10 60 10 60 20H80V40C90 40 90 60 80 60V80H60C60 70 40 70 40 80H20V60C30 60 30 40 20 40Z';
function logo(s,c){return '<svg width="'+s+'" height="'+s+'" viewBox="10 0 80 90" aria-hidden="true"><path d="'+PZ+'" fill="'+(c||B)+'"/></svg>'}
function vok(s){s=s||16;return '<svg width="'+s+'" height="'+s+'" viewBox="0 0 24 24" role="img" aria-label="Vérifié"><circle cx="12" cy="12" r="10" fill="'+G+'"/><path d="M7.5 12.5l3 3 6-6.5" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>'}
var HAIR={short:'M33 49C32 31 68 31 67 49C63 40 57 37 50 37C43 37 37 40 33 49Z',scarf:'M29 58C26 26 74 26 71 58C69 45 62 38 50 38C38 38 31 45 29 58Z'};
var HAT={cap:'M33 45C33 27 67 27 67 45ZM48 41H78C78 46 74 47 70 47H48Z',helmet:'M30 47C30 22 70 22 70 47ZM27 45H73V50H27Z',knot:'M62 31a5 5 0 1 0 10 0a5 5 0 1 0-10 0Z'};
var BIB='M34 120V95H66V120ZM35 95L39 81H44L41 95ZM65 95L61 81H56L59 95Z',BEARD='M34 56C36 76 64 76 66 56C61 67 39 67 34 56Z';
var SKIN=[['#6B4329','#5A3721'],['#8A5A3B','#774B30'],['#4E3020','#40271A']];
function av(l,fit,label){
 if(l&&l.photo)return '<img src="'+esc(l.photo)+'" alt="'+(label?esc(label):'')+'" loading="lazy" decoding="async" style="width:100%;height:100%;object-fit:cover;display:block">';
 var sk=SKIN[l.s||0],sc=l.head==='scarf',bg=l.bg||'none';
 var hat=sc?HAT.knot:(l.head==='cap'?HAT.cap:(l.head==='helmet'?HAT.helmet:''));
 var par=fit==='meet'?'xMidYMax meet':'xMidYMin slice';
 return '<svg viewBox="0 0 100 120" preserveAspectRatio="'+par+'" '+(label?'role="img" aria-label="'+esc(label)+'"':'aria-hidden="true"')+'>'+
 '<rect width="100" height="120" fill="'+bg+'"/><circle cx="50" cy="54" r="40" fill="#fff" fill-opacity="'+(l.bg?.22:0)+'"/>'+
 '<path d="M10 120C10 90 28 80 50 80C72 80 90 90 90 120Z" fill="'+l.shirt+'"/>'+(l.bib?'<path d="'+BIB+'" fill="'+l.bib+'"/>':'')+
 '<rect x="43" y="66" width="14" height="18" rx="5" fill="'+sk[1]+'"/><circle cx="33" cy="54" r="4" fill="'+sk[1]+'"/><circle cx="67" cy="54" r="4" fill="'+sk[1]+'"/>'+
 '<ellipse cx="50" cy="52" rx="17" ry="20" fill="'+sk[0]+'"/>'+(l.beard?'<path d="'+BEARD+'" fill="#1E1A17"/>':'')+
 '<circle cx="44" cy="51" r="1.9" fill="#1E1A17"/><circle cx="56" cy="51" r="1.9" fill="#1E1A17"/>'+
 '<path d="M44 60Q50 65 56 60" fill="none" stroke="'+(l.beard?'#F5EDE6':'#1E1A17')+'" stroke-width="1.8" stroke-linecap="round"/>'+
 '<path d="'+(sc?HAIR.scarf:HAIR.short)+'" fill="'+(sc?l.hc:'#1E1A17')+'"/>'+(hat?'<path d="'+hat+'" fill="'+l.hc+'"/>':'')+'</svg>';
}
function avc(w,cls){
 if(w.team) return '<span class="ca '+(cls||'')+'" style="background:'+YT+'">'+logo(30)+'</span>';
 return '<span class="ca '+(cls||'')+'" style="background:'+w.look.bg+'">'+av(w.look,'slice')+'</span>';
}
var PROS=[
 {id:0,n:'Mariama Camara',job:'Aide ménagère',cat:'Ménager',q:'Ratoma',rate:'4,9',rev:128,jobs:210,exp:'6 ans',about:'Ménage, repassage et entretien de maisons et bureaux. Ponctuelle, discrète et soigneuse.',sk:['Ménage complet','Repassage','Cuisine simple'],look:{s:0,shirt:Y,head:'scarf',hc:G,bg:GT}},
 {id:1,n:'Ibrahima Diallo',job:'Électricien bâtiment',cat:'Électricité',q:'Matoto',rate:'4,8',rev:64,jobs:126,exp:'8 ans',about:'Installation et dépannage électrique pour maisons et bureaux. Devis clair avant chaque intervention.',sk:['Installation','Dépannage','Tableau électrique'],look:{s:2,shirt:B,head:'helmet',hc:Y,beard:1,bg:BT}},
 {id:2,n:'Alpha Soumah',job:'Plombier',cat:'Plomberie',q:'Dixinn',rate:'4,7',rev:51,jobs:98,exp:'5 ans',about:'Fuites, sanitaires, chauffe-eau : interventions rapides dans tout Conakry.',sk:['Fuites','Sanitaires','Chauffe-eau'],look:{s:1,shirt:'#E6EAE8',bib:B,head:'cap',hc:B,bg:YT}},
 {id:3,n:'Sékou Kouyaté',job:'Chauffeur particulier',cat:'Chauffeur',q:'Kaloum',rate:'4,7',rev:77,jobs:143,exp:'10 ans',about:'Chauffeur expérimenté, permis B et C. Trajets en ville, aéroport et longues distances.',sk:['Ville','Aéroport','Longue distance'],look:{s:1,shirt:G,head:'cap',hc:INK,beard:1,bg:BT}},
 {id:4,n:'Fatoumata Bah',job:'Développeuse web',cat:'Informatique',q:'Kaloum',rate:'4,9',rev:22,jobs:37,exp:'4 ans',about:'Sites vitrines, boutiques en ligne et applications pour petites entreprises.',sk:['Sites web','E-commerce','Maintenance'],look:{s:0,shirt:INK,head:'scarf',hc:B,bg:YT}},
 {id:5,n:'Aminata Sylla',job:'Nounou',cat:'Nounou',q:'Ratoma',rate:'4,8',rev:40,jobs:64,exp:'7 ans',about:"Garde d'enfants à domicile, aide aux devoirs et sorties. Formée aux premiers secours.",sk:['Garde','Aide aux devoirs','Premiers secours'],look:{s:2,shirt:B,head:'scarf',hc:Y,bg:GT}},
 {id:6,n:'Mamadi Touré',job:'Maçon',cat:'Maçonnerie',q:'Matoto',rate:'4,6',rev:35,jobs:74,exp:'12 ans',about:'Construction, rénovation, carrelage et finitions.',sk:['Construction','Carrelage','Rénovation'],look:{s:0,shirt:'#E6EAE8',bib:G,head:'helmet',hc:'#FFFFFF',bg:BT}},
 {id:7,n:'Kadiatou Barry',job:'Traiteur & événementiel',cat:'Événementiel',q:'Kaloum',rate:'4,8',rev:46,jobs:89,exp:'9 ans',about:"Repas, décoration et organisation pour mariages, baptêmes et fêtes d'entreprise.",sk:['Traiteur','Décoration','Organisation'],look:{s:1,shirt:Y,head:'scarf',hc:B,bg:GT}}
];
var REVS=[['Aïcha D.','Travail sérieux et ponctuel, je recommande.'],['Moussa K.','Très professionnel, prix correct.'],['Fanta S.','Rapide et efficace, très bon contact.'],['Oumar B.','Je referai appel sans hésiter.']];
var PEOPLE=[
 {id:'d0',n:'Aïssatou',age:27,job:'Comptable',q:'Ratoma',mutual:1,bio:'Je cherche une relation sincère, fondée sur le respect et des projets communs.',tags:['Cuisine','Lecture','Voyages'],look:{s:1,shirt:Y,head:'scarf',hc:G,bg:'#CDEBD3'}},
 {id:'d1',n:'Hawa',age:29,job:'Enseignante',q:'Matoto',mutual:0,bio:"Souriante et curieuse, j'aime les échanges simples et vrais.",tags:['Couture','Danse','Nature'],look:{s:0,shirt:G,head:'scarf',hc:Y,bg:YT}},
 {id:'d2',n:'Mariam',age:26,job:'Infirmière',q:'Dixinn',mutual:1,bio:'Généreuse et posée, je souhaite construire une famille.',tags:['Musique','Famille','Cinéma'],look:{s:2,shirt:B,head:'scarf',hc:Y,bg:'#CFE3F3'}},
 {id:'d3',n:'Kadiatou',age:30,job:'Commerçante',q:'Kaloum',mutual:0,bio:'Entrepreneuse, je cherche un homme sérieux et ambitieux.',tags:['Commerce','Voyages','Cuisine'],look:{s:1,shirt:G,head:'scarf',hc:B,bg:YT}}
];
var VIDEO_BASE='https://pooxfwuyjnyvvuiumaud.supabase.co/storage/v1/object/public/emission/';
var EPISODES=[
 {id:1,n:1,slug:'decouvrir-puzzle',t:'Découvrez Puzzle en une minute',sum:'Personnel qualifié, prestataires, partenaires et rencontres sérieuses : comment Puzzle vous met en relation, étape par étape.',cat:'Présentation',dur:54,src:VIDEO_BASE+'puzzle-presentation.mp4',yt:null,st:'published',at:'2026-11-19',views:0,likes:0,look:{bg:B,fg:'#FFFFFF',accent:Y,icon:'spark'}},
 {id:2,n:2,slug:'portrait-electricien',t:'Portrait : un électricien de Matoto',sum:'Une journée avec un prestataire vérifié Puzzle : ses chantiers, ses clients et ses conseils.',cat:'Portraits de pros',st:'upcoming',views:0,likes:0,look:{bg:Y,fg:INK,accent:B,icon:'tool'}},
 {id:3,n:3,slug:'choisir-nounou',t:'Bien choisir sa nounou',sum:'Les questions à poser, les vérifications à faire et les bons réflexes avant de confier ses enfants.',cat:'Conseils',st:'upcoming',views:0,likes:0,look:{bg:G,fg:'#FFFFFF',accent:Y,icon:'user'}},
 {id:4,n:4,slug:'rencontres-serieuses',t:'Rencontres sérieuses : comment ça marche ?',sum:"Profils vérifiés, mode discret, premier rendez-vous en sécurité : tout sur l'espace Rencontres.",cat:'Rencontres',st:'upcoming',views:0,likes:0,look:{bg:BD,fg:'#FFFFFF',accent:Y,icon:'heart'}},
 {id:5,n:5,slug:'coulisses-verification',t:'Dans les coulisses de la vérification',sum:"Comment l'équipe Puzzle vérifie chaque profil : téléphone, pièce d'identité et entretien.",cat:'Coulisses',st:'upcoming',views:0,likes:0,look:{bg:BT,fg:BD,accent:G,icon:'shield'}},
 {id:6,n:6,slug:'trouver-partenaire',t:'Entrepreneurs : trouver le bon partenaire',sum:'Des entrepreneurs de Conakry racontent comment ils ont trouvé associés et fournisseurs.',cat:'Partenaires',st:'upcoming',views:0,likes:0,look:{bg:GT,fg:GD,accent:B,icon:'hand'}}
];
var CATS_P=[
 ['Ménager',BT,B,'#B8D6EB','M16 3l-5 9M6 12h9l2 9H4zM8.5 16v5M12.5 16v5'],
 ['Nounou',GT,GD,'#BDE3C4','M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM6 21c0-3 3-5 6-5s6 2 6 5z'],
 ['Cuisinier',YT,YD,'#FDE968','M7 14a4 4 0 0 1-1-7.9A5 5 0 0 1 15.5 5 4 4 0 0 1 17 14zM7 14v6h10v-6'],
 ['Repassage',BT,B,'#B8D6EB','M3 17h18v-2a6 6 0 0 0-6-6H9M3 17l3-6h12M6 20h12'],
 ['Grand ménage',GT,GD,'#BDE3C4','M5 10h14l-2 10H7zM8 10a4 4 0 0 1 8 0M19 2v4M17 4h4'],
 ['Jardinage',GT,GD,'#BDE3C4','M12 21v-9M12 12C12 7 8 4 4 4c0 5 3 8 8 8zM12 15c0-4 3-7 8-7 0 4-3 7-8 7z'],
 ['Gardiennage',YT,YD,'#FDE968','M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM9 12l2 2 4-4'],
 ['Surveillance',BT,B,'#B8D6EB','M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z'],
 ['Répétiteur de maison',YT,YD,'#FDE968','M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 21V5M8 7h7M8 11h5']
];
var CATS_S=[['Plomberie',BT,B,'#B8D6EB','M4 10h9a3 3 0 0 1 3 3v2h3v4h-6v-4a1 1 0 0 0-1-1H4zM7 6v4'],['Électricité',YT,YD,'#FDE968','M13 2L5 14h6l-1 8 8-12h-6z'],['Maçonnerie',YT,YD,'#FDE968','M3 20h18M5 20V9h6v11M13 20V5h6v15'],['Chauffeur',GT,GD,'#BDE3C4','M5 16V11l2-5h10l2 5v5zM5 16v3M19 16v3M8 13h.01M16 13h.01'],['Informatique',BT,B,'#B8D6EB','M3 5h18v11H3zM8 20h8M12 16v4'],['Événementiel',YT,YD,'#FDE968','M4 21l3-12 8 8zM14 3v3M19 6l-2 2M21 11h-3']];
var CATS=CATS_P.concat(CATS_S);
var CAT_ALIAS={'Ménage':'Ménager'};
function fixCats(){PROS.forEach(function(p){if(p&&CAT_ALIAS[p.cat])p.cat=CAT_ALIAS[p.cat]})}
var QUARTIERS=['Kaloum','Dixinn','Matam','Ratoma','Matoto','Coyah','Dubréka','Autre ville'];
var REPLIES={Service:['Bonjour ! Merci pour votre message, je regarde et je reviens vers vous.',"D'accord, c'est noté. Quel jour vous arrange ?",'Parfait, je peux passer pour voir le travail.'],Rencontre:["Merci, c'est gentil ! Parlez-moi un peu de vous.",'Avec plaisir. Que faites-vous dans la vie ?','Je suis contente de faire votre connaissance.'],Puzzle:['Merci, notre équipe vous répond sous 24 h.']};
function defaults(){return {
 onboarded:false,user:{name:'',q:'Ratoma',phone:''},goals:{personnel:true,rencontre:true},favs:[1],needs:[],idx:0,likes:[],cat:'Tous',q:'',mf:'Tous',
 eplikes:[],epalerts:[],emcat:'Tous',pending:null,
 prefs:{who:'Une femme',min:24,max:32,type:'Mariage'},priv:{discret:true,hide:true,notif:true},interview:false,
 notifs:[{id:1,t:"Votre pièce d'identité a été vérifiée.",at:'Lun.',read:false,i:'shield'},{id:2,t:'Mariama Camara vous a écrit.',at:'08:12',read:false,i:'chat',href:'#/messages/c0'}],
 convos:[
  {id:'c0',k:'pro',ref:0,tag:'Service',t:'08:12',unread:2,msgs:[['o',"Bonjour, j'ai vu votre demande de ménage sur Puzzle."],['me','Bonjour Mariama ! Vous êtes disponible à Ratoma ?'],['o','Oui, je peux commencer lundi matin.']]},
  {id:'c1',k:'date',ref:'d0',tag:'Rencontre',t:'Hier',unread:0,msgs:[['me','Bonjour Aïssatou, votre profil m’a beaucoup plu.'],['o','Merci pour votre message, enchantée !']]},
  {id:'c2',k:'pro',ref:1,tag:'Service',t:'Hier',unread:0,msgs:[['me',"Pouvez-vous refaire l'installation électrique d'un 3 pièces ?"],['o',"Bien sûr. Le devis est prêt, je vous l'envoie."]]},
  {id:'c3',k:'team',tag:'Puzzle',t:'Lun.',unread:1,msgs:[['o','Bienvenue sur Puzzle !'],['o','Votre pièce d’identité a bien été vérifiée.']]}
 ]};}
var KEY='puzzle-demo-v2',S;
try{S=Object.assign(defaults(),JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){S=defaults()}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
function who(c){if(c.k==='pro')return PROS[c.ref];if(c.k==='date')return PEOPLE.filter(function(p){return p.id===c.ref})[0];return {n:'Équipe Puzzle',team:true}}
function convFor(k,ref,tag){var c=S.convos.filter(function(x){return x.k===k&&x.ref===ref})[0];if(!c){c={id:'c'+Date.now(),k:k,ref:ref,tag:tag,t:now(),unread:0,msgs:[]};S.convos.unshift(c);save()}return c}
function unreadMsgs(){return S.convos.reduce(function(a,c){return a+(c.unread||0)},0)}
function unreadNotifs(){return S.notifs.filter(function(n){return !n.read}).length}
function db(n,a){try{if(window.PuzzleDB)window.PuzzleDB.call(n,a)}catch(e){}}
function memberData(){return {name:S.user.name,phone:S.user.phone,commune:S.user.q,goals:Object.keys(S.goals).filter(function(k){return S.goals[k]})}}
function first(){return (S.user.name||'Invité').split(' ')[0]}
var ME={look:{s:0,shirt:B,bg:'#CFE3F3'}};
function syncMe(){ME.look.photo=(S&&S.user&&S.user.photo)||null;var h=document.querySelector('a.me');if(h)h.innerHTML=av(ME.look,'slice')}
function shrink(file,max){return new Promise(function(ok,ko){if(!file||!/^image\//.test(file.type))return ko(new Error('Choisissez une image (JPEG, PNG…)'));
 var u=URL.createObjectURL(file),im=new Image();im.onload=function(){var k=Math.min(1,max/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);
  c.getContext('2d').drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);ok(c.toDataURL('image/jpeg',.85))};im.onerror=function(){URL.revokeObjectURL(u);ko(new Error('Image illisible'))};im.src=u})}
function toast(msg,icon){var t=document.createElement('div');t.className='toast';t.innerHTML='<span class="tic">'+ic(icon||'check',15)+'</span><span>'+esc(msg)+'</span>';$('#toasts').appendChild(t);setTimeout(function(){t.classList.add('out');setTimeout(function(){t.remove()},300)},2800)}
var lastFocus=null;
function modal(html,cls,locked){closeModal(true);lastFocus=document.activeElement;var o=document.createElement('div');o.className='ov';o.id='ov';if(locked)o.setAttribute('data-locked','1');o.innerHTML='<div class="sheet '+(cls||'')+'" role="dialog" aria-modal="true">'+html+'</div>';if(!locked)o.addEventListener('click',function(e){if(e.target===o)closeModal()});document.body.appendChild(o);document.body.style.overflow='hidden';setTimeout(function(){var f=o.querySelector('input:not([type=checkbox]):not([type=radio]),select,textarea,.btn');if(f)f.focus()},60)}
function closeModal(now){var o=$('#ov');if(!o)return;if(!now&&o.hasAttribute('data-locked'))return;document.body.style.overflow='';if(now){o.remove();return}o.classList.add('closing');setTimeout(function(){o.remove()},230);if(lastFocus&&lastFocus.focus)lastFocus.focus()}
function mh(t){return '<div class="mh"><h2>'+t+'</h2><button type="button" data-a="close" aria-label="Fermer">'+ic('x',18)+'</button></div>'}
function opts(list,sel){return list.map(function(v){return '<option'+(v===sel?' selected':'')+'>'+esc(v)+'</option>'}).join('')}
var cur={name:null,id:null},shellBuilt=false;
function parse(){var p=location.hash.replace(/^#\/?/,'').split('/');return {name:p[0]||'',id:p[1]?decodeURIComponent(p[1]):null}}
function go(h){if(location.hash===h)route();else location.hash=h}
function route(){
 var r=parse();
 if(!S.onboarded&&r.name!=='bienvenue'){if(r.name&&V[r.name]){S.pending=location.hash;save()}location.replace('#/bienvenue');return}
 if(S.onboarded&&(r.name===''||r.name==='bienvenue')){location.replace('#/accueil');return}
 if(r.name==='bienvenue'){shellBuilt=false;closeModal(true);renderOb();cur=r;return}
 if(!V[r.name]){location.replace('#/accueil');return}
 if(!shellBuilt)buildShell();
 var changed=r.name!==cur.name||r.id!==cur.id;cur=r;
 updShell();draw(changed);if(changed)window.scrollTo({top:0,behavior:'instant'in window?'instant':'auto'});
 if(needsCgv()&&r.name!=='cgv')cgvGate();
}
var CGV=window.PUZZLE_CGV||{version:'0',title:'Conditions générales',updated:'',sections:[]};
function needsCgv(){return !!(S.user&&S.user.phone)&&S.cgvV!==CGV.version}
function cgvHtml(){return '<div class="cgv">'+CGV.sections.map(function(s){return '<h3>'+s[0]+'</h3>'+s[1]}).join('')+'</div>'}
function cgvCheck(){return '<label class="chk"><input type="checkbox" name="ok" value="1"><span>J\'ai lu et j\'accepte les conditions générales d\'utilisation et de vente de Puzzle, y compris la partie sur les données personnelles.</span></label><span class="err" id="cgverr" role="alert"></span>'}
function cgvOk(d){if(d.get('ok'))return true;var e=$('#cgverr');if(e)e.textContent='Cochez la case pour accepter les conditions générales.';return false}
function cgvAccept(){S.cgvV=CGV.version;S.cgvAt=new Date().toISOString();save();db('cgv',{version:CGV.version})}
function cgvGate(){modal('<div class="mh"><h2>Conditions générales</h2></div><p class="muted" style="font-size:14px;line-height:1.5">Pour continuer à utiliser Puzzle, lisez et acceptez nos conditions générales (version du '+esc(CGV.updated)+').</p><div class="cgvbox">'+cgvHtml()+'</div>'+
 '<form data-f="cgvgate" style="display:flex;flex-direction:column;gap:12px" novalidate>'+cgvCheck()+'<button class="btn btn-p btn-w">Accepter et continuer</button><button type="button" class="link" data-a="logout">Je refuse et je me déconnecte</button></form>','cgvm',true)}
var TITLES={accueil:'Accueil',services:'Talents & services',pro:'Prestataire',rencontres:'Rencontres',emission:'L\'émission Puzzle',messages:'Messages',profil:'Mon profil',cgv:'Conditions générales'};
var NAV=[['accueil','Accueil','home'],['services','Services','brief'],['rencontres','Rencontres','heart'],['emission','Émission','tv'],['messages','Messages','chat'],['profil','Profil','user']];
function buildShell(){syncMe();
 shellBuilt=true;
 $('#app').innerHTML='<div class="shell"><aside class="side"><a href="#/accueil" class="logo">'+logo(34)+'Puzzle</a><nav class="navv" aria-label="Menu principal">'+
 NAV.map(function(n){return '<a href="#/'+n[0]+'" class="ni" data-nav="'+n[0]+'">'+ic(n[2])+'<span>'+n[1]+'</span>'+(n[0]==='messages'?'<span class="bdg" data-badge></span>':'')+'</a>'}).join('')+
 '</nav><div class="promo"><b>Besoin d\'un pro ?</b><span>Décrivez votre besoin, Puzzle vous propose des profils vérifiés.</span><button class="btn btn-d btn-sm" data-a="need">Publier un besoin</button></div></aside>'+
 '<div class="main"><header class="mhead"><a href="#/accueil" class="logo">'+logo(30)+'Puzzle</a><button class="ib" data-a="notifs" aria-label="Notifications">'+ic('bell',20)+'<span class="dot" data-ndot></span></button></header>'+
 '<div class="wrap"><div class="top"><div class="tt"><small>Bonjour, <span data-first></span></small><h1 id="ptitle"></h1></div>'+
 '<form data-f="search" role="search"><label class="sbox">'+ic('search',20)+'<span class="sr">Rechercher</span><input name="q" placeholder="Un talent, un service, un métier…" autocomplete="off"></label></form>'+
 '<button class="ib" data-a="notifs" aria-label="Notifications">'+ic('bell',20)+'<span class="dot" data-ndot></span></button><a href="#/profil" class="me" aria-label="Mon profil" style="background:'+ME.look.bg+'">'+av(ME.look,'slice')+'</a></div>'+
 '<main id="view" class="view"></main></div></div>'+
 '<nav class="bnav" aria-label="Menu principal">'+NAV.map(function(n){return '<a href="#/'+n[0]+'" data-nav="'+n[0]+'" aria-label="'+n[1]+'">'+ic(n[2])+'<span>'+n[1]+'</span>'+(n[0]==='messages'?'<span class="bdg" data-badge></span>':'')+'</a>'}).join('')+'</nav></div>';
}
function updShell(){
 var nm=cur.name==='pro'?'services':cur.name==='cgv'?'profil':cur.name;
 document.querySelectorAll('[data-nav]').forEach(function(a){var on=a.getAttribute('data-nav')===nm;a.classList.toggle('on',on);if(on)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
 var u=unreadMsgs();document.querySelectorAll('[data-badge]').forEach(function(b){b.textContent=u?u:''});
 var nn=unreadNotifs();document.querySelectorAll('[data-ndot]').forEach(function(d){d.style.display=nn?'':'none'});
 document.querySelectorAll('[data-first]').forEach(function(e){e.textContent=first()});
 var t=$('#ptitle');if(t)t.textContent=TITLES[cur.name]||'';
 document.title=(TITLES[cur.name]||'Accueil')+' · Puzzle';
}
function draw(anim){var v=$('#view');v.className='view'+(anim?' enter':'');v.innerHTML=V[cur.name](cur);if(AFTER[cur.name])AFTER[cur.name]()}
function topCard(p){var f=S.favs.indexOf(p.id)>-1;return '<article class="card tc lift"><a href="#/pro/'+p.id+'" class="tph" style="background:'+p.look.bg+'">'+av(p.look,'meet',p.n+', '+p.job)+'<span class="rt"><i>★</i> '+p.rate+'</span></a>'+
 '<button class="fav'+(f?' on':'')+'" data-a="fav" data-v="'+p.id+'" aria-pressed="'+f+'" aria-label="Ajouter '+esc(p.n)+' aux favoris">'+ic('mark',18)+'</button>'+
 '<div class="tb"><a href="#/pro/'+p.id+'" class="tn">'+esc(p.n)+' '+vok()+'</a><span class="tj">'+esc(p.job)+'</span><span class="tm">'+esc(p.q)+' · '+p.jobs+' missions</span><button class="btn btn-p btn-sm" data-a="contact" data-v="'+p.id+'">Contacter</button></div></article>'}
function proCard(p){var f=S.favs.indexOf(p.id)>-1;return '<article class="card pc lift"><button class="fav'+(f?' on':'')+'" data-a="fav" data-v="'+p.id+'" aria-pressed="'+f+'" aria-label="Ajouter '+esc(p.n)+' aux favoris">'+ic('mark',18)+'</button>'+
 '<div class="pcr"><a href="#/pro/'+p.id+'" class="pav" style="background:'+p.look.bg+'">'+av(p.look,'slice',p.n)+'</a><div class="pin"><div><a href="#/pro/'+p.id+'" class="tn">'+esc(p.n)+' '+vok()+'</a><div class="tj" style="margin-top:3px">'+esc(p.job)+'</div><div class="tm" style="margin-top:3px">'+esc(p.q)+', Conakry</div></div>'+
 '<div class="stats"><div><small>Note</small><b><span style="color:#C9A400">★</span> '+p.rate+'</b></div><div><small>Missions</small><b>'+p.jobs+'</b></div><div><small>Tarif</small><b>'+esc(p.price||'Sur devis')+'</b></div></div></div></div>'+
 '<div class="two"><a href="#/pro/'+p.id+'" class="btn btn-o btn-sm">Voir le profil</a><button class="btn btn-p btn-sm" data-a="contact" data-v="'+p.id+'">Contacter</button></div></article>'}
function filtered(){var q=norm(S.q);return PROS.filter(function(p){return (S.cat==='Tous'||p.cat===S.cat)&&(!q||norm(p.n+' '+p.job+' '+p.cat+' '+p.q+' '+p.sk.join(' ')).indexOf(q)>-1)})}
function results(){var l=filtered();if(!l.length)return '<div class="card empty"><span class="ei">'+ic('search',32)+'</span><b>Aucun profil trouvé</b><span class="muted">Publiez votre besoin : nous trouvons la bonne personne pour vous.</span><button class="btn btn-y" data-a="need">'+ic('plus',18)+' Publier un besoin</button></div>';
 return '<p class="tm" style="font-weight:600;margin-bottom:12px">'+l.length+(l.length>1?' profils vérifiés disponibles':' profil vérifié disponible')+'</p><div class="grid plist stag">'+l.map(proCard).join('')+'</div>'}
function needsBlock(){if(!S.needs.length)return '';return '<section class="sec"><div class="sh"><h2 class="h2">Mes demandes</h2></div><div class="grid stag">'+S.needs.slice(0,3).map(function(n){return '<div class="card need"><span class="ni2">'+ic('brief',20)+'</span><div><b>'+esc(n.cat)+' · '+esc(n.q)+'</b><small>'+esc(n.txt.slice(0,70))+(n.txt.length>70?'…':'')+'</small></div><span class="st">'+esc(n.st)+'</span></div>'}).join('')+'</div></section>'}
function catTile(c){return '<button class="card cat lift" data-a="cat" data-v="'+esc(c[0])+'"><span class="ci" style="background:'+c[1]+'"><svg width="26" height="26" viewBox="0 0 24 24" fill="'+c[3]+'" stroke="'+c[2]+'" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+c[4]+'"/></svg></span>'+esc(c[0])+'</button>'}
function catSec(title,list){return '<section class="sec"><div class="sh"><h2 class="h2">'+title+'</h2><a href="#/services" class="more" data-a="cat" data-v="Tous">Voir tout</a></div><div class="grid cats">'+list.map(catTile).join('')+'</div></section>'}
var V={},AFTER={};
V.accueil=function(){
 var fp=PROS.filter(Boolean),faces=[[fp[1%fp.length],0,10,130],[fp[0],150,0,150],[fp[3%fp.length],110,120,104]];
 return '<section class="hero"><svg class="bgp" width="300" height="300" viewBox="0 0 100 100" aria-hidden="true"><path d="'+PZ+'" fill="#fff"/></svg><div class="ht"><span class="tag">MISE EN RELATION · GUINÉE</span><h1>Trouver le bon profil</h1><p class="hsub">Professionnel / personnel</p><p>Personnel qualifié, prestataires fiables, partenaires et relations sérieuses : des profils vérifiés par Puzzle.</p>'+
 '<form class="hs" data-f="search" role="search"><label class="sbox">'+ic('search',20)+'<span class="sr">Que recherchez-vous ?</span><input name="q" placeholder="Électricien, nounou, chauffeur…" autocomplete="off"></label><button class="btn btn-y">Rechercher</button></form></div>'+
 '<div class="faces">'+faces.map(function(f){return '<a href="#/pro/'+f[0].id+'" class="face" style="left:'+f[1]+'px;top:'+f[2]+'px;width:'+f[3]+'px;height:'+f[3]+'px;background:'+f[0].look.bg+'">'+av(f[0].look,'slice',f[0].n)+'</a>'}).join('')+'<span class="vb">'+vok()+' Profils vérifiés</span></div></section>'+
 needsBlock()+
 '<section class="sec"><h2 class="h2">Que cherchez-vous ?</h2><div class="grid pillars">'+[
  ['Personnel qualifié','Ménage, nounou, cuisinier…',BT,B,'user','services'],['Prestataires','BTP, informatique, événementiel…',YT,YD,'tool','services'],['Partenaires pro','Associés, fournisseurs, réseau',BT,B,'hand','services'],['Rencontres sérieuses','Profils vérifiés, discrétion',GT,GD,'heart','rencontres']
 ].map(function(p){return '<a href="#/'+p[5]+'" class="card pil lift"><span class="pi" style="background:'+p[2]+';color:'+p[3]+'">'+ic(p[4],26)+'</span><span><b>'+p[0]+'</b><span>'+p[1]+'</span></span></a>'}).join('')+'</div></section>'+
 catSec('Personnel qualifié',CATS_P)+catSec('Prestataires',CATS_S)+
 '<section class="sec"><div class="sh"><h2 class="h2">Les mieux notés près de vous</h2><a href="#/services" class="more" data-a="cat" data-v="Tous">Voir tout</a></div><div class="grid tops">'+PROS.filter(Boolean).slice().sort(function(a,b){return b.rate.localeCompare(a.rate)||a.id-b.id}).slice(0,4).map(topCard).join('')+'</div></section>'+
 emTeaser()+
 '<section class="grid trust">'+[['Profils vérifiés',"Téléphone, pièce d'identité et entretien avec l'équipe Puzzle.",GT,GD,'shield'],['Avis après chaque mission','Les notes aident à choisir les meilleurs prestataires.',YT,YD,'star'],['Échanges protégés','Discutez dans Puzzle sans partager votre numéro.',BT,B,'lock']].map(function(t){return '<div class="tr" style="background:'+t[2]+'"><span class="ti" style="color:'+t[3]+'">'+ic(t[4])+'</span><div><b>'+t[0]+'</b><span>'+t[1]+'</span></div></div>'}).join('')+'</section>';
};
V.services=function(){
 return '<div class="sec"><h1 class="mt">Talents &amp; services</h1><div class="srow"><label class="sbox">'+ic('search',20)+'<span class="sr">Rechercher un prestataire</span><input id="q" value="'+esc(S.q)+'" placeholder="Métier, nom, quartier…" autocomplete="off"></label><button class="btn btn-y" data-a="need">'+ic('plus',18)+' Publier un besoin</button></div>'+
 '<div class="chips" id="chips">'+chips()+'</div></div><div id="results">'+results()+'</div>';
};
function chips(){return ['Tous'].concat(CATS.map(function(c){return c[0]})).map(function(c){return '<button class="chip'+(S.cat===c?' on':'')+'" data-a="cat" data-v="'+c+'" aria-pressed="'+(S.cat===c)+'">'+c+'</button>'}).join('')}
V.pro=function(r){
 var p=PROS[+r.id];if(!p)return '<div class="card empty"><b>Profil introuvable</b><a href="#/services" class="btn btn-p">Voir les prestataires</a></div>';
 var f=S.favs.indexOf(p.id)>-1;
 return '<button class="back" data-a="back">'+ic('back',20)+' Retour</button><div class="pro"><div class="proph" style="background:'+p.look.bg+'">'+av(p.look,'meet',p.n+', '+p.job)+'<span class="vb">'+vok()+' Vérifié par Puzzle</span></div>'+
 '<div class="card prob"><div class="sh" style="align-items:flex-start"><div><h1>'+esc(p.n)+'</h1><div class="tj" style="font-size:15px;margin-top:4px">'+esc(p.job)+'</div></div><button class="fav'+(f?' on':'')+'" style="position:static;border:1px solid var(--line);box-shadow:none" data-a="fav" data-v="'+p.id+'" aria-pressed="'+f+'" aria-label="Favori">'+ic('mark',18)+'</button></div>'+
 '<div class="pmeta"><span><b style="color:#C9A400">★</b> <b style="color:var(--ink)">'+p.rate+'</b> ('+p.rev+' avis)</span><span>'+ic('pin',16)+esc(p.q)+', Conakry</span><span>'+ic('clock',16)+'Répond en ~1 h</span></div>'+
 '<div class="box3"><div><b>'+p.exp+'</b><small>Expérience</small></div><div><b>'+p.jobs+'</b><small>Missions</small></div><div><b>'+esc(p.price||'Sur devis')+'</b><small>Tarif</small></div></div>'+
 '<div class="sec" style="gap:8px"><b>À propos</b><p style="font-size:14px;line-height:1.6;color:#46525B">'+esc(p.about)+'</p></div>'+
 '<div class="sec" style="gap:8px"><b>Services proposés</b><div class="chips">'+p.sk.map(function(s){return '<span class="chip" style="cursor:default">'+ic('check',14)+esc(s)+'</span>'}).join('')+'</div></div>'+
 '<div class="sec" style="gap:8px"><b>Avis clients</b>'+(p.reviews&&p.reviews.length?p.reviews.slice(0,2):[REVS[p.id%4],REVS[(p.id+1)%4]]).map(function(r){return '<div class="rev"><b>'+esc(r[0])+' · <span style="color:#C9A400">★★★★★</span></b>'+esc(r[1])+'</div>'}).join('')+'</div>'+
 '<div class="two"><button class="btn btn-l" data-a="contact" data-v="'+p.id+'">'+ic('chat',18)+' Message</button><button class="btn btn-p" data-a="book" data-v="'+p.id+'">'+ic('cal',18)+' Réserver</button></div></div></div>';
};
V.rencontres=function(){
 var p=PEOPLE[S.idx];
 var card=p?'<div class="dc" id="dc" data-id="'+p.id+'" style="background:'+p.look.bg+'">'+av(p.look,'meet','Profil de '+p.n)+'<span class="stamp l">INTÉRESSÉ</span><span class="stamp n">PASSER</span>'+
  '<div class="dt"><span class="vb">'+vok(14)+' Profil vérifié</span><span class="cnt">'+(S.idx+1)+' / '+PEOPLE.length+'</span></div>'+
  '<div class="dinfo"><h2>'+esc(p.n)+', '+p.age+'</h2><small>'+esc(p.job)+' · '+esc(p.q)+', Conakry</small><p>'+esc(p.bio)+'</p><div class="chips" style="gap:6px"><span class="tg y">Relation sérieuse</span>'+p.tags.map(function(t){return '<span class="tg">'+esc(t)+'</span>'}).join('')+'</div></div></div>'
  :'<div class="card empty" style="height:100%;justify-content:center"><span class="ei" style="background:'+GT+';color:'+GD+'">'+ic('heart',32)+'</span><b>Vous avez vu tous les profils du jour</b><span class="muted">Revenez demain pour de nouvelles suggestions.</span><button class="btn btn-p" data-a="restart">Revoir les profils</button></div>';
 return '<div class="sec"><h1 class="mt">Rencontres</h1><div class="dtop"><span class="pillg">'+ic('shield',14)+' Relations sérieuses · mode discret '+(S.priv.discret?'activé':'désactivé')+'</span><button class="btn btn-o btn-sm" data-a="prefs">'+ic('filter',18)+' Préférences</button></div></div>'+
 '<div class="dating"><div class="dl"><div class="dstack">'+card+'</div>'+(p?'<div class="dact"><button class="rb" data-a="swipe" data-v="n" aria-label="Passer">'+ic('x',26)+'</button><button class="rb big" data-a="swipe" data-v="l" aria-label="Intéressé"><svg width="34" height="34" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="'+I.heart+'"/></svg></button><button class="rb" style="color:'+B+'" data-a="dmsg" aria-label="Envoyer un message">'+ic('chat',24)+'</button></div><p class="hint">Astuce : faites glisser la carte à droite (intéressé) ou à gauche (passer).</p>':'')+'</div>'+
 '<div class="dr"><div class="card" style="padding:18px"><div class="sh" style="margin-bottom:6px"><b style="font-size:16px">Mes préférences</b><button class="more" data-a="prefs">Modifier</button></div>'+
 '<div class="prow"><span class="muted">Je recherche</span><b>'+esc(S.prefs.who)+', '+S.prefs.min+'–'+S.prefs.max+' ans</b></div><div class="prow"><span class="muted">Ville</span><b>Conakry</b></div><div class="prow"><span class="muted">Type de relation</span><b>'+esc(S.prefs.type)+'</b></div></div>'+
 '<div class="card" style="padding:18px;background:'+GT+';border:0;display:flex;flex-direction:column;gap:10px"><b style="font-size:16px;color:'+GD+'">Rencontrer en toute sécurité</b><span style="font-size:13px;line-height:1.5;color:#1F3A24">Échangez d\'abord sur Puzzle, rencontrez-vous dans un lieu public et signalez tout comportement suspect à notre équipe.</span><button class="btn btn-o btn-sm" style="align-self:flex-start;color:'+GD+';border-color:'+G+'" data-a="report">'+ic('flag',16)+' Signaler un profil</button></div></div></div>';
};
AFTER.rencontres=function(){var c=$('#dc');if(!c)return;var x0=0,dx=0,down=false;
 c.addEventListener('pointerdown',function(e){down=true;x0=e.clientX;dx=0;c.classList.add('drag');c.setPointerCapture(e.pointerId)});
 c.addEventListener('pointermove',function(e){if(!down)return;dx=e.clientX-x0;c.style.transform='translateX('+dx+'px) rotate('+dx/18+'deg)';c.querySelector('.stamp.l').style.opacity=Math.max(0,Math.min(1,dx/90));c.querySelector('.stamp.n').style.opacity=Math.max(0,Math.min(1,-dx/90))});
 function up(){if(!down)return;down=false;c.classList.remove('drag');if(dx>100)swipe('l');else if(dx<-100)swipe('n');else{c.classList.add('fly');c.style.transform='';c.querySelectorAll('.stamp').forEach(function(s){s.style.opacity=0});setTimeout(function(){c.classList.remove('fly')},450)}}
 c.addEventListener('pointerup',up);c.addEventListener('pointercancel',up)};
function swipe(dir){var c=$('#dc');if(!c||c.dataset.busy)return;c.dataset.busy=1;var p=PEOPLE[S.idx];c.classList.remove('drag');c.classList.add('fly');c.querySelector('.stamp.'+dir).style.opacity=1;
 c.style.transform=dir==='l'?'translateX(130%) rotate(18deg)':'translateX(-130%) rotate(-18deg)';c.style.opacity=0;
 if(dir==='l'){S.likes.push(p.id)}S.idx++;save();db('like',{profile:p.id,liked:dir==='l'});
 setTimeout(function(){draw(false);if(dir==='l'&&p.mutual)matchModal(p);else if(dir==='l')toast('Intérêt envoyé à '+p.n,'heart')},430)}
function matchModal(p){modal('<div class="match" style="display:flex;flex-direction:column;gap:14px"><div class="duo">'+avc(ME)+avc(p)+'</div><span class="hb"><svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="'+I.heart+'"/></svg></span><h2 style="font-size:24px;font-weight:800">C\'est réciproque !</h2><p class="muted">'+esc(p.n)+' est aussi intéressée par votre profil. Faites connaissance en toute discrétion.</p><button class="btn btn-g btn-w" data-a="dmsg" data-v="'+p.id+'">Écrire à '+esc(p.n)+'</button><button class="link" data-a="close">Continuer à découvrir</button></div>','match')}
V.messages=function(r){
 var list=S.convos.filter(function(c){return S.mf==='Tous'||c.tag===S.mf});
 var sel=r.id?S.convos.filter(function(c){return c.id===r.id})[0]:null;
 var shown=sel||(window.innerWidth>=860?S.convos[0]:null);
 if(shown&&shown.unread){shown.unread=0;save();setTimeout(updShell,0)}
 var TC={Service:[BT,BD],Rencontre:[GT,GD],Puzzle:[YT,'#5C4D00']};
 var lh='<div class="cl"><h1 class="mt">Messages</h1><div class="seg" role="tablist">'+[['Tous','Tous'],['Service','Services'],['Rencontre','Rencontres']].map(function(f){return '<button role="tab" aria-selected="'+(S.mf===f[0])+'" class="'+(S.mf===f[0]?'on':'')+'" data-a="mf" data-v="'+f[0]+'">'+f[1]+'</button>'}).join('')+'</div>'+
 '<div class="card cv stag">'+(list.length?list.map(function(c){var w=who(c),l=c.msgs[c.msgs.length-1];return '<a href="#/messages/'+c.id+'" class="ci2'+(shown&&shown.id===c.id?' on':'')+'">'+avc(w)+'<span class="ctx"><span class="r1"><b>'+esc(w.n)+'</b><span class="tagb" style="background:'+TC[c.tag][0]+';color:'+TC[c.tag][1]+'">'+c.tag+'</span></span><span style="font-weight:'+(c.unread?700:500)+'">'+(l?esc((l[0]==='me'?'Vous : ':'')+l[1]):'Nouvelle conversation')+'</span></span><span class="cm">'+esc(c.t)+(c.unread?'<span class="un">'+c.unread+'</span>':'')+'</span></a>'}).join(''):'<div class="empty"><span class="muted">Aucune conversation</span></div>')+'</div></div>';
 var ph='';
 if(shown){var w=who(shown);ph='<section class="cp" data-cid="'+shown.id+'"><div class="cph"><a href="#/messages" class="ib bk" aria-label="Retour aux messages" style="border:0">'+ic('back',22)+'</a>'+avc(w)+'<div style="flex:1;min-width:0"><b style="display:block">'+esc(w.n)+'</b><span style="font-size:12px;font-weight:700;color:'+GD+'">'+(w.team?'Service client':'Profil vérifié · '+shown.tag)+'</span></div>'+(w.team?'':'<button class="ib" style="background:'+BT+';border:0;color:'+BD+'" data-a="call" data-v="'+shown.id+'" aria-label="Appeler">'+ic('phone',18)+'</button>')+'</div>'+
 '<div class="msgs" id="msgs"><span class="bub sys">Mise en relation par Puzzle · échanges protégés</span>'+shown.msgs.map(bub).join('')+'</div>'+
 '<div class="qr">'+(shown.tag==='Rencontre'?['Bonjour, comment allez-vous ?','Parlez-moi de vous','Avec plaisir']:['Quel est votre tarif ?','Êtes-vous disponible demain ?','Merci beaucoup']).map(function(q){return '<button data-a="qr">'+q+'</button>'}).join('')+'</div>'+
 '<form class="cin" data-f="send"><label style="flex:1;display:flex"><span class="sr">Votre message</span><input name="m" placeholder="Écrire un message…" autocomplete="off"></label><button class="send" aria-label="Envoyer">'+ic('send',20)+'</button></form></section>'}
 return '<div class="mw'+(sel?' open':'')+'">'+lh+ph+'</div>';
};
AFTER.messages=function(){var m=$('#msgs');if(m){m.style.scrollBehavior='auto';m.scrollTop=m.scrollHeight;m.style.scrollBehavior=''}};
function bub(m){return '<div class="bub'+(m[0]==='me'?' me':m[0]==='sys'?' sys':'')+'">'+esc(m[1])+'</div>'}
V.profil=function(){
 var done=2+(S.interview?1:0);
 syncMe();
 return '<h1 class="mt">Mon profil</h1><div class="pgrid"><div class="col"><div class="card pcard"><div class="pme"><span class="pph">'+avc(ME)+'<button class="phb" data-a="photo" aria-label="'+(S.user.photo?'Changer ma photo':'Ajouter ma photo')+'" title="'+(S.user.photo?'Changer ma photo':'Ajouter ma photo')+'">'+ic('edit',14)+'</button></span><div style="display:flex;flex-direction:column;gap:5px"><h2>'+esc(S.user.name||'Invité')+'</h2><span class="muted" style="font-size:13px">'+(S.user.job?esc(S.user.job)+' · ':'')+esc(S.user.q)+(S.user.phone?' · +224 '+esc(S.user.phone):'')+'</span><span class="vb" style="background:'+GT+';align-self:flex-start">'+ic('check',12)+' Identité vérifiée</span></div></div>'+
 '<div style="display:flex;flex-direction:column;gap:8px"><div class="sh" style="font-size:13px;font-weight:700"><span>Profil complété</span><span style="color:'+BD+'">'+done+' étapes sur 3</span></div><div class="bar"><i id="pbar" style="width:0"></i></div></div>'+
 '<div style="display:flex;flex-direction:column;gap:10px"><b style="font-size:15px">Je suis sur Puzzle pour</b><div class="chips">'+[['personnel','Trouver un prestataire'],['emploi','Trouver un emploi'],['recruter','Recruter'],['partenaire','Partenaires pro'],['rencontre','Relation sérieuse']].map(function(g){var on=!!S.goals[g[0]];return '<button class="chip'+(on?' on':'')+'" data-a="goal" data-v="'+g[0]+'" aria-pressed="'+on+'">'+(on?ic('check',14):'')+g[1]+'</button>'}).join('')+'</div></div></div>'+
 infoCard()+
 '<div class="card" style="padding:18px;display:flex;flex-direction:column;gap:10px"><b>Mes favoris</b>'+(S.favs.length?S.favs.filter(function(id){return PROS[id]}).map(function(id){var p=PROS[id];return '<a href="#/pro/'+id+'" class="ci2">'+avc(p)+'<span class="ctx"><b>'+esc(p.n)+'</b><span>'+esc(p.job)+'</span></span>'+ic('chev',18)+'</a>'}).join(''):'<span class="muted" style="font-size:14px">Ajoutez des prestataires en favoris avec le marque-page.</span>')+'</div>'+
 '<div class="card" style="padding:18px;display:flex;flex-direction:column;gap:10px"><div class="sh"><b>Mes demandes</b><button class="more" data-a="need">+ Nouvelle</button></div>'+(S.needs.length?S.needs.map(function(n){return '<div class="need" style="padding:6px 0"><span class="ni2">'+ic('brief',20)+'</span><div><b>'+esc(n.cat)+' · '+esc(n.q)+'</b><small>'+esc(n.when)+'</small></div><span class="st">'+esc(n.st)+'</span></div>'}).join(''):'<span class="muted" style="font-size:14px">Aucune demande pour le moment.</span>')+'</div></div>'+
 '<div class="col"><div class="card" style="padding:6px 0">'+[["Numéro de téléphone",'Vérifié',1],["Pièce d'identité",'Vérifiée',1],['Entretien Puzzle',S.interview?'Planifié':'À planifier',S.interview]].map(function(k,i){return (i===2&&!k[2]?'<button class="row" data-a="interview">':'<div class="row">')+'<span class="ri" style="background:'+(k[2]?GT:YT)+';color:'+(k[2]?GD:YD)+'">'+ic(k[2]?'check':'clock',16)+'</span>'+k[0]+'<span class="rs" style="color:'+(k[2]?GD:YD)+'">'+k[1]+'</span>'+(i===2&&!k[2]?'</button>':'</div>')}).join('')+'</div>'+
 '<div class="card" style="padding:6px 0">'+[['edit','Modifier mon profil','editProfile']].concat(S.user.photo?[['x','Retirer ma photo','photodel']]:[],[['lock','Confidentialité & discrétion','privacy'],['help','Aide & contact','help'],['doc','Conditions générales','cgvlink'],['out','Se déconnecter','logout']]).map(function(s){return '<button class="row" data-a="'+s[2]+'"><span class="ri" style="background:'+(s[2]==='logout'?'#FCE8E6':BT)+';color:'+(s[2]==='logout'?'#B3261E':B)+'">'+ic(s[0],16)+'</span>'+s[1]+'<span class="rs" style="color:var(--mut)">'+ic('chev',18)+'</span></button>'}).join('')+'</div></div></div>';
};
V.cgv=function(){var acc=S.cgvV===CGV.version&&S.cgvAt;
 return '<button class="back" data-a="back">'+ic('back',20)+' Retour</button><article class="card" style="padding:clamp(18px,3vw,32px);display:flex;flex-direction:column;gap:12px;max-width:860px">'+
 '<h1 style="font-size:clamp(22px,3vw,28px);font-weight:800;letter-spacing:-.01em">'+esc(CGV.title)+'</h1><span class="muted" style="font-size:13px">Version du '+esc(CGV.updated)+'</span>'+
 (acc?'<span class="pnote" style="align-self:flex-start">'+ic('check',14)+' Vous avez accepté ces conditions le '+esc(new Date(S.cgvAt).toLocaleDateString('fr-FR',{day:'numeric',month:'long',year:'numeric'}))+'</span>':'')+
 cgvHtml()+(needsCgv()?'<form data-f="cgvpage" style="display:flex;flex-direction:column;gap:12px;border-top:1px solid var(--line);padding-top:16px" novalidate>'+cgvCheck()+'<button class="btn btn-p">Accepter les conditions</button></form>':'')+'</article>'};
function nameParts(){var u=S.user,w=(u.name||'').trim().split(/\s+/);return {prenom:u.prenom!=null?u.prenom:(w[0]||''),nom:u.nom!=null?u.nom:w.slice(1).join(' ')}}
function maskTail(v){var d=String(v||'').replace(/\s/g,'');return d.length>4?'•••• '+d.slice(-4):d}
var ID_TYPES=["Carte d'identité nationale",'Passeport','Permis de conduire','Carte consulaire'];
var PAY_MODES=['Orange Money','MTN Mobile Money','Virement bancaire','Espèces'];
function infoCard(){var u=S.user,np=nameParts();
 var rows=[['Prénom',np.prenom],['Nom',np.nom],['Âge',u.age?u.age+' ans':''],['Profession',u.job],['Expérience',u.exp?u.exp+(+u.exp>1?' ans':' an'):''],
  ['Téléphone',u.phone?'+224 '+u.phone:''],['Localisation',[u.addr,u.q].filter(Boolean).join(', ')],
  ["Pièce d'identité",u.idType?u.idType+(u.idNum?' · '+maskTail(u.idNum):''):''],
  ['Compte bancaire',u.bank||u.iban?[u.bank,u.iban?maskTail(u.iban):''].filter(Boolean).join(' · '):''],
  ['Mode de paiement',u.pay],['Assurance',u.assur?u.assur+(u.assurNum?' · '+maskTail(u.assurNum):''):'']];
 return '<div class="card" style="padding:18px;display:flex;flex-direction:column;gap:6px"><div class="sh"><b>Mes informations</b><button class="more" data-a="editProfile">Modifier</button></div>'+
 '<div class="pnote">'+ic('lock',14)+' Visible uniquement par vous et l\'équipe Puzzle</div>'+
 rows.map(function(r){return '<div class="prow"><span class="muted">'+r[0]+'</span>'+(r[1]?'<b>'+esc(r[1])+'</b>':'<span class="muted" style="font-style:italic">À renseigner</span>')+'</div>'}).join('')+'</div>'}
AFTER.profil=function(){setTimeout(function(){var b=$('#pbar');if(b)b.style.width=((2+(S.interview?1:0))/3*100)+'%'},80)};
function dur(sec){if(!sec)return '';return Math.floor(sec/60)+':'+('0'+sec%60).slice(-2)}
function epDate(d){if(!d)return '';try{return new Date(d).toLocaleDateString('fr-FR',{day:'numeric',month:'long',year:'numeric'})}catch(e){return ''}}
function pubEps(){return EPISODES.filter(function(e){return e.st==='published'})}
function epBy(slug){return EPISODES.filter(function(e){return e.slug===slug})[0]}
function epArt(e,big){var L=e.look||{},pub=e.st==='published';
 return '<span class="epa'+(big?' big':'')+'" style="background:'+(L.bg||B)+';color:'+(L.fg||'#fff')+'">'+
 '<svg class="epp" viewBox="10 10 80 80" aria-hidden="true"><path d="'+PZ+'" fill="'+(L.accent||Y)+'"/><g transform="translate(38 38)" fill="none" stroke="'+(L.bg||B)+'" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="'+I[L.icon||'spark']+'"/></g></svg>'+
 '<span class="epn">'+ic('tv',14)+' ÉPISODE '+e.n+'</span>'+(big?'<b class="ept">'+esc(e.t)+'</b>':'')+
 (pub?'<span class="eppl" aria-hidden="true">'+ic('play',big?34:24,' fill="currentColor" stroke="none"')+'</span>':'')+
 (pub&&e.dur?'<span class="epd">'+dur(e.dur)+'</span>':'')+(!pub?'<span class="epd soon">Prochainement</span>':'')+'</span>'}
function emTeaser(){var e=pubEps()[0];if(!e)return '';
 return '<section class="card emt lift"><a href="#/emission/'+e.slug+'" data-a="watch" data-v="'+e.slug+'" class="emtv" aria-label="Regarder '+esc(e.t)+'">'+epArt(e)+'</a><div class="emtx"><span class="tag">'+ic('mic',12)+' L\'ÉMISSION PUZZLE</span><b>'+esc(e.t)+'</b><span class="muted">'+esc(e.sum)+'</span><div class="emtb"><button class="btn btn-p btn-sm" data-a="watch" data-v="'+e.slug+'">'+ic('play',16,' fill="currentColor" stroke="none"')+' Regarder</button><a href="#/emission" class="btn btn-o btn-sm">Tous les épisodes</a></div></div></section>'}
function epCard(e){var pub=e.st==='published',al=S.epalerts.indexOf(e.id)>-1;
 return '<article class="card epc lift">'+(pub?'<a href="#/emission/'+e.slug+'" data-a="watch" data-v="'+e.slug+'" class="epth" aria-label="Regarder '+esc(e.t)+'">'+epArt(e)+'</a>':'<div class="epth">'+epArt(e)+'</div>')+
 '<div class="epb"><span class="epcat">'+esc(e.cat)+'</span><b>'+esc(e.t)+'</b><p>'+esc(e.sum)+'</p><div class="epf">'+
 (pub?'<span class="muted">'+e.views+' vue'+(e.views>1?'s':'')+(e.at?' · '+epDate(e.at):'')+'</span><button class="btn btn-l btn-sm" data-a="watch" data-v="'+e.slug+'">'+ic('play',14,' fill="currentColor" stroke="none"')+' Regarder</button>'
 :'<span class="muted">Bientôt sur Puzzle</span><button class="btn btn-sm '+(al?'btn-g':'btn-o')+'" data-a="epalert" data-v="'+e.id+'" aria-pressed="'+al+'">'+ic(al?'check':'bell',15)+(al?' Rappel activé':' Me prévenir')+'</button>')+
 '</div></div></article>'}
function emGrid(){var cats=['Tous'].concat(EPISODES.map(function(e){return e.cat}).filter(function(c,i,a){return a.indexOf(c)===i}));
 if(cats.indexOf(S.emcat)<0)S.emcat='Tous';
 var l=EPISODES.filter(function(e){return S.emcat==='Tous'||e.cat===S.emcat});
 return '<div class="chips" id="emchips">'+cats.map(function(c){return '<button class="chip'+(S.emcat===c?' on':'')+'" data-a="emcat" data-v="'+esc(c)+'" aria-pressed="'+(S.emcat===c)+'">'+esc(c)+'</button>'}).join('')+'</div>'+
 '<div class="grid epg stag">'+l.map(epCard).join('')+'</div>'}
V.emission=function(r){
 var e=(r.id&&epBy(r.id))||pubEps()[0]||EPISODES[0];var pub=e.st==='published',lk=S.eplikes.indexOf(e.id)>-1;
 return '<div class="sec"><h1 class="mt">L\'émission Puzzle</h1></div>'+
 '<section class="emh"><div class="emp" id="emp" data-ep="'+e.id+'">'+(pub?'<button class="empost" data-a="play" data-v="'+e.slug+'" aria-label="Lire la vidéo : '+esc(e.t)+'">'+epArt(e,true)+'</button>':epArt(e,true))+'</div>'+
 '<div class="card emi"><span class="tag">'+ic('mic',12)+' '+(pub?'NOUVEL ÉPISODE':'PROCHAINEMENT')+'</span><h2>'+esc(e.t)+'</h2><p class="muted">'+esc(e.sum)+'</p>'+
 '<div class="emm"><span>'+ic('tv',16)+'Épisode '+e.n+' · '+esc(e.cat)+'</span>'+(pub?'<span>'+ic('clock',16)+dur(e.dur)+'</span><span>'+ic('eye',16)+'<b id="emviews">'+e.views+'</b>&nbsp;vue'+(e.views>1?'s':'')+'</span>':'')+'</div>'+
 (pub?'<div class="two"><button class="btn '+(lk?'btn-g':'btn-l')+'" data-a="eplike" data-v="'+e.id+'" aria-pressed="'+lk+'">'+ic('heart',18,lk?' fill="currentColor"':'')+' J\'aime · '+e.likes+'</button><button class="btn btn-o" data-a="epshare" data-v="'+e.slug+'">'+ic('share',18)+' Partager</button></div>'
 :'<button class="btn btn-p btn-w" data-a="epalert" data-v="'+e.id+'">'+ic('bell',18)+' Me prévenir à la sortie</button>')+
 '</div></section>'+
 '<section class="sec"><div class="sh"><h2 class="h2">Tous les épisodes</h2></div><div id="emlist">'+emGrid()+'</div></section>'+
 '<section class="emcta"><svg class="bgp" width="260" height="260" viewBox="0 0 100 100" aria-hidden="true"><path d="'+PZ+'" fill="#fff"/></svg><div><b>Passez dans l\'émission</b><span>Vous êtes un pro vérifié, vous avez une belle histoire ou un sujet à proposer ? L\'équipe de l\'émission vous écoute.</span></div><button class="btn btn-y" data-a="suggest">'+ic('mic',18)+' Proposer un sujet</button></section>';
};
AFTER.emission=function(){if(window._autoplay){window._autoplay=false;var e=epBy(cur.id)||pubEps()[0];if(e)setTimeout(function(){playEp(e)},350)}};
function playEp(e){var box=$('#emp');if(!box||!e||e.st!=='published')return;
 if(e.yt){box.innerHTML='<iframe src="https://www.youtube-nocookie.com/embed/'+encodeURIComponent(e.yt)+'?autoplay=1&rel=0" title="'+esc(e.t)+'" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>';countView(e);return}
 box.innerHTML='<video controls autoplay playsinline preload="auto" src="'+esc(e.src)+'"></video>';var v=box.querySelector('video');
 v.addEventListener('error',function(){box.innerHTML='<div class="emerr">'+epArt(e,true)+'<div class="emerrm">'+ic('clock',22)+'<b>Vidéo en cours de mise en ligne</b><span>Elle sera disponible ici très bientôt. Revenez un peu plus tard.</span></div></div>'});
 v.addEventListener('playing',function(){countView(e)},{once:true});
 var p=v.play&&v.play();if(p&&p.catch)p.catch(function(){})}
var viewed={};
function countView(e){if(viewed[e.id])return;viewed[e.id]=1;e.views++;var n=$('#emviews');if(n)n.textContent=e.views;try{if(window.PuzzleDB&&window.PuzzleDB.view)window.PuzzleDB.view(e.id)}catch(x){}}
var ob={step:1,phone:''};
function renderOb(){
 var pieces=[[20,20,'#FFFFFF','-60px','-50px','-20deg','user',B],[80,20,Y,'60px','-60px','25deg','tool',INK],[20,80,G,'-70px','60px','15deg','hand','#FFFFFF'],[80,80,BD,'60px','70px','-25deg','heart',Y]];
 $('#app').innerHTML='<div class="ob"><section class="obl"><svg class="bgp" width="340" height="340" viewBox="0 0 100 100" aria-hidden="true"><path d="'+PZ+'" fill="#fff"/></svg>'+
 '<div style="position:relative;display:flex;align-items:center;justify-content:space-between"><span class="logo" style="padding:0;font-size:26px">'+logo(36,Y)+'Puzzle</span><span style="padding:6px 12px;border-radius:999px;border:1px solid #5A9BC8;font-size:12px;font-weight:700">Guinée</span></div>'+
 '<div class="pz"><svg viewBox="10 0 180 180" role="img" aria-label="Quatre pièces de puzzle qui s\'assemblent : personnel, prestataires, partenaires et rencontres">'+pieces.map(function(p,i){return '<g class="pc1" style="--dx:'+p[3]+';--dy:'+p[4]+';--r:'+p[5]+';animation-delay:'+(i*0.12)+'s,'+(1+i*0.4)+'s"><path transform="translate('+p[0]+' '+p[1]+')" d="'+PZ+'" fill="'+p[2]+'" stroke="'+B+'" stroke-width="3" stroke-linejoin="round"/><g transform="translate('+(p[0]+38)+' '+(p[1]+38)+')" fill="'+(p[6]==='heart'?p[7]:'none')+'" stroke="'+p[7]+'" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="'+I[p[6]]+'"/></g></g>'}).join('')+'</svg></div>'+
 '<div style="position:relative;display:flex;flex-wrap:wrap;gap:8px"><span class="vb" style="color:'+INK+'">'+vok(14)+' Profils vérifiés</span><span class="vb" style="background:'+Y+';color:'+INK+'">Échanges protégés</span></div></section>'+
 '<section class="obr"><div class="obc" id="obc"></div></section></div>';
 drawStep();
}
function drawStep(){
 var c=$('#obc'),h='<div class="dots" aria-hidden="true">'+[1,2,3,4].map(function(i){return '<i class="'+(ob.step>=i?'on':'')+'"></i>'}).join('')+'</div>';
 if(ob.step===1)h+='<form class="step" data-f="phone" novalidate><div style="display:flex;flex-direction:column;gap:10px"><h1>Les bonnes pièces, au bon endroit.</h1><p class="muted" style="font-size:15px;line-height:1.55">Talents, prestataires, partenaires et relations sérieuses : Puzzle vous met en relation, en toute confiance.</p></div>'+
  '<div style="display:flex;flex-direction:column;gap:10px"><b style="font-size:14px">Que recherchez-vous ?</b><div class="chips">'+[['personnel','Du personnel qualifié'],['prestataire','Un prestataire'],['emploi','Un emploi'],['partenaire','Des partenaires'],['rencontre','Une relation sérieuse']].map(function(g){var on=!!S.goals[g[0]];return '<button type="button" class="chip'+(on?' on':'')+'" data-a="obgoal" data-v="'+g[0]+'" aria-pressed="'+on+'">'+(on?ic('check',14):'')+g[1]+'</button>'}).join('')+'</div></div>'+
  '<label class="fld">Numéro de téléphone<span class="tel"><span>+224</span><input name="tel" type="tel" inputmode="numeric" placeholder="6XX XX XX XX" value="'+esc(ob.phone)+'" autocomplete="tel-national" maxlength="12"></span><span class="err" id="perr" role="alert"></span></label>'+
  '<div style="display:flex;flex-direction:column;gap:6px"><button class="btn btn-p btn-w" style="height:56px;font-size:16px">Recevoir mon code '+ic('chev',18)+'</button><button type="button" class="link" data-a="skip">Découvrir sans créer de compte</button></div></form>';
 if(ob.step===2)h+='<form class="step" data-f="code" novalidate><div style="display:flex;flex-direction:column;gap:10px"><h1>Entrez votre code</h1><p class="muted" style="font-size:15px;line-height:1.55">Un code à 4 chiffres a été envoyé par SMS au <b style="color:'+INK+'">+224 '+esc(ob.phone)+'</b>.</p></div>'+
  '<div class="otp" role="group" aria-label="Code de confirmation">'+[0,1,2,3].map(function(i){return '<input inputmode="numeric" maxlength="1" aria-label="Chiffre '+(i+1)+'" data-otp="'+i+'">'}).join('')+'</div><span class="err" id="cerr" role="alert"></span>'+
  '<p class="muted" style="font-size:13px">Version de démonstration : saisissez n\'importe quel code à 4 chiffres.</p><button class="btn btn-p btn-w" style="height:56px;font-size:16px">Valider</button><button type="button" class="link" data-a="obback">Modifier le numéro</button></form>';
 if(ob.step===3)h+='<form class="step" data-f="obprofile"><div style="display:flex;flex-direction:column;gap:10px"><h1>Faisons connaissance</h1><p class="muted" style="font-size:15px">Ces informations apparaissent sur votre profil Puzzle.</p></div>'+
  '<label class="fld">Prénom et nom<input class="inp" name="name" required placeholder="Ex. Ousmane Condé" autocomplete="name"></label><label class="fld">Commune ou ville<select class="inp" name="q">'+opts(QUARTIERS,'Ratoma')+'</select></label>'+
  '<button class="btn btn-p btn-w" style="height:56px;font-size:16px">Continuer '+ic('chev',18)+'</button></form>';
 if(ob.step===4)h+='<form class="step" data-f="cgvob" novalidate><div style="display:flex;flex-direction:column;gap:10px"><h1>Conditions générales</h1><p class="muted" style="font-size:15px;line-height:1.55">Dernière étape : lisez et acceptez les conditions d\'utilisation de Puzzle pour activer votre compte.</p></div>'+
  '<div class="cgvbox">'+cgvHtml()+'</div>'+cgvCheck()+'<button class="btn btn-p btn-w" style="height:56px;font-size:16px">Accepter et entrer dans Puzzle '+ic('chev',18)+'</button></form>';
 c.innerHTML=h;var f=c.querySelector('input');if(f&&ob.step>1)f.focus();
}
function enter(name){S.onboarded=true;if(name)S.user.name=name;save();db('member',memberData());ob={step:1,phone:''};var dest=S.pending||'#/accueil';S.pending=null;save();go(dest);setTimeout(function(){toast('Bienvenue sur Puzzle, '+first()+' !','spark')},350)}
var A={
 close:function(){closeModal()},
 watch:function(v){var e=epBy(v);if(!e)return;window._autoplay=true;if(cur.name==='emission'&&(cur.id===v||(!cur.id&&pubEps()[0]===e))){window._autoplay=false;window.scrollTo({top:0,behavior:'smooth'});playEp(e)}else go('#/emission/'+v)},
 play:function(v){playEp(epBy(v))},
 emcat:function(v){S.emcat=v;save();var l=$('#emlist');if(l)l.innerHTML=emGrid()},
 eplike:function(v,el){v=+v;var e=EPISODES.filter(function(x){return x.id===v})[0];var i=S.eplikes.indexOf(v),on=i<0;if(on)S.eplikes.push(v);else S.eplikes.splice(i,1);e.likes=Math.max(0,e.likes+(on?1:-1));save();db('eplike',{episode:v});
  el.className='btn '+(on?'btn-g':'btn-l')+' beat';el.setAttribute('aria-pressed',on);el.innerHTML=ic('heart',18,on?' fill="currentColor"':'')+' J\'aime · '+e.likes;if(on)toast('Merci pour votre soutien !','heart')},
 epalert:function(v){v=+v;var e=EPISODES.filter(function(x){return x.id===v})[0];var i=S.epalerts.indexOf(v),on=i<0;if(on)S.epalerts.push(v);else S.epalerts.splice(i,1);save();db('epalert',{episode:v});
  if(on)S.notifs.unshift({id:Date.now(),t:'Rappel activé : « '+e.t+' ».',at:now(),read:false,i:'bell',href:'#/emission'});save();updShell();
  var l=$('#emlist');if(l)l.innerHTML=emGrid();if(cur.name==='emission'&&cur.id===e.slug)draw(false);toast(on?'Nous vous préviendrons à la sortie de l\'épisode':'Rappel désactivé','bell')},
 epshare:function(v){var e=epBy(v),url=location.origin+location.pathname+'#/emission/'+v,txt='Regardez « '+e.t+' » sur Puzzle : ';
  if(navigator.share){navigator.share({title:e.t,text:txt,url:url}).catch(function(){});return}
  modal(mh('Partager l\'épisode')+'<div style="display:flex;flex-direction:column;gap:12px"><a class="btn btn-g btn-w" target="_blank" rel="noopener" href="https://wa.me/?text='+encodeURIComponent(txt+url)+'">'+ic('chat',18)+' Partager sur WhatsApp</a><a class="btn btn-l btn-w" target="_blank" rel="noopener" href="https://www.facebook.com/sharer/sharer.php?u='+encodeURIComponent(url)+'">'+ic('share',18)+' Partager sur Facebook</a><label class="fld">Lien de l\'épisode<input class="inp" readonly value="'+esc(url)+'" id="shurl"></label><button class="btn btn-o btn-w" data-a="copylink">Copier le lien</button></div>')},
 copylink:function(){var i=$('#shurl');if(!i)return;i.select();var ok=false;try{if(navigator.clipboard){navigator.clipboard.writeText(i.value);ok=true}else ok=document.execCommand('copy')}catch(e){}closeModal();toast(ok?'Lien copié':'Sélectionnez le lien pour le copier','check')},
 suggest:function(){modal(mh('Passer dans l\'émission')+'<form data-f="suggest" style="display:flex;flex-direction:column;gap:14px" novalidate><label class="fld">Votre proposition<select class="inp" name="kind">'+opts(['Je suis un pro et je veux être présenté','Je propose un sujet','Je veux témoigner'],'Je propose un sujet')+'</select></label>'+
  '<div class="two"><label class="fld">Nom<input class="inp" name="name" value="'+esc(S.user.name)+'" autocomplete="name" placeholder="Votre nom"></label><label class="fld">Téléphone (facultatif)<input class="inp" name="phone" inputmode="numeric" value="'+esc((S.user.phone||'').replace(/\D/g,''))+'" placeholder="6XX XX XX XX"></label></div>'+
  '<label class="fld">Votre message<textarea class="inp" name="msg" required minlength="10" placeholder="Ex. Je suis couturière à Matam et j\'aimerais présenter mon atelier."></textarea></label><span class="err" id="serr" role="alert"></span><button class="btn btn-p btn-w">'+ic('send',18)+' Envoyer à l\'équipe</button></form>')},
 back:function(){if(history.length>1)history.back();else go('#/services')},
 cat:function(v){S.cat=v;save();if(cur.name==='services'){$('#chips').innerHTML=chips();$('#results').innerHTML=results()}else go('#/services')},
 fav:function(v,el){v=+v;var i=S.favs.indexOf(v);if(i>-1)S.favs.splice(i,1);else S.favs.push(v);save();var on=i<0;document.querySelectorAll('[data-a="fav"][data-v="'+v+'"]').forEach(function(b){b.classList.toggle('on',on);b.setAttribute('aria-pressed',on);b.classList.remove('beat');void b.offsetWidth;b.classList.add('beat')});db('fav',{provider:v});toast(on?PROS[v].n+' ajouté(e) aux favoris':'Retiré des favoris','mark')},
 contact:function(v){var c=convFor('pro',+v,'Service');go('#/messages/'+c.id)},
 dmsg:function(v){var p=v?PEOPLE.filter(function(x){return x.id===v})[0]:(PEOPLE[S.idx]||PEOPLE[0]);closeModal(true);var c=convFor('date',p.id,'Rencontre');go('#/messages/'+c.id)},
 swipe:function(v){swipe(v)},
 restart:function(){S.idx=0;save();draw(true)},
 mf:function(v){S.mf=v;save();draw(false)},
 qr:function(v,el){var i=$('.cin input');if(i){i.value=el.textContent;sendMsg()}},
 goal:function(v){S.goals[v]=!S.goals[v];save();db('member',memberData());draw(false);AFTER.profil()},
 obgoal:function(v,el){S.goals[v]=!S.goals[v];save();var on=S.goals[v];el.classList.toggle('on',on);el.setAttribute('aria-pressed',on);el.innerHTML=(on?ic('check',14):'')+el.textContent},
 skip:function(){S.user={name:'',q:'Ratoma',phone:''};enter('')},
 obback:function(){ob.step=1;drawStep()},
 notifs:function(){modal(mh('Notifications')+'<div class="stag" style="display:flex;flex-direction:column;gap:8px">'+(S.notifs.length?S.notifs.map(function(n){return '<a href="'+(n.href||'#/profil')+'" data-a="nopen" data-v="'+n.id+'" class="ci2" style="background:'+(n.read?'transparent':BT)+'"><span class="ca" style="width:42px;height:42px;flex:0 0 42px;background:#fff;color:'+B+'">'+ic(n.i,20)+'</span><span class="ctx"><b style="white-space:normal;font-size:14px">'+esc(n.t)+'</b><span>'+esc(n.at)+'</span></span></a>'}).join(''):'<p class="muted">Aucune notification.</p>')+'</div><button class="btn btn-l btn-w" data-a="nall">Tout marquer comme lu</button>')},
 nopen:function(v,el){S.notifs.forEach(function(n){if(n.id==v)n.read=true});save();closeModal(true);go(el.getAttribute('href'))},
 nall:function(){S.notifs.forEach(function(n){n.read=true});save();updShell();closeModal();toast('Notifications lues')},
 need:function(){modal(mh('Publier un besoin')+'<form data-f="need" style="display:flex;flex-direction:column;gap:14px"><label class="fld">Catégorie<select class="inp" name="cat">'+opts(CATS.map(function(c){return c[0]}).concat(['Partenaire professionnel','Autre']),S.cat!=='Tous'?S.cat:'Ménager')+'</select></label>'+
  '<label class="fld">Décrivez votre besoin<textarea class="inp" name="txt" required minlength="10" placeholder="Ex. Je cherche une aide ménagère 3 jours par semaine à Ratoma."></textarea></label><div class="two"><label class="fld">Commune<select class="inp" name="q">'+opts(QUARTIERS,S.user.q)+'</select></label><label class="fld">Quand ?<select class="inp" name="when">'+opts(['Dès que possible','Cette semaine','Ce mois-ci','À définir'],'Cette semaine')+'</select></label></div>'+
  '<label class="fld">Budget (facultatif)<input class="inp" name="budget" inputmode="numeric" placeholder="Ex. 500 000 GNF"></label><button class="btn btn-p btn-w">Publier mon besoin</button></form>')},
 book:function(v){var p=PROS[+v],d=new Date();d.setDate(d.getDate()+1);var iso=d.toISOString().slice(0,10);modal(mh('Réserver '+esc(p.n.split(' ')[0]))+'<div class="ci2" style="padding:0">'+avc(p)+'<span class="ctx"><b>'+esc(p.n)+'</b><span>'+esc(p.job)+' · '+esc(p.price||'Sur devis')+'</span></span></div><form data-f="book" style="display:flex;flex-direction:column;gap:14px"><input type="hidden" name="id" value="'+p.id+'"><div class="two"><label class="fld">Date<input class="inp" type="date" name="date" required min="'+new Date().toISOString().slice(0,10)+'" value="'+iso+'"></label><label class="fld">Heure<select class="inp" name="h">'+opts(['08:00','09:00','10:00','11:00','14:00','15:00','16:00','17:00'],'09:00')+'</select></label></div>'+
  '<label class="fld">Adresse ou commune<input class="inp" name="addr" required value="'+esc(S.user.q)+', Conakry"></label><label class="fld">Précisions (facultatif)<textarea class="inp" name="note" placeholder="Décrivez le travail à faire…"></textarea></label><button class="btn btn-p btn-w">'+ic('cal',18)+' Envoyer la demande</button><p class="muted" style="font-size:12px;text-align:center">Le paiement se fait directement avec le prestataire après validation du devis.</p></form>')},
 call:function(v){var c=S.convos.filter(function(x){return x.id===v})[0],w=who(c);var o=document.createElement('div');o.className='call';o.id='call';o.innerHTML='<div class="ring">'+avc(w)+'</div><h2>'+esc(w.n)+'</h2><p id="cst">Appel sécurisé via Puzzle…</p><p style="font-size:12px;opacity:.8">Votre numéro reste masqué.</p><button class="hang" data-a="hang" aria-label="Raccrocher">'+ic('phone',28,' style="transform:rotate(135deg)"')+'</button>';document.body.appendChild(o);var s=0;window._ct=setInterval(function(){s++;if(s>2){var t=s-2;$('#cst').textContent='En communication · 0'+Math.floor(t/60)+':'+('0'+t%60).slice(-2)}},1000);o.querySelector('.hang').focus()},
 hang:function(){clearInterval(window._ct);var o=$('#call');if(o){o.style.animation='fadein .25s reverse forwards';setTimeout(function(){o.remove()},250)}toast('Appel terminé','phone')},
 prefs:function(){modal(mh('Mes préférences')+'<form data-f="prefs" style="display:flex;flex-direction:column;gap:14px"><label class="fld">Je recherche<select class="inp" name="who">'+opts(['Une femme','Un homme'],S.prefs.who)+'</select></label><div class="two"><label class="fld">Âge minimum<input class="inp" type="number" name="min" min="18" max="80" value="'+S.prefs.min+'"></label><label class="fld">Âge maximum<input class="inp" type="number" name="max" min="18" max="90" value="'+S.prefs.max+'"></label></div><label class="fld">Type de relation<select class="inp" name="type">'+opts(['Mariage','Relation sérieuse','Amitié'],S.prefs.type)+'</select></label><button class="btn btn-p btn-w">Enregistrer</button></form>')},
 report:function(){modal(mh('Signaler un profil')+'<form data-f="report" style="display:flex;flex-direction:column;gap:10px"><p class="muted" style="font-size:14px">Notre équipe examine chaque signalement sous 24 h, en toute confidentialité.</p>'+['Faux profil','Propos déplacés','Demande d\'argent','Autre'].map(function(r,i){return '<label class="radio"><input type="radio" name="r" value="'+r+'"'+(i===0?' checked':'')+'> '+r+'</label>'}).join('')+'<button class="btn btn-d btn-w" style="margin-top:6px">Envoyer le signalement</button></form>')},
 interview:function(){modal(mh('Planifier mon entretien')+'<form data-f="interview" style="display:flex;flex-direction:column;gap:14px"><p class="muted" style="font-size:14px">Un échange de 15 minutes avec l\'équipe Puzzle pour valider votre profil.</p><label class="fld">Créneau<select class="inp" name="slot">'+opts(['Demain · 10:00','Demain · 15:00','Après-demain · 11:00','Samedi · 10:00'],'Demain · 10:00')+'</select></label><label class="fld">Format<select class="inp" name="f">'+opts(['Appel vidéo','Appel téléphonique','Rendez-vous à l\'agence'],'Appel vidéo')+'</select></label><button class="btn btn-p btn-w">Confirmer</button></form>')},
 editProfile:function(){var u=S.user,np=nameParts();function fi(l,n,v,x){return '<label class="fld">'+l+'<input class="inp" name="'+n+'" value="'+esc(v||'')+'"'+(x||'')+'></label>'}
  modal(mh('Modifier mon profil')+'<form data-f="profile" style="display:flex;flex-direction:column;gap:14px" novalidate>'+
  '<span class="fgh">Identité</span><div class="two">'+fi('Prénom','prenom',np.prenom,' required autocomplete="given-name"')+fi('Nom','nom',np.nom,' autocomplete="family-name"')+'</div>'+
  '<div class="two">'+fi('Âge','age',u.age,' type="number" min="18" max="99" inputmode="numeric"')+fi('Téléphone','phone',(u.phone||'').replace(/\D/g,''),' inputmode="numeric" placeholder="6XX XX XX XX"')+'</div>'+
  '<span class="fgh">Métier</span><div class="two">'+fi('Profession','job',u.job,' placeholder="Ex. Cuisinier"')+fi("Expérience (années)",'exp',u.exp,' type="number" min="0" max="60" inputmode="numeric"')+'</div>'+
  '<span class="fgh">Localisation</span><div class="two"><label class="fld">Commune ou ville<select class="inp" name="q">'+opts(QUARTIERS,u.q)+'</select></label>'+fi('Quartier ou adresse','addr',u.addr,' placeholder="Ex. Kipé"')+'</div>'+
  '<span class="fgh">Pièce d\'identité</span><div class="two"><label class="fld">Type<select class="inp" name="idType"><option value="">—</option>'+opts(ID_TYPES,u.idType)+'</select></label>'+fi('Numéro','idNum',u.idNum)+'</div>'+
  '<span class="fgh">Paiement</span><label class="fld">Mode de paiement<select class="inp" name="pay"><option value="">—</option>'+opts(PAY_MODES,u.pay)+'</select></label><div class="two">'+fi('Banque','bank',u.bank,' placeholder="Ex. Ecobank"')+fi('Numéro de compte','iban',u.iban)+'</div>'+
  '<span class="fgh">Assurance</span><div class="two">'+fi('Assureur','assur',u.assur,' placeholder="Ex. NSIA"')+fi('Numéro de police','assurNum',u.assurNum)+'</div>'+
  '<span class="err" id="prerr" role="alert"></span><button class="btn btn-p btn-w">Enregistrer</button></form>')},
 privacy:function(){modal(mh('Confidentialité')+'<form data-f="privacy" style="display:flex;flex-direction:column;gap:6px">'+[['discret','Mode discret','Votre profil Rencontres n\'est visible que par les profils qui correspondent à vos préférences.'],['hide','Masquer mon numéro','Les échanges et appels passent par Puzzle.'],['notif','Notifications','Nouveaux messages et réponses à vos demandes.']].map(function(o){return '<label class="row" style="padding:10px 0;min-height:auto;align-items:flex-start;cursor:pointer"><span style="flex:1"><b style="display:block">'+o[1]+'</b><span class="muted" style="font-size:13px;font-weight:500">'+o[2]+'</span></span><span class="sw"><input type="checkbox" name="'+o[0]+'"'+(S.priv[o[0]]?' checked':'')+'><i></i></span></label>'}).join('')+'<button class="btn btn-p btn-w" style="margin-top:10px">Enregistrer</button></form>')},
 help:function(){modal(mh('Aide & contact')+'<div>'+[['Comment Puzzle vérifie-t-il les profils ?',"Chaque membre confirme son numéro par SMS, envoie une pièce d'identité et passe un court entretien avec l'équipe Puzzle."],['Comment se passe le paiement ?','Pour les services, vous réglez directement le prestataire après validation de son devis.'],['Mes informations sont-elles protégées ?','Votre numéro reste masqué et les échanges se font dans Puzzle. Vous pouvez activer le mode discret.'],['Comment signaler un problème ?','Depuis une conversation ou un profil, utilisez « Signaler ». Notre équipe répond sous 24 h.']].map(function(f){return '<details><summary>'+f[0]+'</summary><p>'+f[1]+'</p></details>'}).join('')+'</div><button class="btn btn-l btn-w" data-a="support">'+ic('chat',18)+' Écrire à l\'équipe Puzzle</button>')},
 photo:function(){var f=document.createElement('input');f.type='file';f.accept='image/*';f.addEventListener('change',function(){var file=f.files&&f.files[0];if(!file)return;
  if(!S.user.phone){toast('Complétez d\'abord votre profil','help');return}toast('Envoi de la photo…','clock');
  shrink(file,800).then(function(d){return window.PuzzleDB.photo(d)}).then(function(url){S.user.photo=url;save();syncMe();toast('Photo enregistrée');route()},function(x){toast(x.message||'Envoi impossible','help')})});f.click()},
 photodel:function(){window.PuzzleDB.photo(null).then(function(){S.user.photo=null;save();syncMe();toast('Photo retirée');route()},function(x){toast(x.message||'Action impossible','help')})},
 cgvlink:function(){closeModal(true);go('#/cgv')},
 support:function(){closeModal(true);var c=S.convos.filter(function(x){return x.k==='team'})[0];go('#/messages/'+c.id)},
 logout:function(){modal(mh('Se déconnecter ?')+'<p class="muted">Vos données seront effacées de cet appareil et de la base Puzzle.</p><div class="two"><button class="btn btn-o" data-a="close">Annuler</button><button class="btn btn-d" data-a="logoutok">Se déconnecter</button></div>')},
 logoutok:function(){closeModal(true);if(S.user.photo&&window.PuzzleDB)window.PuzzleDB.photo(null).catch(function(){});db('logout');try{localStorage.removeItem(KEY)}catch(e){}S=defaults();ob={step:1,phone:''};go('#/bienvenue')}
};
function sendMsg(){var f=$('.cin'),i=f&&f.querySelector('input');if(!i)return;var t=i.value.trim();if(!t)return;var cid=$('.cp').getAttribute('data-cid'),c=S.convos.filter(function(x){return x.id===cid})[0];
 c.msgs.push(['me',t]);c.t=now();db('message',{kind:c.k==='pro'?'service':c.k==='date'?'rencontre':'puzzle',provider:c.k==='pro'?c.ref:null,dating:c.k==='date'?c.ref:null,body:t});S.convos.splice(S.convos.indexOf(c),1);S.convos.unshift(c);save();i.value='';var m=$('#msgs');m.insertAdjacentHTML('beforeend',bub(['me',t]));m.scrollTop=m.scrollHeight;refreshList();
 var r=REPLIES[c.tag]||REPLIES.Service;
 setTimeout(function(){var mm=$('#msgs');if(mm&&$('.cp').getAttribute('data-cid')===cid){mm.insertAdjacentHTML('beforeend','<div class="bub typing" id="typ"><i></i><i></i><i></i></div>');mm.scrollTop=mm.scrollHeight}},500);
 setTimeout(function(){var txt=r[Math.floor(Math.random()*r.length)];c.msgs.push(['o',txt]);c.t=now();var mm=$('#msgs'),ty=$('#typ');if(ty)ty.remove();if(mm&&$('.cp')&&$('.cp').getAttribute('data-cid')===cid){mm.insertAdjacentHTML('beforeend',bub(['o',txt]));mm.scrollTop=mm.scrollHeight}else{c.unread=(c.unread||0)+1;toast(who(c).n+' vous a répondu','chat')}save();updShell();refreshList()},2100)}
function refreshList(){var l=$('.cl .cv');if(!l||cur.name!=='messages')return;var y=window.scrollY;var tmp=document.createElement('div');tmp.innerHTML=V.messages(cur);var nl=tmp.querySelector('.cl .cv');if(nl){nl.classList.remove('stag');l.replaceWith(nl)}window.scrollTo(0,y)}
var F={
 search:function(d){S.q=(d.get('q')||'').trim();S.cat='Tous';save();if(cur.name==='services')draw(false);else go('#/services')},
 send:function(){sendMsg()},
 suggest:function(d){var m=(d.get('msg')||'').trim(),ph=(d.get('phone')||'').replace(/\D/g,'');if(ph.indexOf('224')===0&&ph.length===12)ph=ph.slice(3);var er=$('#serr');
  if(m.length<10){er.textContent='Décrivez votre proposition en quelques mots (10 caractères minimum).';return}
  if(ph&&!/^6\d{8}$/.test(ph)){er.textContent='Numéro guinéen à 9 chiffres commençant par 6, ou laissez vide.';return}
  db('suggest',{kind:d.get('kind'),name:(d.get('name')||'').trim(),phone:ph,message:m});closeModal();toast('Merci ! L\'équipe de l\'émission vous recontacte.','mic')},
 phone:function(d,f){var v=(d.get('tel')||'').replace(/\D/g,'');if(v.indexOf('224')===0&&v.length===12)v=v.slice(3);var e=$('#perr');if(!/^6\d{8}$/.test(v)){e.textContent='Entrez un numéro guinéen à 9 chiffres commençant par 6.';var t=f.querySelector('.tel');t.classList.remove('shake');void t.offsetWidth;t.classList.add('shake');return}
  ob.phone=v.replace(/(\d{3})(\d{2})(\d{2})(\d{2})/,'$1 $2 $3 $4');S.user.phone=ob.phone;ob.step=2;drawStep();toast('Code envoyé par SMS','send')},
 code:function(d,f){var code=[].map.call(f.querySelectorAll('[data-otp]'),function(i){return i.value}).join('');if(!/^\d{4}$/.test(code)){$('#cerr').textContent='Saisissez les 4 chiffres du code.';var o=f.querySelector('.otp');o.classList.remove('shake');void o.offsetWidth;o.classList.add('shake');return}ob.step=3;drawStep()},
 obprofile:function(d){S.user.name=(d.get('name')||'').trim();delete S.user.prenom;delete S.user.nom;S.user.q=d.get('q');ob.step=4;drawStep()},
 cgvob:function(d){if(!cgvOk(d))return;cgvAccept();enter(S.user.name)},
 cgvgate:function(d){if(!cgvOk(d))return;cgvAccept();closeModal(true);toast('Conditions générales acceptées')},
 cgvpage:function(d){if(!cgvOk(d))return;cgvAccept();draw(false);toast('Conditions générales acceptées')},
 need:function(d){var n={cat:d.get('cat'),txt:(d.get('txt')||'').trim(),q:d.get('q'),when:d.get('when'),budget:d.get('budget'),st:'Publié'};if(n.txt.length<10){toast('Décrivez votre besoin en quelques mots','edit');return}S.needs.unshift(n);save();db('need',{category:n.cat,description:n.txt,commune:n.q,timing:n.when,budget:n.budget});closeModal();toast('Besoin publié ! Des profils vérifiés vont vous répondre.');
  if(cur.name==='accueil'||cur.name==='profil')setTimeout(function(){draw(false)},250);
  var p=PROS.filter(function(x){return x.cat===n.cat})[0];if(p)setTimeout(function(){var c=convFor('pro',p.id,'Service');c.msgs.push(['o','Bonjour ! J’ai vu votre besoin ('+n.cat.toLowerCase()+' à '+n.q+'). Je suis disponible, voulez-vous en parler ?']);c.unread=(c.unread||0)+1;c.t=now();n.st='1 réponse';S.convos.splice(S.convos.indexOf(c),1);S.convos.unshift(c);S.notifs.unshift({id:Date.now(),t:p.n+' a répondu à votre besoin.',at:now(),read:false,i:'chat',href:'#/messages/'+c.id});save();updShell();toast(p.n+' a répondu à votre besoin','chat');if(cur.name==='messages')draw(false)},4000)},
 book:function(d){var p=PROS[+d.get('id')],dt=new Date(d.get('date')+'T12:00:00');var ds=dt.toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'});var c=convFor('pro',p.id,'Service');c.msgs.push(['sys','Demande de réservation : '+ds+' à '+d.get('h')+' · '+d.get('addr')]);if(d.get('note'))c.msgs.push(['me',d.get('note')]);c.t=now();save();db('booking',{provider:p.id,date:d.get('date'),time:d.get('h'),address:d.get('addr'),note:d.get('note')});closeModal();toast('Demande envoyée à '+p.n.split(' ')[0],'cal');
  setTimeout(function(){c.msgs.push(['o','Merci ! Je confirme pour '+ds+' à '+d.get('h')+'. À bientôt.']);c.unread=(c.unread||0)+1;S.notifs.unshift({id:Date.now(),t:p.n+' a confirmé votre réservation.',at:now(),read:false,i:'cal',href:'#/messages/'+c.id});save();updShell();toast(p.n.split(' ')[0]+' a confirmé votre réservation','check')},3500)},
 prefs:function(d){var mn=Math.max(18,+d.get('min')||18),mx=Math.max(mn,+d.get('max')||mn);S.prefs={who:d.get('who'),min:mn,max:mx,type:d.get('type')};save();closeModal();draw(false);toast('Préférences enregistrées')},
 report:function(d){db('report',{target:(cur.name==='rencontres'&&PEOPLE[S.idx]&&PEOPLE[S.idx].id)||'inconnu',reason:d.get('r')});closeModal();toast('Signalement envoyé. Merci de votre vigilance.','flag')},
 interview:function(d){S.interview=d.get('slot')+' · '+d.get('f');save();db('settings',{privacy:S.priv,interview:S.interview});closeModal();draw(false);AFTER.profil();toast('Entretien planifié : '+d.get('slot'),'cal')},
 profile:function(d){var g=function(k){return (d.get(k)||'').trim()},er=$('#prerr'),pr=g('prenom'),ph=g('phone').replace(/\D/g,''),age=g('age'),exp=g('exp');
  if(ph.indexOf('224')===0&&ph.length===12)ph=ph.slice(3);
  if(!pr){er.textContent='Indiquez au moins votre prénom.';return}
  if(ph&&!/^6\d{8}$/.test(ph)){er.textContent='Numéro guinéen à 9 chiffres commençant par 6.';return}
  if(age&&(+age<18||+age>99)){er.textContent='L\'âge doit être compris entre 18 et 99 ans.';return}
  if(exp&&(+exp<0||+exp>60)){er.textContent='Expérience : entre 0 et 60 ans.';return}
  var u=S.user;u.prenom=pr;u.nom=g('nom');u.name=(pr+' '+u.nom).trim();u.age=age;u.job=g('job');u.exp=exp;u.phone=ph?ph.replace(/(\d{3})(\d{2})(\d{2})(\d{2})/,'$1 $2 $3 $4'):'';
  u.q=d.get('q');u.addr=g('addr');u.idType=g('idType');u.idNum=g('idNum');u.pay=g('pay');u.bank=g('bank');u.iban=g('iban');u.assur=g('assur');u.assurNum=g('assurNum');save();
  db('private',{prenom:u.prenom,nom:u.nom,age:u.age,job:u.job,exp:u.exp,addr:u.addr,idType:u.idType,idNum:u.idNum,pay:u.pay,bank:u.bank,iban:u.iban,assur:u.assur,assurNum:u.assurNum});db('member',memberData());closeModal();updShell();draw(false);AFTER.profil();toast('Profil mis à jour')},
 privacy:function(d){S.priv={discret:!!d.get('discret'),hide:!!d.get('hide'),notif:!!d.get('notif')};save();db('settings',{privacy:S.priv,interview:S.interview||null});closeModal();toast('Préférences de confidentialité enregistrées','lock')}
};
document.addEventListener('click',function(e){var t=e.target.closest('[data-a]');if(!t)return;var fn=A[t.getAttribute('data-a')];if(!fn)return;e.preventDefault();fn(t.getAttribute('data-v'),t,e)});
document.addEventListener('submit',function(e){var f=e.target,fn=F[f.getAttribute('data-f')];if(!fn)return;e.preventDefault();fn(new FormData(f),f)});
document.addEventListener('input',function(e){var t=e.target;
 if(t.id==='q'){S.q=t.value;save();$('#results').innerHTML=results()}
 if(t.hasAttribute('data-otp')){t.value=t.value.replace(/\D/g,'').slice(-1);if(t.value){var n=t.parentNode.querySelector('[data-otp="'+(+t.getAttribute('data-otp')+1)+'"]');if(n)n.focus();else t.form.requestSubmit?t.form.requestSubmit():t.form.dispatchEvent(new Event('submit',{cancelable:true,bubbles:true}))}}
 if(t.name==='tel'){t.value=t.value.replace(/[^\d ]/g,'')}
});
document.addEventListener('keydown',function(e){if(e.key==='Escape'){if($('#call'))A.hang();else closeModal()}if(e.key==='Backspace'&&e.target.hasAttribute&&e.target.hasAttribute('data-otp')&&!e.target.value){var p=e.target.parentNode.querySelector('[data-otp="'+(+e.target.getAttribute('data-otp')-1)+'"]');if(p){p.focus();p.value=''}}});
document.addEventListener('paste',function(e){var t=e.target;if(t.hasAttribute&&t.hasAttribute('data-otp')){var d=(e.clipboardData.getData('text')||'').replace(/\D/g,'').slice(0,4);if(d.length===4){e.preventDefault();t.parentNode.querySelectorAll('[data-otp]').forEach(function(i,k){i.value=d[k]});t.form.requestSubmit()}}});
var rw=window.innerWidth>=860;window.addEventListener('resize',function(){var w=window.innerWidth>=860;if(w!==rw){rw=w;if(cur.name==='messages')draw(false)}});
window.addEventListener('hashchange',function(){closeModal(true);route()});
$('#app').innerHTML='<div style="min-height:100vh;display:flex;align-items:center;justify-content:center">'+logo(56)+'</div>';
var booted=false;function boot(d){if(booted)return;booted=true;if(d){if(d.pros&&d.pros.filter(Boolean).length)PROS=d.pros;if(d.people&&d.people.length)PEOPLE=d.people;if(d.episodes&&d.episodes.length)EPISODES=d.episodes}fixCats();if(S.cat!=='Tous'&&!CATS.some(function(c){return c[0]===S.cat}))S.cat=CAT_ALIAS[S.cat]||'Tous';route()}
(window.PuzzleDB?window.PuzzleDB.ready:Promise.resolve(null)).then(boot,function(){boot(null)});
})();
