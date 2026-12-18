// js/sistemas-ferramentas.js — os sistemas que antes eram "ferramentas" de Opções binárias: Planilhas, Clockify e Bloco de estudos.
// TradingView e Notion saíram. Dados: 'sis:binarias:ferramentas:v1' (operações simuladas e horas) e 'sis:estudos:v1' (estudos).
(function(){
  var KEY='sis:binarias:ferramentas:v1', KE='sis:estudos:v1', sub='dia', filtroQ='', abertos={}, pode=true, aviso='', D, podeE=true, avisoE='', E;
  function ler(){pode=true; aviso=''; D={ops:[],horas:[],notas:[],ini:0};
    try{var t=localStorage.getItem(KEY); if(t){var x=JSON.parse(t); if(!Array.isArray(x.ops)||!Array.isArray(x.horas)||!Array.isArray(x.notas)) throw 0; Object.assign(D,x);}}catch(e){pode=false; aviso='Não consegui ler os dados salvos. Nada será gravado por cima deles.';}}
  function salvar(){if(!pode) return; try{localStorage.setItem(KEY,JSON.stringify(D)); aviso='';}catch(e){aviso='O navegador não gravou a última mudança. Baixe o backup.';}}
  function lerE(){podeE=true; avisoE=''; E={pastas:[],itens:[],migrado:false};
    try{var t=localStorage.getItem(KE); if(t){var x=JSON.parse(t); if(!x||typeof x!=='object'||(x.pastas!==undefined&&!Array.isArray(x.pastas))||(x.itens!==undefined&&!Array.isArray(x.itens))) throw 0; Object.assign(E,x);}}catch(e){podeE=false; avisoE='Não consegui ler os estudos salvos. Nada será gravado por cima deles.';}
    if(podeE) migrarE();}
  function salvarE(){if(!podeE) return false; try{localStorage.setItem(KE,JSON.stringify(E)); avisoE=''; return true;}catch(e){avisoE='O navegador está sem espaço: a última mudança não foi gravada. Baixe o backup e apague prints antigos.'; return false;}}
  function h(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return '&#'+c.charCodeAt(0)+';';});}
  function num(v){v=parseFloat(String(v).replace(',','.')); return isFinite(v)&&v>0?v:0;}
  function br(v){return v.toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2});}
  function dur(s){s=Math.max(0,Math.round(s)); return Math.floor(s/3600)+'h '+('0'+Math.floor(s/60)%60).slice(-2)+'min '+('0'+s%60).slice(-2)+'s';}
  function hms(s){s=Math.max(0,Math.round(s)); return Math.floor(s/3600)+':'+('0'+Math.floor(s/60)%60).slice(-2)+':'+('0'+s%60).slice(-2);}
  function lerDur(t){t=String(t).trim().replace(',','.'); if(!t) return 0; var p=t.split(':').map(Number); if(p.length>3||p.some(function(x){return !isFinite(x)||x<0;})) return 0; return p.length===1?Math.round(p[0]*60):p.length===2?p[0]*3600+p[1]*60:p[0]*3600+p[1]*60+p[2];}
  function hoje(){return new Date(Date.now()-new Date().getTimezoneOffset()*6e4).toISOString().slice(0,10);}
  function brd(d){return d?d.split('-').reverse().join('/'):'';}
  function brc(d){return d?d.slice(8)+'/'+d.slice(5,7)+'/'+d.slice(2,4):'';}
  function lucro(o){return o.res==='Ganho'?num(o.valor)*num(o.payout)/100:o.res==='Perda'?-num(o.valor):0;}
  function novoId(){return Date.now().toString(36)+Math.random().toString(36).slice(2,6);}
  function topo(t,p,link,rot){return '<div class="pl-topo"><div><h3>'+t+'</h3><p>'+p+'</p></div>'+(link?'<a class="ft-link" href="'+link+'" target="_blank" rel="noopener">'+rot+' ↗</a>':'')+'</div>';}
  function sel(c,v,o){return '<select data-c="'+c+'">'+o.map(function(x){return '<option'+(x===v?' selected':'')+'>'+x+'</option>';}).join('')+'</select>';}
  function cel(c,v,tipo){return '<td><input data-c="'+c+'" type="'+(tipo||'text')+'" value="'+h(v)+'"></td>';}
  function letras(n){var s='<tr class="letras"><th></th>'; for(var i=0;i<n;i++) s+='<th>'+String.fromCharCode(65+i)+'</th>'; return s+'<th></th></tr>';}
  function csvTxt(c){c=String(c==null?'':c); if(/^[=+\-@]/.test(c)) c="'"+c; return '"'+c.replace(/"/g,'""')+'"';}
  function baixar(nome,t,tipo){var a=document.createElement('a'); a.href=URL.createObjectURL(new Blob([t],{type:tipo})); a.download=nome; a.click();}
  function foto(f){return new Promise(function(ok){if(!f||!f.size) return ok(''); var u=URL.createObjectURL(f), i=new Image(); i.onload=function(){var k=Math.min(1,800/i.width), c=document.createElement('canvas'); c.width=i.width*k; c.height=i.height*k; c.getContext('2d').drawImage(i,0,0,c.width,c.height); URL.revokeObjectURL(u); ok(c.toDataURL('image/jpeg',.6));}; i.onerror=function(){ok('');}; i.src=u;});}
  function rodape(){return '<footer class="sx-rodape"><button data-bk>Baixar backup</button><label class="sx-imp">Restaurar backup<input type="file" accept=".json" data-rs></label></footer>';}
  function alerta(t){return t?'<div class="sx-alerta">'+h(t)+'</div>':'';}
  function confirmar(b){if(!b.dataset.c){b.dataset.c=1; b.textContent='Excluir?'; return false;} return true;}

  /* ── Planilhas › Operações simuladas e erros ── */
  function resumoSim(){var g=0,p=0,w=0,l=0; D.ops.forEach(function(o){var x=lucro(o); if(x>0){g+=x;w++;} if(x<0){p-=x;l++;}}); var c=function(r,v,k){return '<div class="'+k+'"><span>'+r+'</span><b>'+v+'</b></div>';};
    return c('Ganhos simulados','R$ '+br(g),'ganho')+c('Perdas simuladas','R$ '+br(p),'perda')+c('Acerto',w+l?br(100*w/(w+l))+'%':'—','');}
  function telaSim(){return topo('Operações simuladas','Registre cada operação de treino, o resultado e o erro cometido.')+'<div class="pl-mes"><button data-add>+ Nova linha</button><span></span></div><div class="pl-res">'+resumoSim()+'</div><div class="pl-rola" style="margin-top:14px"><table class="ft-tab"><thead><tr><th>Data</th><th>Ativo</th><th>Direção</th><th>Valor R$</th><th>Payout %</th><th>Resultado</th><th>Erro cometido</th><th></th></tr></thead><tbody>'
      +(D.ops.map(function(o){return '<tr data-id="'+h(o.id)+'" class="'+(o.res==='Ganho'?'ganho':o.res==='Perda'?'perda':'')+'">'+cel('data',o.data,'date')+cel('ativo',o.ativo)+'<td>'+sel('dir',o.dir,['CALL','PUT'])+'</td>'+cel('valor',o.valor)+cel('payout',o.payout)+'<td>'+sel('res',o.res,['—','Ganho','Perda','Empate'])+'</td>'+cel('erro',o.erro)+'<td><button data-del="ops" aria-label="Excluir linha">✕</button></td></tr>';}).join('')||'<tr><td colspan="8">Clique em “+ Nova linha” para começar.</td></tr>')+'</tbody></table></div>';}

  /* ── Clockify ── */
  function semIni(d){var x=new Date(d+'T12:00'); x.setDate(x.getDate()-(x.getDay()+6)%7); return x.toISOString().slice(0,10);}
  function resHoras(){var hj=hoje(), sm=semIni(hj), mes=hj.slice(0,7), t=0,d=0,w=0,m=0,dias={};
    D.horas.forEach(function(x){t+=x.seg; if(x.data===hj) d+=x.seg; if(x.data>=sm) w+=x.seg; if(x.data.slice(0,7)===mes) m+=x.seg; dias[x.data]=1;});
    var nd=Object.keys(dias).length, c=function(r,v){return '<div><span>'+r+'</span><b>'+v+'</b></div>';};
    return c('Hoje',dur(d))+c('Esta semana',dur(w))+c('Este mês',dur(m))+c('Total',dur(t))+c('Sessões',D.horas.length)+c('Média por dia estudado',nd?dur(t/nd):'—');}
  function porAssunto(){var m={}, t=0; D.horas.forEach(function(x){var k=String(x.assunto||'Estudo').trim().toLowerCase(); m[k]=m[k]||{n:String(x.assunto||'Estudo').trim(),q:0,s:0}; m[k].q++; m[k].s+=x.seg; t+=x.seg;});
    var l=Object.keys(m).map(function(k){return m[k];}).sort(function(a,b){return b.s-a.s;}); if(!l.length) return '';
    return '<section class="sx-bloco"><h4>Por assunto</h4><div class="sx-rola"><table><tr><th>Assunto</th><th>Sessões</th><th>Tempo</th><th>% do total</th></tr>'+l.map(function(x){return '<tr><td>'+h(x.n)+'</td><td>'+x.q+'</td><td>'+dur(x.s)+'</td><td>'+(t?br(100*x.s/t):'0,00')+'%</td></tr>';}).join('')+'</table></div></section>';}
  var DSEM=['Domingo','Segunda','Terça','Quarta','Quinta','Sexta','Sábado'];
  function dsem(d){return d?DSEM[new Date(d+'T12:00').getDay()]:'';}
  function linhaHora(x,i){return '<tr data-id="'+h(x.id)+'"><th>'+(i+1)+'</th>'+cel('data',x.data,'date')+cel('assunto',x.assunto)+'<td><input data-c="dur" inputmode="text" value="'+hms(x.seg)+'" aria-label="Duração (horas:minutos:segundos)"></td><td class="dsem">'+dsem(x.data)+'</td><td><button data-del="horas" aria-label="Excluir linha">✕</button></td></tr>';}
  function totHoras(){return D.horas.reduce(function(s,x){return s+x.seg;},0);}
  function telaHoras(){
    return topo('Clockify · horas de estudo','Ligue o cronômetro ao começar e pare ao terminar: cada sessão vira uma linha da planilha. Também dá para digitar uma sessão à mão.','https://app.clockify.me/','Abrir o Clockify')
      +'<div class="ft-crono"><b id="ft-t">'+dur(D.ini?(Date.now()-D.ini)/1000:0)+'</b><input id="ft-assunto" placeholder="O que vai estudar" value="'+h(D.assunto)+'"><button data-crono class="'+(D.ini?'parar':'ir')+'">'+(D.ini?'■ Parar e guardar':'▶ Começar')+'</button></div>'
      +'<div class="pl-res" id="fx-res">'+resHoras()+'</div><div class="pl-mes"><button data-add>+ Nova linha</button><button data-csv>Baixar para Excel</button><span></span></div>'
      +'<div class="pl-rola"><table class="fx-tab"><thead>'+letras(4)+'<tr><th>#</th><th>Data</th><th>Assunto</th><th>Duração (h:mm:ss)</th><th>Dia</th><th></th></tr></thead><tbody>'
      +(D.horas.map(linhaHora).join('')||'<tr><td colspan="6">Nenhuma sessão ainda. Clique em “▶ Começar” ou em “+ Nova linha”.</td></tr>')+'</tbody><tfoot><tr><th></th><th colspan="2">TOTAL</th><td id="fx-tot">'+hms(totHoras())+'</td><td colspan="2"></td></tr></tfoot></table></div><div id="fx-por">'+porAssunto()+'</div>';}

  /* ── Bloco de estudos: pastas por assunto ── */
  var SUGESTOES=['Barra de preços','Timing','Análise técnica','Padrões de barra','LTA e LTB','Suporte e resistência','Fibonacci'], SITS=['Em análise','Confirmado','Descartado'], pastaAb=null, urls=[];
  function difDias(a,b){return Math.round((new Date(a+'T12:00')-new Date(b+'T12:00'))/864e5);}
  function pl(n,u,m){return n+' '+(n===1?u:m);}
  function pastaPorId(id){return E.pastas.find(function(p){return p.id===id;});}
  function contar(p){var i=0,v=0; p.estudos.forEach(function(x){i+=(x.img||[]).length; v+=(x.videos||[]).length;}); return {e:p.estudos.length,i:i,v:v};}
  function reverP(p){return p.estudos.length>0&&(!p.rev||difDias(hoje(),p.rev)>=7);}
  function migrarE(){var mud=false;
    if(!Array.isArray(E.pastas)){E.pastas=[]; mud=true;}
    if(Array.isArray(E.itens)&&E.itens.length){
      E.itens.forEach(function(x){var nome=String(x.tema||'').trim()||'Estudos anteriores', p=E.pastas.find(function(q){return q.nome===nome;});
        if(!p){p={id:novoId(),nome:nome,resumo:'',rev:'',estudos:[]}; E.pastas.push(p);}
        p.estudos.push({id:x.id,data:x.data,titulo:x.titulo,ocorrido:x.ocorrido,reconhecer:x.reconhecer,conclusao:x.conclusao,vistas:x.vistas||0,sit:x.sit||'Em análise',img:x.img||[],videos:[]});
        if(x.rev&&(!p.rev||x.rev>p.rev)) p.rev=x.rev;});
      E.itens=[]; mud=true;}
    if(mud) salvarE();}
  /* imagens e vídeos do computador ficam no IndexedDB (cabem muito mais que o localStorage) */
  function bd(){return new Promise(function(ok,no){if(!window.indexedDB) return no(new Error('sem IndexedDB')); var r=indexedDB.open('sis-estudos-midia',1); r.onupgradeneeded=function(){r.result.createObjectStore('m');}; r.onsuccess=function(){ok(r.result);}; r.onerror=function(){no(r.error);};});}
  function mPut(id,blob){return bd().then(function(db){return new Promise(function(ok,no){var t=db.transaction('m','readwrite'); t.objectStore('m').put(blob,id); t.oncomplete=function(){ok();}; t.onerror=function(){no(t.error);};});});}
  function mGet(id){return bd().then(function(db){return new Promise(function(ok,no){var q=db.transaction('m').objectStore('m').get(id); q.onsuccess=function(){ok(q.result);}; q.onerror=function(){no(q.error);};});});}
  function mDel(id){return bd().then(function(db){return new Promise(function(ok){var t=db.transaction('m','readwrite'); t.objectStore('m').delete(id); t.oncomplete=function(){ok();}; t.onerror=function(){ok();};});}).catch(function(){});}
  function fotoBlob(f){return new Promise(function(ok){var u=URL.createObjectURL(f), i=new Image(); i.onload=function(){var k=Math.min(1,1800/Math.max(i.width,i.height)), c=document.createElement('canvas'); c.width=Math.round(i.width*k); c.height=Math.round(i.height*k); c.getContext('2d').drawImage(i,0,0,c.width,c.height); URL.revokeObjectURL(u); c.toBlob(function(b){ok(b);},'image/jpeg',.85);}; i.onerror=function(){URL.revokeObjectURL(u); ok(null);}; i.src=u;});}
  function ytId(u){var m=String(u).match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/|live\/))([\w-]{11})/); return m?m[1]:'';}
  function apagarMidia(x){(x.img||[]).forEach(function(s){if(!/^data:/.test(s)) mDel(s);}); (x.videos||[]).forEach(function(v){if(v.mid) mDel(v.mid);});}
  function area(c,r,v,ph){return '<label><span>'+r+'</span><textarea data-c="'+c+'" rows="4" placeholder="'+ph+'">'+h(v)+'</textarea></label>';}
  function kpi(r,v,k){return '<div class="'+(k||'')+'"><span>'+r+'</span><b>'+v+'</b></div>';}
  function resPastas(){var n=0,i=0,v=0,r=0; E.pastas.forEach(function(p){var c=contar(p); n+=c.e; i+=c.i; v+=c.v; if(reverP(p)) r++;});
    return kpi('Pastas',E.pastas.length)+kpi('Estudos',n)+kpi('Imagens',i)+kpi('Vídeos',v)+kpi('Pastas para rever',r,r?'perda':'');}
  function cartoesPastas(){var q=filtroQ.toLowerCase(), l=E.pastas.filter(function(p){return !q||(p.nome+' '+p.resumo+' '+p.estudos.map(function(x){return [x.titulo,x.ocorrido,x.reconhecer,x.conclusao].join(' ');}).join(' ')).toLowerCase().indexOf(q)>-1;});
    if(!l.length) return '<div class="sx-vazio">'+(E.pastas.length?'Nenhuma pasta com esse texto.':'Nenhuma pasta ainda. Crie a primeira acima ou use “Criar pastas sugeridas”.')+'</div>';
    return l.map(function(p){var c=contar(p); return '<button class="es-pasta'+(reverP(p)?' rever':'')+'" data-abrir="'+h(p.id)+'"><i>📁</i><b>'+h(p.nome)+'</b><span>'+pl(c.e,'estudo','estudos')+' · '+pl(c.i,'imagem','imagens')+' · '+pl(c.v,'vídeo','vídeos')+'</span><small>'+(p.rev?'Revisada em '+brc(p.rev):'Nunca revisada')+'</small></button>';}).join('');}
  function telaPastas(){
    var falta=SUGESTOES.filter(function(s){return !E.pastas.some(function(p){return p.nome===s;});});
    var vel=D.notas.length&&!E.migrado?'<div class="sx-alerta es-aviso">Você tem '+D.notas.length+' anotação(ões) do antigo bloco do Notion. <button data-notas>Trazer para uma pasta</button></div>':'';
    return alerta(avisoE)+vel+topo('Bloco de estudos','Uma pasta para cada assunto. Abra a pasta para ver tudo do estudo: textos, imagens e vídeos.')
      +'<div class="pl-res" id="es-res">'+resPastas()+'</div>'
      +'<form class="es-nova" data-nova><input name="nome" placeholder="Nome da nova pasta (ex.: Fibonacci)" required maxlength="80"><button class="sx-ok">+ Nova pasta</button>'+(falta.length?'<button type="button" data-sug>Criar pastas sugeridas ('+falta.length+')</button>':'')+'<span></span><input id="es-q" type="search" placeholder="Buscar nas pastas" value="'+h(filtroQ)+'" aria-label="Buscar nas pastas"></form>'
      +'<div class="es-pastas" id="es-pastas">'+cartoesPastas()+'</div>'
      +'<div class="pl-mes"><button data-csv>Baixar tudo para Excel</button></div>';}
  function midiaImg(s,k){return '<figure><img '+(/^data:/.test(s)?'src="'+h(s)+'"':'data-mid="'+h(s)+'"')+' alt="Imagem do estudo" data-zoom><button data-delimg="'+k+'" aria-label="Remover imagem">✕</button></figure>';}
  function midiaVid(v){var y=v.t==='link'?ytId(v.url):'';
    return '<div class="es-vid" data-v="'+h(v.id)+'"><div class="es-vid-t"><b>'+h(v.titulo||v.nome||'Vídeo')+'</b><span>'+(v.t==='arq'?'arquivo do computador':h(v.url))+'</span><span class="es-vid-b">'
      +(y?'<button data-play="'+y+'">▶ Assistir aqui</button>':'')+(v.t==='link'?'<a class="ft-link" href="'+h(v.url)+'" target="_blank" rel="noopener noreferrer">Abrir ↗</a>':'')+'<button data-delvid="'+h(v.id)+'" aria-label="Remover vídeo">✕</button></span></div>'
      +(v.t==='arq'?'<video controls preload="metadata" data-mid="'+h(v.mid)+'"></video>':'<div class="es-player"></div>')+'</div>';}
  function cartao(x){var ab=!!abertos[x.id], ni=(x.img||[]).length, nv=(x.videos||[]).length;
    var topo='<header><button data-det aria-expanded="'+ab+'" aria-label="'+(ab?'Fechar estudo':'Abrir estudo')+'">'+(ab?'▴':'▾')+'</button><input data-c="titulo" value="'+h(x.titulo)+'" placeholder="Título do estudo" aria-label="Título do estudo"><select data-c="sit" aria-label="Situação">'+SITS.map(function(s){return '<option'+(s===x.sit?' selected':'')+'>'+s+'</option>';}).join('')+'</select>'
      +'<span class="es-vis" title="Quantas vezes você viu isto no gráfico"><button data-m="-1" aria-label="Menos uma vez">−</button><b>'+(+x.vistas||0)+'</b><button data-m="1" aria-label="Mais uma vez">+</button></span><button data-del="est" aria-label="Excluir estudo">✕</button></header>';
    if(!ab) return '<article class="es-est" data-id="'+h(x.id)+'">'+topo+'<p class="es-res">'+(h(String(x.ocorrido||x.conclusao||'').slice(0,160))||'Sem texto ainda.')+' <small>🖼 '+ni+' · 🎬 '+nv+' · visto '+(+x.vistas||0)+'×</small></p></article>';
    return '<article class="es-est aberto" data-id="'+h(x.id)+'">'+topo+'<div class="es-corpo"><div class="es-grade">'+area('ocorrido','O que é / o que acontece',x.ocorrido,'Descreva o conceito ou a situação')+area('reconhecer','Como reconhecer no gráfico',x.reconhecer,'O que aparece antes, durante e depois')+area('conclusao','Conclusão e o que fazer',x.conclusao,'O que este estudo ensina')+'</div>'
      +'<div class="es-imgs"><span>Imagens</span><div>'+(x.img||[]).map(midiaImg).join('')+'</div><label class="sx-imp">+ Adicionar imagens<input type="file" accept="image/*" multiple data-img></label></div>'
      +'<div class="es-vids"><span>Vídeos</span>'+(x.videos||[]).map(midiaVid).join('')+'<form class="es-addvid" data-addvid><input name="url" type="url" placeholder="Cole o link do vídeo (YouTube etc.)" required><input name="titulo" placeholder="Título (opcional)" maxlength="80"><button>+ Link</button><label class="sx-imp">+ Vídeo do computador<input type="file" accept="video/*" data-vid></label></form></div></div></article>';}
  function telaPasta(p){var c=contar(p), ok=p.estudos.filter(function(x){return x.sit==='Confirmado';}).length;
    return alerta(avisoE)+'<div class="es-cab"><button data-voltar>← Todas as pastas</button><span class="es-rv'+(reverP(p)?' rever':'')+'">'+(p.rev?'Revisada em '+brc(p.rev):'Nunca revisada')+'</span><button data-prev>Revisei hoje</button><button data-delp>Excluir pasta</button></div>'
      +'<div class="es-titulo"><i>📁</i><input data-p="nome" value="'+h(p.nome)+'" aria-label="Nome da pasta" maxlength="80"></div>'
      +'<label class="es-resumo"><span>Resumo da pasta: o essencial deste assunto</span><textarea data-p="resumo" rows="3" placeholder="Escreva aqui as regras e ideias principais desta pasta">'+h(p.resumo)+'</textarea></label>'
      +'<div class="pl-res">'+kpi('Estudos',c.e)+kpi('Confirmados',ok,ok?'ganho':'')+kpi('Imagens',c.i)+kpi('Vídeos',c.v)+kpi('Vezes observado',p.estudos.reduce(function(s,x){return s+(+x.vistas||0);},0))+'</div>'
      +'<div class="pl-mes"><button data-novo>+ Novo estudo</button></div><div class="es-lista">'+(p.estudos.map(cartao).join('')||'<div class="sx-vazio">Pasta vazia. Clique em “+ Novo estudo” e comece a guardar o que aprendeu.</div>')+'</div>';}

  /* ── montagem de cada sistema ── */
  function restaurar(f,ver){f.text().then(function(t){try{var x=JSON.parse(t); if(!Array.isArray(x.ops)||!Array.isArray(x.horas)||!Array.isArray(x.notas)) throw 0; ['ops','horas','notas'].forEach(function(k){x[k].forEach(function(i){if(i&&/^[a-z0-9]+$/.test(i.id)&&(k!=='horas'||(typeof i.data==='string'&&isFinite(i.seg)))&&!D[k].some(function(y){return y.id===i.id;})) D[k].push(i);});}); salvar();}catch(err){aviso='Esse arquivo não é um backup destas ferramentas.';} ver();});}
  function montarSim(root){
    function ver(){root.innerHTML=alerta(aviso)+telaSim()+rodape();}
    root.addEventListener('change',function(ev){var e=ev.target;
      if(e.hasAttribute('data-rs')){if(e.files[0]) restaurar(e.files[0],ver); return;}
      if(!e.dataset.c) return; var tr=e.closest('tr'), o=D.ops.find(function(x){return x.id===tr.dataset.id;}); o[e.dataset.c]=e.value; salvar(); tr.className=o.res==='Ganho'?'ganho':o.res==='Perda'?'perda':''; root.querySelector('.pl-res').innerHTML=resumoSim();});
    root.addEventListener('click',function(ev){var b=ev.target.closest('button'); if(!b) return; var d=b.dataset;
      if(b.hasAttribute('data-bk')){baixar('ferramentas-binarias-backup.json',JSON.stringify(D),'application/json'); return;}
      if(b.hasAttribute('data-add')) D.ops.push({id:novoId(),data:hoje(),ativo:'EUR/USD',dir:'CALL',valor:'10',payout:'80',res:'—',erro:''});
      else if(d.del){if(!confirmar(b)) return; var id=b.closest('[data-id]').dataset.id; D.ops=D.ops.filter(function(x){return x.id!==id;});}
      else return;
      salvar(); ver();});
    ver();
  }
  function montarHoras(root){
    function ver(){root.innerHTML=alerta(aviso)+telaHoras()+rodape();}
    function recalc(){root.querySelector('#fx-res').innerHTML=resHoras(); root.querySelector('#fx-tot').textContent=hms(totHoras()); root.querySelector('#fx-por').innerHTML=porAssunto();}
    var rel=setInterval(function(){if(!root.isConnected) return clearInterval(rel); var t=root.querySelector('#ft-t'); if(t&&D.ini) t.textContent=dur((Date.now()-D.ini)/1000);},1000);
    root.addEventListener('change',function(ev){var e=ev.target;
      if(e.hasAttribute('data-rs')){if(e.files[0]) restaurar(e.files[0],ver); return;}
      if(e.id==='ft-assunto'){D.assunto=e.value; salvar(); return;}
      var tr=e.closest('tr[data-id]'); if(!tr||!e.dataset.c) return; var x=D.horas.find(function(y){return y.id===tr.dataset.id;}); if(!x) return;
      if(e.dataset.c==='dur'){var s=lerDur(e.value); if(s>0) x.seg=s; e.value=hms(x.seg);}
      else if(e.dataset.c==='data'){if(!e.value){e.value=x.data; return;} x.data=e.value; tr.querySelector('.dsem').textContent=dsem(x.data);}
      else x.assunto=e.value;
      salvar(); recalc();});
    root.addEventListener('click',function(ev){var b=ev.target.closest('button'); if(!b) return; var d=b.dataset;
      if(b.hasAttribute('data-bk')){baixar('ferramentas-binarias-backup.json',JSON.stringify(D),'application/json'); return;}
      if(b.hasAttribute('data-csv')){var l=[['Data','Assunto','Duração','Segundos','Dia']].concat(D.horas.map(function(x){return [brd(x.data),x.assunto,hms(x.seg),Math.round(x.seg),dsem(x.data)];})); baixar('clockify-horas-de-estudo.csv','\ufeff'+l.map(function(r){return r.map(csvTxt).join(';');}).join('\r\n'),'text/csv;charset=utf-8'); return;}
      if(b.hasAttribute('data-crono')){ if(D.ini){D.horas.push({id:novoId(),data:hoje(),seg:(Date.now()-D.ini)/1000,assunto:D.assunto||'Estudo'}); D.ini=0; D.assunto='';} else {D.ini=Date.now(); D.assunto=root.querySelector('#ft-assunto').value;} }
      else if(b.hasAttribute('data-add')) D.horas.push({id:novoId(),data:hoje(),seg:3600,assunto:'Estudo'});
      else if(d.del){if(!confirmar(b)) return; var id=b.closest('[data-id]').dataset.id; D.horas=D.horas.filter(function(x){return x.id!==id;});}
      else return;
      salvar(); ver();
      if(b.hasAttribute('data-add')){var ls=root.querySelectorAll('.fx-tab tbody tr'); ls[ls.length-1].scrollIntoView({block:'center'});}});
    ver();
  }
  function montarEstudos(root){
    function ver(){urls.forEach(function(u){URL.revokeObjectURL(u);}); urls=[]; var p=pastaAb&&pastaPorId(pastaAb); if(pastaAb&&!p) pastaAb=null;
      root.innerHTML=(p?telaPasta(p):telaPastas())+rodape(); hidratar();}
    function hidratar(){root.querySelectorAll('[data-mid]').forEach(function(el){mGet(el.dataset.mid).then(function(b){if(!b||!el.isConnected) return; var u=URL.createObjectURL(b); urls.push(u); el.src=u;}).catch(function(){el.alt='Não consegui abrir este arquivo.';});});}
    function estudo(el){var a=el.closest('[data-id]'), p=pastaAb&&pastaPorId(pastaAb); return p&&a&&p.estudos.find(function(y){return y.id===a.dataset.id;});}
    function gravar(){if(!salvarE()){ver();return false;} return true;}
    function aviso1(t){avisoE=t; ver();}
    root.addEventListener('input',function(ev){var e=ev.target; if(e.id==='es-q'){filtroQ=e.value.trim(); root.querySelector('#es-pastas').innerHTML=cartoesPastas();}});
    root.addEventListener('submit',function(ev){ev.preventDefault(); var f=ev.target, v=Object.fromEntries(new FormData(f));
      if(f.hasAttribute('data-nova')){var nome=String(v.nome||'').trim(); if(!nome) return; var p={id:novoId(),nome:nome,resumo:'',rev:'',estudos:[]}; E.pastas.push(p); if(!salvarE()){E.pastas.pop();} ver(); return;}
      if(f.hasAttribute('data-addvid')){var x=estudo(f); var u=String(v.url||'').trim(); if(!x||!/^https?:\/\//i.test(u)){aviso1('O link do vídeo precisa começar com http:// ou https://'); return;} (x.videos=x.videos||[]).push({id:novoId(),t:'link',url:u,titulo:String(v.titulo||'').trim()}); if(!salvarE()) x.videos.pop(); ver();}});
    root.addEventListener('change',function(ev){var e=ev.target;
      if(e.hasAttribute('data-rs')){if(e.files[0]) restaurarE(e.files[0],ver); return;}
      var p=pastaAb&&pastaPorId(pastaAb);
      if(e.dataset.p&&p){if(e.dataset.p==='nome'&&!e.value.trim()){e.value=p.nome; return;} p[e.dataset.p]=e.dataset.p==='nome'?e.value.trim():e.value; salvarE(); return;}
      var x=estudo(e); if(!x) return;
      if(e.hasAttribute('data-img')){var fs=[].slice.call(e.files); if(!fs.length) return;
        fs.reduce(function(q,f){return q.then(function(){return fotoBlob(f).then(function(b){if(!b) throw new Error('Não consegui abrir uma das imagens.'); var id='i'+novoId(); return mPut(id,b).then(function(){(x.img=x.img||[]).push(id); salvarE();});});});},Promise.resolve())
          .then(function(){ver();}).catch(function(er){aviso1(er.message||'O navegador não guardou a imagem.');}); return;}
      if(e.hasAttribute('data-vid')){var f=e.files[0]; if(!f) return; if(f.size>400*1048576){aviso1('Esse vídeo passa de 400 MB. Use o link dele ou um arquivo menor.'); return;}
        var id='v'+novoId(); mPut(id,f).then(function(){(x.videos=x.videos||[]).push({id:novoId(),t:'arq',mid:id,nome:f.name,titulo:f.name.replace(/\.[^.]+$/,'')}); if(!salvarE()) x.videos.pop(); ver();}).catch(function(){aviso1('O navegador não guardou o vídeo (sem espaço ou sem permissão).');}); return;}
      if(!e.dataset.c) return; x[e.dataset.c]=e.value; salvarE();});
    root.addEventListener('click',function(ev){
      if(ev.target.hasAttribute('data-zoom')){ev.target.classList.toggle('big'); return;}
      var b=ev.target.closest('button'); if(!b) return; var d=b.dataset;
      if(b.hasAttribute('data-bk')){backupE(); return;}
      if(d.abrir){pastaAb=d.abrir; ver(); root.scrollIntoView({block:'start'}); return;}
      if(b.hasAttribute('data-voltar')){pastaAb=null; ver(); return;}
      if(b.hasAttribute('data-sug')){SUGESTOES.forEach(function(s){if(!E.pastas.some(function(p){return p.nome===s;})) E.pastas.push({id:novoId(),nome:s,resumo:'',rev:'',estudos:[]});}); salvarE(); ver(); return;}
      if(b.hasAttribute('data-notas')){var q=E.pastas.find(function(p){return p.nome==='Anotações do Notion';}); if(!q){q={id:novoId(),nome:'Anotações do Notion',resumo:'',rev:'',estudos:[]}; E.pastas.push(q);} var n0=q.estudos.length; D.notas.forEach(function(n){q.estudos.push({id:novoId(),data:hoje(),titulo:n.titulo||'',ocorrido:n.texto||'',reconhecer:'',conclusao:'',vistas:0,sit:'Em análise',img:[],videos:[]});}); E.migrado=true; if(!salvarE()){q.estudos.length=n0; E.migrado=false;} ver(); return;}
      if(b.hasAttribute('data-csv')){var l=[['Pasta','Estudo','O que é','Como reconhecer','Conclusão','Situação','Vezes visto','Imagens','Vídeos','Data']]; E.pastas.forEach(function(p){p.estudos.forEach(function(x){l.push([p.nome,x.titulo,x.ocorrido,x.reconhecer,x.conclusao,x.sit,x.vistas||0,(x.img||[]).length,(x.videos||[]).length,brd(x.data)]);});}); baixar('bloco-de-estudos.csv','\ufeff'+l.map(function(r){return r.map(csvTxt).join(';');}).join('\r\n'),'text/csv;charset=utf-8'); return;}
      var p=pastaAb&&pastaPorId(pastaAb); if(!p) return;
      if(b.hasAttribute('data-prev')){p.rev=hoje(); salvarE(); ver(); return;}
      if(b.hasAttribute('data-delp')){if(!confirmar(b)) {b.textContent='Excluir pasta e tudo dentro?'; return;} p.estudos.forEach(apagarMidia); E.pastas=E.pastas.filter(function(y){return y.id!==p.id;}); pastaAb=null; salvarE(); ver(); return;}
      if(b.hasAttribute('data-novo')){var n={id:novoId(),data:hoje(),titulo:'',ocorrido:'',reconhecer:'',conclusao:'',vistas:0,sit:'Em análise',img:[],videos:[]}; p.estudos.unshift(n); abertos[n.id]=true; if(!salvarE()) p.estudos.shift(); ver(); var t=root.querySelector('[data-id="'+n.id+'"] [data-c=titulo]'); if(t) t.focus(); return;}
      if(d.play){var pl0=b.closest('.es-vid').querySelector('.es-player'); pl0.innerHTML='<iframe src="https://www.youtube-nocookie.com/embed/'+d.play+'" title="Vídeo" loading="lazy" allow="accelerometer; encrypted-media; picture-in-picture" allowfullscreen></iframe>'; b.remove(); return;}
      var x=estudo(b); if(!x) return;
      if(b.hasAttribute('data-det')){abertos[x.id]=!abertos[x.id]; ver(); return;}
      if(d.m){x.vistas=Math.max(0,(+x.vistas||0)+(+d.m)); salvarE(); b.parentNode.querySelector('b').textContent=x.vistas; return;}
      if(d.delimg!==undefined){var s=x.img.splice(+d.delimg,1)[0]; if(s&&!/^data:/.test(s)) mDel(s); salvarE(); ver(); return;}
      if(d.delvid){var vi=x.videos.findIndex(function(v){return v.id===d.delvid;}); if(vi>-1){var vv=x.videos.splice(vi,1)[0]; if(vv.mid) mDel(vv.mid);} salvarE(); ver(); return;}
      if(d.del){if(!confirmar(b)) return; apagarMidia(x); p.estudos=p.estudos.filter(function(y){return y.id!==x.id;}); delete abertos[x.id]; salvarE(); ver();}
    });
    ver();
  }
  function backupE(){
    var copia=JSON.parse(JSON.stringify({pastas:E.pastas,migrado:E.migrado})), tarefas=[], semVideo=0;
    copia.pastas.forEach(function(p){p.estudos.forEach(function(x){
      x.img=(x.img||[]).map(function(s,k){if(/^data:/.test(s)) return s; tarefas.push(mGet(s).then(function(b){return new Promise(function(ok){if(!b) return ok(); var r=new FileReader(); r.onload=function(){x.img[k]=r.result; ok();}; r.onerror=function(){ok();}; r.readAsDataURL(b);});}).catch(function(){})); return '';});
      x.videos=(x.videos||[]).filter(function(v){if(v.t==='arq'){semVideo++; return false;} return true;});});});
    Promise.all(tarefas).then(function(){copia.pastas.forEach(function(p){p.estudos.forEach(function(x){x.img=x.img.filter(Boolean);});}); baixar('estudos-backup.json',JSON.stringify(copia),'application/json'); if(semVideo) alert('Backup baixado. Os '+semVideo+' vídeo(s) enviados do computador não entram no backup; links e imagens entram.');});}
  function restaurarE(f,ver){f.text().then(function(t){var x; try{x=JSON.parse(t); if(!x||!Array.isArray(x.pastas)) throw 0;}catch(err){avisoE='Esse arquivo não é um backup do Bloco de estudos.'; ver(); return;}
    var tarefas=[];
    x.pastas.forEach(function(p){if(!p||!/^[a-z0-9]+$/.test(p.id)||!Array.isArray(p.estudos)||E.pastas.some(function(y){return y.id===p.id;})) return;
      p.estudos=p.estudos.filter(function(s){return s&&/^[a-z0-9]+$/.test(s.id);});
      p.estudos.forEach(function(s){s.videos=(s.videos||[]).filter(function(v){return v&&v.t==='link'&&/^https?:\/\//i.test(v.url);}); s.img=(s.img||[]).map(function(m,k){if(!/^data:image\//.test(m)) return ''; var id='i'+novoId(); tarefas.push(fetch(m).then(function(r){return r.blob();}).then(function(b){return mPut(id,b);}).then(function(){s.img[k]=id;}).catch(function(){s.img[k]='';})); return '';});});
      E.pastas.push(p);});
    Promise.all(tarefas).then(function(){E.pastas.forEach(function(p){p.estudos.forEach(function(s){s.img=(s.img||[]).filter(Boolean);});}); salvarE(); ver();});});}
  var anterior=window.renderSistemasPage;
  window.renderSistemasPage=function(){
    anterior();
    var on=document.querySelector('#sx-menu .on'), id=on&&on.dataset.s;
    if(id!=='planilhas'&&id!=='clockify'&&id!=='estudos') return;
    var root=document.getElementById('sx'); ler();
    if(id==='planilhas'){
      if(!root.classList.contains('pl')) return;   // tela antiga aberta pelo botão da planilha mensal
      var barra=document.createElement('nav'); barra.className='ft-barra ft-sub';
      barra.innerHTML=[['dia','Ganhos e perdas por dia'],['sim','Operações simuladas e erros']].map(function(f){return '<button data-sub="'+f[0]+'" class="'+(f[0]===sub?'on':'')+'"><b>'+f[1]+'</b></button>';}).join('');
      barra.addEventListener('click',function(ev){var b=ev.target.closest('button'); if(!b) return; sub=b.dataset.sub; window.renderSistemasPage(); document.querySelector('.ft-sub').scrollIntoView({block:'start'});});
      root.parentNode.insertBefore(barra,root);
      if(sub==='dia') return;
    }
    if(id==='estudos'){lerE(); pastaAb=null;}
    var novo=document.createElement('div'); novo.id='sx'; novo.className='pl'; root.replaceWith(novo);
    (id==='clockify'?montarHoras:id==='estudos'?montarEstudos:montarSim)(novo);
  };
})();
