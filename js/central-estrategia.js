// ══════════════════════════════════════════════════════════════════════════
// js/central-estrategia.js — Central de Estratégia (registros, calendário, estatísticas, notas, aprendizados, ideias)
// ══════════════════════════════════════════════════════════════════════════
// QUANDO MEXER: para evoluir a Central. Estilos em css/partes/central-estrategia.css.
// COMO: os dados ficam no navegador (localStorage "jr:data:v1") e têm backup na própria Central.
// ══════════════════════════════════════════════════════════════════════════

/* ===== CENTRAL DE ESTRATÉGIA (aditivo; isolado em IIFE; dados só em localStorage 'jr:data:v1') ===== */
window.JR=window.JR||{};
(function(J){
  /* Módulos da Central: cada área nova (js/central/*.js) chama JR.registrar({...}). O núcleo só repassa eventos. */
  J.plugins=J.plugins||[]; J.api=J.api||null;
  J.registrar=function(p){ J.plugins=J.plugins.filter(function(x){return x.id!==p.id;}); J.plugins.push(p); J.plugins.sort(function(a,b){return (a.ordem||50)-(b.ordem||50);}); };
  J.despachar=function(nome){
    var a=[].slice.call(arguments,1), i, p;
    for(i=0;i<J.plugins.length;i++){ p=J.plugins[i];
      if(typeof p[nome]==='function'){ try{ if(p[nome].apply(p,a.concat([J.api]))) return true; }catch(e){ if(window.console) console.warn('módulo '+p.id+' / '+nome+':',e); } } }
    return false;
  };
})(window.JR);
(function(){
'use strict';
var KEY='jr:data:v1', UKEY='jr:ui:v1';
var COLORS=['#c9983a','#2a8a7a','#c04030','#5a7fc0','#9a60c0','#c07a30','#40c0a8','#a09070'];
var MESES=['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'];
var MES3=['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez'];
var DIAS=['domingo','segunda-feira','terça-feira','quarta-feira','quinta-feira','sexta-feira','sábado'];
var DOW=['Dom','Seg','Ter','Qua','Qui','Sex','Sáb'];
var SEEDS=[
  {nome:'Marketplaces (Shopee, Mercado Livre)',area:'Vendas online',portal:'ecommerce',cor:'#c9983a'},
  {nome:'Marketing Digital',area:'Aquisição e conversão',portal:'marketing',cor:'#2a8a7a'},
  {nome:'Investimentos',area:'Mercado financeiro',portal:'investimentos',cor:'#5a7fc0'},
  {nome:'Mercados Especulativos',area:'Operações de curto prazo',portal:'especulativos',cor:'#c04030'},
  {nome:'Afiliados',area:'Renda por indicação',portal:'afiliados',cor:'#9a60c0'},
  {nome:'Criação de Conteúdo',area:'Audiência e conteúdo',portal:'conteudo',cor:'#c07a30'}
];
var ST=['nova','testando','validada','descartada'];
var STL={nova:'Nova',testando:'Testando',validada:'Validada',descartada:'Descartada'};
var STC={nova:'#c9983a',testando:'#5a7fc0',validada:'#40c0a8',descartada:'#a09070'};
var AP_TIPOS={acerto:'Acerto',erro:'Erro',insight:'Insight',regra:'Regra'};
var FOCO={calendario:['cal','Calendário'],registros:['target','Registros'],notas:['note','Anotações'],aprendizados:['bulb','Aprendizados'],ideias:['zap','Ideias'],sistemas:['layers','Sistemas'],stats:['chart','Estatísticas'],dados:['db','Dados e backup'],papel:['paper','Papel · folha do dia'],calculadora:['calc','Calculadora'],montador:['sliders','Montador de dias · lucro e sem lucro']};

var P={
 plus:'<path d="M12 5v14M5 12h14"/>',search:'<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
 cal:'<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
 list:'<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
 note:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M16 13H8M16 17H8M10 9H8"/>',
 bulb:'<path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.3 1 2.3h6c0-1 .4-1.8 1-2.3A7 7 0 0 0 12 2z"/>',
 zap:'<path d="M13 2 3 14h9l-1 8 10-12h-9z"/>',layers:'<path d="m12 2 10 5-10 5L2 7z"/><path d="m2 17 10 5 10-5M2 12l10 5 10-5"/>',
 db:'<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/>',
 ext:'<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14 21 3"/>',
 x:'<path d="M18 6 6 18M6 6l12 12"/>',back:'<path d="M19 12H5M12 19l-7-7 7-7"/>',
 max:'<path d="M8 3H5a2 2 0 0 0-2 2v3M21 8V5a2 2 0 0 0-2-2h-3M3 16v3a2 2 0 0 0 2 2h3M16 21h3a2 2 0 0 0 2-2v-3"/>',
 check:'<path d="M20 6 9 17l-5-5"/>',
 pin:'<path d="M12 17v5M9 4h6l-1 6 3 3v2H7v-2l3-3z"/>',
 trash:'<path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
 edit:'<path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',chart:'<path d="m22 7-8.5 8.5-5-5L2 17M16 7h6v6"/>',
 dl:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>',
 ul:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12"/>',
 target:'<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
 grid:'<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>',
 arr:'<path d="M5 12h14M12 5l7 7-7 7"/>',arl:'<path d="M19 12H5M12 19l-7-7 7-7"/>',
 book:'<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z"/><path d="M4 19.5V22h16"/>',
 cpu:'<rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/>',
 calc:'<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M8 6h8M8 10h.01M12 10h.01M16 10h.01M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01M16 18h.01"/>',
 paper:'<path d="M5 3h14v18H5z"/><path d="M9 8h6M9 12h6M9 16h4"/>',
 sliders:'<path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/>',
 gauge:'<path d="M12 14l4-4"/><path d="M3.34 19a10 10 0 1 1 17.32 0"/>',
 wallet:'<path d="M20 7H5a2 2 0 0 1 0-4h13v4"/><path d="M3 5v14a2 2 0 0 0 2 2h15V7"/><circle cx="16" cy="14" r="1"/>',
 table:'<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M3 15h18M9 3v18M15 3v18"/>',
 pie:'<path d="M21 12A9 9 0 1 1 12 3v9z"/><path d="M15 3.5A9 9 0 0 1 20.5 9H15z"/>'
};
function ic(n,sz){return '<svg class="jr-ic" viewBox="0 0 24 24" width="'+(sz||16)+'" height="'+(sz||16)+'" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(P[n]||'')+'</svg>';}

var S=null;
var UI={ws:'cockpit',notaSel:'',sis:'',tag:'',periodo:'tudo',calY:0,calM:0,ov:null,stack:[],rBusca:'',rRes:'',rLimit:50,nBusca:'',apTipo:'',apBusca:'',pal:'',pi:0,imp:null};
var toastT=null, saveT=null, bound=false;

/* ---------- utilidades ---------- */
function lsGet(k){try{return localStorage.getItem(k);}catch(e){return null;}}
function lsSet(k,v){try{localStorage.setItem(k,v);return true;}catch(e){return false;}}
function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');}
function uid(){return Date.now().toString(36)+Math.random().toString(36).slice(2,7);}
function pad(n){return (n<10?'0':'')+n;}
function dstr(d){return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());}
function today(){return dstr(new Date());}
function isDate(s){return typeof s==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(s);}
function parts(s){var p=s.split('-');return {y:+p[0],m:+p[1]-1,d:+p[2]};}
function fmtD(s){if(!isDate(s))return '';var p=s.split('-');return p[2]+'/'+p[1]+'/'+p[0];}
function longD(s){var p=parts(s),dt=new Date(p.y,p.m,p.d);return DIAS[dt.getDay()]+', '+pad(p.d)+' de '+MESES[p.m]+' de '+p.y;}
function fmtStamp(t){if(!t)return '';var d=new Date(t);return pad(d.getDate())+'/'+pad(d.getMonth()+1)+'/'+d.getFullYear()+' '+pad(d.getHours())+':'+pad(d.getMinutes());}
function parseNum(str){
  if(typeof str==='number') return isFinite(str)?str:null;
  var t=String(str==null?'':str).replace(/\s/g,'').replace(/^[A-Za-z$€£]+/,'');
  if(!t) return null;
  if(t.indexOf(',')>-1) t=t.replace(/\./g,'').replace(',','.');
  else if(/^\d{1,3}(\.\d{3})+$/.test(t)) t=t.replace(/\./g,'');
  var n=parseFloat(t);
  return isFinite(n)&&/^-?\d*\.?\d+$/.test(t)?n:null;
}
var NF={};
function nf(n,dec){try{if(!NF[dec])NF[dec]=new Intl.NumberFormat('pt-BR',{minimumFractionDigits:dec,maximumFractionDigits:dec});return NF[dec].format(n);}catch(e){return n.toFixed(dec).replace('.',',');}}
function money(v){
  var u=(S&&S.cfg.unidade)||'', a=nf(Math.abs(v),2), pre=['R$','US$','$','€','£'].indexOf(u)>-1;
  return (v<0?'−':'')+(pre?(u+' '+a):(a+(u?' '+u:'')));
}
function sgn(v){return (v>0?'+':'')+money(v);}
function short(v){var a=Math.abs(v),s=a>=1000?nf(a/1000,1)+'k':nf(a,0);return (v<0?'−':'+')+s;}
function cls(v){return v>0?'jr-pos':(v<0?'jr-neg':'jr-neu');}
function pct(a,b){return b?nf(Math.round(1000*a/b)/10,1)+'%':'—';}
function $(id){return document.getElementById(id);}
function toast(msg){var t=$('jr-toast');if(!t)return;t.textContent=msg;t.classList.add('on');clearTimeout(toastT);toastT=setTimeout(function(){t.classList.remove('on');},2600);}
function twice(b){
  if(b.getAttribute('data-armed')==='1') return true;
  b.setAttribute('data-armed','1'); b.setAttribute('data-orig',b.innerHTML); b.innerHTML='Confirmar?';
  setTimeout(function(){ if(b&&b.getAttribute('data-armed')==='1'){ b.removeAttribute('data-armed'); b.innerHTML=b.getAttribute('data-orig'); } },3000);
  return false;
}
function str(x,max){return typeof x==='string'?x.slice(0,max||20000):'';}

/* ---------- dados ---------- */
function blank(){var b={v:1,sistemas:[],registros:[],notas:[],aprendizados:[],ideias:[],folhas:{},planos:{},ext:{},cfg:{unidade:'R$',ultimoBackup:''}}; extFill(b); return b;}
/* dados dos módulos ficam em S.ext[<id do módulo>]; cada módulo normaliza o que é dele */
function extFill(b){
  if(!b.ext||typeof b.ext!=='object') b.ext={};
  (window.JR.plugins||[]).forEach(function(p){ if(typeof p.normalizar==='function'){ try{ b.ext[p.id]=p.normalizar(b.ext[p.id]); }catch(e){ b.ext[p.id]=p.normalizar(undefined); } } });
}
function normBin(x){
  if(!x||typeof x!=='object') return undefined;
  var n=function(v,d,mn,mx){v=typeof v==='number'&&isFinite(v)?v:d;return Math.max(mn,Math.min(mx,v));};
  return {ativo:str(x.ativo,30),dir:x.dir==='PUT'?'PUT':'CALL',exp:str(x.exp,10),hora:/^\d{2}:\d{2}$/.test(x.hora)?x.hora:'',stake:n(x.stake,0,0,1e9),payout:n(x.payout,0,0,1000),res:(x.res==='W'||x.res==='L'||x.res==='E')?x.res:'',gale:Math.round(n(x.gale,0,0,20))};
}
function normReg(r){
  if(!r||typeof r!=='object'||!r.id||!isDate(r.data)) return null;
  var res=(r.resultado==='acerto'||r.resultado==='erro')?r.resultado:'neutro';
  var v=(typeof r.valor==='number'&&isFinite(r.valor))?r.valor:null;
  return {id:String(r.id),data:r.data,sistemaId:str(r.sistemaId,60),titulo:str(r.titulo,200),resultado:res,valor:v,
    tags:Array.isArray(r.tags)?r.tags.map(function(t){return str(t,40);}).filter(Boolean).slice(0,20):[],
    nota:str(r.nota),aprendizado:str(r.aprendizado),criado:typeof r.criado==='number'?r.criado:0,bin:normBin(r.bin)};
}
function norm(d){
  var b=blank(); if(!d||typeof d!=='object') return b;
  if(Array.isArray(d.sistemas)) d.sistemas.forEach(function(s){ if(s&&s.id) b.sistemas.push({id:String(s.id),nome:str(s.nome,120)||'Sem nome',area:str(s.area,120),portal:str(s.portal,40),cor:/^#[0-9a-fA-F]{6}$/.test(s.cor)?s.cor:COLORS[0],descricao:str(s.descricao),regras:str(s.regras),estudo:str(s.estudo),ativo:s.ativo!==false}); });
  if(Array.isArray(d.registros)) d.registros.forEach(function(r){ var n=normReg(r); if(n) b.registros.push(n); });
  if(Array.isArray(d.notas)) d.notas.forEach(function(n){ if(n&&n.id) b.notas.push({id:String(n.id),titulo:str(n.titulo,200),texto:str(n.texto,200000),fixada:!!n.fixada,sistemaId:str(n.sistemaId,60),atualizado:typeof n.atualizado==='number'?n.atualizado:0}); });
  if(Array.isArray(d.aprendizados)) d.aprendizados.forEach(function(a){ if(a&&a.id&&isDate(a.data)) b.aprendizados.push({id:String(a.id),data:a.data,tipo:AP_TIPOS[a.tipo]?a.tipo:'insight',sistemaId:str(a.sistemaId,60),texto:str(a.texto)}); });
  if(Array.isArray(d.ideias)) d.ideias.forEach(function(i){ if(i&&i.id) b.ideias.push({id:String(i.id),texto:str(i.texto,2000),sistemaId:str(i.sistemaId,60),status:ST.indexOf(i.status)>-1?i.status:'nova',data:isDate(i.data)?i.data:today()}); });
  if(d.folhas&&typeof d.folhas==='object') Object.keys(d.folhas).forEach(function(k){ if(isDate(k)&&typeof d.folhas[k]==='string'&&d.folhas[k].trim()) b.folhas[k]=d.folhas[k].slice(0,50000); });
  if(d.planos&&typeof d.planos==='object') Object.keys(d.planos).forEach(function(k){ var p=d.planos[k]; if(/^\d{4}-\d{2}$/.test(k)&&p&&typeof p==='object'&&p.p&&typeof p.p==='object') b.planos[k]=normPlano(p); });
  if(d.cfg&&typeof d.cfg==='object'){ if(typeof d.cfg.unidade==='string') b.cfg.unidade=d.cfg.unidade.slice(0,6); if(typeof d.cfg.ultimoBackup==='string') b.cfg.ultimoBackup=d.cfg.ultimoBackup.slice(0,40); }
  if(d.ext&&typeof d.ext==='object'){ try{ b.ext=JSON.parse(JSON.stringify(d.ext)); }catch(e){} }
  extFill(b);
  return b;
}
function load(){
  var raw=lsGet(KEY);
  if(!raw){ S=blank(); return; }
  try{ S=norm(JSON.parse(raw)); }
  catch(e){ lsSet(KEY+':corrompido',raw); S=blank(); setTimeout(function(){toast('Dados ilegíveis: cópia guardada em jr:data:v1:corrompido.');},300); }
}
function save(){
  var ok=lsSet(KEY,JSON.stringify(S));
  if(!ok) toast('Não foi possível salvar neste navegador (armazenamento cheio ou bloqueado). Faça um backup.');
  return ok;
}
function loadUI(){
  try{var u=JSON.parse(lsGet(UKEY)||'{}'); UI.sis=(u&&typeof u.sis==='string'&&sis(u.sis))?u.sis:''; UI.periodo=(u&&['tudo','30','90','ano'].indexOf(u.periodo)>-1)?u.periodo:'tudo'; if(u&&typeof u.ws==='string') UI.ws=u.ws;}catch(e){}
  var n=new Date(); UI.calY=n.getFullYear(); UI.calM=n.getMonth(); UI.tag='';
}
function saveUI(){lsSet(UKEY,JSON.stringify({sis:UI.sis,periodo:UI.periodo,ws:UI.ws}));}
function sis(id){if(!S||!id)return null;for(var i=0;i<S.sistemas.length;i++) if(S.sistemas[i].id===id) return S.sistemas[i]; return null;}
function sisName(id){var s=sis(id);return s?s.nome:'Sem sistema';}
function sisOpts(sel,first){
  var h='<option value="">'+esc(first||'— sem sistema —')+'</option>';
  S.sistemas.forEach(function(s){h+='<option value="'+esc(s.id)+'"'+(s.id===sel?' selected':'')+'>'+esc(s.nome)+'</option>';});
  return h;
}
function portalName(id){
  if(typeof PORTAIS==='undefined') return id;
  for(var i=0;i<PORTAIS.length;i++) if(PORTAIS[i].id===id) return PORTAIS[i].name;
  return id;
}
function portalOpts(sel){
  var h='<option value="">— sem ligação —</option>';
  if(typeof PORTAIS!=='undefined') PORTAIS.forEach(function(p){ if(p.id==='estrategia') return; h+='<option value="'+esc(p.id)+'"'+(p.id===sel?' selected':'')+'>'+esc(p.emoji+' '+p.name)+'</option>'; });
  return h;
}
function resLabel(r){return r==='acerto'?'Acerto':(r==='erro'?'Erro':'Neutro');}
function resCls(r){return r==='acerto'?'ok':(r==='erro'?'er':'nt');}
function sortAsc(a,b){return a.data<b.data?-1:(a.data>b.data?1:(a.criado-b.criado));}
function sortDesc(a,b){return -sortAsc(a,b);}
function byId(arr,id){for(var i=0;i<arr.length;i++) if(arr[i].id===id) return arr[i]; return null;}

/* ---------- contexto global (sistema + tag + período) ---------- */
function periodLim(){
  var d=new Date();
  if(UI.periodo==='30'){d.setDate(d.getDate()-30);return dstr(d);}
  if(UI.periodo==='90'){d.setDate(d.getDate()-90);return dstr(d);}
  if(UI.periodo==='ano') return d.getFullYear()+'-01-01';
  return '';
}
function regsCtx(noPeriod){
  var lim=noPeriod?'':periodLim();
  return S.registros.filter(function(r){
    if(UI.sis&&r.sistemaId!==UI.sis) return false;
    if(UI.tag&&r.tags.indexOf(UI.tag)<0) return false;
    if(lim&&r.data<lim) return false;
    return true;
  }).sort(sortAsc);
}
function notasCtx(){return S.notas.filter(function(n){return !UI.sis||n.sistemaId===UI.sis;}).sort(function(a,b){return ((b.fixada?1:0)-(a.fixada?1:0))||(b.atualizado-a.atualizado);});}
function ideiasCtx(){return S.ideias.filter(function(i){return !UI.sis||i.sistemaId===UI.sis;});}
function apFeed(){
  var items=[], q=UI.apBusca.trim().toLowerCase();
  S.aprendizados.forEach(function(a){items.push({k:'m',id:a.id,data:a.data,tipo:a.tipo,sis:a.sistemaId,txt:a.texto,tit:''});});
  regsCtx().forEach(function(r){ if(r.aprendizado) items.push({k:'r',id:r.id,data:r.data,tipo:r.resultado==='neutro'?'insight':r.resultado,sis:r.sistemaId,txt:r.aprendizado,tit:r.titulo}); });
  return items.filter(function(i){
    if(i.k==='m'&&UI.sis&&i.sis!==UI.sis) return false;
    if(i.k==='m'&&UI.tag) return false;
    if(UI.apTipo&&i.tipo!==UI.apTipo) return false;
    if(q&&(i.txt+' '+i.tit).toLowerCase().indexOf(q)<0) return false;
    return true;
  }).sort(function(a,b){return a.data<b.data?1:(a.data>b.data?-1:0);});
}

/* ---------- estatísticas ---------- */
function stats(list){
  var o={n:list.length,a:0,e:0,t:0,soma:0,nv:0,ganhos:0,perdas:0,sa:0,na:0,se:0,ne:0,dias:{},curva:[],cur:{t:'',n:0},bestA:0,worstE:0,dd:0};
  var run=0,pk=0,last='',cnt=0;
  list.forEach(function(r){
    o.dias[r.data]=1;
    if(r.resultado==='acerto')o.a++; else if(r.resultado==='erro')o.e++; else o.t++;
    if(r.valor!=null){
      o.nv++; o.soma+=r.valor; if(r.valor>0)o.ganhos+=r.valor; else if(r.valor<0)o.perdas+=r.valor;
      if(r.resultado==='acerto'){o.sa+=r.valor;o.na++;} else if(r.resultado==='erro'){o.se+=r.valor;o.ne++;}
      run+=r.valor; if(run>pk)pk=run; if(pk-run>o.dd)o.dd=pk-run;
      o.curva.push({d:r.data,y:run});
    }
    if(r.resultado!=='neutro'){
      if(r.resultado===last)cnt++; else {last=r.resultado;cnt=1;}
      if(last==='acerto'&&cnt>o.bestA)o.bestA=cnt;
      if(last==='erro'&&cnt>o.worstE)o.worstE=cnt;
    }
  });
  o.cur={t:last,n:cnt}; o.ndias=Object.keys(o.dias).length;
  return o;
}

/* ---------- gráficos (SVG inline) ---------- */
function curveSVG(pts){
  if(pts.length<2) return '<div class="jr-empty">Registre pelo menos 2 resultados com valor para ver a curva acumulada.</div>';
  var W=600,H=220,pl=58,pr=12,pt=14,pb=26,n=pts.length,i,min=0,max=0;
  pts.forEach(function(p){if(p.y<min)min=p.y;if(p.y>max)max=p.y;});
  if(max===min)max=min+1;
  function X(k){return pl+(W-pl-pr)*k/(n-1);}
  function Y(v){return pt+(H-pt-pb)*(1-(v-min)/(max-min));}
  var d='',z=Y(0);
  for(i=0;i<n;i++) d+=(i?'L':'M')+X(i).toFixed(1)+' '+Y(pts[i].y).toFixed(1);
  var area=d+'L'+X(n-1).toFixed(1)+' '+z.toFixed(1)+'L'+X(0).toFixed(1)+' '+z.toFixed(1)+'Z';
  var col=pts[n-1].y>=0?'var(--tealLt)':'#e07868';
  return '<svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="Curva de resultado acumulado">'
   +'<line x1="'+pl+'" x2="'+(W-pr)+'" y1="'+z.toFixed(1)+'" y2="'+z.toFixed(1)+'" stroke="var(--creamMut)" stroke-dasharray="3 4" stroke-width="1"/>'
   +'<path d="'+area+'" fill="'+col+'" opacity=".12"/><path d="'+d+'" fill="none" stroke="'+col+'" stroke-width="2" stroke-linejoin="round"/>'
   +'<text x="'+(pl-6)+'" y="'+(Y(max)+4).toFixed(1)+'" text-anchor="end">'+esc(nf(max,0))+'</text>'
   +'<text x="'+(pl-6)+'" y="'+(z+4).toFixed(1)+'" text-anchor="end">0</text>'
   +(min<0?'<text x="'+(pl-6)+'" y="'+(Y(min)+4).toFixed(1)+'" text-anchor="end">'+esc(nf(min,0))+'</text>':'')
   +'<text x="'+pl+'" y="'+(H-6)+'">'+esc(fmtD(pts[0].d))+'</text><text x="'+(W-pr)+'" y="'+(H-6)+'" text-anchor="end">'+esc(fmtD(pts[n-1].d))+'</text></svg>';
}
function monthsSVG(list){
  var now=new Date(), keys=[], sums={}, i, any=false;
  for(i=11;i>=0;i--){var d=new Date(now.getFullYear(),now.getMonth()-i,1);var k=d.getFullYear()+'-'+pad(d.getMonth()+1);keys.push({k:k,l:MES3[d.getMonth()]});sums[k]=0;}
  list.forEach(function(r){ if(r.valor==null)return; var k=r.data.slice(0,7); if(k in sums){sums[k]+=r.valor;any=true;} });
  if(!any) return '<div class="jr-empty">Sem valores nos últimos 12 meses.</div>';
  var W=600,H=200,pt=18,pb=26,mx=0;
  keys.forEach(function(o){var a=Math.abs(sums[o.k]);if(a>mx)mx=a;});
  if(!mx)mx=1;
  var mid=pt+(H-pt-pb)/2, half=(H-pt-pb)/2-12, bw=34, gap=(W-12*bw)/13, h='';
  keys.forEach(function(o,idx){
    var v=sums[o.k], x=gap+idx*(bw+gap), bh=Math.abs(v)/mx*half, y=v>=0?mid-bh:mid;
    h+='<rect x="'+x.toFixed(1)+'" y="'+y.toFixed(1)+'" width="'+bw+'" height="'+Math.max(bh,v?1:0).toFixed(1)+'" fill="'+(v>=0?'var(--teal)':'var(--red)')+'" opacity=".85"/>';
    if(v) h+='<text x="'+(x+bw/2).toFixed(1)+'" y="'+(v>=0?y-4:y+bh+13).toFixed(1)+'" text-anchor="middle">'+esc(nf(v,0))+'</text>';
    h+='<text x="'+(x+bw/2).toFixed(1)+'" y="'+(H-6)+'" text-anchor="middle">'+o.l+'</text>';
  });
  return '<svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="Resultado por mês nos últimos 12 meses"><line x1="0" x2="'+W+'" y1="'+mid+'" y2="'+mid+'" stroke="var(--creamMut)" stroke-width="1"/>'+h+'</svg>';
}

/* ---------- peças reutilizáveis (hotlinks) ---------- */
function sisChip(id){var s=sis(id);return s?'<button class="jr-chipb" data-jr="sel-sis" data-id="'+esc(s.id)+'" title="Filtrar tudo por este sistema"><i class="jr-dot" style="background:'+esc(s.cor)+'"></i>'+esc(s.nome)+'</button>':'';}
function tagChips(tags){return tags.length?'<div class="jr-tags">'+tags.map(function(t){return '<button class="jr-chipb tg" data-jr="sel-tag" data-tag="'+esc(t)+'" title="Filtrar tudo por esta tag">#'+esc(t)+'</button>';}).join('')+'</div>':'';}
function kpi(l,v,s,c,foco){
  var inner='<div class="jr-kpi-l">'+l+'</div><div class="jr-kpi-v '+(c||'')+'">'+v+'</div>'+(s?'<div class="jr-kpi-s">'+s+'</div>':'');
  return foco?'<button class="jr-kpi" data-jr="foco" data-m="'+foco+'">'+inner+'</button>':'<div class="jr-kpi">'+inner+'</div>';
}
function panel(id,icon,title,count,body,add,span){
  return '<section class="jr-pn '+span+'" id="jr-pn-'+id+'"><header class="jr-pn-h"><span class="jr-pn-t">'+ic(icon)+title+(count!=null?' <em>'+count+'</em>':'')+'</span><span class="jr-pn-a">'
   +(add?'<button class="jr-ib" data-jr="ov" data-t="'+add+'" title="Novo" aria-label="Novo em '+title+'">'+ic('plus')+'</button>':'')
   +'<button class="jr-ib" data-jr="foco" data-m="'+id+'" title="Expandir" aria-label="Expandir '+title+'">'+ic('max')+'</button></span></header><div class="jr-pn-b">'+body+'</div></section>';
}
function regCard(r){
  return '<div class="jr-reg '+resCls(r.resultado)+'">'
   +'<div class="jr-reg-top"><span>'+fmtD(r.data)+'</span><span class="jr-chip '+resCls(r.resultado)+'">'+resLabel(r.resultado)+'</span>'+sisChip(r.sistemaId)
   +(r.valor!=null?'<span class="jr-reg-v '+cls(r.valor)+'">'+sgn(r.valor)+'</span>':'')+'</div>'
   +'<div class="jr-reg-t">'+esc(r.titulo||'Sem título')+'</div>'
   +(r.nota?'<div class="jr-reg-n">'+esc(r.nota)+'</div>':'')
   +(r.aprendizado?'<div class="jr-reg-l">'+ic('bulb',13)+' '+esc(r.aprendizado)+'</div>':'')
   +tagChips(r.tags)
   +'<div class="jr-reg-b"><button class="jr-btn sec sm" data-jr="ov" data-t="reg" data-id="'+esc(r.id)+'">'+ic('edit',12)+'Editar</button></div></div>';
}
function noteCard(n){
  var snip=(n.texto||'').replace(/\s+/g,' ').slice(0,160), s=sis(n.sistemaId);
  return '<button class="jr-ncard" data-jr="ov" data-t="nota" data-id="'+esc(n.id)+'"><b>'+(n.fixada?ic('pin',13)+' ':'')+esc(n.titulo||'Sem título')+'</b><span>'+esc(snip)+'</span><small>'+(s?esc(s.nome)+' · ':'')+esc(fmtStamp(n.atualizado))+'</small></button>';
}

/* ---------- MÁQUINA DE PLANEJAMENTO: papel, calculadora e montador de dias de lucro / sem lucro ---------- */
var CALC={expr:'',fita:[],ans:null,fresh:false,err:false};
var PAPEL={d:''};
var MQ={k:''};          // mês aberto no montador (AAAA-MM)
var PTMP={};            // planos ainda não salvos (rascunho), por mês
var paperT=null;
var DOW_ORD=[1,2,3,4,5,6,0];

function maqReset(){MQ.k=mkNow();PAPEL.d=today();PTMP={};CALC.err=false;}
function mkOf(y,m){return y+'-'+pad(m+1);}
function mkNow(){var n=new Date();return mkOf(n.getFullYear(),n.getMonth());}
function mkParts(k){var a=k.split('-');return {y:+a[0],m:+a[1]-1};}
function mkDates(k){var p=mkParts(k),n=new Date(p.y,p.m+1,0).getDate(),r=[],i;for(i=1;i<=n;i++)r.push(k+'-'+pad(i));return r;}
function dowOf(ds){var p=parts(ds);return new Date(p.y,p.m,p.d).getDay();}
function mkShift(k,d){var p=mkParts(k),x=new Date(p.y,p.m+d,1);return mkOf(x.getFullYear(),x.getMonth());}
function copiar(txt,ok){
  function fb(){try{var ta=document.createElement('textarea');ta.value=txt;ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.select();var r=document.execCommand('copy');ta.remove();toast(r?(ok||'Copiado.'):'Não foi possível copiar.');}catch(e){toast('Não foi possível copiar.');}}
  try{ if(navigator.clipboard&&navigator.clipboard.writeText){ navigator.clipboard.writeText(txt).then(function(){toast(ok||'Copiado.');},fb); } else fb(); }catch(e){fb();}
}

/* ===== CALCULADORA (sem eval: analisador próprio; aceita 1.250,50 e 1250.5) ===== */
function calcTok(s){
  var t=[],i=0,c,m,n; s=s.replace(/×/g,'*').replace(/÷/g,'/').replace(/−/g,'-').replace(/\s+/g,'');
  while(i<s.length){ c=s.charAt(i);
    if(/[0-9.,]/.test(c)){ m=/^[0-9.,]+/.exec(s.slice(i))[0]; n=parseNum(m); if(n===null) return null; t.push({n:n}); i+=m.length; }
    else if('+-*/()%'.indexOf(c)>-1){ t.push({o:c}); i++; }
    else return null;
  }
  return t;
}
function calcEval(s){
  var t=calcTok(s||''); if(!t||!t.length) return {err:1};
  var p=0, bad=false;
  function prim(){
    var k=t[p]; if(!k){bad=true;return {v:0};}
    if(k.n!==undefined){p++;return {v:k.n};}
    if(k.o==='('){p++;var e=expr();if(t[p]&&t[p].o===')')p++;else bad=true;return {v:e};}
    bad=true; return {v:0};
  }
  function post(){var a=prim();while(t[p]&&t[p].o==='%'){p++;a={v:a.v/100,pct:true};}return a;}
  function un(){
    if(t[p]&&t[p].o==='-'){p++;var a=un();return {v:-a.v,pct:a.pct};}
    if(t[p]&&t[p].o==='+'){p++;return un();}
    return post();
  }
  function term(){
    var a=un(),o,b;
    while(t[p]&&(t[p].o==='*'||t[p].o==='/')){ o=t[p].o;p++; b=un();
      if(o==='*') a={v:a.v*b.v}; else { if(b.v===0){bad=true;return {v:0};} a={v:a.v/b.v}; } }
    return a;
  }
  function expr(){
    var a=term(),o,b,bv;
    while(t[p]&&(t[p].o==='+'||t[p].o==='-')){ o=t[p].o;p++; b=term(); bv=b.pct?a.v*b.v:b.v; a={v:o==='+'?a.v+bv:a.v-bv}; }
    return a.v;
  }
  var r=expr(); if(p<t.length) bad=true;
  if(bad||!isFinite(r)) return {err:1};
  return {v:Math.round(r*1e10)/1e10};
}
function calcStr(n){var s=Math.abs(n)<1e15?n.toFixed(10).replace(/0+$/,'').replace(/\.$/,''):String(n);return s.replace('.',',');}
function calcFmt(n){try{return n.toLocaleString('pt-BR',{maximumFractionDigits:8});}catch(e){return calcStr(n);}}
function calcRun(){
  var c=CALC,e=c.expr.trim(); if(!e) return;
  var r=calcEval(e); if(r.err){c.err=true;return;}
  c.fita.unshift({e:e,r:r.v}); if(c.fita.length>30) c.fita.pop();
  c.ans=r.v; c.expr=calcStr(r.v); c.fresh=true; c.err=false;
}
function calcPress(k){
  var c=CALC; c.err=false;
  if(k==='C'){c.expr='';c.fresh=false;}
  else if(k==='BS'){c.expr=c.expr.slice(0,-1);c.fresh=false;}
  else if(k==='ANS'){ if(c.ans!=null){ if(c.fresh) c.expr=''; c.expr+=calcStr(c.ans); c.fresh=false; } }
  else if(k==='='){ calcRun(); }
  else if(k==='REG'){
    var r=c.fresh&&c.ans!=null?{v:c.ans}:calcEval(c.expr);
    if(r.err||r.v===undefined){c.err=true;toast('Calcule um valor antes (tecle =).');}
    else ovOpen({t:'reg',id:'',d:'',pre:{valor:r.v}},true);
  }
  else if(k==='COPY'){
    var q=c.fresh&&c.ans!=null?{v:c.ans}:calcEval(c.expr);
    if(q.err||q.v===undefined){c.err=true;toast('Nada para copiar ainda.');} else copiar(calcStr(q.v),'Resultado copiado.');
  }
  else {
    var isOp='+−×÷-'.indexOf(k)>-1;
    if(c.fresh&&!isOp&&k!=='%') c.expr='';
    c.fresh=false;
    if(isOp&&/[+\-×÷−]$/.test(c.expr)&&k!=='−') c.expr=c.expr.slice(0,-1);
    c.expr+=k;
  }
  calcSync();
}
function calcFitaHTML(){
  if(!CALC.fita.length) return '<div class="jr-fl-v">A fita de papel aparece aqui: cada conta fica registrada.</div>';
  return CALC.fita.map(function(it,i){return '<button class="jr-fl" data-jr="calc-use" data-i="'+i+'" title="Usar este resultado"><span>'+esc(it.e)+'</span><b>= '+esc(calcFmt(it.r))+'</b></button>';}).join('');
}
function calcSync(){
  [].forEach.call(document.querySelectorAll('#jr-root .jr-calc-in'),function(i){ if(i.value!==CALC.expr) i.value=CALC.expr; i.classList.toggle('err',!!CALC.err); });
  var pv=''; if(!CALC.err&&CALC.expr&&!CALC.fresh){ var r=calcEval(CALC.expr); if(!r.err) pv='= '+calcFmt(r.v); }
  [].forEach.call(document.querySelectorAll('#jr-root .jr-calc-pv'),function(e){e.textContent=CALC.err?'conta inválida':pv;});
  var f=calcFitaHTML(); [].forEach.call(document.querySelectorAll('#jr-root .jr-fita'),function(e){e.innerHTML=f;});
}
function calcHTML(full){
  var rows=[['C','BS','ANS','÷'],['7','8','9','×'],['4','5','6','−'],['1','2','3','+'],['0',',','%','='],['(',')','REG','COPY']];
  var lab={BS:'⌫',REG:'→ Reg.',COPY:'Copiar',ANS:'ANS'};
  var keys=rows.map(function(r){return r.map(function(k){
    var c='jr-k'+('÷×−+'.indexOf(k)>-1?' op':'')+(k==='='?' eq':'')+(lab[k]&&k!=='BS'?' fn':'')+(k==='C'?' clr':'');
    return '<button class="'+c+'" data-jr="calc-key" data-k="'+k+'"'+(k==='BS'?' aria-label="Apagar"':'')+'>'+esc(lab[k]||k)+'</button>';}).join('');}).join('');
  return '<div class="jr-calc'+(full?' full':'')+'"><div class="jr-calc-scr"><input class="jr-calc-in'+(CALC.err?' err':'')+'" data-jr-in="calc" value="'+esc(CALC.expr)+'" placeholder="0" autocomplete="off" spellcheck="false" aria-label="Calculadora: digite a conta"><div class="jr-calc-pv" aria-live="polite"></div></div>'
   +'<div class="jr-kp">'+keys+'</div>'
   +'<div class="jr-fita-t">FITA</div><div class="jr-fita">'+calcFitaHTML()+'</div></div>';
}

/* ===== PAPEL (folha do dia) ===== */
function papelData(){if(!PAPEL.d)PAPEL.d=today();return PAPEL.d;}
function papelShift(d,n){var p=parts(d),x=new Date(p.y,p.m,p.d+n);return dstr(x);}
function papelStrip(){
  var d=papelData(),h='<div class="jr-pp-strip" aria-label="Últimas folhas">',i;
  for(i=9;i>=0;i--){ var x=papelShift(today(),-i), has=!!S.folhas[x], p=parts(x);
    h+='<button class="jr-pp-d'+(has?' has':'')+(x===d?' on':'')+'" data-jr="papel-dia" data-d="'+x+'" title="'+esc(longD(x))+(has?' — tem anotação':'')+'">'+p.d+'</button>'; }
  return h+'</div>';
}
function papelHTML(full){
  var d=papelData(), txt=S.folhas[d]||'';
  return '<div class="jr-pp'+(full?' full':'')+'"><div class="jr-pp-nav"><button class="jr-ib" data-jr="papel-nav" data-dir="-1" aria-label="Folha anterior">'+ic('arl')+'</button><div class="jr-pp-dt">'+esc(longD(d))+'</div><button class="jr-ib" data-jr="papel-nav" data-dir="1" aria-label="Próxima folha">'+ic('arr')+'</button>'+(d!==today()?'<button class="jr-btn sec sm" data-jr="papel-hoje">Hoje</button>':'')+'</div>'
   +'<div class="jr-paper"><textarea class="jr-paper-ta" data-jr-in="folha" data-d="'+d+'" placeholder="Plano do dia, ideias soltas, contas de cabeça..." aria-label="Folha do dia '+d+'" spellcheck="false">'+esc(txt)+'</textarea></div>'
   +'<div class="jr-pp-f"><span class="jr-pp-st">Salvo ✓</span><span class="jr-grow"></span><button class="jr-btn sec sm" data-jr="papel-nota" title="Cria uma anotação com o texto desta folha">'+ic('note',12)+'Virar anotação</button></div>'+(full?papelStrip():'')+'</div>';
}

/* ===== MONTADOR: planejamento dos dias de lucro e sem lucro ===== */
function planDefault(){return {p:{meta:0,taxa:60,ganho:100,perda:60,padrao:'espalhado',semente:1,dias:[1,2,3,4,5]},d:{}};}
function rng(seed){var a=seed>>>0;return function(){a=(a+0x6D2B79F5)>>>0;var t=a;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296;};}
function planSeq(N,P,padrao,seed){
  var seq=[],i,Q=N-P;
  if(padrao==='blocos'){
    var r=Math.max(1,Math.round(P/Math.max(Q,1))), s=Math.max(1,Math.round(Q/Math.max(P,1))), lp=P, lq=Q, a, b;
    while(lp>0||lq>0){ a=Math.min(r,lp); for(i=0;i<a;i++)seq.push('L'); lp-=a; b=Math.min(s,lq); for(i=0;i<b;i++)seq.push('S'); lq-=b; if(!a&&!b)break; }
  } else if(padrao==='sorteio'){
    var idx=[],R=rng(seed),j,t; for(i=0;i<N;i++)idx.push(i);
    for(i=N-1;i>0;i--){j=Math.floor(R()*(i+1));t=idx[i];idx[i]=idx[j];idx[j]=t;}
    for(i=0;i<N;i++)seq.push('S'); for(i=0;i<P;i++)seq[idx[i]]='L';
  } else { for(i=0;i<N;i++) seq.push(Math.floor((i+1)*P/N)>Math.floor(i*P/N)?'L':'S'); }
  return seq;
}
function planMontar(pl,k){
  var ds=mkDates(k||MQ.k).filter(function(d){return pl.p.dias.indexOf(dowOf(d))>-1;});
  var N=ds.length, P=Math.round(N*pl.p.taxa/100), seq=planSeq(N,P,pl.p.padrao,pl.p.semente);
  pl.d={}; ds.forEach(function(d,i){pl.d[d]=seq[i];});
  return pl;
}
function planCur(){
  var k=MQ.k; if(S.planos[k]) return S.planos[k];
  if(!PTMP[k]) PTMP[k]=planMontar(planDefault(),k);
  return PTMP[k];
}
function planCommit(pl,regen){ if(regen) planMontar(pl); S.planos[MQ.k]=pl; delete PTMP[MQ.k]; save(); }
function planOf(ds){var pl=S&&S.planos?S.planos[ds.slice(0,7)]:null;return pl&&pl.d?(pl.d[ds]||''):'';}
function planBadge(ds){var v=planOf(ds);return v?'<i class="jr-pl '+v+'" title="Planejado: '+(v==='L'?'dia de lucro':'dia sem lucro')+'"></i>':'';}
function planLinha(ds){
  var pl=S.planos[ds.slice(0,7)], v=pl&&pl.d?pl.d[ds]:''; if(!v) return '';
  var val=v==='L'?pl.p.ganho:-pl.p.perda;
  return '<div class="jr-warn" style="margin:0 0 14px">'+ic('sliders',14)+' Plano da máquina: <b>'+(v==='L'?'dia de lucro':'dia sem lucro')+'</b> ('+sgn(val)+').</div>';
}
function planSerie(pl){
  var r=[]; Object.keys(pl.d).sort().forEach(function(d){ if(pl.d[d]==='L') r.push({d:d,v:pl.p.ganho}); else if(pl.d[d]==='S') r.push({d:d,v:-pl.p.perda}); });
  return r;
}
function planCalc(pl){
  var P=0,Q=0,k,p=pl.p; for(k in pl.d){ if(pl.d[k]==='L')P++; else if(pl.d[k]==='S')Q++; }
  var N=P+Q, proj=P*p.ganho-Q*p.perda;
  var o={N:N,P:P,Q:Q,proj:proj,dif:proj-p.meta,ganhoNec:null,taxaNec:null,fator:null,seqPior:0,dd:0};
  if(P>0) o.ganhoNec=(p.meta+Q*p.perda)/P;
  if(N>0&&(p.ganho+p.perda)>0) o.taxaNec=((p.meta/N+p.perda)/(p.ganho+p.perda))*100;
  if(Q>0&&p.perda>0) o.fator=(P*p.ganho)/(Q*p.perda);
  var run=0,cum=0,pk=0; planSerie(pl).forEach(function(x){ if(x.v<0){run++;if(run>o.seqPior)o.seqPior=run;} else run=0; cum+=x.v; if(cum>pk)pk=cum; if(pk-cum>o.dd)o.dd=pk-cum; });
  return o;
}
function realMes(k){
  var m={}; regsCtx(true).forEach(function(r){
    if(r.data.slice(0,7)!==k) return;
    var o=m[r.data]||(m[r.data]={s:0,nv:0,n:0,a:0,e:0}); o.n++;
    if(r.valor!=null){o.s+=r.valor;o.nv++;} if(r.resultado==='acerto')o.a++; else if(r.resultado==='erro')o.e++;
  });
  return m;
}
function realNet(o){return o.nv?o.s:(o.a-o.e);}
function planFromReal(){
  var by={}; regsCtx(true).forEach(function(r){ if(r.valor==null) return; by[r.data]=(by[r.data]||0)+r.valor; });
  var pos=[],neg=[]; Object.keys(by).forEach(function(d){ if(by[d]>0)pos.push(by[d]); else if(by[d]<0)neg.push(-by[d]); });
  if(!pos.length||!neg.length) return null;
  var avg=function(a){return a.reduce(function(x,y){return x+y;},0)/a.length;};
  return {taxa:Math.round(100*pos.length/(pos.length+neg.length)),ganho:Math.round(avg(pos)*100)/100,perda:Math.round(avg(neg)*100)/100,dias:pos.length+neg.length};
}
function planRoteiro(pl){
  return planSerie(pl).map(function(x){var p=parts(x.d);return DOW[dowOf(x.d)]+' '+pad(p.d)+'/'+pad(p.m+1)+' · '+(x.v>0?'LUCRO    ':'SEM LUCRO')+' · '+sgn(x.v);}).join('\n');
}
function planChart(pl,k){
  var ds=mkDates(k), n=ds.length, W=600,H=210,pl2=58,pr=12,pt=14,pb=26, i;
  var plan=[],real=[],cp=0,cr=0,rm=realMes(k),t=today(),any=false;
  for(i=0;i<n;i++){
    var d=ds[i], v=pl.d[d]==='L'?pl.p.ganho:(pl.d[d]==='S'?-pl.p.perda:0); cp+=v; plan.push(cp);
    if(d<=t){ if(rm[d]&&rm[d].nv){cr+=rm[d].s;any=true;} real.push(cr); }
  }
  var all=plan.concat(real,[0]), mn=Math.min.apply(null,all), mx=Math.max.apply(null,all); if(mx===mn) mx=mn+1;
  function X(j){return pl2+(W-pl2-pr)*j/(n-1);}
  function Y(v){return pt+(H-pt-pb)*(1-(v-mn)/(mx-mn));}
  var dp='',dr='';
  plan.forEach(function(v,j){dp+=(j?'L':'M')+X(j).toFixed(1)+' '+Y(v).toFixed(1);});
  real.forEach(function(v,j){dr+=(j?'L':'M')+X(j).toFixed(1)+' '+Y(v).toFixed(1);});
  var z=Y(0);
  return '<svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="Plano contra realizado no mês">'
   +'<line x1="'+pl2+'" x2="'+(W-pr)+'" y1="'+z.toFixed(1)+'" y2="'+z.toFixed(1)+'" stroke="var(--creamMut)" stroke-dasharray="3 4"/>'
   +'<path d="'+dp+'" fill="none" stroke="var(--gold)" stroke-width="2" stroke-dasharray="6 4"/>'
   +(any?'<path d="'+dr+'" fill="none" stroke="var(--tealLt)" stroke-width="2.4" stroke-linejoin="round"/>':'')
   +'<text x="'+(pl2-6)+'" y="'+(Y(mx)+4).toFixed(1)+'" text-anchor="end">'+esc(nf(mx,0))+'</text><text x="'+(pl2-6)+'" y="'+(z+4).toFixed(1)+'" text-anchor="end">0</text>'
   +(mn<0?'<text x="'+(pl2-6)+'" y="'+(Y(mn)+4).toFixed(1)+'" text-anchor="end">'+esc(nf(mn,0))+'</text>':'')
   +'<text x="'+pl2+'" y="'+(H-6)+'">dia 1</text><text x="'+(W-pr)+'" y="'+(H-6)+'" text-anchor="end">dia '+n+'</text></svg>';
}
function led(l,v,c){return '<div class="jr-led"><div class="jr-led-l">'+l+'</div><div class="jr-led-v '+(c||'')+'">'+v+'</div></div>';}
function planCells(pl,k){
  var mp=mkParts(k), sd=new Date(mp.y,mp.m,1).getDay(), ds=mkDates(k), rm=realMes(k), t=today(), h='<div class="jr-plgrid">'+DOW.map(function(d){return '<div class="jr-dow">'+d+'</div>';}).join(''), i;
  for(i=0;i<sd;i++) h+='<div class="jr-day out"></div>';
  ds.forEach(function(d,j){
    var v=pl.d[d]||'', r=rm[d], net=r?realNet(r):null, ok='';
    if(v&&r&&d<=t) ok=((v==='L'&&net>0)||(v==='S'&&net<=0))?'<span class="jr-ok">✓</span>':'<span class="jr-no">✗</span>';
    h+='<button class="jr-plc'+(v?' '+v:'')+(d===t?' today':'')+'" data-jr="plan-day" data-d="'+d+'" aria-label="'+esc(longD(d))+(v==='L'?', planejado lucro':(v==='S'?', planejado sem lucro':', sem plano'))+'"><span class="n">'+(j+1)+'</span>'
      +(v?'<span class="t">'+(v==='L'?'LUCRO':'SEM')+'</span><span class="pv '+(v==='L'?'jr-pos':'jr-neg')+'">'+short(v==='L'?pl.p.ganho:-pl.p.perda)+'</span>':'')
      +(r&&r.nv?'<span class="rv '+cls(r.s)+'">'+short(r.s)+ok+'</span>':(ok?'<span class="rv">'+ok+'</span>':''))+'</button>';
  });
  return h+'</div>';
}
function montadorHTML(){
  var pl=planCur(), p=pl.p, k=MQ.k, mp=mkParts(k), c=planCalc(pl), saved=!!S.planos[k], t=today(), rm=realMes(k), h='';
  var plTo=0,reTo=0,ader=0,aderN=0;
  planSerie(pl).forEach(function(x){ if(x.d<=t){ plTo+=x.v; var r=rm[x.d]; if(r){ aderN++; var net=realNet(r); if((x.v>0&&net>0)||(x.v<0&&net<=0)) ader++; } } });
  Object.keys(rm).forEach(function(d){ if(d<=t&&rm[d].nv) reTo+=rm[d].s; });
  h+='<div class="jr-mq-bar"><div class="jr-cal-nav"><button class="jr-ib" data-jr="plan-prev" aria-label="Mês anterior">'+ic('arl')+'</button><div class="jr-cal-title" style="min-width:170px">'+MESES[mp.m]+' '+mp.y+'</div><button class="jr-ib" data-jr="plan-next" aria-label="Próximo mês">'+ic('arr')+'</button></div>'
   +'<span class="jr-led-s '+(saved?'on':'')+'"><i></i>'+(saved?'PLANO SALVO':'RASCUNHO · ainda não salvo')+'</span><span class="jr-grow"></span>'
   +'<button class="jr-btn sec" data-jr="plan-real" title="Calcula taxa de dias de lucro, ganho e perda médios a partir dos seus registros">'+ic('chart',13)+'Preencher com meus números</button></div>';
  h+='<div class="jr-knobs">'
   +'<div class="jr-kn full"><span class="jr-lbl">Dias de operação</span><div class="jr-tgs">'+DOW_ORD.map(function(w){return '<button class="jr-tg'+(p.dias.indexOf(w)>-1?' on':'')+'" data-jr="plan-dow" data-w="'+w+'" aria-pressed="'+(p.dias.indexOf(w)>-1)+'">'+DOW[w]+'</button>';}).join('')+'</div></div>'
   +'<div class="jr-kn"><label class="jr-lbl" for="jr-m-meta">Meta do mês ('+esc(S.cfg.unidade)+')</label><input class="jr-in" id="jr-m-meta" data-jr-m="meta" inputmode="decimal" value="'+esc(p.meta?String(p.meta).replace('.',','):'')+'" placeholder="0,00"></div>'
   +'<div class="jr-kn"><label class="jr-lbl" for="jr-m-ganho">Ganho médio por dia de lucro</label><input class="jr-in" id="jr-m-ganho" data-jr-m="ganho" inputmode="decimal" value="'+esc(String(p.ganho).replace('.',','))+'"></div>'
   +'<div class="jr-kn"><label class="jr-lbl" for="jr-m-perda">Perda média por dia sem lucro</label><input class="jr-in" id="jr-m-perda" data-jr-m="perda" inputmode="decimal" value="'+esc(String(p.perda).replace('.',','))+'"></div>'
   +'<div class="jr-kn"><label class="jr-lbl" for="jr-m-taxa">Dias com lucro: <b class="jr-rng-o">'+p.taxa+'%</b></label><input class="jr-rng" type="range" id="jr-m-taxa" data-jr-m="taxa" min="0" max="100" step="5" value="'+p.taxa+'"></div>'
   +'<div class="jr-kn full"><span class="jr-lbl">Padrão de montagem</span><div class="jr-seg" role="radiogroup" aria-label="Padrão de montagem">'
   +[['espalhado','Espalhado'],['blocos','Em blocos'],['sorteio','Sorteio']].map(function(o){return '<button class="jr-segb'+(p.padrao===o[0]?' on':'')+'" data-jr="plan-pad" data-v="'+o[0]+'" role="radio" aria-checked="'+(p.padrao===o[0])+'">'+o[1]+'</button>';}).join('')
   +'<button class="jr-segb" data-jr="plan-seed" title="Sorteia uma nova distribuição" aria-label="Sortear de novo">'+ic('zap',13)+' Sortear de novo</button></div></div></div>';
  h+='<div class="jr-actions" style="margin:14px 0 18px"><button class="jr-lever" data-jr="plan-montar">'+ic('cpu',16)+'Montar plano</button><button class="jr-btn dng" data-jr="plan-clear">Limpar plano</button><span class="jr-kpi-s" style="align-self:center">Mexeu em taxa, dias ou padrão: a máquina remonta sozinha. Clique num dia do calendário abaixo para trocar (lucro → sem lucro → vazio).</span></div>';
  h+='<div class="jr-leds">'+led('DIAS NO PLANO',c.N)+led('DIAS DE LUCRO',c.P,'pos')+led('DIAS SEM LUCRO',c.Q,'neg')
   +led('PROJEÇÃO',c.N?sgn(c.proj):'—',c.proj>0?'pos':(c.proj<0?'neg':''))+led('META',p.meta?money(p.meta):'—')
   +led('DIFERENÇA',p.meta&&c.N?sgn(c.dif):'—',c.dif>=0?'pos':'neg')
   +led('GANHO NECESSÁRIO',p.meta&&c.ganhoNec!=null?money(c.ganhoNec):'—')+led('TAXA NECESSÁRIA',p.meta&&c.taxaNec!=null?nf(Math.max(0,Math.min(999,c.taxaNec)),1)+'%':'—')
   +led('FATOR DE LUCRO',c.fator!=null?nf(c.fator,2):'—')+led('PIOR SEQ. SEM LUCRO',c.seqPior)+led('QUEDA MÁX. PLANEJADA',c.N?money(-c.dd):'—','neg')+'</div>';
  h+='<div class="jr-box-chart" style="margin-top:16px"><div class="jr-chart-t">Plano (tracejado) × realizado (linha cheia)</div><div class="jr-chart">'+planChart(pl,k)+'</div>'
   +'<div class="jr-leg" style="margin-top:8px"><span>Planejado até hoje <b>'+sgn(plTo)+'</b></span><span>Realizado até hoje <b class="'+cls(reTo)+'">'+sgn(reTo)+'</b></span><span>Aderência <b>'+(aderN?ader+' de '+aderN+' dias com registro':'sem registros em dias planejados')+'</b></span></div></div>';
  h+='<div class="jr-grid2" style="margin-top:16px"><div><div class="jr-chart-t">Calendário do plano <span class="jr-kpi-s" style="display:inline">(anel = planejado · número = realizado)</span></div>'+planCells(pl,k)+'</div>'
   +'<div><div class="jr-chart-t">E se a taxa de dias de lucro fosse...</div>'+planSens(pl,c)
   +'<div class="jr-chart-t" style="margin-top:16px;display:flex;justify-content:space-between;align-items:center"><span>Roteiro do plano</span><button class="jr-btn sec sm" data-jr="plan-copy">'+ic('note',12)+'Copiar roteiro</button></div><pre class="jr-rot">'+esc(planRoteiro(pl)||'Nenhum dia no plano: marque os dias de operação e clique em Montar plano.')+'</pre></div></div>';
  return h;
}
function planSens(pl,c){
  var p=pl.p,N=c.N,h='<div class="jr-sens">';
  if(!N) return h+'<div class="jr-kpi-s">Monte o plano para ver a sensibilidade.</div></div>';
  [30,40,50,60,70,80,90].forEach(function(r){ var P=Math.round(N*r/100), v=P*p.ganho-(N-P)*p.perda, hit=p.meta?v>=p.meta:v>0;
    h+='<div class="jr-sn'+(hit?' ok':'')+(Math.abs(r-p.taxa)<5?' cur':'')+'"><b>'+r+'%</b><span class="'+cls(v)+'">'+sgn(v)+'</span></div>'; });
  return h+'</div><div class="jr-kpi-s">Com '+N+' dias no plano. Verde = bate a meta'+(p.meta?'':' (sem meta definida: lucro positivo)')+'.</div>';
}

/* ===== painel da máquina (3 estações lado a lado) ===== */
function staBox(n,tit,icn,foco,body){
  return '<div class="jr-sta"><div class="jr-sta-h"><span>'+ic(icn,14)+' <i>'+n+'</i> '+tit+'</span><button class="jr-ib" data-jr="foco" data-m="'+foco+'" title="Expandir" aria-label="Expandir '+tit+'">'+ic('max')+'</button></div><div class="jr-sta-b">'+body+'</div></div>';
}
function maqPanel(){
  var k=MQ.k||mkNow(), pl=S.planos[k], on=!!(pl&&Object.keys(pl.d).length), mp=mkParts(k), body;
  if(pl){ var c=planCalc(pl), ds=mkDates(k), t=today();
    body='<div class="jr-sta-mes">'+MESES[mp.m]+' '+mp.y+'</div><div class="jr-sqs" aria-label="Dias planejados do mês">'+ds.map(function(d){var v=pl.d[d]||'';return '<i class="jr-sq '+v+(d===t?' today':'')+'" title="'+esc(longD(d))+(v==='L'?' — lucro':(v==='S'?' — sem lucro':''))+'"></i>';}).join('')+'</div>'
     +'<div class="jr-leds mini">'+led('PROJEÇÃO',c.N?sgn(c.proj):'—',c.proj>0?'pos':(c.proj<0?'neg':''))+led('META',pl.p.meta?money(pl.p.meta):'—')+led('LUCRO / SEM',c.P+' / '+c.Q)+'</div>';
  } else body='<div class="jr-sta-mes">'+MESES[mp.m]+' '+mp.y+'</div><div class="jr-empty" style="padding:14px;font-size:11px">Nenhum plano montado para este mês. Defina meta, taxa de dias de lucro e ganho/perda médios — a máquina distribui os dias.</div>';
  body+='<div class="jr-actions" style="margin-top:10px"><button class="jr-lever sm" data-jr="foco" data-m="montador">'+ic('sliders',14)+(pl?'Abrir montador':'Montar plano')+'</button></div>';
  return '<section class="jr-pn jr-s12 jr-maq" id="jr-pn-maq" aria-label="Máquina de planejamento"><header class="jr-maq-h"><span class="jr-maq-t">'+ic('cpu',16)+' MÁQUINA DE PLANEJAMENTO</span><span class="jr-led-s '+(on?'on':'')+'"><i></i>'+(on?'PLANO ENGRENADO':'EM ESPERA')+'</span></header>'
   +'<div class="jr-st3">'+staBox('1','PAPEL','paper','papel',papelHTML(false))+staBox('2','CALCULADORA','calc','calculadora',calcHTML(false))+staBox('3','MONTADOR DE DIAS','sliders','montador',body)+'</div></section>';
}

/* ===== ações da máquina (chamadas por onClick/onChange/onInput) ===== */
function maqClick(a,b){
  var id=b.getAttribute('data-id'), pl, k;
  switch(a){
  case 'calc-key': calcPress(b.getAttribute('data-k')); return true;
  case 'calc-use': var it=CALC.fita[+b.getAttribute('data-i')]; if(it){ if(CALC.fresh) CALC.expr=''; CALC.expr+=calcStr(it.r); CALC.fresh=false; CALC.err=false; calcSync(); } return true;
  case 'papel-nav': PAPEL.d=papelShift(papelData(),+b.getAttribute('data-dir')); draw(); return true;
  case 'papel-hoje': PAPEL.d=today(); draw(); return true;
  case 'papel-dia': PAPEL.d=b.getAttribute('data-d'); draw(); return true;
  case 'papel-nota':
    var d=papelData(), tx=(S.folhas[d]||'').trim(); if(!tx){toast('A folha está vazia.');return true;}
    var n={id:uid(),titulo:'Folha de '+fmtD(d),texto:S.folhas[d],fixada:false,sistemaId:UI.sis||'',atualizado:Date.now()}; S.notas.push(n); save(); toast('Anotação criada a partir da folha.'); ovOpen({t:'nota',id:n.id},true); return true;
  case 'plan-prev': MQ.k=mkShift(MQ.k,-1); draw(); return true;
  case 'plan-next': MQ.k=mkShift(MQ.k,1); draw(); return true;
  case 'plan-dow':
    pl=planCur(); var w=+b.getAttribute('data-w'), i=pl.p.dias.indexOf(w); if(i>-1){ if(pl.p.dias.length===1){toast('Deixe ao menos um dia de operação.');return true;} pl.p.dias.splice(i,1); } else pl.p.dias.push(w);
    planCommit(pl,true); draw(); return true;
  case 'plan-pad': pl=planCur(); pl.p.padrao=b.getAttribute('data-v'); planCommit(pl,true); draw(); return true;
  case 'plan-seed': pl=planCur(); pl.p.padrao='sorteio'; pl.p.semente=1+Math.floor(Math.random()*99999); planCommit(pl,true); toast('Nova distribuição sorteada.'); draw(); return true;
  case 'plan-montar': pl=planCur(); planCommit(pl,true); toast('Plano montado.'); draw(); return true;
  case 'plan-clear': if(!twice(b)) return true; delete S.planos[MQ.k]; delete PTMP[MQ.k]; save(); toast('Plano do mês limpo.'); draw(); return true;
  case 'plan-day':
    pl=planCur(); var ds=b.getAttribute('data-d'), cur=pl.d[ds]||''; if(cur==='L') pl.d[ds]='S'; else if(cur==='S') delete pl.d[ds]; else pl.d[ds]='L';
    planCommit(pl,false); draw(); return true;
  case 'plan-real':
    var r=planFromReal(); if(!r){toast('Preciso de pelo menos 1 dia de lucro e 1 dia de prejuízo com valor nos registros.');return true;}
    pl=planCur(); pl.p.taxa=Math.max(0,Math.min(100,Math.round(r.taxa/5)*5)); pl.p.ganho=r.ganho; pl.p.perda=r.perda; planCommit(pl,true);
    toast('Preenchido com '+r.dias+' dias reais: '+r.taxa+'% de dias de lucro (arredondado a 5).'); draw(); return true;
  case 'plan-copy': copiar(planRoteiro(planCur())||'(plano vazio)','Roteiro copiado.'); return true;
  }
  return false;
}
function maqChange(t){
  var m=t.getAttribute('data-jr-m'); if(!m) return false;
  var pl=planCur(), v;
  if(m==='taxa'){ pl.p.taxa=Math.max(0,Math.min(100,parseInt(t.value,10)||0)); planCommit(pl,true); draw(); return true; }
  v=t.value.trim()===''?0:parseNum(t.value);
  if(v===null||v<0){toast('Valor inválido. Use números positivos, ex.: 150,00');return true;}
  if(m==='meta') pl.p.meta=v; else if(m==='ganho') pl.p.ganho=v; else if(m==='perda') pl.p.perda=v;
  planCommit(pl,false); draw(); return true;
}
function maqInput(t,f,g){
  if(f==='calc'){ CALC.expr=t.value; CALC.fresh=false; CALC.err=false; calcSync(); return true; }
  if(f==='folha'){
    var d=t.getAttribute('data-d'), v=t.value;
    if(v.trim()) S.folhas[d]=v; else delete S.folhas[d];
    [].forEach.call(document.querySelectorAll('#jr-root .jr-paper-ta'),function(x){ if(x!==t&&x.getAttribute('data-d')===d) x.value=v; });
    [].forEach.call(document.querySelectorAll('#jr-root .jr-pp-st'),function(e){e.textContent='Salvando…';});
    clearTimeout(paperT); paperT=setTimeout(function(){ var ok=save(); [].forEach.call(document.querySelectorAll('#jr-root .jr-pp-st'),function(e){e.textContent=ok?'Salvo ✓':'Erro ao salvar';}); },500);
    return true;
  }
  if(g==='taxa'||t.getAttribute('data-jr-m')==='taxa'){ var o=t.parentNode.querySelector('.jr-rng-o'); if(o) o.textContent=t.value+'%'; return true; }
  return false;
}

function normPlano(p){
  var q=planDefault(), x=p.p, n=function(v,d,mn,mx){v=typeof v==='number'&&isFinite(v)?v:d;return Math.max(mn,Math.min(mx,v));};
  q.p.meta=n(x.meta,0,0,1e12); q.p.taxa=Math.round(n(x.taxa,60,0,100)); q.p.ganho=n(x.ganho,100,0,1e12); q.p.perda=n(x.perda,60,0,1e12);
  q.p.padrao=['espalhado','blocos','sorteio'].indexOf(x.padrao)>-1?x.padrao:'espalhado'; q.p.semente=Math.round(n(x.semente,1,0,1e9));
  q.p.dias=Array.isArray(x.dias)?x.dias.filter(function(w){return w===0||(w>=1&&w<=6&&w===Math.floor(w));}):[1,2,3,4,5]; if(!q.p.dias.length) q.p.dias=[1,2,3,4,5];
  if(p.d&&typeof p.d==='object') Object.keys(p.d).forEach(function(d){ if(isDate(d)&&(p.d[d]==='L'||p.d[d]==='S')) q.d[d]=p.d[d]; });
  return q;
}

/* ---------- dashboard ---------- */
function vCtx(){
  var h='<div class="jr-ctx"><div class="jr-strip"><button class="jr-node'+(UI.sis?'':' on')+'" data-jr="sel-sis" data-id=""><i style="background:var(--creamDim)"></i>Tudo <b>'+S.registros.length+'</b></button>';
  S.sistemas.forEach(function(s){
    var n=S.registros.filter(function(r){return r.sistemaId===s.id;}).length;
    h+='<button class="jr-node'+(UI.sis===s.id?' on':'')+(s.ativo?'':' off')+'" style="--c:'+esc(s.cor)+'" data-jr="sel-sis" data-id="'+esc(s.id)+'"><i></i>'+esc(s.nome)+' <b>'+n+'</b></button>';
  });
  h+='<button class="jr-node add" data-jr="ov" data-t="sis" aria-label="Novo sistema">'+ic('plus',13)+' sistema</button></div>'
   +'<div class="jr-ctx-r">'+(UI.tag?'<button class="jr-tagon" data-jr="sel-tag" data-tag="" title="Limpar tag">#'+esc(UI.tag)+' '+ic('x',11)+'</button>':'')
   +'<select class="jr-sel" data-jr-f="periodo" aria-label="Período">'+[['tudo','Todo o período'],['30','Últimos 30 dias'],['90','Últimos 90 dias'],['ano','Este ano']].map(function(o){return '<option value="'+o[0]+'"'+(UI.periodo===o[0]?' selected':'')+'>'+o[1]+'</option>';}).join('')+'</select></div></div>';
  return h;
}
function vFicha(){
  var s=sis(UI.sis); if(!s) return '';
  return '<div class="jr-ficha" style="--c:'+esc(s.cor)+'"><div><div class="jr-ficha-a">'+esc(s.area||'Sistema')+(s.ativo?'':' · inativo')+'</div><div class="jr-ficha-n">'+esc(s.nome)+'</div>'
   +(s.descricao?'<div class="jr-ficha-d">'+esc(s.descricao.slice(0,220))+(s.descricao.length>220?'…':'')+'</div>':'')+'</div>'
   +'<div class="jr-actions">'+(s.portal?'<button class="jr-btn" data-jr="sis-open" data-p="'+esc(s.portal)+'">'+ic('book',13)+'Estudo: '+esc(portalName(s.portal))+'</button>':'')
   +'<button class="jr-btn sec" data-jr="ov" data-t="reg" data-s="'+esc(s.id)+'">'+ic('plus',13)+'Registrar aqui</button>'
   +'<button class="jr-btn sec" data-jr="ov" data-t="sis" data-id="'+esc(s.id)+'">'+ic('edit',13)+'Editar</button></div></div>';
}
function kpiSix(st){
  var dec=st.a+st.e, fp=st.perdas?(st.ganhos/Math.abs(st.perdas)):null;
  return '<div class="jr-kpis six">'
   +kpi('Registros',st.n,st.ndias+' dia'+(st.ndias===1?'':'s'),'','registros')
   +kpi('Taxa de acerto',pct(st.a,dec),st.a+' ✓ · '+st.e+' ✗',dec?(st.a/dec>=0.5?'jr-pos':'jr-neg'):'','stats')
   +kpi('Resultado',st.nv?sgn(st.soma):'—',st.nv+' com valor',st.nv?cls(st.soma):'','stats')
   +kpi('Fator de lucro',fp!=null?nf(fp,2):(st.ganhos?'∞':'—'),'ganhos ÷ perdas','','stats')
   +kpi('Maior queda',st.nv?money(-st.dd):'—','pico → fundo',st.dd?'jr-neg':'','stats')
   +kpi('Sequência',st.cur.n?(st.cur.n+(st.cur.t==='acerto'?' ✓':' ✗')):'—','melhor '+st.bestA+' ✓ · pior '+st.worstE+' ✗',st.cur.t==='acerto'?'jr-pos':(st.cur.t==='erro'?'jr-neg':''),'stats')+'</div>';
}
function calHTML(big){
  var y=UI.calY,m=UI.calM,sd=new Date(y,m,1).getDay(),dim=new Date(y,m+1,0).getDate(),i,mk=y+'-'+pad(m+1),map={};
  regsCtx(true).forEach(function(r){
    var o=map[r.data]||(map[r.data]={n:0,a:0,e:0,s:0,nv:0}); o.n++; if(r.resultado==='acerto')o.a++; else if(r.resultado==='erro')o.e++;
    if(r.valor!=null){o.s+=r.valor;o.nv++;}
  });
  var mo={n:0,a:0,e:0,s:0,nv:0,dp:0,dn:0};
  Object.keys(map).forEach(function(d){ if(d.slice(0,7)!==mk)return; var o=map[d]; mo.n+=o.n;mo.a+=o.a;mo.e+=o.e;mo.s+=o.s;mo.nv+=o.nv; var v=o.nv?o.s:(o.a-o.e); if(v>0)mo.dp++; else if(v<0)mo.dn++; });
  var h='<div class="jr-cal-head"><button class="jr-ib" data-jr="cal-prev" aria-label="Mês anterior">'+ic('arl')+'</button><div class="jr-cal-title" aria-live="polite">'+MESES[m]+' '+y+'</div><button class="jr-ib" data-jr="cal-next" aria-label="Próximo mês">'+ic('arr')+'</button><button class="jr-btn sec sm" data-jr="cal-today">Hoje</button></div>'
   +'<div class="jr-cal'+(big?' big':'')+'">'+DOW.map(function(d){return '<div class="jr-dow">'+d+'</div>';}).join('');
  for(i=0;i<sd;i++) h+='<div class="jr-day out"></div>';
  var t=today();
  for(i=1;i<=dim;i++){
    var ds=mk+'-'+pad(i), o=map[ds], c='jr-day';
    if(o){ var v=o.nv?o.s:(o.a-o.e); c+=(v>0?' pos':(v<0?' neg':' neu'))+' has'; }
    if(ds===t)c+=' today';
    h+='<button class="'+c+'" data-jr="ov" data-t="dia" data-d="'+ds+'" aria-label="'+longD(ds)+(o?', '+o.n+' registro(s)':'')+'"><span class="n">'+i+'</span>'+planBadge(ds)
      +(o&&big?'<span class="c">'+o.n+' reg.'+(o.a||o.e?' · '+o.a+'✓ '+o.e+'✗':'')+'</span>':'')
      +(o&&o.nv?'<span class="v '+cls(o.s)+'">'+(big?sgn(o.s):short(o.s))+'</span>':(o?'<span class="v jr-neu">•</span>':''))+'</button>';
  }
  h+='</div>';
  if(big) h+='<div class="jr-kpis" style="margin-top:14px">'+kpi('Registros no mês',mo.n,mo.a+' acerto(s) · '+mo.e+' erro(s)')+kpi('Resultado do mês',mo.nv?sgn(mo.s):'—','',mo.nv?cls(mo.s):'')+kpi('Dias positivos',mo.dp,'')+kpi('Dias negativos',mo.dn,'')+'</div>';
  return h;
}
function rowReg(r){
  return '<button class="jr-li" data-jr="ov" data-t="reg" data-id="'+esc(r.id)+'"><span class="jr-chip '+resCls(r.resultado)+'">'+resLabel(r.resultado)+'</span><span class="t">'+esc(r.titulo||'Sem título')+'<small>'+esc(sisName(r.sistemaId))+'</small></span>'
   +(r.valor!=null?'<span class="v '+cls(r.valor)+'">'+short(r.valor)+'</span>':'')+'<span class="d">'+fmtD(r.data).slice(0,5)+'</span></button>';
}
function rowAp(i){
  var c=i.tipo==='acerto'?'ok':(i.tipo==='erro'?'er':'nt');
  return '<button class="jr-li" data-jr="ov" data-t="'+(i.k==='r'?'reg':'apr')+'" data-id="'+esc(i.id)+'"><span class="jr-chip '+c+'">'+AP_TIPOS[i.tipo]+'</span><span class="t">'+esc(i.txt)+'<small>'+(i.tit?esc(i.tit)+' · ':'')+(i.k==='r'?'do registro':'manual')+'</small></span><span class="d">'+fmtD(i.data).slice(0,5)+'</span></button>';
}
function rowNota(n){
  var s=sis(n.sistemaId);
  return '<button class="jr-li" data-jr="ov" data-t="nota" data-id="'+esc(n.id)+'">'+ic(n.fixada?'pin':'note',14)+'<span class="t">'+esc(n.titulo||'Sem título')+'<small>'+esc((n.texto||'').replace(/\s+/g,' ').slice(0,80))+'</small></span>'+(s?'<i class="jr-dot" style="background:'+esc(s.cor)+'" title="'+esc(s.nome)+'"></i>':'')+'</button>';
}
function ideaActions(i){
  return '<button class="jr-st" style="--c:'+STC[i.status]+'" data-jr="ideia-cycle" data-id="'+esc(i.id)+'" title="Mudar status">'+STL[i.status]+'</button>'
   +'<button class="jr-btn sec sm" data-jr="ideia-reg" data-id="'+esc(i.id)+'" title="Transformar em registro">'+ic('arr',11)+'Registro</button>';
}
function more(label,m){return '<button class="jr-more" data-jr="foco" data-m="'+m+'">'+label+' →</button>';}
function emptyP(t){return '<div class="jr-empty">'+t+'</div>';}

/* ---------- áreas de trabalho (dock) ---------- */
function wsList(){
  var base=[
    {id:'maquina',titulo:'Máquina',icone:'cpu',ordem:40,ctx:false,render:vMaquina},
    {id:'diario',titulo:'Diário',icone:'note',ordem:50,ctx:true,render:vDiario}
  ];
  var plug=(window.JR.plugins||[]).filter(function(p){return typeof p.render==='function';}).map(function(p){
    return {id:p.id,titulo:p.titulo||p.id,icone:p.icone||'grid',ordem:p.ordem||30,ctx:!!p.ctx,render:function(){return p.render(window.JR.api);},plug:p};
  });
  return base.concat(plug).sort(function(a,b){return a.ordem-b.ordem;});
}
function wsAtual(){var l=wsList(),i;for(i=0;i<l.length;i++) if(l[i].id===UI.ws) return l[i]; UI.ws=l[0].id; return l[0];}
function vTopo(){
  var l=wsList(), w=wsAtual();
  var dock=l.map(function(x,i){return '<button class="jr-dk'+(x.id===w.id?' on':'')+'" data-jr="ws" data-w="'+x.id+'" aria-current="'+(x.id===w.id?'page':'false')+'" title="'+esc(x.titulo)+' (tecla '+(i+1)+')"><i>'+ic(x.icone,18)+'</i><span>'+esc(x.titulo)+'</span></button>';}).join('');
  function q(c,icn,t,k){return '<button class="jr-qb" style="--c:'+c+'" data-jr="ov" data-t="'+k+'" title="'+t+'" aria-label="'+t+'">'+ic(icn,16)+'</button>';}
  return '<header class="jr-top"><div class="jr-brand"><i>'+ic('cpu',20)+'</i><div><b>CENTRAL</b><small>planejar · operar · controlar</small></div></div>'
   +'<nav class="jr-dock" aria-label="Áreas da Central">'+dock+'</nav>'
   +'<div class="jr-qa">'+q('#c9983a','target','Novo registro','reg')+q('#5a7fc0','note','Nova anotação','nota')+q('#2a8a7a','bulb','Novo aprendizado','apr')+q('#9a60c0','zap','Nova ideia','ideia')+q('#c07a30','layers','Novo sistema','sis')
   +'<button class="jr-qb" style="--c:#8a9ba8" data-jr="foco" data-m="dados" title="Dados e backup" aria-label="Dados e backup">'+ic('db',16)+'</button>'
   +'<button class="jr-qb find" data-jr="ov" data-t="busca" aria-label="Buscar em tudo" title="Buscar (Ctrl K)">'+ic('search',16)+'<kbd>Ctrl K</kbd></button></div></header>';
}
function notasInline(nt){
  if(!nt.length) return emptyP('Nenhuma anotação ainda.')+'<div style="text-align:center;margin-top:10px"><button class="jr-btn" data-jr="nota-novo">'+ic('plus',13)+'Nova anotação</button></div>';
  if(!UI.notaSel||!byId(nt,UI.notaSel)) UI.notaSel=nt[0].id;
  var cur=byId(S.notas,UI.notaSel);
  return '<div class="jr-nin"><div class="jr-nin-l" id="jr-nin-l">'+notaListaHTML(nt)+'</div><div class="jr-nin-r">'+notaEd(cur)+'</div></div>';
}
function notaListaHTML(nt){
  return nt.map(function(n){var s=sis(n.sistemaId);
    return '<button class="jr-li'+(n.id===UI.notaSel?' on':'')+'" data-jr="nota-sel" data-id="'+esc(n.id)+'">'+ic(n.fixada?'pin':'note',14)+'<span class="t">'+esc(n.titulo||'Sem título')+'<small>'+esc((n.texto||'').replace(/\s+/g,' ').slice(0,60))+'</small></span>'+(s?'<i class="jr-dot" style="background:'+esc(s.cor)+'"></i>':'')+'</button>';}).join('')
   +'<button class="jr-btn sec sm" style="margin:8px 0 0" data-jr="nota-novo">'+ic('plus',12)+'Nova</button>';
}
function refreshNotaLista(){var l=$('jr-nin-l'); if(l) l.innerHTML=notaListaHTML(notasCtx());}
function curNotaId(){return (UI.ov&&UI.ov.t==='nota')?UI.ov.id:UI.notaSel;}
function vMaquina(){
  return '<div class="jr-grid">'
   +panel('montador','sliders','Montador de dias · lucro e sem lucro',null,montadorHTML(),null,'jr-s7')
   +'<div class="jr-s5 jr-stackc">'+panel('calculadora','calc','Calculadora',null,calcHTML(false),null,'jr-s12')+panel('papel','paper','Papel · folha do dia',null,papelHTML(false),null,'jr-s12')+'</div></div>';
}
function vDiario(){
  var vazio=!S.sistemas.length&&!S.registros.length&&!S.notas.length&&!S.aprendizados.length&&!S.ideias.length;
  if(vazio){
    return '<div class="jr-empty" style="padding:34px 24px"><b>O diário está vazio.</b>'
     +'<div class="jr-steps"><div class="jr-step"><b>1 · SISTEMAS</b>As estratégias/áreas que você acompanha, cada uma ligada ao portal de estudo do site.</div>'
     +'<div class="jr-step"><b>2 · REGISTROS</b>Cada decisão com resultado, valor e aprendizado. As operações da Planilha caem aqui sozinhas.</div>'
     +'<div class="jr-step"><b>3 · TUDO CONECTADO</b>Clique num sistema, tag ou dia e a central inteira se reorganiza em volta dele.</div></div>'
     +'<div class="jr-actions" style="justify-content:center"><button class="jr-btn" data-jr="sis-seed">'+ic('layers',13)+'Carregar base de sistemas</button><button class="jr-btn sec" data-jr="ov" data-t="reg">'+ic('target',13)+'Primeiro registro</button><button class="jr-btn sec" data-jr="ov" data-t="ideia">'+ic('zap',13)+'Anotar uma ideia</button></div></div>';
  }
  var list=regsCtx(), st=stats(list), reg=list.slice().sort(sortDesc), ap=apFeed(), nt=notasCtx(), id=ideiasCtx().filter(function(i){return i.status!=='descartada';});
  var h=vFicha();
  h+=list.length?kpiSix(st):'<div class="jr-empty" style="margin-bottom:16px">Nenhum registro neste contexto.</div>';
  h+='<div class="jr-grid">';
  h+=panel('calendario','cal','Calendário',null,calHTML(false),'reg','jr-s5');
  h+=panel('stats','chart','Resultados',null,'<div class="jr-chart"><div class="jr-chart-t">Curva acumulada</div>'+curveSVG(st.curva)+'</div><div class="jr-chart"><div class="jr-chart-t">Por mês (12 meses)</div>'+monthsSVG(list)+'</div>',null,'jr-s7');
  h+=panel('registros','target','Linha do tempo',list.length,reg.length?reg.slice(0,6).map(rowReg).join('')+(reg.length>6?more('ver todos os registros','registros'):''):emptyP('Nenhum registro ainda.'),'reg','jr-s7');
  h+=panel('aprendizados','bulb','Aprendizados',ap.length,ap.length?ap.slice(0,5).map(rowAp).join('')+(ap.length>5?more('ver todos','aprendizados'):''):emptyP('Nenhum aprendizado ainda.'),'apr','jr-s5');
  h+=panel('notas','note','Anotações',nt.length,notasInline(nt),'nota','jr-s7');
  h+=panel('ideias','zap','Ideias',id.length,'<div class="jr-qi"><input class="jr-in" id="jr-qi" maxlength="2000" placeholder="Capture uma ideia e tecle Enter" aria-label="Nova ideia"><button class="jr-btn" data-jr="ideia-add" aria-label="Adicionar ideia">'+ic('plus',13)+'</button></div>'
    +(id.length?id.slice(0,4).map(function(i){return '<div class="jr-idea" style="--c:'+STC[i.status]+'">'+esc(i.texto)+'<div class="jr-idea-b">'+ideaActions(i)+(i.sistemaId?sisChip(i.sistemaId):'')+'</div></div>';}).join('')+(id.length>4?more('ver quadro de ideias','ideias'):''):''),null,'jr-s5');
  h+='</div>';
  return h;
}
function vMain(){
  var w=wsAtual(), h=vTopo();
  if(w.ctx) h+=vCtx();
  h+='<div class="jr-ws jr-ws-'+w.id+'">'+w.render()+'</div>';
  var bw=backupWarn(); if(bw) h+=bw;
  return h;
}
function posMain(){
  var w=wsAtual(), v=$('jr-view');
  if(window.JR.viz&&window.JR.viz.contar) window.JR.viz.contar(v);
  if(w.plug&&typeof w.plug.depois==='function'){ try{ w.plug.depois(window.JR.api); }catch(e){ if(window.console) console.warn('depois:',e); } }
}
function backupWarn(){
  if(!S.registros.length&&!S.notas.length&&!S.ideias.length) return '';
  var u=S.cfg.ultimoBackup, old=true;
  if(u){var t=Date.parse(u); if(!isNaN(t)) old=(Date.now()-t)>14*86400000;}
  return old?'<div class="jr-warn">'+ic('db',14)+' Seus dados ficam só neste navegador. '+(u?'Último backup há mais de 14 dias.':'Você ainda não fez nenhum backup.')+' <button class="jr-chipb" style="color:var(--goldLt);text-decoration:underline" data-jr="foco" data-m="dados">Fazer backup agora</button></div>':'';
}

/* ---------- formulários (gaveta) ---------- */
function regForm(r,pre){
  r=r||{}; pre=pre||{};
  var data=r.data||pre.data||today(), res=r.resultado||(pre.valor!=null&&pre.valor<0?'erro':'acerto');
  var val=r.valor!=null?(r.resultado==='neutro'?r.valor:Math.abs(r.valor)):(pre.valor!=null?Math.abs(pre.valor):'');
  return '<div class="jr-form">'
   +'<div><label class="jr-lbl" for="jr-f-data">Data</label><input class="jr-in" type="date" id="jr-f-data" value="'+esc(data)+'"></div>'
   +'<div><label class="jr-lbl" for="jr-f-sis">Sistema</label><select class="jr-sel" id="jr-f-sis">'+sisOpts(r.sistemaId||pre.sistemaId||UI.sis||'')+'</select></div>'
   +'<div class="full"><label class="jr-lbl" for="jr-f-tit">Título</label><input class="jr-in" id="jr-f-tit" maxlength="200" placeholder="O que foi feito / decidido?" value="'+esc(r.titulo||pre.titulo||'')+'"></div>'
   +'<div><span class="jr-lbl">Resultado</span><div class="jr-seg" role="radiogroup" aria-label="Resultado">'
   +['acerto','erro','neutro'].map(function(v){return '<input type="radio" name="jr-f-res" id="jr-r-'+v+'" value="'+v+'"'+(res===v?' checked':'')+'><label class="'+resCls(v)+'" for="jr-r-'+v+'">'+resLabel(v)+'</label>';}).join('')+'</div></div>'
   +'<div><label class="jr-lbl" for="jr-f-val">Valor (opcional)</label><input class="jr-in" id="jr-f-val" inputmode="decimal" placeholder="ex.: 150,00" value="'+esc(val===''?'':String(val).replace('.',','))+'"><div class="jr-kpi-s">Sem sinal: acerto soma, erro subtrai. Em “neutro” vale o sinal digitado.</div></div>'
   +'<div class="full"><label class="jr-lbl" for="jr-f-nota">O que aconteceu</label><textarea class="jr-ta" id="jr-f-nota">'+esc(r.nota||'')+'</textarea></div>'
   +'<div class="full"><label class="jr-lbl" for="jr-f-apr">O que você aprendeu</label><textarea class="jr-ta" id="jr-f-apr" style="min-height:64px">'+esc(r.aprendizado||'')+'</textarea></div>'
   +'<div class="full"><label class="jr-lbl" for="jr-f-tags">Tags (separadas por vírgula)</label><input class="jr-in" id="jr-f-tags" placeholder="ex.: shopee, anúncio, preço" value="'+esc((r.tags||[]).join(', '))+'"></div></div>'
   +'<div class="jr-actions" style="margin-top:16px"><button class="jr-btn" data-jr="reg-save">'+ic('check',13)+'Salvar</button><button class="jr-btn sec" data-jr="ov-back">Cancelar</button>'+(r.id?'<button class="jr-btn dng" data-jr="reg-del" data-id="'+esc(r.id)+'" style="margin-left:auto">'+ic('trash',13)+'</button>':'')+'</div>';
}
function sisForm(s){
  s=s||{};
  return '<div class="jr-form">'
   +'<div><label class="jr-lbl" for="jr-s-nome">Nome</label><input class="jr-in" id="jr-s-nome" maxlength="120" value="'+esc(s.nome||'')+'"></div>'
   +'<div><label class="jr-lbl" for="jr-s-area">Área</label><input class="jr-in" id="jr-s-area" maxlength="120" placeholder="ex.: Vendas online" value="'+esc(s.area||'')+'"></div>'
   +'<div><label class="jr-lbl" for="jr-s-portal">Estudo ligado (portal do site)</label><select class="jr-sel" id="jr-s-portal">'+portalOpts(s.portal||'')+'</select></div>'
   +'<div><span class="jr-lbl">Cor</span><div class="jr-sw">'+COLORS.map(function(c,i){return '<input type="radio" name="jr-s-cor" id="jr-c'+i+'" value="'+c+'"'+((s.cor||COLORS[0])===c?' checked':'')+'><label for="jr-c'+i+'" style="background:'+c+'" title="'+c+'"></label>';}).join('')+'</div></div>'
   +'<div class="full"><label class="jr-lbl" for="jr-s-desc">Descrição / objetivo</label><textarea class="jr-ta" id="jr-s-desc" style="min-height:64px">'+esc(s.descricao||'')+'</textarea></div>'
   +'<div class="full"><label class="jr-lbl" for="jr-s-reg">Regras e critérios (quando agir, quando parar, o que medir)</label><textarea class="jr-ta" id="jr-s-reg">'+esc(s.regras||'')+'</textarea></div>'
   +'<div class="full"><label class="jr-lbl" for="jr-s-est">Base de estudo (livros, capítulos, abas do site)</label><textarea class="jr-ta" id="jr-s-est" style="min-height:64px">'+esc(s.estudo||'')+'</textarea></div>'
   +'<div class="full"><label style="font-size:12px;color:var(--creamDim);cursor:pointer"><input type="checkbox" id="jr-s-ativo"'+(s.ativo===false?'':' checked')+'> Sistema ativo</label></div></div>'
   +'<div class="jr-actions" style="margin-top:16px"><button class="jr-btn" data-jr="sis-save">'+ic('check',13)+'Salvar</button><button class="jr-btn sec" data-jr="ov-back">Cancelar</button>'
   +(s.id?'<button class="jr-btn dng" data-jr="sis-del" data-id="'+esc(s.id)+'" style="margin-left:auto">'+ic('trash',13)+'</button>':'')+'</div>';
}
function aprForm(a,pre){
  a=a||{}; pre=pre||{};
  return '<div class="jr-form"><div><label class="jr-lbl" for="jr-a-tipo">Tipo</label><select class="jr-sel" id="jr-a-tipo">'+Object.keys(AP_TIPOS).map(function(k){return '<option value="'+k+'"'+((a.tipo||'insight')===k?' selected':'')+'>'+AP_TIPOS[k]+'</option>';}).join('')+'</select></div>'
   +'<div><label class="jr-lbl" for="jr-a-sis">Sistema</label><select class="jr-sel" id="jr-a-sis">'+sisOpts(a.sistemaId||pre.sistemaId||UI.sis||'')+'</select></div>'
   +'<div><label class="jr-lbl" for="jr-a-data">Data</label><input class="jr-in" type="date" id="jr-a-data" value="'+esc(a.data||today())+'"></div>'
   +'<div class="full"><label class="jr-lbl" for="jr-a-txt">Aprendizado</label><textarea class="jr-ta" id="jr-a-txt" style="min-height:140px" placeholder="O que você leva disso para as próximas decisões?">'+esc(a.texto||'')+'</textarea></div></div>'
   +'<div class="jr-actions" style="margin-top:16px"><button class="jr-btn" data-jr="apr-save">'+ic('check',13)+'Salvar</button><button class="jr-btn sec" data-jr="ov-back">Cancelar</button>'
   +(a.id?'<button class="jr-btn dng" data-jr="apr-del" data-id="'+esc(a.id)+'" style="margin-left:auto">'+ic('trash',13)+'</button>':'')+'</div>';
}
function ideiaForm(i){
  i=i||{};
  return '<div class="jr-form"><div class="full"><label class="jr-lbl" for="jr-i-txt">Ideia</label><textarea class="jr-ta" id="jr-i-txt" style="min-height:120px" placeholder="O que você quer testar, criar ou investigar?">'+esc(i.texto||'')+'</textarea></div>'
   +'<div><label class="jr-lbl" for="jr-i-sis">Sistema</label><select class="jr-sel" id="jr-i-sis">'+sisOpts(i.sistemaId||UI.sis||'')+'</select></div>'
   +'<div><label class="jr-lbl" for="jr-i-st">Status</label><select class="jr-sel" id="jr-i-st">'+ST.map(function(s){return '<option value="'+s+'"'+((i.status||'nova')===s?' selected':'')+'>'+STL[s]+'</option>';}).join('')+'</select></div></div>'
   +'<div class="jr-actions" style="margin-top:16px"><button class="jr-btn" data-jr="ideia-save">'+ic('check',13)+'Salvar</button>'+(i.id?'<button class="jr-btn sec" data-jr="ideia-reg" data-id="'+esc(i.id)+'">'+ic('arr',13)+'Virar registro</button>':'')+'<button class="jr-btn sec" data-jr="ov-back">Cancelar</button>'
   +(i.id?'<button class="jr-btn dng" data-jr="ideia-del" data-id="'+esc(i.id)+'" style="margin-left:auto">'+ic('trash',13)+'</button>':'')+'</div>';
}
function notaEd(n){
  return '<div class="jr-ed"><label class="jr-lbl" for="jr-nt-t">Título</label><input class="jr-in ttl" id="jr-nt-t" data-jr-in="nota-t" maxlength="200" placeholder="Título da anotação" value="'+esc(n.titulo)+'">'
   +'<div class="jr-bar"><div class="jr-grow"><label class="jr-lbl" for="jr-nt-s">Sistema</label><select class="jr-sel" id="jr-nt-s" data-jr-f="nota-sis" style="width:100%">'+sisOpts(n.sistemaId)+'</select></div></div>'
   +'<label class="jr-lbl" for="jr-nt-b" style="margin-top:12px">Texto</label><textarea class="jr-ta" id="jr-nt-b" data-jr-in="nota-b" placeholder="Escreva aqui... salva sozinho.">'+esc(n.texto)+'</textarea>'
   +'<div class="jr-ed-f"><span id="jr-nt-st">Salvo ✓</span><span class="jr-grow"></span><button class="jr-btn sec sm" data-jr="nota-pin">'+ic('pin',12)+(n.fixada?'Desafixar':'Fixar')+'</button><button class="jr-btn dng sm" data-jr="nota-del" data-id="'+esc(n.id)+'">'+ic('trash',12)+'</button></div></div>';
}

/* ---------- módulos em foco ---------- */
function regListHTML(){
  var q=UI.rBusca.trim().toLowerCase();
  var list=regsCtx().filter(function(r){
    if(UI.rRes&&r.resultado!==UI.rRes)return false;
    if(q){ var hay=(r.titulo+' '+r.nota+' '+r.aprendizado+' '+r.tags.map(function(t){return '#'+t;}).join(' ')).toLowerCase(); if(hay.indexOf(q)<0)return false; }
    return true;
  }).sort(sortDesc);
  var shown=list.slice(0,UI.rLimit);
  return {count:list.length+' registro'+(list.length===1?'':'s'),html:list.length?shown.map(regCard).join('')+(list.length>shown.length?'<div style="text-align:center;margin-top:14px"><button class="jr-btn sec" data-jr="reg-more">Mostrar mais ('+(list.length-shown.length)+')</button></div>':''):'<div class="jr-empty" style="margin-top:10px">Nenhum registro encontrado.</div>'};
}
function fillRegList(){var o=regListHTML(),a=$('jr-reglist'),b=$('jr-rcount');if(a)a.innerHTML=o.html;if(b)b.textContent=o.count;}
function noteGridHTML(){
  var q=UI.nBusca.trim().toLowerCase(), l=notasCtx().filter(function(n){return !q||(n.titulo+' '+n.texto).toLowerCase().indexOf(q)>-1;});
  return l.length?'<div class="jr-ngrid">'+l.map(noteCard).join('')+'</div>':'<div class="jr-empty" style="margin-top:12px">Nenhuma anotação neste contexto.</div>';
}
function apListHTML(){
  var items=apFeed();
  return items.length?items.map(function(i){
    var c=i.tipo==='acerto'?'ok':(i.tipo==='erro'?'er':'nt');
    return '<div class="jr-reg '+c+'"><div class="jr-reg-top"><span>'+fmtD(i.data)+'</span><span class="jr-chip '+c+'">'+AP_TIPOS[i.tipo]+'</span>'+sisChip(i.sis)+'<span>'+(i.k==='r'?'do registro':'manual')+'</span></div>'
     +(i.tit?'<div class="jr-reg-t">'+esc(i.tit)+'</div>':'')+'<div class="jr-reg-l" style="margin-top:6px;color:var(--cream)">'+esc(i.txt)+'</div>'
     +'<div class="jr-reg-b"><button class="jr-btn sec sm" data-jr="ov" data-t="'+(i.k==='r'?'reg':'apr')+'" data-id="'+esc(i.id)+'">'+(i.k==='r'?'Abrir registro':'Editar')+'</button></div></div>';
  }).join(''):'<div class="jr-empty" style="margin-top:10px">Nenhum aprendizado neste contexto.</div>';
}
function focoHTML(m){
  var h='';
  if(m==='calendario') return calHTML(true);
  if(m==='registros') return '<div class="jr-bar"><div class="jr-grow"><label class="jr-lbl" for="jr-rb">Buscar</label><input class="jr-in" id="jr-rb" data-jr-f="rBusca" placeholder="título, nota, aprendizado ou #tag" value="'+esc(UI.rBusca)+'"></div>'
    +'<div><label class="jr-lbl" for="jr-rr">Resultado</label><select class="jr-sel" id="jr-rr" data-jr-f="rRes"><option value="">Todos</option>'+['acerto','erro','neutro'].map(function(v){return '<option value="'+v+'"'+(UI.rRes===v?' selected':'')+'>'+resLabel(v)+'</option>';}).join('')+'</select></div>'
    +'<button class="jr-btn" data-jr="ov" data-t="reg">'+ic('plus',13)+'Novo</button></div><div class="jr-kpi-s" id="jr-rcount" style="margin:6px 0 0"></div><div id="jr-reglist"></div>';
  if(m==='notas') return '<div class="jr-bar"><div class="jr-grow"><label class="jr-lbl" for="jr-nb">Buscar</label><input class="jr-in" id="jr-nb" data-jr-f="nBusca" value="'+esc(UI.nBusca)+'" placeholder="título ou texto"></div><button class="jr-btn" data-jr="ov" data-t="nota">'+ic('plus',13)+'Nova</button></div><div id="jr-ngrid">'+noteGridHTML()+'</div>';
  if(m==='aprendizados') return '<div class="jr-bar"><div class="jr-grow"><label class="jr-lbl" for="jr-ab">Buscar</label><input class="jr-in" id="jr-ab" data-jr-f="apBusca" value="'+esc(UI.apBusca)+'" placeholder="palavra-chave"></div>'
    +'<div><label class="jr-lbl" for="jr-at">Tipo</label><select class="jr-sel" id="jr-at" data-jr-f="apTipo"><option value="">Todos</option>'+Object.keys(AP_TIPOS).map(function(k){return '<option value="'+k+'"'+(UI.apTipo===k?' selected':'')+'>'+AP_TIPOS[k]+'</option>';}).join('')+'</select></div>'
    +'<button class="jr-btn" data-jr="ov" data-t="apr">'+ic('plus',13)+'Novo</button></div><div id="jr-aplist">'+apListHTML()+'</div>';
  if(m==='ideias'){
    var l=ideiasCtx();
    return '<div class="jr-bar"><p class="jr-sub jr-grow">Quadro de ideias: mova entre colunas e transforme em registro quando virar ação.</p><button class="jr-btn" data-jr="ov" data-t="ideia">'+ic('plus',13)+'Nova</button></div><div class="jr-board">'
     +ST.map(function(s,si){var c=l.filter(function(i){return i.status===s;});
       return '<div class="jr-col" style="--c:'+STC[s]+'"><div class="jr-col-h"><span>'+STL[s]+'</span><span>'+c.length+'</span></div>'+c.map(function(i){
         return '<div class="jr-idea" style="--c:'+STC[s]+'">'+esc(i.texto)+'<div class="jr-idea-b">'+(si>0?'<button class="jr-ib" style="width:24px;height:24px" data-jr="ideia-move" data-id="'+esc(i.id)+'" data-dir="-1" aria-label="Mover para '+STL[ST[si-1]]+'">'+ic('arl',12)+'</button>':'')
          +(si<3?'<button class="jr-ib" style="width:24px;height:24px" data-jr="ideia-move" data-id="'+esc(i.id)+'" data-dir="1" aria-label="Mover para '+STL[ST[si+1]]+'">'+ic('arr',12)+'</button>':'')
          +'<button class="jr-btn sec sm" data-jr="ideia-reg" data-id="'+esc(i.id)+'">Registro</button><button class="jr-ib" style="width:24px;height:24px" data-jr="ov" data-t="ideia" data-id="'+esc(i.id)+'" aria-label="Editar ideia">'+ic('edit',12)+'</button></div>'+(i.sistemaId?'<div style="margin-top:6px">'+sisChip(i.sistemaId)+'</div>':'')+'</div>';}).join('')+'</div>';}).join('')+'</div>';
  }
  if(m==='sistemas'){
    h='<div class="jr-bar"><p class="jr-sub jr-grow">Cada sistema é uma estratégia ou área, com regras e ligação ao estudo do site.</p><button class="jr-btn" data-jr="ov" data-t="sis">'+ic('plus',13)+'Novo</button>'+(S.sistemas.length?'':'<button class="jr-btn sec" data-jr="sis-seed">Carregar base inicial</button>')+'</div>';
    if(!S.sistemas.length) return h+'<div class="jr-empty" style="margin-top:14px">Nenhum sistema ainda. Use <b>Carregar base inicial</b> para começar com '+SEEDS.length+' áreas já ligadas aos portais do site (você edita ou apaga depois).</div>';
    return h+'<div class="jr-sys-grid">'+S.sistemas.map(function(s){
      var st=stats(S.registros.filter(function(r){return r.sistemaId===s.id;}));
      return '<div class="jr-sys'+(s.ativo?'':' off')+'" style="border-top-color:'+esc(s.cor)+'"><div class="jr-sys-a">'+esc(s.area||'Sem área')+(s.ativo?'':' · inativo')+'</div><div class="jr-sys-n">'+esc(s.nome)+'</div>'
       +(s.descricao?'<div class="jr-sys-d">'+esc(s.descricao)+'</div>':'')+(s.regras?'<div class="jr-sys-r"><b>REGRAS</b><br>'+esc(s.regras)+'</div>':'')+(s.estudo?'<div class="jr-sys-r"><b>ESTUDO</b><br>'+esc(s.estudo)+'</div>':'')
       +'<div class="jr-sys-s"><span><b>'+st.n+'</b> reg.</span><span>taxa <b>'+pct(st.a,st.a+st.e)+'</b></span><span class="'+(st.nv?cls(st.soma):'')+'"><b>'+(st.nv?sgn(st.soma):'—')+'</b></span></div>'
       +'<div class="jr-actions"><button class="jr-btn sm" data-jr="sel-sis" data-id="'+esc(s.id)+'">'+ic('target',11)+'Focar</button>'+(s.portal?'<button class="jr-btn sec sm" data-jr="sis-open" data-p="'+esc(s.portal)+'">'+ic('book',11)+'Estudo</button>':'')
       +'<button class="jr-btn sec sm" data-jr="ov" data-t="sis" data-id="'+esc(s.id)+'">'+ic('edit',11)+'Editar</button></div></div>';}).join('')+'</div>';
  }
  if(m==='papel') return papelHTML(true);
  if(m==='calculadora') return calcHTML(true);
  if(m==='montador') return montadorHTML();
  if(m==='stats') return statsHTML();
  if(m==='dados') return dadosHTML();
  return '';
}
function statsHTML(){
  var list=regsCtx(), st=stats(list);
  if(!list.length) return '<div class="jr-empty">Nenhum registro neste contexto.</div>';
  var dec=st.a+st.e, fp=st.perdas?(st.ganhos/Math.abs(st.perdas)):null, exp=st.nv?st.soma/st.nv:null, tot=st.n||1;
  var h='<div class="jr-kpis">'
   +kpi('Registros',st.n,st.ndias+' dia(s) com atividade')+kpi('Taxa de acerto',pct(st.a,dec),st.a+' acerto(s) · '+st.e+' erro(s)',dec?(st.a/dec>=0.5?'jr-pos':'jr-neg'):'')
   +kpi('Resultado acumulado',st.nv?sgn(st.soma):'—',st.nv+' com valor',st.nv?cls(st.soma):'')+kpi('Média por acerto',st.na?sgn(st.sa/st.na):'—','',st.na?'jr-pos':'')
   +kpi('Média por erro',st.ne?sgn(st.se/st.ne):'—','',st.ne?'jr-neg':'')+kpi('Fator de lucro',fp!=null?nf(fp,2):(st.ganhos?'∞':'—'),'ganhos ÷ perdas')
   +kpi('Expectativa',exp!=null?sgn(exp):'—','média por registro com valor',exp!=null?cls(exp):'')+kpi('Maior queda',st.nv?money(-st.dd):'—','do pico ao fundo da curva',st.dd?'jr-neg':'')
   +kpi('Sequência atual',st.cur.n?(st.cur.n+(st.cur.t==='acerto'?' acerto(s)':' erro(s)')):'—','',st.cur.t==='acerto'?'jr-pos':(st.cur.t==='erro'?'jr-neg':''))+kpi('Melhor / pior sequência',st.bestA+' / '+st.worstE,'acertos / erros seguidos')+'</div>';
  h+='<div class="jr-grid2" style="margin-top:18px"><div class="jr-box-chart"><div class="jr-chart-t">Curva de resultado acumulado</div>'+curveSVG(st.curva)+'</div><div class="jr-box-chart"><div class="jr-chart-t">Resultado por mês</div>'+monthsSVG(list)+'</div></div>';
  h+='<div class="jr-box-chart" style="margin-top:18px"><div class="jr-chart-t">Distribuição</div><div class="jr-stack"><i style="width:'+(100*st.a/tot)+'%;background:var(--teal)"></i><i style="width:'+(100*st.t/tot)+'%;background:var(--creamMut)"></i><i style="width:'+(100*st.e/tot)+'%;background:var(--red)"></i></div>'
   +'<div class="jr-leg"><span><i class="jr-dot" style="background:var(--teal)"></i> Acertos <b>'+st.a+'</b></span><span><i class="jr-dot" style="background:var(--creamMut)"></i> Neutros <b>'+st.t+'</b></span><span><i class="jr-dot" style="background:var(--red)"></i> Erros <b>'+st.e+'</b></span></div></div>';
  var by={}; list.forEach(function(r){var k=r.sistemaId&&sis(r.sistemaId)?r.sistemaId:'';(by[k]=by[k]||[]).push(r);});
  var rows=Object.keys(by).map(function(k){return {k:k,s:stats(by[k])};}).sort(function(a,b){return b.s.soma-a.s.soma;});
  h+='<div class="jr-box-chart" style="margin-top:18px"><div class="jr-chart-t">Desempenho por sistema</div><div class="jr-tbl-w"><table class="jr-tbl"><thead><tr><th>Sistema</th><th>Reg.</th><th>Acertos</th><th>Erros</th><th>Taxa</th><th>Resultado</th></tr></thead><tbody>'
   +rows.map(function(o){var s=sis(o.k);return '<tr><td>'+(s?sisChip(s.id):'Sem sistema')+'</td><td>'+o.s.n+'</td><td>'+o.s.a+'</td><td>'+o.s.e+'</td><td>'+pct(o.s.a,o.s.a+o.s.e)+'</td><td class="'+(o.s.nv?cls(o.s.soma):'')+'">'+(o.s.nv?sgn(o.s.soma):'—')+'</td></tr>';}).join('')+'</tbody></table></div></div>';
  return h;
}
function dadosHTML(){
  var h='<p class="jr-sub">Tudo fica salvo apenas neste navegador (localStorage), neste aparelho. Limpar os dados do navegador apaga a central — exporte um backup com frequência.</p>';
  h+='<div class="jr-kpis" style="margin-top:14px">'+kpi('Sistemas',S.sistemas.length,'')+kpi('Registros',S.registros.length,'')+kpi('Anotações',S.notas.length,'')+kpi('Aprendizados',S.aprendizados.length,'')+kpi('Ideias',S.ideias.length,'')+kpi('Último backup',S.cfg.ultimoBackup?fmtStamp(Date.parse(S.cfg.ultimoBackup)):'nunca','')+'</div>';
  h+='<div class="jr-grid2" style="margin-top:18px"><div class="jr-card"><div class="jr-eyebrow">EXPORTAR</div><p class="jr-sub" style="margin-bottom:12px">O JSON guarda tudo e pode ser importado de volta. O CSV leva só os registros, para planilha.</p><div class="jr-actions"><button class="jr-btn" data-jr="bk-export">'+ic('dl',13)+'Backup .json</button><button class="jr-btn sec" data-jr="bk-csv">'+ic('dl',13)+'Registros .csv</button></div></div>'
   +'<div class="jr-card"><div class="jr-eyebrow">IMPORTAR</div><p class="jr-sub" style="margin-bottom:12px">Escolha um backup .json; depois decida se substitui tudo ou mescla.</p><input type="file" id="jr-file" accept=".json,application/json" class="jr-in"></div></div>';
  if(UI.imp) h+='<div class="jr-warn">Arquivo lido: '+UI.imp.sistemas.length+' sistemas, '+UI.imp.registros.length+' registros, '+UI.imp.notas.length+' anotações, '+UI.imp.aprendizados.length+' aprendizados, '+UI.imp.ideias.length+' ideias.<div class="jr-actions" style="margin-top:10px"><button class="jr-btn" data-jr="bk-merge">Mesclar com o atual</button><button class="jr-btn dng" data-jr="bk-replace">Substituir tudo</button><button class="jr-btn sec" data-jr="bk-cancel">Cancelar</button></div></div>';
  h+='<div class="jr-grid2" style="margin-top:18px"><div class="jr-card"><div class="jr-eyebrow">UNIDADE DOS VALORES</div><p class="jr-sub" style="margin-bottom:12px">R$, US$, %, pts, R... (até 6 caracteres).</p><div class="jr-actions"><input class="jr-in" id="jr-unit" maxlength="6" style="width:110px" value="'+esc(S.cfg.unidade)+'"><button class="jr-btn" data-jr="bk-unit">Salvar</button></div></div>'
   +'<div class="jr-card" style="border-left-color:var(--red)"><div class="jr-eyebrow" style="color:#e07868">ZONA DE RISCO</div><p class="jr-sub" style="margin-bottom:12px">Apaga tudo deste navegador. Não tem volta — exporte antes.</p><button class="jr-btn dng" data-jr="bk-wipe">Apagar tudo</button></div></div>';
  return h;
}

/* ---------- paleta de busca ---------- */
function palItems(q){
  q=(q||'').trim().toLowerCase();
  var out=[];
  function add(g,icn,t,k,attrs){out.push({g:g,i:icn,t:t,k:k,a:attrs});}
  var acts=[['Novo registro','target','data-jr="ov" data-t="reg"'],['Nova anotação','note','data-jr="ov" data-t="nota"'],['Novo aprendizado','bulb','data-jr="ov" data-t="apr"'],['Nova ideia','zap','data-jr="ov" data-t="ideia"'],['Novo sistema','layers','data-jr="ov" data-t="sis"'],
    ['Abrir calendário','cal','data-jr="foco" data-m="calendario"'],['Calculadora','calc','data-jr="foco" data-m="calculadora"'],['Folha do dia (papel)','paper','data-jr="foco" data-m="papel"'],['Montador de dias de lucro','sliders','data-jr="foco" data-m="montador"'],['Estatísticas completas','chart','data-jr="foco" data-m="stats"'],['Quadro de ideias','zap','data-jr="foco" data-m="ideias"'],['Dados e backup','db','data-jr="foco" data-m="dados"']];
  acts.forEach(function(a){ if(!q||a[0].toLowerCase().indexOf(q)>-1) add('Ações',a[1],a[0],'ação',a[2]); });
  var c=0;
  S.sistemas.forEach(function(s){ if(c<6&&(!q||(s.nome+' '+s.area).toLowerCase().indexOf(q)>-1)){c++;add('Sistemas','layers',s.nome,'focar','data-jr="sel-sis" data-id="'+esc(s.id)+'"');} });
  if(q){
    c=0; S.registros.slice().sort(sortDesc).forEach(function(r){ if(c<6&&(r.titulo+' '+r.nota+' '+r.aprendizado+' '+r.tags.join(' ')).toLowerCase().indexOf(q)>-1){c++;add('Registros','target',r.titulo||'Sem título',fmtD(r.data),'data-jr="ov" data-t="reg" data-id="'+esc(r.id)+'"');} });
    c=0; S.notas.forEach(function(n){ if(c<6&&(n.titulo+' '+n.texto).toLowerCase().indexOf(q)>-1){c++;add('Anotações','note',n.titulo||'Sem título','nota','data-jr="ov" data-t="nota" data-id="'+esc(n.id)+'"');} });
    c=0; S.aprendizados.forEach(function(a){ if(c<6&&a.texto.toLowerCase().indexOf(q)>-1){c++;add('Aprendizados','bulb',a.texto.slice(0,80),AP_TIPOS[a.tipo],'data-jr="ov" data-t="apr" data-id="'+esc(a.id)+'"');} });
    c=0; S.ideias.forEach(function(i){ if(c<6&&i.texto.toLowerCase().indexOf(q)>-1){c++;add('Ideias','zap',i.texto.slice(0,80),STL[i.status],'data-jr="ov" data-t="ideia" data-id="'+esc(i.id)+'"');} });
    c=0; if(typeof PORTAIS!=='undefined') PORTAIS.forEach(function(p){ if(c<6&&p.id!=='estrategia'&&p.name.toLowerCase().indexOf(q)>-1){c++;add('Estudos do site','book',p.emoji+' '+p.name,'abrir','data-jr="sis-open" data-p="'+esc(p.id)+'"');} });
  } else {
    S.registros.slice().sort(sortDesc).slice(0,3).forEach(function(r){add('Recentes','target',r.titulo||'Sem título',fmtD(r.data),'data-jr="ov" data-t="reg" data-id="'+esc(r.id)+'"');});
  }
  (window.JR.plugins||[]).forEach(function(p){ if(typeof p.palavras==='function'){ try{ (p.palavras(q,window.JR.api)||[]).forEach(function(x){add(x.g,x.i,x.t,x.k,x.a);}); }catch(e){} } });
  wsList().forEach(function(w){ if(!q||w.titulo.toLowerCase().indexOf(q)>-1) add('Áreas',w.icone,'Abrir '+w.titulo,'área','data-jr="ws" data-w="'+w.id+'"'); });
  return out;
}
function palResHTML(){
  var items=palItems(UI.pal), h='', g='';
  if(!items.length) return '<div class="jr-empty" style="margin:12px 18px">Nada encontrado.</div>';
  items.forEach(function(it){
    if(it.g!==g){g=it.g;h+='<div class="jr-pal-g">'+g+'</div>';}
    h+='<button class="jr-res" '+it.a+'>'+ic(it.i,15)+'<span class="t">'+esc(it.t)+'</span><span class="k">'+esc(it.k)+'</span></button>';
  });
  return h;
}
function palSel(){var r=document.querySelectorAll('#jr-palres .jr-res');[].forEach.call(r,function(b,i){b.classList.toggle('sel',i===UI.pi);}); if(r[UI.pi]&&r[UI.pi].scrollIntoView) r[UI.pi].scrollIntoView({block:'nearest'});}

/* ---------- overlay (gaveta / modal / paleta) ---------- */
function ovBox(){
  var o=UI.ov; if(!o) return null;
  var t=o.t, title='', body='', kind='';
  if(t==='busca'){
    return {kind:'pal',title:'Buscar',html:'<div class="jr-pal-in">'+ic('search',18)+'<input id="jr-palin" data-jr-in="pal" placeholder="Buscar registros, notas, ideias, sistemas, estudos..." autocomplete="off" value="'+esc(UI.pal)+'" aria-label="Buscar em tudo"></div><div class="jr-pal-r" id="jr-palres">'+palResHTML()+'</div>',bare:true};
  }
  if(t==='foco'){ var f=FOCO[o.m]||['grid',o.m]; return {kind:'modal',title:ic(f[0],20)+' '+f[1],html:focoHTML(o.m)}; }
  if(t==='plug') return {kind:o.kind||'',title:o.titulo||'',html:typeof o.html==='function'?o.html():String(o.html||'')};
  if(t==='reg'){ var r=o.id?byId(S.registros,o.id):null;
    if(r&&r.bin) return {kind:'',title:'Operação da planilha',html:'<div class="jr-warn" style="margin:0 0 14px">'+ic('table',14)+' Esta operação nasceu na <b>Planilha de opções binárias</b>. Edite lá (resultado, valor, payout) e tudo se atualiza aqui sozinho.</div><div class="jr-actions"><button class="jr-lever sm" data-jr="ws" data-w="planilha">'+ic('table',14)+'Abrir a planilha</button></div>'};
    return {kind:'',title:r?'Editar registro':'Novo registro',html:regForm(r,o.pre)}; }
  if(t==='dia'){
    var l=S.registros.filter(function(x){return x.data===o.d&&(!UI.sis||x.sistemaId===UI.sis)&&(!UI.tag||x.tags.indexOf(UI.tag)>-1);}).sort(sortAsc);
    return {kind:'',title:esc(longD(o.d)),html:planLinha(o.d)+'<button class="jr-btn" data-jr="ov" data-t="reg" data-d="'+o.d+'">'+ic('plus',13)+'Registro neste dia</button>'+(l.length?l.map(regCard).join(''):'<div class="jr-empty" style="margin-top:14px">Nada registrado neste dia.</div>')};
  }
  if(t==='nota'){ var n=o.id?byId(S.notas,o.id):null; if(!n) return {kind:'',title:'Anotação',html:'<div class="jr-empty">Anotação não encontrada.</div>'}; return {kind:'',title:'Anotação',html:notaEd(n)}; }
  if(t==='apr'){ var a=o.id?byId(S.aprendizados,o.id):null; return {kind:'',title:a?'Editar aprendizado':'Novo aprendizado',html:aprForm(a,o.pre)}; }
  if(t==='ideia'){ var i=o.id?byId(S.ideias,o.id):null; return {kind:'',title:i?'Editar ideia':'Nova ideia',html:ideiaForm(i)}; }
  if(t==='sis'){ var s=o.id?byId(S.sistemas,o.id):null; return {kind:'',title:s?'Editar sistema':'Novo sistema',html:sisForm(s)}; }
  return null;
}
function drawOv(){
  var host=$('jr-ov'); if(!host) return;
  var b=ovBox();
  if(!b){host.hidden=true;host.innerHTML='';return;}
  var oldB=host.querySelector('.jr-box-b'), key=UI.ov?JSON.stringify([UI.ov.t,UI.ov.m||'',UI.ov.id||'']):'', st0=(oldB&&host.getAttribute('data-k')===key)?oldB.scrollTop:0;
  host.setAttribute('data-k',key);
  host.hidden=false;
  host.innerHTML='<div class="jr-bd" data-jr="ov-close"></div><div class="jr-box '+b.kind+'" role="dialog" aria-modal="true" aria-label="'+esc(String(b.title).replace(/<[^>]*>/g,''))+'" tabindex="-1">'
   +(b.bare?'':'<div class="jr-box-h">'+(UI.stack.length?'<button class="jr-ib" data-jr="ov-back" aria-label="Voltar">'+ic('back')+'</button>':'')+'<span class="jr-box-t">'+b.title+'</span><button class="jr-ib" data-jr="ov-close" aria-label="Fechar">'+ic('x')+'</button></div>')
   +'<div class="'+(b.bare?'':'jr-box-b')+'">'+b.html+'</div></div>';
  var nb=host.querySelector('.jr-box-b'); if(nb&&st0) nb.scrollTop=st0;
  if(UI.ov.t==='foco'&&UI.ov.m==='registros') fillRegList();
  var f=host.querySelector('#jr-palin')||host.querySelector('input:not([type=radio]):not([type=file]),textarea');
  if(f&&UI.ov.t!=='foco'){ f.focus(); if(UI.ov.t==='busca') palSel(); } else { var bx=host.querySelector('.jr-box'); if(bx) bx.focus(); }
}
function drawMain(){var v=$('jr-view'); if(v){ v.innerHTML=vMain(); posMain(); }}
function draw(){drawMain();drawOv();}
function newNota(){var n={id:uid(),titulo:'',texto:'',fixada:false,sistemaId:UI.sis||'',atualizado:Date.now()};S.notas.push(n);save();return n.id;}
function cleanNotas(){
  var keep=UI.ov&&UI.ov.t==='nota'?UI.ov.id:'', before=S.notas.length;
  S.notas=S.notas.filter(function(n){return n.id===keep||n.id===UI.notaSel||n.titulo.trim()||n.texto.trim();});
  if(S.notas.length!==before) save();
}
function ovOpen(o,push){
  if(o.t==='nota'&&!o.id) o.id=newNota();
  if(push&&UI.ov&&UI.ov.t!=='busca') UI.stack.push(UI.ov); else UI.stack=[];
  UI.ov=o; if(o.t==='busca'){UI.pal='';UI.pi=0;}
  drawOv();
}
function ovClose(){UI.ov=null;UI.stack=[];cleanNotas();drawOv();drawMain();}
function ovBack(){UI.ov=UI.stack.length?UI.stack.pop():null; cleanNotas(); drawOv(); drawMain();}
function done(){ draw0(); }
function draw0(){ if(UI.stack.length) UI.ov=UI.stack.pop(); else UI.ov=null; cleanNotas(); draw(); }

/* ---------- ações ---------- */
function readRegForm(){
  var d=$('jr-f-data').value; if(!isDate(d)){toast('Informe uma data válida.');return null;}
  var resEl=document.querySelector('input[name="jr-f-res"]:checked'), res=resEl?resEl.value:'neutro';
  var raw=$('jr-f-val').value.trim(), v=null;
  if(raw){v=parseNum(raw); if(v===null){toast('Valor inválido. Use números, ex.: 150,00');return null;}
    if(res==='acerto')v=Math.abs(v); else if(res==='erro')v=-Math.abs(v);}
  var sid=$('jr-f-sis').value, tit=$('jr-f-tit').value.trim()||(sid?sisName(sid):'Sem título');
  return {data:d,sistemaId:sid,titulo:tit,resultado:res,valor:v,nota:$('jr-f-nota').value.trim(),aprendizado:$('jr-f-apr').value.trim(),
    tags:$('jr-f-tags').value.split(',').map(function(t){return t.trim().replace(/^#/,'');}).filter(Boolean).slice(0,20)};
}
function csvEsc(s){s=String(s==null?'':s).replace(/"/g,'""');return '"'+s+'"';}
function download(name,mime,text){
  try{var b=new Blob([text],{type:mime}),a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=name;document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove();},500);return true;}
  catch(e){toast('Não foi possível gerar o arquivo neste navegador.');return false;}
}
function stamp(){var d=new Date();return d.getFullYear()+pad(d.getMonth()+1)+pad(d.getDate());}
function assign(dst,src){for(var k in src) dst[k]=src[k];}
function addIdea(texto,sid){
  texto=(texto||'').trim(); if(!texto) return false;
  S.ideias.push({id:uid(),texto:texto,sistemaId:sid||'',status:'nova',data:today()}); save(); return true;
}

function onClick(e){
  var b=e.target.closest('[data-jr]'); if(!b||!b.closest('#jr-root')) return;
  var a=b.getAttribute('data-jr'), id=b.getAttribute('data-id'), i, x;
  if(maqClick(a,b)) return;
  if(window.JR.despachar('clique',a,b)) return;
  switch(a){
  case 'ov':
    var t=b.getAttribute('data-t'), o={t:t,id:id||'',d:b.getAttribute('data-d')||'',pre:null};
    if(t==='reg') o.pre={data:b.getAttribute('data-d')||'',sistemaId:b.getAttribute('data-s')||''};
    if(t==='apr') o.pre={sistemaId:b.getAttribute('data-s')||''};
    ovOpen(o,true); break;
  case 'foco': ovOpen({t:'foco',m:b.getAttribute('data-m')},true); break;
  case 'ov-close': ovClose(); break;
  case 'ov-back': ovBack(); break;
  case 'sel-sis': UI.sis=id||''; UI.tag=''; saveUI(); ovClose(); drawMain(); break;
  case 'sel-tag': UI.tag=b.getAttribute('data-tag')||''; ovClose(); drawMain(); break;
  case 'cal-prev': UI.calM--; if(UI.calM<0){UI.calM=11;UI.calY--;} draw(); break;
  case 'cal-next': UI.calM++; if(UI.calM>11){UI.calM=0;UI.calY++;} draw(); break;
  case 'cal-today': var n=new Date(); UI.calY=n.getFullYear(); UI.calM=n.getMonth(); draw(); break;
  case 'reg-more': UI.rLimit+=50; fillRegList(); break;
  case 'reg-save':
    var ro=readRegForm(); if(!ro) break;
    if(UI.ov&&UI.ov.id){ x=byId(S.registros,UI.ov.id); if(x) assign(x,ro); }
    else { ro.id=uid(); ro.criado=Date.now(); S.registros.push(ro); }
    if(save()) toast('Registro salvo.');
    draw0(); break;
  case 'reg-del': if(!twice(b)) break; S.registros=S.registros.filter(function(r){return r.id!==id;}); save(); toast('Registro excluído.'); draw0(); break;
  case 'ws': UI.ws=b.getAttribute('data-w'); saveUI(); ovClose(); window.scrollTo&&$('jr-root')&&$('jr-root').scrollIntoView({block:'start'}); break;
  case 'nota-sel': UI.notaSel=id; drawMain(); break;
  case 'nota-novo': UI.notaSel=newNota(); drawMain(); var nt0=$('jr-nt-t'); if(nt0) nt0.focus(); break;
  case 'nota-pin': x=byId(S.notas,curNotaId()); if(x){x.fixada=!x.fixada;x.atualizado=Date.now();save();drawOv();drawMain();} break;
  case 'nota-del': if(!twice(b)) break; S.notas=S.notas.filter(function(nn){return nn.id!==id;}); if(UI.notaSel===id) UI.notaSel=''; save(); toast('Anotação excluída.'); if(UI.ov&&UI.ov.t==='nota') draw0(); else draw(); break;
  case 'apr-save':
    var tx=$('jr-a-txt').value.trim(), dd=$('jr-a-data').value; if(!tx){toast('Escreva o aprendizado.');break;} if(!isDate(dd)){toast('Informe uma data válida.');break;}
    var ao={tipo:$('jr-a-tipo').value,sistemaId:$('jr-a-sis').value,data:dd,texto:tx};
    if(UI.ov&&UI.ov.id){x=byId(S.aprendizados,UI.ov.id); if(x)assign(x,ao);} else {ao.id=uid();S.aprendizados.push(ao);}
    save(); toast('Aprendizado salvo.'); draw0(); break;
  case 'apr-del': if(!twice(b)) break; S.aprendizados=S.aprendizados.filter(function(y){return y.id!==id;}); save(); draw0(); break;
  case 'ideia-add': var qi=$('jr-qi'); if(qi&&addIdea(qi.value,UI.sis)){toast('Ideia capturada.');drawMain();var q2=$('jr-qi');if(q2)q2.focus();} break;
  case 'ideia-save':
    var it=$('jr-i-txt').value.trim(); if(!it){toast('Escreva a ideia.');break;}
    var io={texto:it,sistemaId:$('jr-i-sis').value,status:$('jr-i-st').value};
    if(UI.ov&&UI.ov.id){x=byId(S.ideias,UI.ov.id); if(x)assign(x,io);} else {io.id=uid();io.data=today();S.ideias.push(io);}
    save(); toast('Ideia salva.'); draw0(); break;
  case 'ideia-del': if(!twice(b)) break; S.ideias=S.ideias.filter(function(y){return y.id!==id;}); save(); draw0(); break;
  case 'ideia-cycle': x=byId(S.ideias,id); if(x){x.status=ST[(ST.indexOf(x.status)+1)%ST.length];save();drawMain();drawOv();} break;
  case 'ideia-move': x=byId(S.ideias,id); if(x){var k=ST.indexOf(x.status)+(+b.getAttribute('data-dir')); if(k>=0&&k<ST.length){x.status=ST[k];save();drawMain();drawOv();}} break;
  case 'ideia-reg': x=byId(S.ideias,id); if(x) ovOpen({t:'reg',id:'',d:'',pre:{titulo:x.texto.slice(0,200),sistemaId:x.sistemaId}},true); break;
  case 'sis-save':
    var nome=$('jr-s-nome').value.trim(); if(!nome){toast('Dê um nome ao sistema.');break;}
    var corEl=document.querySelector('input[name="jr-s-cor"]:checked');
    var so={nome:nome,area:$('jr-s-area').value.trim(),portal:$('jr-s-portal').value,cor:corEl?corEl.value:COLORS[0],descricao:$('jr-s-desc').value.trim(),regras:$('jr-s-reg').value.trim(),estudo:$('jr-s-est').value.trim(),ativo:$('jr-s-ativo').checked};
    if(UI.ov&&UI.ov.id){x=byId(S.sistemas,UI.ov.id); if(x)assign(x,so);} else {so.id=uid();S.sistemas.push(so);}
    save(); toast('Sistema salvo.'); draw0(); break;
  case 'sis-del':
    if(!twice(b)) break;
    S.sistemas=S.sistemas.filter(function(y){return y.id!==id;});
    [S.registros,S.aprendizados,S.notas,S.ideias].forEach(function(arr){arr.forEach(function(y){if(y.sistemaId===id)y.sistemaId='';});});
    if(UI.sis===id){UI.sis='';saveUI();}
    save(); toast('Sistema excluído (o conteúdo foi mantido).'); UI.stack=[]; UI.ov=null; draw(); break;
  case 'sis-seed':
    SEEDS.forEach(function(s){ S.sistemas.push({id:uid(),nome:s.nome,area:s.area,portal:s.portal,cor:s.cor,descricao:'',regras:'',estudo:'',ativo:true}); });
    save(); toast('Base inicial carregada. Edite como quiser.'); draw(); break;
  case 'sis-open':
    UI.ov=null; if(typeof openPortalPage==='function') openPortalPage(b.getAttribute('data-p')); break;
  case 'bk-export':
    S.cfg.ultimoBackup=new Date().toISOString(); save();
    if(download('central-estrategia-backup-'+stamp()+'.json','application/json',JSON.stringify({app:'diario-estrategia',v:1,exportadoEm:S.cfg.ultimoBackup,dados:S},null,2))) toast('Backup baixado.');
    draw(); break;
  case 'bk-csv':
    var rows=[['Data','Sistema','Titulo','Resultado','Valor','Tags','Nota','Aprendizado']];
    S.registros.slice().sort(sortAsc).forEach(function(r){rows.push([r.data,sisName(r.sistemaId),r.titulo,r.resultado,r.valor==null?'':String(r.valor).replace('.',','),r.tags.join(' '),r.nota,r.aprendizado]);});
    if(download('central-estrategia-registros-'+stamp()+'.csv','text/csv;charset=utf-8','\ufeff'+rows.map(function(r){return r.map(csvEsc).join(';');}).join('\r\n'))) toast('CSV baixado.');
    break;
  case 'bk-merge':
    ['sistemas','registros','notas','aprendizados','ideias'].forEach(function(k){var have={};S[k].forEach(function(y){have[y.id]=1;});UI.imp[k].forEach(function(y){if(!have[y.id])S[k].push(y);});});
    Object.keys(UI.imp.folhas).forEach(function(d){ if(!S.folhas[d]) S.folhas[d]=UI.imp.folhas[d]; });
    Object.keys(UI.imp.planos).forEach(function(k){ if(!S.planos[k]) S.planos[k]=UI.imp.planos[k]; });
    (window.JR.plugins||[]).forEach(function(p){ if(typeof p.mesclar==='function'&&UI.imp.ext&&UI.imp.ext[p.id]){ try{ p.mesclar(S.ext[p.id],UI.imp.ext[p.id],window.JR.api); }catch(e){} } });
    save(); UI.imp=null; toast('Dados mesclados.'); draw(); break;
  case 'bk-replace': var u=S.cfg.unidade; S=UI.imp; if(!S.cfg.unidade)S.cfg.unidade=u; save(); UI.imp=null; UI.sis=''; saveUI(); toast('Dados substituídos.'); draw(); break;
  case 'bk-cancel': UI.imp=null; drawOv(); break;
  case 'bk-unit': S.cfg.unidade=($('jr-unit').value||'').trim().slice(0,6); save(); toast('Unidade salva.'); draw(); break;
  case 'bk-wipe': if(!twice(b)) break; S=blank(); save(); UI.sis=''; UI.tag=''; saveUI(); toast('Tudo apagado.'); draw(); break;
  }
}
function onInput(e){
  var t=e.target, f=t.getAttribute&&t.getAttribute('data-jr-in'), g=t.getAttribute&&t.getAttribute('data-jr-f');
  if(!t.closest||!t.closest('#jr-root')) return;
  if(f==='nota-t'||f==='nota-b'){
    var cur=byId(S.notas,curNotaId()); if(!cur)return;
    if(f==='nota-t')cur.titulo=t.value; else cur.texto=t.value;
    cur.atualizado=Date.now();
    var st=$('jr-nt-st'); if(st)st.textContent='Salvando…';
    clearTimeout(saveT); saveT=setTimeout(function(){ var ok=save(); var s2=$('jr-nt-st'); if(s2)s2.textContent=ok?'Salvo ✓':'Erro ao salvar'; if(UI.ov&&UI.ov.t==='nota') drawMain(); else refreshNotaLista(); },500);
    return;
  }
  if(maqInput(t,f,g)) return;
  if(window.JR.despachar('input',t,f,g)) return;
  if(f==='pal'){UI.pal=t.value;UI.pi=0;var r=$('jr-palres');if(r){r.innerHTML=palResHTML();palSel();}return;}
  if(g==='rBusca'){UI.rBusca=t.value;UI.rLimit=50;fillRegList();}
  else if(g==='nBusca'){UI.nBusca=t.value;var gr=$('jr-ngrid');if(gr)gr.innerHTML=noteGridHTML();}
  else if(g==='apBusca'){UI.apBusca=t.value;var l=$('jr-aplist');if(l)l.innerHTML=apListHTML();}
}
function onChange(e){
  var t=e.target; if(!t.closest||!t.closest('#jr-root')) return;
  if(t.id==='jr-file'){
    var file=t.files&&t.files[0]; if(!file)return;
    if(file.size>20*1024*1024){toast('Arquivo grande demais.');return;}
    var rd=new FileReader();
    rd.onload=function(){ try{ var j=JSON.parse(rd.result); var n=norm((j&&j.dados)?j.dados:j);
        if(!n.sistemas.length&&!n.registros.length&&!n.notas.length&&!n.aprendizados.length&&!n.ideias.length&&!Object.keys(n.folhas).length&&!Object.keys(n.planos).length){toast('O arquivo não tem dados da central.');return;}
        UI.imp=n; drawOv(); }catch(err){toast('Arquivo inválido: não é um backup .json da central.');} };
    rd.onerror=function(){toast('Não foi possível ler o arquivo.');};
    rd.readAsText(file); return;
  }
  if(maqChange(t)) return;
  if(window.JR.despachar('mudar',t)) return;
  var g=t.getAttribute('data-jr-f'); if(!g) return;
  if(g==='nota-sis'){var n=byId(S.notas,curNotaId()); if(n){n.sistemaId=t.value;n.atualizado=Date.now();save();drawMain();}}
  else if(g==='rRes'){UI.rRes=t.value;UI.rLimit=50;fillRegList();}
  else if(g==='apTipo'){UI.apTipo=t.value;var l=$('jr-aplist');if(l)l.innerHTML=apListHTML();}
  else if(g==='periodo'){UI.periodo=t.value;saveUI();drawMain();}
}
function typing(el){return el&&(/^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName)||el.isContentEditable);}
function onKey(e){
  if(!$('jr-root')) return;
  var k=e.key;
  if((e.ctrlKey||e.metaKey)&&(k==='k'||k==='K')){ e.preventDefault(); if(UI.ov&&UI.ov.t==='busca') ovClose(); else ovOpen({t:'busca'},false); return; }
  if(k==='Escape'&&UI.ov){ e.preventDefault(); if(UI.stack.length&&UI.ov.t!=='busca') ovBack(); else ovClose(); return; }
  if(window.JR.despachar('tecla',e)) return;
  if(k==='Enter'&&e.target&&e.target.getAttribute&&e.target.getAttribute('data-jr-in')==='calc'){ e.preventDefault(); calcRun(); calcSync(); return; }
  if(UI.ov&&UI.ov.t==='busca'){
    var rs=document.querySelectorAll('#jr-palres .jr-res');
    if(k==='ArrowDown'){e.preventDefault();UI.pi=Math.min(UI.pi+1,rs.length-1);palSel();}
    else if(k==='ArrowUp'){e.preventDefault();UI.pi=Math.max(UI.pi-1,0);palSel();}
    else if(k==='Enter'){e.preventDefault();if(rs[UI.pi])rs[UI.pi].click();}
    return;
  }
  if(k==='Enter'&&e.target&&e.target.id==='jr-qi'){ e.preventDefault(); var b=document.querySelector('#jr-root [data-jr="ideia-add"]'); if(b)b.click(); return; }
  if(UI.ov||typing(e.target)||e.ctrlKey||e.metaKey||e.altKey) return;
  if(k==='/'){e.preventDefault();ovOpen({t:'busca'},false);return;}
  if(/^[1-9]$/.test(k)){ var wl=wsList(); if(wl[+k-1]){ e.preventDefault(); UI.ws=wl[+k-1].id; saveUI(); drawMain(); return; } }
  var map={r:'reg',n:'nota',a:'apr',i:'ideia'}, mf={c:'calculadora',f:'papel',p:'montador'};
  if(map[k]){e.preventDefault();ovOpen({t:map[k],id:'',d:'',pre:null},false);}
  else if(mf[k]){e.preventDefault();ovOpen({t:'foco',m:mf[k]},false);}
}

/* ---------- entrada ---------- */
window.JR.api={
  get S(){return S;}, UI:UI, MESES:MESES, MES3:MES3, DIAS:DIAS, DOW:DOW, COLORS:COLORS,
  esc:esc, ic:ic, nf:nf, money:money, sgn:sgn, short:short, cls:cls, pct:pct, pad:pad, uid:uid, today:today, dstr:dstr, parts:parts, fmtD:fmtD, longD:longD, isDate:isDate, parseNum:parseNum,
  toast:toast, twice:twice, save:save, draw:draw, drawMain:drawMain, drawOv:drawOv, ovOpen:ovOpen, ovClose:ovClose, ovBack:ovBack, saveUI:saveUI,
  regsCtx:regsCtx, stats:stats, sis:sis, sisName:sisName, sisOpts:sisOpts, byId:byId, sortAsc:sortAsc, sortDesc:sortDesc,
  led:led, kpi:kpi, copiar:copiar, download:download, csvEsc:csvEsc, stamp:stamp,
  planOf:planOf, planCalc:planCalc, mkNow:mkNow, mkDates:mkDates, mkOf:mkOf, dowOf:dowOf, realMes:realMes, realNet:realNet, papelHTML:papelHTML, calcHTML:calcHTML,
  ws:function(id){UI.ws=id;saveUI();drawMain();}
};
window.renderEstrategiaPage=function(){
  var host=$('portal-page-content'); if(!host) return;
  try{
    load(); loadUI(); maqReset(); UI.ov=null; UI.stack=[]; UI.imp=null; UI.rBusca=''; UI.rRes=''; UI.nBusca=''; UI.apBusca=''; UI.apTipo='';
    host.innerHTML='<div class="ppage-hero"><button class="ppage-back" onclick="showHome()">TODOS OS PORTAIS</button>'
     +'<div class="ppage-eyebrow">PORTAL · ESTRATÉGIA</div><h1 class="ppage-title">📓 <em>Central de Estratégia</em></h1>'
     +'<p class="ppage-lead">Um sistema único: registros, calendário, estatísticas, anotações, aprendizados e ideias conectados entre si e aos estudos do site.</p>'
     +'<div class="ppage-tags"><span class="ppage-tag">Ctrl K · buscar em tudo</span><span class="ppage-tag">R · N · A · I · C · F · P · atalhos</span></div></div>'
     +'<div id="jr-root"><div class="jr-wrap" id="jr-view"></div><div class="jr-ov" id="jr-ov" hidden></div><div class="jr-toast" id="jr-toast" role="status" aria-live="polite"></div></div>'
     +'<footer class="footer"><div class="footer-brand">Universo da Riqueza Digital</div><div class="footer-copy">CONHECIMENTO → HABILIDADE → VALOR → PATRIMÔNIO</div></footer>';
    if(!bound){ bound=true; document.addEventListener('click',onClick); document.addEventListener('input',onInput); document.addEventListener('change',onChange); document.addEventListener('keydown',onKey); }
    draw();
    window.scrollTo(0,0);
  }catch(err){
    if(window.console) console.warn('estrategia:',err);
    host.innerHTML='<div class="jr-wrap"><div class="jr-empty">Não foi possível abrir a Central de Estratégia. Seus dados não foram alterados.</div></div>';
  }
};
})();
