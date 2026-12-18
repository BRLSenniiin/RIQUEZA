// js/sistemas-areas.js — traz para a página SISTEMAS os sistemas da Central (só LÊ a Central, nunca grava nela).
// Para mudar campos ou textos de um sistema, edite a lista S abaixo. Tipos de campo: t texto, n número, l lista.
(function(){
  function n(k,r){return {k:k,r:r,t:'n'};} function t(k,r){return {k:k,r:r,t:'t'};} function l(k,r,o){return {k:k,r:r,t:'l',o:o};}
  function soma(a,k){return a.reduce(function(s,x){return s+(+x[k]||0);},0);}
  function div(a,b){return b?a/b:null;}
  function f(v,tipo){if(v==null) return '—'; var s=Math.abs(v).toLocaleString('pt-BR',{maximumFractionDigits:2,minimumFractionDigits:tipo==='$'?2:0}); return (v<0?'−':'')+(tipo==='$'?'R$ ':'')+s+(tipo==='%'?'%':tipo==='x'?'×':'');}
  var S=[
   {id:'marketplaces',p:'ecommerce',i:'🛒',nome:'Marketplaces (Shopee, Mercado Livre)',cor:'#c9983a',obj:'Escolher produtos, acertar o preço e vender com lucro.',lab:'Teste de produto e preço',dia:'Diário de vendas',
    c:[t('nome','Produto'),l('grupo','Canal',['Shopee','Mercado Livre','Outro']),n('un','Unidades'),n('receita','Receita (R$)'),n('custo','Custo e frete (R$)'),n('taxa','Taxas e anúncios (R$)')],
    ganho:function(x){return (+x.receita||0)-(+x.custo||0)-(+x.taxa||0);},
    k:function(a,g){return [['Lucro',f(g,'$')],['Receita',f(soma(a,'receita'),'$')],['Margem',f(div(100*g,soma(a,'receita')),'%')],['Lucro por unidade',f(div(g,soma(a,'un')),'$')]];}},
   {id:'marketing',p:'marketing',i:'📣',nome:'Marketing Digital',cor:'#2a8a7a',obj:'Atrair pessoas e transformar atenção em venda, sabendo quanto custou.',lab:'Teste de anúncio e página',dia:'Diário de campanhas',
    c:[t('nome','Campanha'),l('grupo','Canal',['Instagram','Google','TikTok','E-mail','Outro']),n('custo','Investimento (R$)'),n('cliques','Cliques'),n('vendas','Vendas'),n('receita','Receita (R$)')],
    ganho:function(x){return (+x.receita||0)-(+x.custo||0);},
    k:function(a,g){return [['Lucro',f(g,'$')],['Retorno sobre o anúncio',f(div(soma(a,'receita'),soma(a,'custo')),'x')],['Custo por venda',f(div(soma(a,'custo'),soma(a,'vendas')),'$')],['Conversão',f(div(100*soma(a,'vendas'),soma(a,'cliques')),'%')]];}},
   {id:'investimentos',p:'investimentos',i:'📈',nome:'Investimentos',cor:'#5a7fc0',obj:'Decidir com uma tese escrita, acompanhar e não concentrar risco.',lab:'Teses de investimento',dia:'Diário de aportes',ok:'Tese se mantém',nao:'Tese enfraqueceu',
    c:[t('nome','Ativo'),l('grupo','Classe',['Renda fixa','Ações','Fundos imobiliários','Exterior','Cripto','Outro']),n('custo','Valor aplicado (R$)'),n('receita','Valor hoje (R$)'),t('porque','Por que comprou')],
    ganho:function(x){return (+x.receita||0)-(+x.custo||0);},
    k:function(a,g){var m={}; a.forEach(function(x){m[x.grupo]=(m[x.grupo]||0)+(+x.receita||0);}); var tot=soma(a,'receita'), mx=Object.values(m).length?Math.max.apply(null,Object.values(m)):0; return [['Aplicado',f(soma(a,'custo'),'$')],['Valor hoje',f(tot,'$')],['Resultado',f(g,'$')],['Maior concentração numa classe',f(div(100*mx,tot),'%')]];}},
   {id:'afiliados',p:'afiliados',i:'🔗',nome:'Afiliados',cor:'#9a60c0',obj:'Descobrir qual produto e qual canal pagam o seu esforço.',lab:'Teste de oferta e canal',dia:'Diário de divulgações',
    c:[t('nome','Produto'),l('grupo','Canal',['Instagram','YouTube','TikTok','Blog','Anúncio','Outro']),n('custo','Custo (R$)'),n('cliques','Cliques'),n('vendas','Vendas'),n('receita','Comissão (R$)')],
    ganho:function(x){return (+x.receita||0)-(+x.custo||0);},
    k:function(a,g){return [['Lucro',f(g,'$')],['Comissões',f(soma(a,'receita'),'$')],['Conversão',f(div(100*soma(a,'vendas'),soma(a,'cliques')),'%')],['Comissão por clique',f(div(soma(a,'receita'),soma(a,'cliques')),'$')]];}},
   {id:'conteudo',p:'conteudo',i:'🎬',nome:'Criação de Conteúdo',cor:'#c07a30',obj:'Publicar com constância e entender o que o público quer.',lab:'Teste de formato',dia:'Diário de publicações',
    c:[t('nome','Título'),l('grupo','Formato',['Vídeo curto','Vídeo longo','Texto','Imagem','Ao vivo']),n('horas','Horas gastas'),n('views','Visualizações'),n('inter','Interações'),n('seg','Novos seguidores'),n('receita','Receita (R$)')],
    ganho:function(x){return +x.receita||0;},
    k:function(a,g){return [['Publicações',f(a.length)],['Engajamento',f(div(100*soma(a,'inter'),soma(a,'views')),'%')],['Visualizações por hora',f(div(soma(a,'views'),soma(a,'horas')))],['Novos seguidores',f(soma(a,'seg'))],['Receita',f(g,'$')]];}}
  ];
  function h(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return '&#'+c.charCodeAt(0)+';';});}
  function central(){try{return JSON.parse(localStorage.getItem('jr:data:v1')).sistemas||[];}catch(e){return [];}}
  function todos(){
    var c=central(), base=S.map(function(s){var o=Object.assign({},s), x=c.find(function(y){return y.nome===s.nome;}); if(x) o.regras=[x.descricao,x.regras].filter(Boolean).join(' · '); return o;});
    c.forEach(function(y){
      if(!y||!/^[\w-]+$/.test(y.id)||/bin[aá]ri|especulativ/i.test(y.nome)||S.some(function(s){return s.nome===y.nome;})) return;
      base.push({id:'c-'+y.id,i:'🧩',nome:String(y.nome),cor:/^#[0-9a-f]{6}$/i.test(y.cor)?y.cor:'#c9983a',obj:y.area||'Sistema criado por você na Central.',regras:[y.descricao,y.regras].filter(Boolean).join(' · '),lab:'Laboratório de testes',dia:'Diário',
        c:[t('nome','O que você fez'),l('grupo','Tipo',['Ação','Venda','Estudo','Outro']),n('receita','Ganho (R$)'),n('custo','Custo (R$)')],
        ganho:function(x){return (+x.receita||0)-(+x.custo||0);},k:function(a,g){return [['Resultado',f(g,'$')],['Registros',f(a.length)]];}});
    });
    return base;
  }
  var atual='binarias', abas={};
  document.addEventListener('click',function(ev){var m=document.getElementById('sx-menu'); if(m&&m.classList.contains('aberto')&&!m.contains(ev.target)){m.classList.remove('aberto'); var t=m.querySelector('.sx-sel'); if(t) t.setAttribute('aria-expanded','false');}});
  document.addEventListener('keydown',function(ev){var m=document.getElementById('sx-menu'); if(ev.key==='Escape'&&m&&m.classList.contains('aberto')){m.classList.remove('aberto'); var t=m.querySelector('.sx-sel'); if(t){t.setAttribute('aria-expanded','false'); t.focus();}}});
  var FERR=[{id:'planilhas',i:'📒',nome:'Planilhas',cor:'#2fa37c',sg:1},{id:'estudos',i:'🧠',nome:'Bloco de estudos',cor:'#8a7bd9',sg:1},{id:'clockify',i:'⏱️',nome:'Clockify',cor:'#4c8dff',sg:1}];
  function montar(root,s){
    var KEY='sis:area:'+s.id+':v1', pode=true, aviso='', D={testes:[],reg:[]}, aba=abas[s.id]||(s.id==='marketplaces'?'analise':'lab');
    try{var bruto=localStorage.getItem(KEY); if(bruto){var x=JSON.parse(bruto); if(!Array.isArray(x.testes)||!Array.isArray(x.reg)) throw 0; D=x;}}catch(e){pode=false; aviso='Não consegui ler os dados salvos. Nada será gravado por cima deles.';}
    function salvar(){if(!pode) return; try{localStorage.setItem(KEY,JSON.stringify(D)); aviso='';}catch(e){aviso='O navegador não gravou a última mudança. Exporte um backup.';}}
    function campo(c){return '<label><span>'+c.r+'</span>'+(c.t==='l'?'<select name="'+c.k+'">'+c.o.map(function(o){return '<option>'+o+'</option>';}).join('')+'</select>':'<input name="'+c.k+'" '+(c.t==='n'?'type="number" step="any" min="0"':'')+(c.k==='nome'?' required':'')+'>')+'</label>';}
    function lab(){
      var ok=s.ok||'Deu certo', nao=s.nao||'Não deu';
      return '<p class="sx-guia">Escreva o que vai testar e como vai saber se funcionou. Marque cada tentativa e depois decida.</p><form data-f="t" class="sx-form">'+campo(t('nome','O que vai testar'))+campo(t('medir','Como vai saber se funcionou'))+campo(n('meta','Quantas tentativas'))+'<button class="sx-ok">Criar teste</button></form><div class="sx-grade">'
        +(D.testes.map(function(x){var v=x.r.filter(function(r){return r==='W';}).length; return '<article class="sx-card sx-'+x.st+'"><header><h4>'+h(x.nome)+'</h4><select data-st="'+x.id+'">'+[['teste','Em teste'],['aprovada','Aprovado'],['reprovada','Descartado']].map(function(o){return '<option value="'+o[0]+'"'+(o[0]===x.st?' selected':'')+'>'+o[1]+'</option>';}).join('')+'</select></header><p>'+h(x.medir)+'</p><div class="sx-barra"><i style="width:'+Math.min(100,100*x.r.length/x.meta)+'%"></i></div><p><b>'+x.r.length+'/'+x.meta+'</b> tentativas · '+f(div(100*v,x.r.length),'%')+' a favor</p><div class="sx-bts"><button class="g" data-r="W" data-id="'+x.id+'">+ '+ok+'</button><button class="p" data-r="L" data-id="'+x.id+'">+ '+nao+'</button><button data-desf="'+x.id+'">Desfazer</button><button data-del="testes" data-id="'+x.id+'">Excluir</button></div></article>';}).join('')||'<div class="sx-vazio">Nenhum teste ainda.</div>')+'</div>';
    }
    function diario(){
      return '<p class="sx-guia">Registre o que realmente aconteceu. A planilha estatística usa esses registros.</p><form data-f="r" class="sx-form">'+s.c.map(campo).join('')+campo(t('apr','O que aprendeu'))+'<button class="sx-ok">Guardar</button></form><div class="sx-grade">'
        +(D.reg.slice().reverse().map(function(x){var g=s.ganho(x); return '<article class="sx-op '+(g>0?'sx-W':g<0?'sx-L':'')+'"><header><b>'+h(x.nome)+'</b><strong>'+f(g,'$')+'</strong></header><p class="sx-leve">'+h(x.data)+' · '+h(x.grupo)+'</p>'+s.c.slice(2).map(function(c){return x[c.k]?'<p><em>'+c.r+':</em> '+h(x[c.k])+'</p>':'';}).join('')+(x.apr?'<p><em>Aprendi:</em> '+h(x.apr)+'</p>':'')
          +(s.id==='investimentos'?'<label class="sx-leve">Atualizar valor hoje<input type="number" step="any" min="0" data-val="'+x.id+'" value="'+h(x.receita)+'"></label>':'')+'<div class="sx-bts"><button data-del="reg" data-id="'+x.id+'">Excluir</button></div></article>';}).join('')||'<div class="sx-vazio">O diário está vazio.</div>')+'</div>';
    }
    function stats(){
      var a=D.reg, tot=a.reduce(function(v,x){return v+s.ganho(x);},0), m={};
      a.forEach(function(x){(m[x.grupo]=m[x.grupo]||[]).push(x);});
      return '<p class="sx-guia">Compare grupos e repita o que funciona. Com poucos registros, os números ainda dizem pouco.</p><div class="sx-kpis">'+s.k(a,tot).map(function(k){return '<div class="sx-kpi"><span>'+k[0]+'</span><b>'+k[1]+'</b></div>';}).join('')+'</div><section class="sx-bloco"><h4>Comparação por '+s.c[1].r.toLowerCase()+'</h4>'
        +(a.length?'<div class="sx-rola"><table><tr><th></th><th>Registros</th><th>Resultado</th></tr>'+Object.keys(m).map(function(k){var g=m[k].reduce(function(v,x){return v+s.ganho(x);},0); return '<tr><td>'+h(k)+'</td><td>'+m[k].length+'</td><td class="'+(g<0?'p':'g')+'">'+f(g,'$')+'</td></tr>';}).join('')+'</table></div>':'<div class="sx-vazio">Guarde algo no diário para comparar.</div>')+'</section>';
    }
    function ver(){
      var P=[['lab',s.lab,'Testar antes'],['diario',s.dia,'Registrar o que houve'],['stats','Planilha estatística','Ler os números']];
      if(s.id==='marketplaces') P.unshift(['analise','Análise de produto','Vale a pena focar?'],['preco','Precificação','Qual preço cobrar?']);
      root.innerHTML=(aviso?'<div class="sx-alerta">'+aviso+'</div>':'')+'<header class="sx-topo"><span>Sistema da Central</span><h3>'+h(s.nome)+'</h3><p>'+h(s.obj)+'</p>'+(s.regras?'<p class="sx-leve">Suas regras na Central: '+h(s.regras)+'</p>':'')+'</header><nav class="sx-passos">'
        +P.map(function(p,i){return '<button data-aba="'+p[0]+'" class="'+(aba===p[0]?'on':'')+'"><i>'+(i+1)+'</i><b>'+p[1]+'</b><small>'+p[2]+'</small></button>';}).join('')+'</nav>'+(aba==='analise'?'<div id="an-box"></div>':aba==='preco'?'<div id="pr-box"></div>':aba==='lab'?lab():aba==='diario'?diario():stats())
        +(aba==='analise'||aba==='preco'?'':'<footer class="sx-rodape"><button data-exp>Exportar backup</button><label class="sx-imp">Importar backup<input type="file" accept=".json" data-imp></label></footer>');
      var anb=root.querySelector('#an-box'); if(anb&&window.sisAnalise) window.sisAnalise(anb);
      var prb=root.querySelector('#pr-box'); if(prb&&window.sisPreco) window.sisPreco(prb);
    }
    root.addEventListener('submit',function(ev){
      ev.preventDefault(); var v=Object.fromEntries(new FormData(ev.target)); v.id=Date.now().toString(36);
      if(ev.target.dataset.f==='t') D.testes.push({id:v.id,nome:v.nome,medir:v.medir,meta:Math.max(1,parseInt(v.meta,10)||10),st:'teste',r:[]});
      else {v.data=new Date().toLocaleDateString('pt-BR'); D.reg.push(v);}
      salvar(); ver();
    });
    root.addEventListener('click',function(ev){
      var b=ev.target.closest('button'); if(!b) return; var d=b.dataset, x=D.testes.find(function(y){return y.id===(d.id||d.desf);});
      if(d.aba){aba=abas[s.id]=d.aba;}
      else if(d.r){x.r.push(d.r); salvar();}
      else if(d.desf){x.r.pop(); salvar();}
      else if(d.del){if(!d.c){b.dataset.c=1; b.textContent='Clique de novo para excluir'; return;} D[d.del]=D[d.del].filter(function(y){return y.id!==d.id;}); salvar();}
      else if(b.hasAttribute('data-exp')){var a=document.createElement('a'); a.href=URL.createObjectURL(new Blob([JSON.stringify(D)],{type:'application/json'})); a.download='sistema-'+s.id+'-backup.json'; a.click(); return;}
      else return;
      ver();
    });
    root.addEventListener('change',function(ev){
      var e=ev.target;
      if(e.dataset.st){D.testes.find(function(y){return y.id===e.dataset.st;}).st=e.value; salvar(); ver();}
      else if(e.dataset.val){D.reg.find(function(y){return y.id===e.dataset.val;}).receita=e.value; salvar(); ver();}
      else if(e.hasAttribute('data-imp')&&e.files[0]) e.files[0].text().then(function(txt){
        try{var x=JSON.parse(txt); if(!Array.isArray(x.testes)||!Array.isArray(x.reg)) throw 0;
          ['testes','reg'].forEach(function(k){x[k].forEach(function(i){if(i&&/^[a-z0-9]+$/.test(i.id)&&(k==='reg'||(Array.isArray(i.r)&&/^(teste|aprovada|reprovada)$/.test(i.st)))&&!D[k].some(function(y){return y.id===i.id;})) D[k].push(i);});});
          salvar();}catch(err){aviso='Esse arquivo não é um backup deste sistema.';}
        ver();
      });
    });
    ver();
  }
  var binarias=window.renderSistemasPage;
  window.renderSistemasPage=function(){
    binarias();
    var root=document.getElementById('sx'), lista=todos(), menu=document.createElement('nav'); menu.id='sx-menu';
    var TODOS=[{id:'binarias',i:'📊',nome:'Opções binárias e mercado financeiro',cor:'#c04030'}].concat(lista).concat(FERR), cur=TODOS.find(function(s){return s.id===atual;})||TODOS[0];
    menu.innerHTML='<button class="sx-sel" type="button" aria-haspopup="true" aria-expanded="false" style="--c:'+cur.cor+'"><i>'+cur.i+'</i><span><small>Sistema</small><b>'+h(cur.nome)+'</b></span><em>▾</em></button><div class="sx-lista">'+TODOS.map(function(s){return '<button data-s="'+h(s.id)+'"'+(s.sg?' data-sg="1"':'')+' class="'+(s.id===atual?'on':'')+'" style="--c:'+s.cor+'"><i>'+s.i+'</i><b>'+h(s.nome)+'</b></button>';}).join('')+'</div>';
    root.parentNode.insertBefore(menu,root);
    menu.addEventListener('click',function(ev){var b=ev.target.closest('button'); if(!b) return; if(!b.dataset.s){var ab=menu.classList.toggle('aberto'); b.setAttribute('aria-expanded',ab); return;} atual=b.dataset.s; window.renderSistemasPage(); document.getElementById('sx-menu').scrollIntoView({block:'start'});});
    var s=lista.find(function(y){return y.id===atual;});
    if(s){var novo=document.createElement('div'); novo.id='sx'; root.replaceWith(novo); montar(novo,s);} else if(!FERR.some(function(y){return y.id===atual;})) atual='binarias';
  };
})();
