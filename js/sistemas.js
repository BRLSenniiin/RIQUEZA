// js/sistemas.js — página SISTEMAS. Um sistema de prática por ensinamento. Dados próprios no navegador (chave abaixo).
(function(){
  var KEY='sis:binarias:v1', root, aba='lab', pode=true, aviso='', D=ler();
  function vazio(){return {banca:1000,risco:2,stop:3,payout:80,estr:[],ops:[]};}
  function ler(){
    try{var t=localStorage.getItem(KEY); if(!t) return vazio(); var x=JSON.parse(t); if(!Array.isArray(x.ops)||!Array.isArray(x.estr)) throw 0; return Object.assign(vazio(),x);}
    catch(e){pode=false; aviso='Não consegui ler os dados salvos. Nada será gravado por cima deles.'; return vazio();}
  }
  function salvar(){
    if(!pode) return false;
    try{localStorage.setItem(KEY,JSON.stringify(D)); return true;}
    catch(e){aviso='O navegador está sem espaço: a última mudança não foi gravada. Exporte um backup e apague prints antigos.'; D=ler(); return false;}
  }
  function h(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return '&#'+c.charCodeAt(0)+';';});}
  function num(v){v=parseFloat(String(v).replace(',','.')); return isFinite(v)&&v>=0?v:0;}
  function rs(v){return (v<0?'−':'')+'R$ '+Math.abs(v).toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2});}
  function pct(v){return v==null?'—':v.toLocaleString('pt-BR',{maximumFractionDigits:1})+'%';}
  function lucro(o){return o.res==='W'?o.valor*o.payout/100:o.res==='L'?-o.valor:0;}
  function minimo(p){return 10000/(100+p);}
  function taxa(l){var w=l.filter(function(r){return r==='W';}).length, n=w+l.filter(function(r){return r==='L';}).length; return n?100*w/n:null;}
  function nomeE(id){var e=D.estr.find(function(x){return x.id===id;}); return e?e.nome:'Sem estratégia';}
  function campo(r,n,v,extra){return '<label><span>'+r+'</span><input name="'+n+'" value="'+h(v)+'" '+(extra||'')+'></label>';}
  function area(r,n,ph){return '<label class="sx-w"><span>'+r+'</span><textarea name="'+n+'" rows="2" placeholder="'+ph+'"></textarea></label>';}
  function lista(r,n,ops){return '<label><span>'+r+'</span><select name="'+n+'">'+ops.map(function(o){return '<option value="'+h(o[0])+'">'+h(o[1])+'</option>';}).join('')+'</select></label>';}
  function vazioTxt(t){return '<div class="sx-vazio">'+t+'</div>';}

  function lab(){
    var cards=D.estr.map(function(e){
      var t=taxa(e.testes), n=e.testes.length, min=minimo(D.payout), pronto=n>=e.meta;
      var ler=!pronto?'Faltam '+(e.meta-n)+' testes para avaliar.':t==null?'Só houve empates.':t>min?'Ficou acima do mínimo de '+pct(min)+'. Amostra pequena ainda pode enganar.':'Não passou do mínimo de '+pct(min)+'.';
      return '<article class="sx-card sx-'+e.status+'"><header><h4>'+h(e.nome)+'</h4><select data-st="'+e.id+'">'+[['teste','Em teste'],['aprovada','Aprovada'],['reprovada','Reprovada']].map(function(s){return '<option value="'+s[0]+'"'+(s[0]===e.status?' selected':'')+'>'+s[1]+'</option>';}).join('')+'</select></header>'
        +'<dl><dt>Entra quando</dt><dd>'+h(e.entra||'—')+'</dd><dt>Não entra quando</dt><dd>'+h(e.nao||'—')+'</dd><dt>Gráfico</dt><dd>'+h(e.grafico||'—')+'</dd></dl>'
        +'<div class="sx-barra"><i style="width:'+Math.min(100,100*n/e.meta)+'%"></i></div><p><b>'+n+'/'+e.meta+'</b> testes · acerto <b>'+pct(t)+'</b></p><p class="sx-leve">'+ler+'</p>'
        +'<div class="sx-bts"><button data-t="W" data-id="'+e.id+'" class="g">+ Acerto</button><button data-t="L" data-id="'+e.id+'" class="p">+ Erro</button><button data-t="E" data-id="'+e.id+'">+ Empate</button><button data-desf="'+e.id+'">Desfazer</button><button data-del="estr" data-id="'+e.id+'">Excluir</button></div></article>';
    }).join('');
    return '<p class="sx-guia">Antes de arriscar dinheiro, escreva a regra e teste em conta demo ou no papel. Marque cada resultado no cartão da estratégia.</p>'
      +'<form data-f="estr" class="sx-form">'+campo('Nome da estratégia','nome','','required placeholder="Ex.: Retração na resistência"')+campo('Gráfico e tempo','grafico','','placeholder="Ex.: velas de 1 minuto"')+campo('Quantos testes','meta',50,'type="number" min="10"')
      +area('Entra quando','entra','O que precisa aparecer no gráfico')+area('Não entra quando','nao','Notícias, mercado parado…')+'<button class="sx-ok">Criar estratégia</button></form>'
      +'<div class="sx-grade">'+(cards||vazioTxt('Nenhuma estratégia ainda. Crie a primeira no formulário acima.'))+'</div>';
  }
  function diario(){
    var hoje=new Date(Date.now()-new Date().getTimezoneOffset()*6e4).toISOString().slice(0,10);
    var perdas=D.ops.filter(function(o){return o.data===hoje&&o.res==='L';}).length;
    var est=[['','Sem estratégia']].concat(D.estr.map(function(e){return [e.id,e.nome+' · '+e.status];}));
    var itens=D.ops.slice().reverse().sort(function(a,b){return b.data.localeCompare(a.data);}).map(function(o){
      return '<article class="sx-op sx-'+o.res+'"><header><b>'+h(o.ativo)+' · '+h(o.dir)+'</b><strong>'+rs(lucro(o))+'</strong></header><p class="sx-leve">'+h(o.data.split('-').reverse().join('/'))+' · '+h(nomeE(o.est))+' · '+rs(o.valor)+' · '+h(o.emocao)+'</p>'
        +(o.motivo?'<p><em>Motivo:</em> '+h(o.motivo)+'</p>':'')+(o.mudar?'<p><em>Faria diferente:</em> '+h(o.mudar)+'</p>':'')+(/^data:image\//.test(o.print||'')?'<img src="'+h(o.print)+'" alt="Print do gráfico" data-zoom>':'')+'<div class="sx-bts"><button data-del="ops" data-id="'+o.id+'">Excluir</button></div></article>';
    }).join('');
    return '<p class="sx-guia">Registre cada operação real com o motivo e o print do gráfico. É aqui que aparecem os hábitos que custam dinheiro.</p>'
      +(D.stop&&perdas>=D.stop?'<div class="sx-alerta">Você chegou ao seu limite de '+D.stop+' perdas hoje. Pela sua regra, é hora de parar.</div>':'')
      +'<form data-f="ops" class="sx-form">'+campo('Data','data',hoje,'type="date" required')+campo('Ativo','ativo','','required placeholder="EUR/USD"')+lista('Direção','dir',[['CALL','CALL (sobe)'],['PUT','PUT (desce)']])
      +campo('Valor (R$)','valor',(D.banca*D.risco/100).toFixed(2),'inputmode="decimal" required')+campo('Payout (%)','payout',D.payout,'inputmode="decimal" required')+lista('Resultado','res',[['W','Acerto'],['L','Erro'],['E','Empate']])
      +lista('Estratégia','est',est)+lista('Como você estava','emocao',[['Calmo','Calmo'],['Ansioso','Ansioso'],['Confiante demais','Confiante demais'],['Querendo recuperar','Querendo recuperar']])+'<label><span>Print do gráfico</span><input type="file" name="print" accept="image/*"></label>'
      +area('Por que entrou','motivo','O que você viu')+area('O que faria diferente','mudar','Opcional')+'<button class="sx-ok">Guardar operação</button></form>'
      +'<div class="sx-grade">'+(itens||vazioTxt('O diário está vazio.'))+'</div>';
  }
  function tabela(titulo,chave){
    var g={}; D.ops.forEach(function(o){var k=chave(o); (g[k]=g[k]||[]).push(o);});
    var linhas=Object.keys(g).map(function(k){var l=g[k]; return [k,l.length,taxa(l.map(function(o){return o.res;})),l.reduce(function(s,o){return s+lucro(o);},0)];}).sort(function(a,b){return b[3]-a[3];});
    return '<section class="sx-bloco"><h4>'+titulo+'</h4><div class="sx-rola"><table><tr><th></th><th>Operações</th><th>Acerto</th><th>Resultado</th></tr>'+linhas.map(function(l){return '<tr><td>'+h(l[0])+'</td><td>'+l[1]+'</td><td>'+pct(l[2])+'</td><td class="'+(l[3]<0?'p':'g')+'">'+rs(l[3])+'</td></tr>';}).join('')+'</table></div></section>';
  }
  function stats(){
    var ord=D.ops.slice().sort(function(a,b){return a.data.localeCompare(b.data);}), soma=0, pico=0, queda=0, seq=0, pior=0, pts=[0];
    ord.forEach(function(o){soma+=lucro(o); pts.push(soma); pico=Math.max(pico,soma); queda=Math.max(queda,pico-soma); seq=o.res==='L'?seq+1:o.res==='W'?0:seq; pior=Math.max(pior,seq);});
    var t=taxa(ord.map(function(o){return o.res;})), pm=ord.length?ord.reduce(function(s,o){return s+o.payout;},0)/ord.length:D.payout, min=minimo(pm);
    var mx=Math.max.apply(null,pts), mn=Math.min.apply(null,pts), y=function(v){return 150-(v-mn)/((mx-mn)||1)*140;};
    var curva=pts.length>1?'<svg viewBox="0 0 600 160" preserveAspectRatio="none"><line x1="0" x2="600" y1="'+y(0)+'" y2="'+y(0)+'" class="z"/><polyline points="'+pts.map(function(v,i){return (i*600/(pts.length-1))+','+y(v);}).join(' ')+'"/></svg>':vazioTxt('A curva aparece depois da primeira operação no diário.');
    var k=function(r,v,d){return '<div class="sx-kpi"><span>'+r+'</span><b>'+v+'</b><small>'+d+'</small></div>';};
    return '<p class="sx-guia">Os números saem sozinhos do diário. Compare o seu acerto com o mínimo necessário: abaixo dele, a conta fecha no prejuízo.</p>'
      +'<div class="sx-kpis">'+k('Resultado',rs(soma),ord.length+' operações')+k('Seu acerto',pct(t),'sem contar empates')+k('Mínimo para empatar',pct(min),'com payout médio de '+pct(pm))+k('Maior queda',rs(queda),'do ponto mais alto')+k('Perdas seguidas',pior,'pior sequência')+'</div>'
      +'<section class="sx-bloco"><h4>Seu acerto contra o mínimo</h4><div class="sx-medidor"><i style="width:'+(t||0)+'%" class="'+(t>min?'g':'p')+'"></i><s style="left:'+min+'%"></s></div><p class="sx-leve">A barra é o seu acerto. O traço claro marca o mínimo.</p></section>'
      +'<section class="sx-bloco"><h4>Curva do resultado</h4>'+curva+'</section>'+(ord.length?tabela('Por estratégia',function(o){return nomeE(o.est);})+tabela('Por ativo',function(o){return o.ativo;}):'')
      +'<section class="sx-bloco"><h4>Risco</h4><p class="sx-guia">Defina quanto da banca vai em cada entrada e quando parar no dia.</p><form data-f="risco" class="sx-form">'+campo('Banca (R$)','banca',D.banca,'inputmode="decimal"')+campo('Por entrada (%)','risco',D.risco,'inputmode="decimal"')+campo('Parar após quantas perdas','stop',D.stop,'type="number" min="0"')+campo('Payout usual (%)','payout',D.payout,'inputmode="decimal"')+'<button class="sx-ok">Salvar regras</button></form><p>Valor por entrada: <b>'+rs(D.banca*D.risco/100)+'</b></p></section>';
  }
  function desenhar(){
    if(!root) return;
    var P=[['lab','1','Laboratório de testes','Testar a regra'],['diario','2','Diário de operações','Registrar o que houve'],['stats','3','Planilha estatística','Ler os números']];
    root.innerHTML=(aviso?'<div class="sx-alerta">'+aviso+'</div>':'')
      +'<header class="sx-topo"><span>Sistema 01</span><h3>Opções binárias e mercado financeiro</h3><p>Compreender o mercado, estudar estratégias, interpretar gráficos e avaliar riscos.</p></header>'
      +'<nav class="sx-passos">'+P.map(function(p){return '<button data-aba="'+p[0]+'" class="'+(aba===p[0]?'on':'')+'"><i>'+p[1]+'</i><b>'+p[2]+'</b><small>'+p[3]+'</small></button>';}).join('')+'</nav>'
      +(aba==='lab'?lab():aba==='diario'?diario():stats())
      +'<footer class="sx-rodape"><button data-exp>Exportar backup</button><label class="sx-imp">Importar backup<input type="file" accept=".json" data-imp></label></footer>';
  }
  function foto(f,ok){
    if(!f) return ok('');
    var u=URL.createObjectURL(f), i=new Image();
    i.onload=function(){var k=Math.min(1,900/i.width), c=document.createElement('canvas'); c.width=i.width*k; c.height=i.height*k; c.getContext('2d').drawImage(i,0,0,c.width,c.height); URL.revokeObjectURL(u); ok(c.toDataURL('image/jpeg',.65));};
    i.onerror=function(){aviso='Não consegui abrir essa imagem.'; ok('');};
    i.src=u;
  }
  function ligar(){
    root.addEventListener('submit',function(ev){
      ev.preventDefault();
      var f=ev.target, v=Object.fromEntries(new FormData(f)), tipo=f.dataset.f, id=Date.now().toString(36);
      if(tipo==='estr'){D.estr.push({id:id,nome:v.nome,grafico:v.grafico,entra:v.entra,nao:v.nao,meta:Math.max(10,parseInt(v.meta,10)||50),status:'teste',testes:[]}); salvar(); desenhar();}
      else if(tipo==='risco'){['banca','risco','stop','payout'].forEach(function(n){D[n]=num(v[n]);}); salvar(); desenhar();}
      else foto(f.elements.print.files[0],function(img){D.ops.push({id:id,data:v.data,ativo:v.ativo.toUpperCase(),dir:v.dir,valor:num(v.valor),payout:num(v.payout),res:v.res,est:v.est,emocao:v.emocao,motivo:v.motivo,mudar:v.mudar,print:img}); salvar(); desenhar();});
    });
    root.addEventListener('click',function(ev){
      if(ev.target.hasAttribute('data-zoom')){ev.target.classList.toggle('big'); return;}
      var b=ev.target.closest('button'); if(!b) return; var d=b.dataset, e=D.estr.find(function(x){return x.id===(d.id||d.desf);});
      if(d.aba){aba=d.aba; desenhar();}
      else if(d.t){e.testes.push(d.t); salvar(); desenhar();}
      else if(d.desf){e.testes.pop(); salvar(); desenhar();}
      else if(d.del){ if(!b.dataset.c){b.dataset.c=1; b.textContent='Clique de novo para excluir'; return;} D[d.del]=D[d.del].filter(function(x){return x.id!==d.id;}); salvar(); desenhar();}
      else if(b.hasAttribute('data-exp')){var a=document.createElement('a'); a.href=URL.createObjectURL(new Blob([JSON.stringify(D)],{type:'application/json'})); a.download='sistema-binarias-backup.json'; a.click();}
    });
    root.addEventListener('change',function(ev){
      var t=ev.target;
      if(t.dataset.st){D.estr.find(function(x){return x.id===t.dataset.st;}).status=t.value; salvar(); desenhar();}
      else if(t.hasAttribute('data-imp')&&t.files[0]) t.files[0].text().then(function(s){
        try{var x=JSON.parse(s); if(!Array.isArray(x.ops)||!Array.isArray(x.estr)) throw 0;
          ['ops','estr'].forEach(function(k){var tem={}; D[k].forEach(function(i){tem[i.id]=1;}); x[k].forEach(function(i){ if(i&&/^[a-z0-9]+$/.test(i.id)&&!tem[i.id]&&(k==='ops'?typeof i.data==='string'&&/^[WLE]$/.test(i.res):Array.isArray(i.testes)&&/^(teste|aprovada|reprovada)$/.test(i.status))) D[k].push(i); });});
          salvar(); aviso='';}catch(e){aviso='Esse arquivo não é um backup deste sistema.';}
        desenhar();
      });
    });
  }
  window.renderSistemasPage=function(){
    var host=document.getElementById('portal-page-content');
    host.innerHTML='<div class="ppage-hero"><button class="ppage-back" onclick="showHome()">TODOS OS PORTAIS</button><div class="ppage-eyebrow">Portal · Sistemas</div><h2 class="ppage-title">🧪 Sistemas</h2><p class="ppage-lead">Onde o que você estuda vira prática: testar, registrar e medir.</p></div><div id="sx"></div>';
    root=document.getElementById('sx'); ligar(); desenhar();
  };
})();
