/* Puzzle · Administration — Finances : trésorerie, factures, encaissements, paiements */
(function(){
'use strict';
var P=window.PZ,H=P._h,V=H.V,$=P.$,$$=P.$$,esc=P.esc,ic=P.ic,pill=P.pill,fd=P.fmtDate;
var NF=new Intl.NumberFormat('fr-FR');
var money=function(n){return NF.format(Math.round(+n||0)).replace(/ | /g,' ')+' GNF'};
var today=function(){var d=new Date();return new Date(d-d.getTimezoneOffset()*60000).toISOString().slice(0,10)};
var addDays=function(iso,n){var d=new Date(iso+'T12:00:00');d.setDate(d.getDate()+n);return d.toISOString().slice(0,10)};
var METHODS=[['especes','Espèces'],['orange_money','Orange Money'],['mtn_momo','MTN Mobile Money'],['virement','Virement bancaire'],['cheque','Chèque'],['carte','Carte bancaire'],['autre','Autre']];
var ML={};METHODS.forEach(function(m){ML[m[0]]=m[1]});
var KINDS=[['caisse','Caisse (espèces)'],['banque','Compte bancaire'],['orange_money','Orange Money'],['mtn_momo','MTN Mobile Money'],['autre','Autre']];
var KL={};KINDS.forEach(function(k){KL[k[0]]=k[1]});
var KC={caisse:['#E2F3E5','#03701A'],banque:['#E1EEF7','#004C7C'],orange_money:['#FFE7D1','#B4530A'],mtn_momo:['#FFF7C2','#6B5900'],autre:['#EEF2F5','#46525B']};
var IN_CATS=['Commission','Abonnement','Mise en avant / publicité','Sponsoring émission','Frais de service','Apport / financement','Autre'];
var OUT_CATS=['Salaires','Loyer & charges','Marketing & publicité','Transport','Téléphone & internet','Hébergement & logiciels','Production de l\'émission','Impôts & taxes','Frais bancaires & mobile money','Fournitures','Honoraires','Autre'];
var INV_ST={brouillon:['Brouillon','n'],emise:['À encaisser','b'],partielle:['Partiellement payée','y'],payee:['Payée','g'],annulee:['Annulée','n']};
function invPill(r){if((r.status==='emise'||r.status==='partielle')&&r.due_date&&r.due_date<today())return pill('En retard','r');var s=INV_ST[r.status]||[r.status,'n'];return pill(s[0],s[1])}
var accounts=[],settings=null;
function loadAccounts(){return P.list('finance_accounts','select=*&order=created_at').then(function(a){accounts=a||[];return accounts})}
function loadSettings(){return P.list('finance_settings','select=*&id=eq.1').then(function(s){settings=(s&&s[0])||{};return settings})}
function accName(id){var a=accounts.filter(function(x){return x.id===id})[0];return a?a.name:'—'}
function accOpts(all){return accounts.filter(function(a){return all||a.is_active}).map(function(a){return [a.id,a.name]})}
function amt(v,sign){return '<b style="white-space:nowrap;color:'+(sign>0?'var(--gd)':sign<0?'var(--r)':'inherit')+'">'+(sign>0?'+ ':sign<0?'− ':'')+money(v)+'</b>'}
function sum(l,k){return l.reduce(function(s,r){return s+(+r[k]||0)},0)}

/* ---------- graphiques ---------- */
function grouped(data,h){h=h||220;var W=760,pad={l:70,r:8,t:10,b:26},n=data.length||1,max=1;data.forEach(function(d){max=Math.max(max,d.in,d.out)});
 var mag=Math.pow(10,Math.floor(Math.log10(max))),step=Math.ceil(max/4/mag)*mag||1;max=step*4;var bw=(W-pad.l-pad.r)/n,ih=h-pad.t-pad.b,g='',b='';
 for(var i=0;i<=4;i++){var y=pad.t+ih-ih*i/4;g+='<line x1="'+pad.l+'" x2="'+(W-pad.r)+'" y1="'+y+'" y2="'+y+'" stroke="#EEF2F5"/><text x="'+(pad.l-6)+'" y="'+(y+4)+'" text-anchor="end" font-size="10" fill="#8A97A0">'+NF.format(step*i).replace(/ | /g,' ')+'</text>'}
 data.forEach(function(d,i){var x=pad.l+i*bw,w=bw*.3;[['in','#048E1E','Entrées'],['out','#B3261E','Sorties']].forEach(function(s,j){var hh=ih*d[s[0]]/max;b+='<rect x="'+(x+bw*.17+j*w).toFixed(1)+'" y="'+(pad.t+ih-hh).toFixed(1)+'" width="'+(w-2).toFixed(1)+'" height="'+hh.toFixed(1)+'" rx="2" fill="'+s[1]+'"><title>'+s[2]+' '+esc(new Date(d.d).toLocaleDateString('fr-FR',{month:'long',year:'numeric'}))+' : '+money(d[s[0]])+'</title></rect>'});
  b+='<text x="'+(x+bw/2).toFixed(1)+'" y="'+(h-8)+'" text-anchor="middle" font-size="10" fill="#8A97A0">'+new Date(d.d).toLocaleDateString('fr-FR',{month:'short'})+'</text>'});
 return '<svg viewBox="0 0 '+W+' '+h+'" role="img" aria-label="Entrées et sorties par mois">'+g+b+'</svg>'}
function mbars(items,color){var max=Math.max.apply(null,items.map(function(i){return +i.n}).concat([1]));return items.length?'<div class="bars">'+items.map(function(i){return '<div class="bar" style="grid-template-columns:150px 1fr 120px"><span class="ell" title="'+esc(i.c)+'">'+esc(i.c)+'</span><span class="t"><i style="width:'+(i.n/max*100)+'%;background:'+color+'"></i></span><b>'+money(i.n)+'</b></div>'}).join('')+'</div>':'<p class="muted">Rien sur la période.</p>'}

/* ================= TRÉSORERIE ================= */
var period={k:'month'};
function periodRange(){var d=new Date(),y=d.getFullYear(),m=d.getMonth(),f,t=today();
 if(period.k==='month')f=new Date(y,m,1);else if(period.k==='last'){f=new Date(y,m-1,1);t=new Date(y,m,0)}else if(period.k==='q')f=new Date(y,m-2,1);else if(period.k==='year')f=new Date(y,0,1);else return [period.f,period.t];
 var iso=function(x){return typeof x==='string'?x:new Date(x-x.getTimezoneOffset()*60000).toISOString().slice(0,10)};return [iso(f),iso(t)]}
V.tresorerie=function(v){var rg=periodRange();return Promise.all([P.rpc('finance_summary',{p_from:rg[0],p_to:rg[1]}),loadAccounts(),
 P.list('receipts','select=id,received_on,amount,account_id,method,category,payer,invoices(number)&order=received_on.desc,created_at.desc&limit=300'),
 P.list('payments','select=id,paid_on,amount,account_id,method,category,beneficiary&order=paid_on.desc,created_at.desc&limit=300'),
 P.list('transfers','select=*&order=transferred_on.desc,created_at.desc&limit=300')]).then(function(r){var s=r[0];
 var total=s.accounts.filter(function(a){return a.is_active}).reduce(function(x,a){return x+(+a.balance)},0),out=(+s.payments)+(+s.fees),res=(+s.receipts)-out;
 function k(label,val,sub,icon,c,alert){return '<div class="card kpi'+(alert?' alert':'')+'"><span class="ki" style="background:'+c[0]+';color:'+c[1]+'">'+ic(icon,17)+'</span><small>'+label+'</small><b style="font-size:22px">'+val+'</b><span>'+sub+'</span></div>'}
 var G=['#E2F3E5','#03701A'],R=['#FCE8E6','#B3261E'],B=['#E1EEF7','#004C7C'],Y=['#FFF7C2','#6B5900'];
 v.innerHTML='<div class="tools"><div class="tabs" style="grid-template-columns:repeat(5,auto);display:grid">'+[['month','Ce mois'],['last','Mois dernier'],['q','3 mois'],['year','Cette année'],['custom','Période…']].map(function(p){return '<button data-per="'+p[0]+'" class="'+(period.k===p[0]?'on':'')+'" style="padding:0 14px">'+p[1]+'</button>'}).join('')+'</div>'+
  (period.k==='custom'?'<input class="inp" type="date" data-pf value="'+rg[0]+'" style="width:auto"><input class="inp" type="date" data-pt value="'+rg[1]+'" style="width:auto"><button class="btn btn-o" data-papply>Appliquer</button>':'<span class="muted">Du '+fd(rg[0])+' au '+fd(rg[1])+'</span>')+
  '<span class="sp"></span><button class="btn btn-o" data-new-tr>'+ic('swap',15)+' Virement</button><button class="btn btn-o" data-new-pay>'+ic('outm',15)+' Paiement</button><button class="btn btn-g" data-new-rc>'+ic('in',15)+' Encaissement</button></div>'+
 '<div class="kpis">'+k('Trésorerie disponible',money(total),'tous comptes actifs','wallet',B)+k('Encaissé',money(s.receipts),'sur la période','in',G)+k('Dépensé',money(out),'paiements + frais de virement','outm',R)+
  k('Résultat de trésorerie',(res<0?'− ':'')+money(Math.abs(res)),'entrées − sorties',res<0?'outm':'in',res<0?R:G)+k('Facturé',money(s.invoiced),'factures émises sur la période','doc',Y)+
  k('Reste à encaisser',money(s.receivable),s.overdue_count?s.overdue_count+' facture'+(s.overdue_count>1?'s':'')+' en retard ('+money(s.overdue_amount)+')':'aucune facture en retard','clock',s.overdue_count?R:Y,s.overdue_count)+'</div>'+
 '<section class="card"><div class="card-h"><h2>Comptes</h2><button class="btn btn-o btn-sm" data-new-acc>'+ic('plus',14)+' Nouveau compte</button></div><div class="card-b" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:12px">'+
  s.accounts.map(function(a){var c=KC[a.kind]||KC.autre;return '<button class="card" data-acc="'+a.id+'" style="text-align:left;padding:16px;display:flex;flex-direction:column;gap:8px;'+(a.is_active?'':'opacity:.55')+'"><span style="display:flex;align-items:center;gap:10px"><span class="ki" style="width:34px;height:34px;border-radius:10px;display:flex;align-items:center;justify-content:center;background:'+c[0]+';color:'+c[1]+'">'+ic(a.kind==='banque'?'bank':'wallet',17)+'</span><span><b style="display:block">'+esc(a.name)+'</b><span class="muted" style="font-size:12px">'+esc(KL[a.kind])+(a.number?' · '+esc(a.number):'')+'</span></span></span><b style="font-size:22px;letter-spacing:-.01em;color:'+(a.balance<0?'var(--r)':'var(--ink)')+'">'+money(a.balance)+'</b>'+(a.is_active?'':'<span class="pill n" style="align-self:flex-start">Désactivé</span>')+'</button>'}).join('')+'</div></section>'+
 '<section class="card"><div class="card-h"><h2>Entrées et sorties · 12 derniers mois</h2><span class="legend"><span><i style="background:#048E1E"></i>Entrées</span><span><i style="background:#B3261E"></i>Sorties</span></span></div><div class="card-b chart">'+grouped(s.monthly||[])+'</div></section>'+
 '<div class="g3" style="grid-template-columns:1fr 1fr"><section class="card"><div class="card-h"><h2>Entrées par catégorie</h2></div><div class="card-b">'+mbars(s.in_by_category||[],'#048E1E')+'</div></section><section class="card"><div class="card-h"><h2>Sorties par catégorie</h2></div><div class="card-b">'+mbars(s.out_by_category||[],'#B3261E')+'</div></section></div>'+
 '<h2 style="font-size:16px;font-weight:800">Derniers mouvements</h2><div id="mv"></div>';
 var mv=[].concat(r[2].map(function(x){return {t:'in',d:x.received_on,a:+x.amount,acc:x.account_id,lab:(x.payer||'Encaissement')+(x.invoices&&x.invoices.number?' · '+x.invoices.number:''),cat:x.category,m:x.method,id:x.id}}),
  r[3].map(function(x){return {t:'out',d:x.paid_on,a:+x.amount,acc:x.account_id,lab:x.beneficiary,cat:x.category,m:x.method,id:x.id}}),
  r[4].map(function(x){return {t:'tr',d:x.transferred_on,a:+x.amount,fees:+x.fees,acc:x.from_account,to:x.to_account,lab:accName(x.from_account)+' → '+accName(x.to_account),cat:'Virement interne',notes:x.notes,id:x.id}}));
 var t=P.table($('#mv',v),{ph:'Libellé, catégorie…',sort:0,dir:-1,search:function(x){return [x.lab,x.cat,accName(x.acc),x.notes].join(' ')},
  filters:[{k:'t',label:'Type',options:[['in','Entrées'],['out','Sorties'],['tr','Virements']],test:function(x,y){return x.t===y}},{k:'a',label:'Compte',options:accOpts(true),test:function(x,y){return x.acc===y||x.to===y}}],
  cols:[{label:'Date',k:'d',render:function(x){return fd(x.d)}},{label:'Type',k:'t',render:function(x){return x.t==='in'?pill('Entrée','g'):x.t==='out'?pill('Sortie','r'):pill('Virement','b')}},
   {label:'Libellé',k:'lab',render:function(x){return '<span class="ell">'+esc(x.lab)+'</span>'}},{label:'Catégorie',k:'cat'},{label:'Compte',k:'acc',render:function(x){return esc(x.t==='tr'?accName(x.acc)+' → '+accName(x.to):accName(x.acc))}},
   {label:'Montant',k:'a',render:function(x){return x.t==='tr'?amt(x.a,0)+(x.fees?'<br><span class="muted" style="font-size:11px">frais '+money(x.fees)+'</span>':''):amt(x.a,x.t==='in'?1:-1)}}],
  actions:function(x){return x.t==='tr'?'<button class="btn btn-ro btn-sm" data-trdel="'+x.id+'">'+ic('trash',13)+'</button>':'<a class="btn btn-o btn-sm" href="#/'+(x.t==='in'?'encaissements':'paiements')+'">Voir</a>'},
  total:function(l){var i=0,o=0;l.forEach(function(x){if(x.t==='in')i+=x.a;else if(x.t==='out')o+=x.a;else o+=x.fees||0});return '<span style="color:var(--gd)">+ '+money(i)+'</span> · <span style="color:var(--r)">− '+money(o)+'</span>'},
  csv:{name:'puzzle-mouvements',cols:[['Date',function(x){return x.d}],['Type',function(x){return {in:'Entrée',out:'Sortie',tr:'Virement'}[x.t]}],['Libellé',function(x){return x.lab}],['Catégorie',function(x){return x.cat}],['Compte',function(x){return x.t==='tr'?accName(x.acc)+' → '+accName(x.to):accName(x.acc)}],['Montant (GNF)',function(x){return x.t==='out'?-x.a:x.a}],['Frais (GNF)',function(x){return x.fees||''}]]},empty:'Aucun mouvement enregistré.'});
 t.set(mv);
 $$('[data-per]',v).forEach(function(b){b.addEventListener('click',function(){period={k:b.getAttribute('data-per'),f:rg[0],t:rg[1]};H.route()})});
 var pa=v.querySelector('[data-papply]');if(pa)pa.addEventListener('click',function(){var f=v.querySelector('[data-pf]').value,tt=v.querySelector('[data-pt]').value;if(!f||!tt||f>tt)return P.fail('Période invalide.');period={k:'custom',f:f,t:tt};H.route()});
 v.querySelector('[data-new-acc]').addEventListener('click',function(){accForm(null)});
 v.querySelector('[data-new-tr]').addEventListener('click',transferForm);
 v.querySelector('[data-new-rc]').addEventListener('click',function(){receiptForm(null,null,H.route)});
 v.querySelector('[data-new-pay]').addEventListener('click',function(){paymentForm(null,H.route)});
 v.addEventListener('click',function(e){var a=e.target.closest('[data-acc]');if(a)accForm(accounts.filter(function(x){return x.id===a.getAttribute('data-acc')})[0]);
  var d=e.target.closest('[data-trdel]');if(d)P.confirm({title:'Supprimer ce virement ?',text:'Les soldes des deux comptes seront recalculés.',ok:'Supprimer',danger:1}).then(function(ok){if(ok)P.remove('transfers',P.eq('id',d.getAttribute('data-trdel'))).then(function(){P.toast('Virement supprimé');H.route()},P.fail)})})})};

function accForm(a){var isNew=!a,F=[{k:'name',label:'Nom du compte',req:1,max:60,ph:'Ex. Ecobank principal'},{k:'kind',label:'Type',type:'select',req:1,options:KINDS},{k:'number',label:'Numéro / référence',ph:'N° de compte ou de téléphone'},
 {k:'opening_balance',label:'Solde de départ (GNF)',type:'number',help:'Montant présent sur le compte à la date de départ'},{k:'opening_date',label:'Date du solde de départ',type:'date'},{k:'is_active',label:'Compte actif',type:'bool'}];
 var d=P.drawer(isNew?'Nouveau compte de trésorerie':esc(a.name),P.formHtml(F,Object.assign({kind:'banque',opening_balance:0,opening_date:today(),is_active:true},a||{})),'<button class="btn btn-o" data-x>Annuler</button><button class="btn btn-p" data-save>'+(isNew?'Créer':'Enregistrer')+'</button>');
 d.querySelector('[data-x]').addEventListener('click',P.closeDrawer);
 d.querySelector('[data-save]').addEventListener('click',function(){var o;try{o=P.readForm(d,F)}catch(x){return P.fail(x)}o.opening_balance=Math.round(o.opening_balance||0);o.opening_date=o.opening_date||today();
  (isNew?P.insert('finance_accounts',o):P.update('finance_accounts',P.eq('id',a.id),o)).then(function(){P.closeDrawer();P.toast(isNew?'Compte créé':'Compte mis à jour');H.route()},P.fail)})}
function transferForm(){var F=[{k:'transferred_on',label:'Date',type:'date',req:1},{k:'amount',label:'Montant (GNF)',type:'number',req:1,min:1},{k:'from_account',label:'Depuis',type:'select',req:1,options:accOpts()},{k:'to_account',label:'Vers',type:'select',req:1,options:accOpts()},{k:'fees',label:'Frais (GNF)',type:'number',min:0,help:'Frais de retrait ou de transfert, déduits du compte de départ'},{k:'notes',label:'Note',full:1,max:300}];
 var d=P.drawer('Virement entre comptes',P.formHtml(F,{transferred_on:today(),fees:0}),'<button class="btn btn-o" data-x>Annuler</button><button class="btn btn-p" data-save>Enregistrer</button>');
 d.querySelector('[data-x]').addEventListener('click',P.closeDrawer);
 d.querySelector('[data-save]').addEventListener('click',function(){var o;try{o=P.readForm(d,F)}catch(x){return P.fail(x)}if(o.from_account===o.to_account)return P.fail('Choisissez deux comptes différents.');if(!(o.amount>0))return P.fail('Montant invalide.');o.amount=Math.round(o.amount);o.fees=Math.round(o.fees||0);
  P.insert('transfers',o).then(function(){P.closeDrawer();P.toast('Virement enregistré');H.route()},P.fail)})}

/* ================= ENCAISSEMENTS ================= */
function receiptForm(r,inv,after){loadAccounts().then(function(){return P.list('invoices','select=id,number,client_name,total,paid_amount,status&status=in.(emise,partielle)&order=issue_date.desc')}).then(function(open){
 var isNew=!r,invs=open.slice();if(r&&r.invoice_id&&!invs.some(function(i){return i.id===r.invoice_id})&&r.invoices)invs.push({id:r.invoice_id,number:r.invoices.number,client_name:r.invoices.client_name,total:0,paid_amount:0});
 var F=[{k:'received_on',label:'Date',type:'date',req:1},{k:'amount',label:'Montant reçu (GNF)',type:'number',req:1,min:1},{k:'account_id',label:'Compte crédité',type:'select',req:1,options:accOpts()},{k:'method',label:'Mode de paiement',type:'select',req:1,options:METHODS},
  {k:'invoice_id',label:'Facture réglée',type:'select',full:1,options:invs.map(function(i){return [i.id,i.number+' · '+i.client_name+(i.total?' · reste '+money(i.total-i.paid_amount):'')]}),help:'Facultatif : relie l\'encaissement à une facture, qui passe automatiquement en « payée ».'},
  {k:'category',label:'Catégorie',type:'select',req:1,options:IN_CATS},{k:'payer',label:'Payé par',max:160},{k:'reference',label:'Référence',ph:'N° de transaction, de chèque…',max:80},{k:'notes',label:'Note',type:'textarea',full:1,max:500}];
 var def={received_on:today(),method:'orange_money',category:'Commission',account_id:(accounts.filter(function(a){return a.is_active&&a.kind==='orange_money'})[0]||accounts.filter(function(a){return a.is_active})[0]||{}).id};
 if(inv){def.invoice_id=inv.id;def.amount=inv.total-inv.paid_amount;def.payer=inv.client_name;def.category=inv.category||'Commission'}
 var d=P.drawer(isNew?'Nouvel encaissement':'Encaissement du '+fd(r.received_on),P.formHtml(F,Object.assign(def,r||{})),(isNew?'':'<button class="btn btn-ro" data-del style="margin-right:auto">'+ic('trash',15)+' Supprimer</button>')+'<button class="btn btn-o" data-x>Annuler</button><button class="btn btn-g" data-save>'+(isNew?'Enregistrer':'Mettre à jour')+'</button>');
 var sel=d.querySelector('[name=invoice_id]');sel.addEventListener('change',function(){var i=invs.filter(function(x){return x.id===sel.value})[0];if(i&&i.total){d.querySelector('[name=amount]').value=i.total-i.paid_amount;var p=d.querySelector('[name=payer]');if(!p.value)p.value=i.client_name}});
 d.querySelector('[data-x]').addEventListener('click',P.closeDrawer);
 d.querySelector('[data-save]').addEventListener('click',function(){var o;try{o=P.readForm(d,F)}catch(x){return P.fail(x)}if(!(o.amount>0))return P.fail('Montant invalide.');o.amount=Math.round(o.amount);
  var i=invs.filter(function(x){return x.id===o.invoice_id})[0];var over=i&&i.total&&o.amount>(i.total-i.paid_amount+(r&&r.invoice_id===i.id?+r.amount:0));
  (over?P.confirm({title:'Montant supérieur au reste à payer',text:'Le montant dépasse ce qui reste dû sur la facture '+esc(i.number)+'. Enregistrer quand même ?',ok:'Enregistrer'}):Promise.resolve(true)).then(function(ok){if(!ok)return;
   (isNew?P.insert('receipts',o):P.update('receipts',P.eq('id',r.id),o)).then(function(){P.closeDrawer();P.toast('Encaissement enregistré');after&&after()},P.fail)})});
 var del=d.querySelector('[data-del]');if(del)del.addEventListener('click',function(){P.confirm({title:'Supprimer cet encaissement ?',text:'Le solde du compte et l\'état de la facture liée seront recalculés.',ok:'Supprimer',danger:1}).then(function(ok){if(ok)P.remove('receipts',P.eq('id',r.id)).then(function(){P.closeDrawer();P.toast('Encaissement supprimé');after&&after()},P.fail)})})}).catch(P.fail)}
V.encaissements=function(v){return loadAccounts().then(function(){
 var t=P.table(v,{ph:'Payeur, référence, facture…',sort:0,dir:-1,
  search:function(r){return [r.payer,r.reference,r.notes,r.category,r.invoices&&r.invoices.number,r.invoices&&r.invoices.client_name].join(' ')},
  filters:[{k:'a',label:'Compte',options:accOpts(true),test:function(r,x){return r.account_id===x}},{k:'m',label:'Mode',options:METHODS,test:function(r,x){return r.method===x}},{k:'c',label:'Catégorie',options:IN_CATS.map(function(c){return [c,c]}),test:function(r,x){return r.category===x}},
   {k:'p',label:'Mois',options:months(),test:function(r,x){return r.received_on.slice(0,7)===x}}],
  tools:'<button class="btn btn-g" data-new>'+ic('plus',15)+' Nouvel encaissement</button>',
  cols:[{label:'Date',k:'received_on',render:function(r){return fd(r.received_on)}},{label:'Montant',k:'amount',sort:function(r){return +r.amount},render:function(r){return amt(r.amount,1)}},{label:'Compte',k:'account_id',render:function(r){return esc(accName(r.account_id))}},
   {label:'Mode',k:'method',render:function(r){return esc(ML[r.method])}},{label:'Catégorie',k:'category',render:function(r){return pill(r.category,'g')}},{label:'Facture',nosort:1,render:function(r){return r.invoices?'<a href="#/factures/'+r.invoice_id+'">'+esc(r.invoices.number)+'</a>':'<span class="muted">—</span>'}},
   {label:'Payé par',k:'payer'},{label:'Référence',k:'reference',render:function(r){return '<span class="mono">'+esc(r.reference||'—')+'</span>'}}],
  onRow:function(r){receiptForm(r,null,reload)},total:function(l){return '<span style="color:var(--gd)">'+money(sum(l,'amount'))+'</span>'},
  csv:{name:'puzzle-encaissements',cols:[['Date',function(r){return r.received_on}],['Montant (GNF)',function(r){return r.amount}],['Compte',function(r){return accName(r.account_id)}],['Mode',function(r){return ML[r.method]}],['Catégorie',function(r){return r.category}],['Facture',function(r){return r.invoices&&r.invoices.number}],['Payé par',function(r){return r.payer}],['Référence',function(r){return r.reference}],['Note',function(r){return r.notes}]]},empty:'Aucun encaissement enregistré.'});
 function reload(){return P.list('receipts','select=*,invoices(number,client_name)&order=received_on.desc,created_at.desc&limit=10000').then(t.set)}
 v.querySelector('[data-new]').addEventListener('click',function(){receiptForm(null,null,reload)});return reload()})};
function months(){var o=[],d=new Date();for(var i=0;i<18;i++){var x=new Date(d.getFullYear(),d.getMonth()-i,1);o.push([x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0'),x.toLocaleDateString('fr-FR',{month:'long',year:'numeric'})])}return o}

/* ================= PAIEMENTS ================= */
function paymentForm(r,after){loadAccounts().then(function(){var isNew=!r;
 var F=[{k:'paid_on',label:'Date',type:'date',req:1},{k:'amount',label:'Montant payé (GNF)',type:'number',req:1,min:1},{k:'beneficiary',label:'Bénéficiaire',req:1,max:160,ph:'Fournisseur, salarié, administration…'},{k:'category',label:'Catégorie',type:'select',req:1,options:OUT_CATS},
  {k:'account_id',label:'Compte débité',type:'select',req:1,options:accOpts()},{k:'method',label:'Mode de paiement',type:'select',req:1,options:METHODS},{k:'supplier_ref',label:'N° facture fournisseur',max:80},{k:'reference',label:'Référence du paiement',max:80},{k:'notes',label:'Note',type:'textarea',full:1,max:500}];
 var d=P.drawer(isNew?'Nouveau paiement':'Paiement du '+fd(r.paid_on),P.formHtml(F,Object.assign({paid_on:today(),method:'especes',category:'Transport',account_id:(accounts.filter(function(a){return a.is_active&&a.kind==='caisse'})[0]||accounts.filter(function(a){return a.is_active})[0]||{}).id},r||{})),
  (isNew?'':'<button class="btn btn-ro" data-del style="margin-right:auto">'+ic('trash',15)+' Supprimer</button>')+'<button class="btn btn-o" data-x>Annuler</button><button class="btn btn-r" data-save>'+(isNew?'Enregistrer':'Mettre à jour')+'</button>');
 d.querySelector('[data-x]').addEventListener('click',P.closeDrawer);
 d.querySelector('[data-save]').addEventListener('click',function(){var o;try{o=P.readForm(d,F)}catch(x){return P.fail(x)}if(!(o.amount>0))return P.fail('Montant invalide.');o.amount=Math.round(o.amount);
  (isNew?P.insert('payments',o):P.update('payments',P.eq('id',r.id),o)).then(function(){P.closeDrawer();P.toast('Paiement enregistré');after&&after()},P.fail)});
 var del=d.querySelector('[data-del]');if(del)del.addEventListener('click',function(){P.confirm({title:'Supprimer ce paiement ?',text:'Le solde du compte sera recalculé.',ok:'Supprimer',danger:1}).then(function(ok){if(ok)P.remove('payments',P.eq('id',r.id)).then(function(){P.closeDrawer();P.toast('Paiement supprimé');after&&after()},P.fail)})})}).catch(P.fail)}
V.paiements=function(v){return loadAccounts().then(function(){
 var t=P.table(v,{ph:'Bénéficiaire, référence…',sort:0,dir:-1,
  search:function(r){return [r.beneficiary,r.reference,r.supplier_ref,r.notes,r.category].join(' ')},
  filters:[{k:'a',label:'Compte',options:accOpts(true),test:function(r,x){return r.account_id===x}},{k:'c',label:'Catégorie',options:OUT_CATS.map(function(c){return [c,c]}),test:function(r,x){return r.category===x}},{k:'m',label:'Mode',options:METHODS,test:function(r,x){return r.method===x}},{k:'p',label:'Mois',options:months(),test:function(r,x){return r.paid_on.slice(0,7)===x}}],
  tools:'<button class="btn btn-r" data-new>'+ic('plus',15)+' Nouveau paiement</button>',
  cols:[{label:'Date',k:'paid_on',render:function(r){return fd(r.paid_on)}},{label:'Montant',k:'amount',sort:function(r){return +r.amount},render:function(r){return amt(r.amount,-1)}},{label:'Bénéficiaire',k:'beneficiary',render:function(r){return '<b>'+esc(r.beneficiary)+'</b>'}},
   {label:'Catégorie',k:'category',render:function(r){return pill(r.category,'r')}},{label:'Compte',k:'account_id',render:function(r){return esc(accName(r.account_id))}},{label:'Mode',k:'method',render:function(r){return esc(ML[r.method])}},
   {label:'Facture fournisseur',k:'supplier_ref',render:function(r){return '<span class="mono">'+esc(r.supplier_ref||'—')+'</span>'}}],
  onRow:function(r){paymentForm(r,reload)},total:function(l){return '<span style="color:var(--r)">'+money(sum(l,'amount'))+'</span>'},
  csv:{name:'puzzle-paiements',cols:[['Date',function(r){return r.paid_on}],['Montant (GNF)',function(r){return r.amount}],['Bénéficiaire',function(r){return r.beneficiary}],['Catégorie',function(r){return r.category}],['Compte',function(r){return accName(r.account_id)}],['Mode',function(r){return ML[r.method]}],['Facture fournisseur',function(r){return r.supplier_ref}],['Référence',function(r){return r.reference}],['Note',function(r){return r.notes}]]},empty:'Aucun paiement enregistré.'});
 function reload(){return P.list('payments','select=*&order=paid_on.desc,created_at.desc&limit=10000').then(t.set)}
 v.querySelector('[data-new]').addEventListener('click',function(){paymentForm(null,reload)});return reload()})};

/* ================= FACTURES ================= */
V.factures=function(v,openId){return Promise.all([loadSettings(),loadAccounts()]).then(function(){
 v.innerHTML='<div class="kpis" id="ik"></div><div id="it"></div>';
 var t=P.table($('#it',v),{ph:'Numéro, client, téléphone…',sort:2,dir:-1,
  search:function(r){return [r.number,r.client_name,r.client_phone,r.client_email,r.category,r.notes].join(' ')},
  filters:[{k:'s',label:'Statut',options:[['brouillon','Brouillons'],['a_payer','À encaisser'],['retard','En retard'],['payee','Payées'],['annulee','Annulées']],test:function(r,x){var late=(r.status==='emise'||r.status==='partielle')&&r.due_date&&r.due_date<today();return x==='a_payer'?(r.status==='emise'||r.status==='partielle'):x==='retard'?late:r.status===x}},
   {k:'c',label:'Catégorie',options:IN_CATS.map(function(c){return [c,c]}),test:function(r,x){return r.category===x}},{k:'p',label:'Mois',options:months(),test:function(r,x){return (r.issue_date||'').slice(0,7)===x}}],
  tools:'<button class="btn btn-o" data-set>'+ic('edit',15)+' Paramètres</button><button class="btn btn-p" data-new>'+ic('plus',15)+' Nouvelle facture</button>',
  cols:[{label:'Numéro',k:'number',render:function(r){return r.number?'<b class="mono" style="font-size:13px">'+esc(r.number)+'</b>':'<span class="muted">Brouillon</span>'}},{label:'Client',k:'client_name',render:function(r){return '<b>'+esc(r.client_name)+'</b><br><span class="muted">'+esc(r.client_phone||r.client_email||'')+'</span>'}},
   {label:'Date',k:'issue_date',render:function(r){return fd(r.issue_date)}},{label:'Échéance',k:'due_date',render:function(r){var late=(r.status==='emise'||r.status==='partielle')&&r.due_date&&r.due_date<today();return '<span style="'+(late?'color:var(--r);font-weight:800':'')+'">'+fd(r.due_date)+'</span>'}},
   {label:'Total',k:'total',sort:function(r){return +r.total},render:function(r){return '<b style="white-space:nowrap">'+money(r.total)+'</b>'}},{label:'Payé',k:'paid_amount',sort:function(r){return +r.paid_amount},render:function(r){return '<span style="white-space:nowrap">'+money(r.paid_amount)+'</span>'}},
   {label:'Reste',nosort:1,render:function(r){var d=r.status==='annulee'||r.status==='brouillon'?0:r.total-r.paid_amount;return '<b style="white-space:nowrap;color:'+(d>0?'var(--r)':'var(--gd)')+'">'+money(d)+'</b>'}},{label:'Statut',k:'status',render:invPill}],
  onRow:function(r){invoiceDrawer(r.id,reload)},
  total:function(l){var due=l.filter(function(r){return r.status==='emise'||r.status==='partielle'}).reduce(function(s,r){return s+(r.total-r.paid_amount)},0);return 'Reste à encaisser : <span style="color:var(--r)">'+money(due)+'</span>'},
  csv:{name:'puzzle-factures',cols:[['Numéro',function(r){return r.number||'Brouillon'}],['Client',function(r){return r.client_name}],['Téléphone',function(r){return r.client_phone}],['Date',function(r){return r.issue_date}],['Échéance',function(r){return r.due_date}],['Catégorie',function(r){return r.category}],['HT (GNF)',function(r){return r.subtotal}],['TVA (GNF)',function(r){return r.tax_amount}],['TTC (GNF)',function(r){return r.total}],['Payé (GNF)',function(r){return r.paid_amount}],['Statut',function(r){return (INV_ST[r.status]||[r.status])[0]}]]},empty:'Aucune facture. Créez la première avec « Nouvelle facture ».'});
 function kpis(rows){var open=rows.filter(function(r){return r.status==='emise'||r.status==='partielle'}),late=open.filter(function(r){return r.due_date&&r.due_date<today()}),m=today().slice(0,7),mon=rows.filter(function(r){return r.status!=='brouillon'&&r.status!=='annulee'&&(r.issue_date||'').slice(0,7)===m});
  $('#ik',v).innerHTML=[['Facturé ce mois',money(sum(mon,'total')),mon.length+' facture'+(mon.length>1?'s':''),'doc',['#E1EEF7','#004C7C']],['Reste à encaisser',money(open.reduce(function(s,r){return s+r.total-r.paid_amount},0)),open.length+' facture'+(open.length>1?'s':'')+' ouvertes','clock',['#FFF7C2','#6B5900']],['En retard',money(late.reduce(function(s,r){return s+r.total-r.paid_amount},0)),late.length+' facture'+(late.length>1?'s':''),'flag',['#FCE8E6','#B3261E']],['Brouillons',rows.filter(function(r){return r.status==='brouillon'}).length,'à finaliser','edit',['#EEF2F5','#46525B']]].map(function(k){return '<div class="card kpi'+(k[0]==='En retard'&&late.length?' alert':'')+'"><span class="ki" style="background:'+k[4][0]+';color:'+k[4][1]+'">'+ic(k[3],17)+'</span><small>'+k[0]+'</small><b style="font-size:22px">'+k[1]+'</b><span>'+k[2]+'</span></div>'}).join('')}
 function reload(){return P.list('invoices','select=*&order=created_at.desc&limit=10000').then(function(r){t.set(r);kpis(r);return r})}
 v.querySelector('[data-new]').addEventListener('click',function(){invoiceDrawer(null,reload)});
 v.querySelector('[data-set]').addEventListener('click',settingsForm);
 return reload().then(function(){if(openId)invoiceDrawer(openId,reload)})})};

function invoiceDrawer(id,after){(id?Promise.all([P.list('invoices','select=*&'+P.eq('id',id)),P.list('invoice_lines','select=*&'+P.eq('invoice_id',id)+'&order=position'),P.list('receipts','select=*&'+P.eq('invoice_id',id)+'&order=received_on')]):Promise.resolve([[null],[],[]])).then(function(r){
 var inv=r[0][0],lines=r[1],rc=r[2];if(id&&!inv)return P.fail('Facture introuvable.');
 if(!inv||inv.status==='brouillon')editInvoice(inv,lines,after);else viewInvoice(inv,lines,rc,after)}).catch(P.fail)}

function editInvoice(inv,lines,after){var isNew=!inv,s=settings||{};
 var F=[{type:'section',label:'Client'},{k:'client_name',label:'Nom ou raison sociale',req:1,max:160},{k:'client_phone',label:'Téléphone',max:30},{k:'client_email',label:'E-mail',type:'email',max:120},{k:'client_nif',label:'NIF du client',max:40},{k:'client_address',label:'Adresse',full:1,max:240},
  {type:'section',label:'Facture'},{k:'category',label:'Catégorie',type:'select',req:1,options:IN_CATS},{k:'issue_date',label:'Date de facture',type:'date',req:1},{k:'due_date',label:'Échéance',type:'date'},{k:'tax_rate',label:'TVA (%)',type:'number',min:0,max:100,step:'0.01',help:'0 si non assujetti'},{k:'notes',label:'Note sur la facture',type:'textarea',full:1,max:1000}];
 var val=Object.assign({category:'Commission',issue_date:today(),due_date:addDays(today(),s.payment_terms_days||15),tax_rate:s.default_tax_rate||0},inv||{});
 var L=(lines.length?lines:[{description:'',quantity:1,unit_price:0}]).map(function(l){return {description:l.description,quantity:+l.quantity,unit_price:+l.unit_price}});
 var body=P.formHtml(F,val)+'<div class="sec"><h3>Lignes</h3><div class="tbl-wrap card"><table class="tbl" id="lt"><thead><tr><th class="nosort">Désignation</th><th class="nosort" style="width:90px">Qté</th><th class="nosort" style="width:150px">Prix unitaire</th><th class="nosort" style="width:150px;text-align:right">Total</th><th class="nosort" style="width:44px"></th></tr></thead><tbody></tbody></table></div><button class="btn btn-o" data-addl style="align-self:flex-start">'+ic('plus',14)+' Ajouter une ligne</button><div id="tot" class="kv" style="max-width:360px;margin-left:auto"></div></div>';
 var d=P.drawer(isNew?'Nouvelle facture':'Brouillon · '+esc(inv.client_name),body,(isNew?'':'<button class="btn btn-ro" data-del style="margin-right:auto">'+ic('trash',15)+' Supprimer</button>')+'<button class="btn btn-o" data-x>Annuler</button><button class="btn btn-o" data-save>Enregistrer le brouillon</button><button class="btn btn-p" data-issue>'+ic('check',15)+' Émettre la facture</button>',true);
 var tb=d.querySelector('#lt tbody');
 function drawLines(){tb.innerHTML=L.map(function(l,i){return '<tr><td><input class="inp" data-l="description" data-i="'+i+'" value="'+esc(l.description)+'" maxlength="300" placeholder="Ex. Commission mise en relation"></td><td><input class="inp" type="number" min="0.01" step="0.01" data-l="quantity" data-i="'+i+'" value="'+l.quantity+'"></td><td><input class="inp" type="number" min="0" step="1" data-l="unit_price" data-i="'+i+'" value="'+l.unit_price+'"></td><td style="text-align:right;font-weight:800" data-lt="'+i+'"></td><td><button class="btn btn-ro btn-sm" data-rml="'+i+'" aria-label="Supprimer la ligne"'+(L.length<2?' disabled':'')+'>'+ic('x',13)+'</button></td></tr>'}).join('');totals()}
 function totals(){var sub=0;L.forEach(function(l,i){var lt=Math.round((+l.quantity||0)*(+l.unit_price||0));sub+=lt;var c=tb.querySelector('[data-lt="'+i+'"]');if(c)c.textContent=money(lt)});var rate=+d.querySelector('[name=tax_rate]').value||0,tax=Math.round(sub*rate/100);
  d.querySelector('#tot').innerHTML='<div>Total HT</div><div style="text-align:right">'+money(sub)+'</div><div>TVA ('+rate+' %)</div><div style="text-align:right">'+money(tax)+'</div><div><b>Total TTC</b></div><div style="text-align:right"><b>'+money(sub+tax)+'</b></div>'}
 drawLines();
 tb.addEventListener('input',function(e){var x=e.target.closest('[data-l]');if(!x)return;var k=x.getAttribute('data-l');L[+x.getAttribute('data-i')][k]=k==='description'?x.value:(+x.value||0);totals()});
 tb.addEventListener('click',function(e){var b=e.target.closest('[data-rml]');if(b&&L.length>1){L.splice(+b.getAttribute('data-rml'),1);drawLines()}});
 d.querySelector('[data-addl]').addEventListener('click',function(){L.push({description:'',quantity:1,unit_price:0});drawLines();var ins=tb.querySelectorAll('[data-l=description]');ins[ins.length-1].focus()});
 d.querySelector('[name=tax_rate]').addEventListener('input',totals);
 d.querySelector('[data-x]').addEventListener('click',P.closeDrawer);
 function save(){var o=P.readForm(d,F);o.tax_rate=o.tax_rate||0;var ok=L.filter(function(l){return String(l.description).trim()});
  if(!ok.length)throw new Error('Ajoutez au moins une ligne avec une désignation.');
  if(ok.some(function(l){return !(l.quantity>0)||l.unit_price<0}))throw new Error('Vérifiez les quantités et les prix.');
  if(o.due_date&&o.due_date<o.issue_date)throw new Error('L\'échéance doit être après la date de facture.');
  var p=inv?P.update('invoices',P.eq('id',inv.id),o):P.insert('invoices',o);
  return p.then(function(row){inv=row;return P.api('invoice_lines?'+P.eq('invoice_id',row.id),{method:'DELETE'})}).then(function(){return P.api('invoice_lines',{method:'POST',body:ok.map(function(l,i){return {invoice_id:inv.id,position:i,description:String(l.description).trim().slice(0,300),quantity:l.quantity,unit_price:Math.round(l.unit_price)}})})}).then(function(){return inv})}
 d.querySelector('[data-save]').addEventListener('click',function(){var p;try{p=save()}catch(x){return P.fail(x)}p.then(function(){P.toast('Brouillon enregistré');after&&after();invoiceDrawer(inv.id,after)},P.fail)});
 d.querySelector('[data-issue]').addEventListener('click',function(){var p;try{p=save()}catch(x){return P.fail(x)}
  p.then(function(){return P.confirm({title:'Émettre la facture ?',text:'Elle recevra un numéro définitif et ses lignes ne pourront plus être modifiées.',ok:'Émettre'})}).then(function(ok){if(!ok){after&&after();return}
   return P.update('invoices',P.eq('id',inv.id),{status:'emise'}).then(function(row){P.toast('Facture '+row.number+' émise');after&&after();invoiceDrawer(inv.id,after)})}).catch(P.fail)});
 var del=d.querySelector('[data-del]');if(del)del.addEventListener('click',function(){P.confirm({title:'Supprimer ce brouillon ?',ok:'Supprimer',danger:1}).then(function(ok){if(ok)P.remove('invoices',P.eq('id',inv.id)).then(function(){P.closeDrawer();P.toast('Brouillon supprimé');after&&after()},P.fail)})})}

function viewInvoice(inv,lines,rc,after){var due=inv.total-inv.paid_amount,open=inv.status==='emise'||inv.status==='partielle';
 var body='<div style="display:flex;align-items:center;gap:10px"><b class="mono" style="font-size:16px">'+esc(inv.number)+'</b>'+invPill(inv)+'<span class="sp" style="flex:1"></span><span class="muted">Émise le '+fd(inv.issued_at||inv.issue_date,1)+'</span></div>'+
 '<div class="kpis" style="grid-template-columns:repeat(3,1fr)"><div class="card kpi"><small>Total TTC</small><b style="font-size:20px">'+money(inv.total)+'</b></div><div class="card kpi"><small>Encaissé</small><b style="font-size:20px;color:var(--gd)">'+money(inv.paid_amount)+'</b></div><div class="card kpi"><small>Reste à payer</small><b style="font-size:20px;color:'+(due>0&&inv.status!=='annulee'?'var(--r)':'var(--gd)')+'">'+money(inv.status==='annulee'?0:due)+'</b></div></div>'+
 '<div class="sec"><h3>Client</h3>'+P.kv([['Nom',esc(inv.client_name)],['Téléphone',esc(inv.client_phone)],['E-mail',esc(inv.client_email)],['Adresse',esc(inv.client_address)],['NIF',esc(inv.client_nif)]])+'</div>'+
 '<div class="sec"><h3>Détail</h3><div class="card tbl-wrap"><table class="tbl"><thead><tr><th class="nosort">Désignation</th><th class="nosort">Qté</th><th class="nosort">Prix unitaire</th><th class="nosort" style="text-align:right">Total</th></tr></thead><tbody>'+lines.map(function(l){return '<tr><td>'+esc(l.description)+'</td><td>'+NF.format(l.quantity)+'</td><td>'+money(l.unit_price)+'</td><td style="text-align:right;font-weight:700">'+money(l.line_total)+'</td></tr>'}).join('')+'</tbody></table></div>'+
 '<div class="kv" style="max-width:360px;margin-left:auto"><div>Total HT</div><div style="text-align:right">'+money(inv.subtotal)+'</div><div>TVA ('+(+inv.tax_rate)+' %)</div><div style="text-align:right">'+money(inv.tax_amount)+'</div><div><b>Total TTC</b></div><div style="text-align:right"><b>'+money(inv.total)+'</b></div></div></div>'+
 P.kv([['Catégorie',esc(inv.category)],['Date de facture',fd(inv.issue_date)],['Échéance',fd(inv.due_date)],['Note',esc(inv.notes)]].concat(inv.status==='annulee'?[['Annulée le',fd(inv.cancelled_at,1)]]:[]))+
 '<div class="sec"><h3>Encaissements ('+rc.length+')</h3>'+(rc.length?P.kv(rc.map(function(x){return [fd(x.received_on),money(x.amount)+' · '+esc(ML[x.method])+' · '+esc(accName(x.account_id))+(x.reference?' · <span class="mono">'+esc(x.reference)+'</span>':'')]})):'<p class="muted">Aucun encaissement pour le moment.</p>')+'</div>';
 var foot=(open&&!rc.length?'<button class="btn btn-ro" data-cancel style="margin-right:auto">'+ic('ban',15)+' Annuler la facture</button>':'<span style="margin-right:auto"></span>')+'<button class="btn btn-o" data-dup>'+ic('copy',15)+' Dupliquer</button><button class="btn btn-o" data-print>'+ic('print',15)+' Imprimer / PDF</button>'+(open?'<button class="btn btn-g" data-pay>'+ic('in',15)+' Enregistrer un encaissement</button>':'');
 var d=P.drawer('Facture '+esc(inv.number),body,foot,true);
 d.querySelector('[data-print]').addEventListener('click',function(){printInvoice(inv,lines)});
 d.querySelector('[data-dup]').addEventListener('click',function(){var c={};['client_name','client_phone','client_email','client_address','client_nif','category','tax_rate','notes'].forEach(function(k){c[k]=inv[k]});c.issue_date=today();c.due_date=addDays(today(),(settings&&settings.payment_terms_days)||15);
  P.insert('invoices',c).then(function(row){return P.api('invoice_lines',{method:'POST',body:lines.map(function(l,i){return {invoice_id:row.id,position:i,description:l.description,quantity:l.quantity,unit_price:l.unit_price}})}).then(function(){P.toast('Copie créée en brouillon');after&&after();invoiceDrawer(row.id,after)})}).catch(P.fail)});
 var pay=d.querySelector('[data-pay]');if(pay)pay.addEventListener('click',function(){receiptForm(null,inv,function(){after&&after();invoiceDrawer(inv.id,after)})});
 var cn=d.querySelector('[data-cancel]');if(cn)cn.addEventListener('click',function(){P.confirm({title:'Annuler la facture '+esc(inv.number)+' ?',text:'Elle restera dans l\'historique avec le statut « Annulée ». Son numéro ne sera pas réutilisé.',reason:'Motif de l\'annulation',ok:'Annuler la facture',danger:1}).then(function(o){if(!o)return;
  P.update('invoices',P.eq('id',inv.id),{status:'annulee',notes:((inv.notes?inv.notes+'\n':'')+'Annulée'+(o.reason?' : '+o.reason:'')).slice(0,1000)}).then(function(){P.toast('Facture annulée');after&&after();invoiceDrawer(inv.id,after)},P.fail)})})}

function printInvoice(inv,lines){var s=settings||{},w=window.open('','_blank');if(!w)return P.fail('Autorisez les fenêtres pop-up pour imprimer la facture.');
 var legal=[s.legal_form,s.rccm?'RCCM '+s.rccm:'',s.nif?'NIF '+s.nif:''].filter(Boolean).join(' · ');
 var st=inv.status==='payee'?'PAYÉE':inv.status==='annulee'?'ANNULÉE':inv.status==='partielle'?'PARTIELLEMENT PAYÉE':'';
 w.document.write('<!doctype html><html lang="fr"><head><meta charset="utf-8"><title>Facture '+esc(inv.number)+'</title><style>'+
 '*{box-sizing:border-box}body{margin:0;font-family:Helvetica,Arial,sans-serif;color:#14212B;font-size:13px}.page{max-width:800px;margin:0 auto;padding:40px}'+
 '.hd{display:flex;justify-content:space-between;gap:20px;border-bottom:3px solid #0064A2;padding-bottom:20px}.co b{font-size:22px;color:#0064A2}.co div{color:#5B6770;line-height:1.5;margin-top:4px}'+
 '.ti{text-align:right}.ti h1{margin:0;font-size:28px;letter-spacing:.04em}.ti div{color:#5B6770;margin-top:4px;line-height:1.6}'+
 '.st{display:inline-block;margin-top:8px;padding:4px 10px;border:2px solid '+(inv.status==='annulee'?'#B3261E':'#048E1E')+';color:'+(inv.status==='annulee'?'#B3261E':'#048E1E')+';font-weight:800;border-radius:6px}'+
 '.cl{margin:26px 0;display:flex;justify-content:flex-end}.cl div{width:50%;background:#F3F7FA;border-radius:10px;padding:14px 16px;line-height:1.6}.cl small{color:#5B6770;text-transform:uppercase;font-weight:700;letter-spacing:.06em;font-size:10px}'+
 'table{width:100%;border-collapse:collapse;margin-top:6px}th{background:#14212B;color:#fff;text-align:left;padding:9px 10px;font-size:11px;text-transform:uppercase;letter-spacing:.05em}td{padding:9px 10px;border-bottom:1px solid #E3E9EE}.r{text-align:right;white-space:nowrap}'+
 '.tot{margin-left:auto;width:300px;margin-top:14px}.tot div{display:flex;justify-content:space-between;padding:6px 10px}.tot .g{background:#0064A2;color:#fff;font-weight:800;font-size:15px;border-radius:6px}'+
 '.ft{margin-top:34px;padding-top:14px;border-top:1px solid #E3E9EE;color:#5B6770;font-size:11px;line-height:1.6}@media print{.page{padding:0}@page{margin:16mm}}</style></head><body><div class="page">'+
 '<div class="hd"><div class="co"><b>'+esc(s.company_name||'Puzzle')+'</b><div>'+[esc(s.address),esc(s.phone),esc(s.email),esc(legal)].filter(Boolean).join('<br>')+'</div></div>'+
 '<div class="ti"><h1>FACTURE</h1><div>N° <b>'+esc(inv.number)+'</b><br>Date : '+fd(inv.issue_date)+(inv.due_date?'<br>Échéance : '+fd(inv.due_date):'')+'</div>'+(st?'<span class="st">'+st+'</span>':'')+'</div></div>'+
 '<div class="cl"><div><small>Facturé à</small><br><b>'+esc(inv.client_name)+'</b>'+[inv.client_address,inv.client_phone,inv.client_email,inv.client_nif?'NIF '+inv.client_nif:''].filter(Boolean).map(function(x){return '<br>'+esc(x)}).join('')+'</div></div>'+
 '<table><thead><tr><th>Désignation</th><th class="r">Qté</th><th class="r">Prix unitaire</th><th class="r">Total</th></tr></thead><tbody>'+lines.map(function(l){return '<tr><td>'+esc(l.description)+'</td><td class="r">'+NF.format(l.quantity)+'</td><td class="r">'+money(l.unit_price)+'</td><td class="r">'+money(l.line_total)+'</td></tr>'}).join('')+'</tbody></table>'+
 '<div class="tot"><div><span>Total HT</span><span>'+money(inv.subtotal)+'</span></div><div><span>TVA '+(+inv.tax_rate)+' %</span><span>'+money(inv.tax_amount)+'</span></div><div class="g"><span>Total TTC</span><span>'+money(inv.total)+'</span></div>'+
 (inv.paid_amount>0?'<div><span>Déjà réglé</span><span>'+money(inv.paid_amount)+'</span></div><div><b>Reste à payer</b><b>'+money(Math.max(0,inv.total-inv.paid_amount))+'</b></div>':'')+'</div>'+
 (inv.notes?'<p style="margin-top:20px;line-height:1.6">'+esc(inv.notes).replace(/\n/g,'<br>')+'</p>':'')+
 '<div class="ft">'+(s.bank_details?'<b>Règlement :</b> '+esc(s.bank_details).replace(/\n/g,'<br>')+'<br>':'')+esc(s.invoice_footer||'')+'</div></div></body></html>');
 w.document.close();w.focus();setTimeout(function(){try{w.print()}catch(e){}},300)}

function settingsForm(){loadSettings().then(function(s){var F=[{type:'section',label:'Société (en-tête des factures)'},{k:'company_name',label:'Nom de la société',req:1,max:120},{k:'legal_form',label:'Forme juridique',ph:'SARL, SA…'},{k:'rccm',label:'RCCM'},{k:'nif',label:'NIF'},{k:'phone',label:'Téléphone'},{k:'email',label:'E-mail',type:'email'},{k:'address',label:'Adresse',full:1},
  {type:'section',label:'Règles de facturation'},{k:'invoice_prefix',label:'Préfixe des numéros',req:1,pattern:'[A-Z0-9\\-]{1,10}',help:'Ex. FAC → FAC-2026-0001'},{k:'default_tax_rate',label:'TVA par défaut (%)',type:'number',min:0,max:100,step:'0.01'},{k:'payment_terms_days',label:'Délai de paiement (jours)',type:'number',min:0,max:365},
  {k:'bank_details',label:'Coordonnées de paiement',type:'textarea',full:1,help:'Banque, IBAN/RIB, numéros Orange Money / MTN… affichés en bas de facture'},{k:'invoice_footer',label:'Pied de facture',type:'textarea',full:1}];
 var d=P.drawer('Paramètres de facturation',P.formHtml(F,s),'<button class="btn btn-o" data-x>Annuler</button><button class="btn btn-p" data-save>Enregistrer</button>',true);
 d.querySelector('[data-x]').addEventListener('click',P.closeDrawer);
 d.querySelector('[data-save]').addEventListener('click',function(){var o;try{o=P.readForm(d,F)}catch(x){return P.fail(x)}o.invoice_prefix=(o.invoice_prefix||'FAC').toUpperCase();o.default_tax_rate=o.default_tax_rate||0;o.payment_terms_days=o.payment_terms_days==null?15:o.payment_terms_days;o.updated_at=new Date().toISOString();
  P.update('finance_settings','id=eq.1',o).then(function(r){settings=r;P.closeDrawer();P.toast('Paramètres enregistrés')},P.fail)})}).catch(P.fail)}
})();
