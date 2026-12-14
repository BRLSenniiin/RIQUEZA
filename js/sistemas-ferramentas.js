// js/sistemas-ferramentas.js — as 4 ferramentas de Opções binárias: Planilhas, TradingView, Clockify e Notion.
// Clockify e Notion: versão própria dentro do site + botão para o aplicativo (sem sincronizar com a conta).
(function(){
  var KEY='sis:binarias:ferramentas:v1', tool='plan', sub='dia', filtro='', pode=true, aviso='', D;
  function ler(){pode=true; D={ops:[],horas:[],notas:[],ini:0,simbolo:'FX:EURUSD'};
    try{var t=localStorage.getItem(KEY); if(t){var x=JSON.parse(t); if(!Array.isArray(x.ops)||!Array.isArray(x.horas)||!Array.isArray(x.notas)) throw 0; Object.assign(D,x);}}catch(e){pode=false; aviso='Não consegui ler os dados salvos. Nada será gravado por cima deles.';}}
  function salvar(){if(!pode) return; try{localStorage.setItem(KEY,JSON.stringify(D)); aviso='';}catch(e){aviso='O navegador não gravou a última mudança. Baixe o backup.';}}
  function h(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return '&#'+c.charCodeAt(0)+';';});}
  function num(v){v=parseFloat(String(v).replace(',','.')); return isFinite(v)&&v>0?v:0;}
  function br(v){return v.toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2});}
  function dur(s){s=Math.max(0,Math.round(s)); return Math.floor(s/3600)+'h '+('0'+Math.floor(s/60)%60).slice(-2)+'min '+('0'+s%60).slice(-2)+'s';}
  function hoje(){return new Date(Date.now()-new Date().getTimezoneOffset()*6e4).toISOString().slice(0,10);}
  function lucro(o){return o.res==='Ganho'?num(o.valor)*num(o.payout)/100:o.res==='Perda'?-num(o.valor):0;}
  function novoId(){return Date.now().toString(36)+Math.random().toString(36).slice(2,6);}
  function topo(t,p,link,rot){return '<div class="pl-topo"><div><h3>'+t+'</h3><p>'+p+'</p></div>'+(link?'<a class="ft-link" href="'+link+'" target="_blank" rel="noopener">'+rot+' ↗</a>':'')+'</div>';}
  function sel(c,v,o){return '<select data-c="'+c+'">'+o.map(function(x){return '<option'+(x===v?' selected':'')+'>'+x+'</option>';}).join('')+'</select>';}
  function cel(c,v,tipo){return '<td><input data-c="'+c+'" type="'+(tipo||'text')+'" value="'+h(v)+'"></td>';}
  function resumo(){var g=0,p=0,w=0,l=0; D.ops.forEach(function(o){var x=lucro(o); if(x>0){g+=x;w++;} if(x<0){p-=x;l++;}}); var c=function(r,v,k){return '<div class="'+k+'"><span>'+r+'</span><b>'+v+'</b></div>';};
    return c('Ganhos simulados','R$ '+br(g),'ganho')+c('Perdas simuladas','R$ '+br(p),'perda')+c('Acerto',w+l?br(100*w/(w+l))+'%':'—','');}
  var TELAS={
    sim:function(){return topo('Operações simuladas','Registre cada operação de treino, o resultado e o erro cometido.')+'<div class="pl-mes"><button data-add>+ Nova linha</button><span></span></div><div class="pl-res">'+resumo()+'</div><div class="pl-rola" style="margin-top:14px"><table class="ft-tab"><thead><tr><th>Data</th><th>Ativo</th><th>Direção</th><th>Valor R$</th><th>Payout %</th><th>Resultado</th><th>Erro cometido</th><th></th></tr></thead><tbody>'
      +(D.ops.map(function(o){return '<tr data-id="'+h(o.id)+'" class="'+(o.res==='Ganho'?'ganho':o.res==='Perda'?'perda':'')+'">'+cel('data',o.data,'date')+cel('ativo',o.ativo)+'<td>'+sel('dir',o.dir,['CALL','PUT'])+'</td>'+cel('valor',o.valor)+cel('payout',o.payout)+'<td>'+sel('res',o.res,['—','Ganho','Perda','Empate'])+'</td>'+cel('erro',o.erro)+'<td><button data-del="ops" aria-label="Excluir linha">✕</button></td></tr>';}).join('')||'<tr><td colspan="8">Clique em “+ Nova linha” para começar.</td></tr>')+'</tbody></table></div>';},
    graf:function(){return topo('Gráficos e indicadores','Observe o ativo e teste indicadores. Precisa de internet.','https://www.tradingview.com/chart/','Abrir no TradingView')+'<div class="pl-mes">'+['FX:EURUSD','FX:GBPUSD','FX:USDJPY','BITSTAMP:BTCUSD'].map(function(s){return '<button data-sym="'+s+'" class="'+(s===D.simbolo?'on':'')+'">'+s.split(':')[1]+'</button>';}).join('')+'</div><div class="ft-graf tradingview-widget-container"><div class="tradingview-widget-container__widget"></div></div>';},
    horas:function(){var tot=D.horas.reduce(function(s,x){return s+x.seg;},0), dia=D.horas.filter(function(x){return x.data===hoje();}).reduce(function(s,x){return s+x.seg;},0);
      return topo('Horas de estudo','Ligue o cronômetro ao começar e pare ao terminar.','https://app.clockify.me/','Abrir o Clockify')+'<div class="ft-crono"><b id="ft-t">'+dur(D.ini?(Date.now()-D.ini)/1000:0)+'</b><input id="ft-assunto" placeholder="O que vai estudar" value="'+h(D.assunto)+'"><button data-crono class="'+(D.ini?'parar':'ir')+'">'+(D.ini?'■ Parar e guardar':'▶ Começar')+'</button></div><div class="pl-res"><div><span>Hoje</span><b>'+dur(dia)+'</b></div><div><span>Total</span><b>'+dur(tot)+'</b></div><div><span>Sessões</span><b>'+D.horas.length+'</b></div></div><div class="ft-lista">'
        +D.horas.slice().reverse().map(function(x){return '<div data-id="'+h(x.id)+'"><span>'+h(x.data.split('-').reverse().join('/'))+'</span><p>'+h(x.assunto)+'</p><b>'+dur(x.seg)+'</b><button data-del="horas" aria-label="Excluir">✕</button></div>';}).join('')+'</div>';},
    notas:function(){return topo('Estratégias, conceitos e anotações','Guarde o que aprendeu e encontre depois.','https://www.notion.so/','Abrir o Notion')+'<form class="sx-form"><label><span>Tipo</span><select name="tipo"><option>Estratégia</option><option>Conceito</option><option>Anotação</option></select></label><label style="grid-column:span 2"><span>Título</span><input name="titulo" required></label><label class="sx-w"><span>Texto</span><textarea name="texto" rows="5"></textarea></label><button class="sx-ok">Guardar</button></form><div class="pl-mes">'
      +['','Estratégia','Conceito','Anotação'].map(function(t){return '<button data-f="'+t+'" class="'+(t===filtro?'on':'')+'">'+(t||'Tudo')+'</button>';}).join('')+'</div><div class="sx-grade">'+(D.notas.filter(function(n){return !filtro||n.tipo===filtro;}).reverse().map(function(n){return '<article class="sx-card" data-id="'+h(n.id)+'"><header><h4>'+h(n.titulo)+'</h4><small>'+h(n.tipo)+'</small></header><p class="ft-pre">'+h(n.texto)+'</p><div class="sx-bts"><button data-del="notas">Excluir</button></div></article>';}).join('')||'<div class="sx-vazio">Nada guardado aqui ainda.</div>')+'</div>';}
  };
  function grafico(box){var s=document.createElement('script'); s.src='https://s3.tradingview.com/external-embedding/embed-widget-advanced-chart.js'; s.async=true;
    s.text=JSON.stringify({autosize:true,symbol:D.simbolo,interval:'1',timezone:'America/Sao_Paulo',theme:'dark',style:'1',locale:'br',allow_symbol_change:true,hide_side_toolbar:false,support_host:'https://www.tradingview.com'});
    s.onerror=function(){box.textContent='O gráfico não carregou. Verifique a internet ou use o botão Abrir no TradingView.';}; box.appendChild(s);}
  function montar(root){
    function ver(){root.innerHTML=(aviso?'<div class="sx-alerta">'+aviso+'</div>':'')+TELAS[tool==='plan'?'sim':tool]()+'<footer class="sx-rodape"><button data-bk>Baixar backup</button><label class="sx-imp">Restaurar backup<input type="file" accept=".json" data-rs></label></footer>'; var g=root.querySelector('.ft-graf'); if(g) grafico(g);}
    var rel=setInterval(function(){if(!root.isConnected) return clearInterval(rel); var t=root.querySelector('#ft-t'); if(t&&D.ini) t.textContent=dur((Date.now()-D.ini)/1000);},1000);
    root.addEventListener('submit',function(ev){ev.preventDefault(); var v=Object.fromEntries(new FormData(ev.target)); v.id=novoId(); D.notas.push(v); filtro=''; salvar(); ver();});
    root.addEventListener('change',function(ev){var e=ev.target;
      if(e.hasAttribute('data-rs')){ if(e.files[0]) e.files[0].text().then(function(t){try{var x=JSON.parse(t); if(!Array.isArray(x.ops)||!Array.isArray(x.horas)||!Array.isArray(x.notas)) throw 0; ['ops','horas','notas'].forEach(function(k){x[k].forEach(function(i){if(i&&/^[a-z0-9]+$/.test(i.id)&&(k!=='horas'||(typeof i.data==='string'&&isFinite(i.seg)))&&!D[k].some(function(y){return y.id===i.id;})) D[k].push(i);});}); salvar();}catch(err){aviso='Esse arquivo não é um backup destas ferramentas.';} ver();}); return;}
      if(e.id==='ft-assunto'){D.assunto=e.value; salvar(); return;}
      if(!e.dataset.c) return; var tr=e.closest('tr'), o=D.ops.find(function(x){return x.id===tr.dataset.id;}); o[e.dataset.c]=e.value; salvar(); tr.className=o.res==='Ganho'?'ganho':o.res==='Perda'?'perda':''; root.querySelector('.pl-res').innerHTML=resumo();});
    root.addEventListener('click',function(ev){var b=ev.target.closest('button'); if(!b||b.type==='submit'&&b.closest('form')) return; var d=b.dataset;
      if(b.hasAttribute('data-bk')){var a=document.createElement('a'); a.href=URL.createObjectURL(new Blob([JSON.stringify(D)],{type:'application/json'})); a.download='ferramentas-binarias-backup.json'; a.click(); return;}
      if(b.hasAttribute('data-add')) D.ops.push({id:novoId(),data:hoje(),ativo:'EUR/USD',dir:'CALL',valor:'10',payout:'80',res:'—',erro:''});
      else if(d.sym) D.simbolo=d.sym;
      else if(d.f!==undefined) filtro=d.f;
      else if(b.hasAttribute('data-crono')){ if(D.ini){D.horas.push({id:novoId(),data:hoje(),seg:(Date.now()-D.ini)/1000,assunto:D.assunto||'Estudo'}); D.ini=0; D.assunto='';} else {D.ini=Date.now(); D.assunto=root.querySelector('#ft-assunto').value;} }
      else if(d.del){ if(!d.c){b.dataset.c=1; b.textContent='Excluir?'; return;} var id=b.closest('[data-id]').dataset.id; D[d.del]=D[d.del].filter(function(x){return x.id!==id;}); }
      else return;
      salvar(); ver();});
    ver();
  }
  var anterior=window.renderSistemasPage;
  window.renderSistemasPage=function(){
    anterior();
    var root=document.getElementById('sx'); if(!root.classList.contains('pl')) return;
    ler();
    var barra=document.createElement('nav'); barra.className='ft-barra';
    var F=[['plan','📒','Planilhas','Operações, resultados e erros'],['graf','📈','TradingView','Gráficos e indicadores'],['horas','⏱️','Clockify','Horas de estudo'],['notas','🗂️','Notion','Estratégias e anotações']];
    barra.innerHTML=F.map(function(f){return '<button data-tool="'+f[0]+'" class="'+(f[0]===tool?'on':'')+'"><i>'+f[1]+'</i><b>'+f[2]+'</b><small>'+f[3]+'</small></button>';}).join('')
      +(tool==='plan'?'<div class="ft-sub"><button data-sub="dia" class="'+(sub==='dia'?'on':'')+'">Ganhos e perdas por dia</button><button data-sub="sim" class="'+(sub==='sim'?'on':'')+'">Operações simuladas e erros</button></div>':'');
    barra.addEventListener('click',function(ev){var b=ev.target.closest('button'); if(!b) return; if(b.dataset.tool) tool=b.dataset.tool; else sub=b.dataset.sub; window.renderSistemasPage(); document.querySelector('.ft-barra').scrollIntoView({block:'start'});});
    root.parentNode.insertBefore(barra,root);
    if(tool==='plan'&&sub==='dia') return;
    var novo=document.createElement('div'); novo.id='sx'; novo.className='pl'; root.replaceWith(novo); montar(novo);
  };
})();
