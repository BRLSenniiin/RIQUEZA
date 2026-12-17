// js/sistemas-preco.js — aba "Precificação" do sistema Marketplaces.
// Parte do custo e da margem (ou lucro) que você quer e descobre o preço a cobrar em cada canal, com as taxas de cada um.
// Usa os mesmos produtos da Análise de produto (um só cadastro). Taxas: veja js/sistemas-analise.js.
(function(){
  var A, D, aviso='', msg='', mapaCanal='S';
  var ESTILOS=[['90','Terminar em ,90 (ex.: 79,90)'],['99','Terminar em ,99 (ex.: 79,99)'],['00','Preço redondo (ex.: 80,00)'],['nenhum','Sem arredondar']];
  var MODOS=[['margem','Margem desejada (%)'],['lucro','Lucro por unidade (R$)'],['empatar','Só não perder (lucro zero)']];
  var LIMITES={S:[8,80,100,200],C:[79],P:[79]};
  function r2(x){return Math.round(x*100)/100;}
  function fx(x){return String(r2(x));}
  function canalProd(p,c){var q=Object.assign({},p,{canal:c.nome}); if(A.ov(p['frete'+c.k])) q.frete=p['frete'+c.k]; if(c.nome!==p.canal){q.com=''; q.fixa='';} return q;}
  function meta(p){var cfg=D.cfg; if(p.pr_modo==='lucro') return {modo:'lucro',v:A.n(p.pr_valor)}; if(p.pr_modo==='empatar') return {modo:'margem',v:0}; return {modo:'margem',v:A.ov(p.pr_valor)?A.n(p.pr_valor):cfg.margemMin};}
  /* preço que entrega a margem (ou o lucro) pedida, respeitando as faixas de taxa de cada canal */
  function resolver(q,modo,v,piso){
    var fixo=A.n(q.custo)+A.n(q.frete)+A.n(q.extras), imp=A.n(q.imposto), ads=A.n(q.ads), dev=A.n(q.devol), oc=A.ov(q.com), of=A.ov(q.fixa), best=null, piso=piso||0;
    var b=(oc&&of)?[0,Infinity]:q.canal==='Shopee'?[8,80,100,200,Infinity]:/Mercado/.test(q.canal)?[0,79,Infinity]:[0,Infinity];
    for(var i=0;i<b.length-1;i++){var lo=b[i], hi=b[i+1]; if(hi<=piso) continue; lo=Math.max(lo,piso);
      var a=A.auto(q.canal,lo+0.01), com=oc?A.n(q.com):a.com, f=of?A.n(q.fixa):a.fixa, pv=(com+imp+ads+dev)/100, den=modo==='lucro'?1-pv:1-pv-v/100; if(den<=0) continue;
      var pr=modo==='lucro'?(fixo+f+v)/den:(fixo+f)/den; if(pr<lo) pr=lo; if(pr<hi&&(best==null||pr<best)) best=pr;}
    return best;}
  function arredonda(T,e){
    if(e==='nenhum') return Math.ceil(T*100-1e-9)/100;
    if(e==='00') return Math.ceil(T-1e-9);
    var fim=e==='99'?0.99:0.90, base=Math.floor(T), c=base+fim; if(c<T-1e-9) c=base+1+fim; return r2(c);}
  function atinge(q,modo,v,x){var r=A.calc(Object.assign({},q,{preco:fx(x)})); return modo==='lucro'?r.lucro>=v-0.005:r.margem>=v-0.005;}
  function precoFinal(q,modo,v,e){var T=resolver(q,modo,v,0); if(T==null) return null; var x=arredonda(T,e); for(var i=0;i<400&&!atinge(q,modo,v,x);i++) x=arredonda(x+0.01,e); return atinge(q,modo,v,x)?x:null;}
  function temCusto(p){return A.n(p.custo)+A.n(p.frete)+A.n(p.extras)>0;}

  /* cartões por canal */
  function calcCartoes(p){var m=meta(p), e=p.pr_arred||'90', d=A.n(p.pr_promo);
    return A.CAN.map(function(c){var q=canalProd(p,c), x=precoFinal(q,m.modo,m.v,e); if(x==null) return {c:c,q:q,erro:true}; var r=A.calc(Object.assign({},q,{preco:fx(x)}));
      return {c:c,q:q,x:x,r:r,lista:(d>0&&d<90)?arredonda(x/(1-d/100),e):null};});}
  function armadilhas(p,cs){var e=p.pr_arred||'90', out=[];
    cs.forEach(function(cc){if(cc.erro) return; var q=cc.q; if(A.ov(q.com)&&A.ov(q.fixa)) return;
      (LIMITES[cc.c.k]||[]).forEach(function(b){ if(b<cc.x*0.5||b>cc.x*1.6) return;
        var ab=A.calc(Object.assign({},q,{preco:fx(b-0.01)})), ac=A.calc(Object.assign({},q,{preco:fx(b)}));
        if(ac.lucro<ab.lucro-0.005){var rec=resolver(q,'lucro',ab.lucro,b); out.push({canal:cc.c.nome,b:b,la:ab.lucro,lb:ac.lucro,fa:ab.linhas[1][1],fb:ac.linhas[1][1],rec:rec?arredonda(rec,e):null});}});});
    return out;}
  function resHtml(p){
    if(!temCusto(p)) return '<div class="sx-vazio">Preencha o custo do produto (e frete, se você paga) para ver o preço a cobrar.</div>';
    var m=meta(p); if(m.modo==='lucro'&&m.v<=0) return '<div class="sx-vazio">Digite o lucro que você quer ganhar por unidade.</div>';
    var cs=calcCartoes(p), ok=cs.filter(function(c){return !c.erro;}).sort(function(a,b){return a.x-b.x;}), d=A.n(p.pr_promo);
    if(!ok.length) return '<div class="an-ver an-ruim"><b>Não existe preço que entregue essa meta com esses custos e taxas.</b><span>Reduza a margem pedida ou os custos.</span></div>';
    var alvo=m.modo==='lucro'?A.br(m.v)+' de lucro por unidade':A.pc(m.v)+' de margem';
    var h1='<div class="an-ver an-bom"><b>Para '+alvo+', o menor preço é '+A.br(ok[0].x)+' no '+A.h(ok[0].c.nome)+'.</b><span>'+(ok.length>1?'Nos outros canais: '+ok.slice(1).map(function(c){return A.br(c.x)+' ('+A.h(c.c.nome)+')';}).join(' e ')+'.':'')+'</span></div>';
    var cards='<div class="an-cc">'+ok.map(function(c,i){var r=c.r; return '<article class="an-cx'+(i===0?' venc':'')+'"><header><span>'+(i===0?'Menor preço':'Preço sugerido')+'</span><b>'+A.h(c.c.nome)+'</b></header>'
      +'<div class="an-big g">'+A.br(c.x)+'</div>'+(c.lista?'<div class="pr-promo">Preço de tabela <b>'+A.br(c.lista)+'</b> com <b>'+A.pc(d)+'</b> de promoção chega em '+A.br(c.x)+'.</div>':'')
      +'<ul><li>Lucro por unidade <b>'+A.br(r.lucro)+'</b></li><li>Margem <b>'+A.pc(r.margem)+'</b></li><li>Taxas por venda <b>'+A.br(r.taxasR)+'</b> ('+A.pc(100*r.taxasR/r.preco)+')</li><li>Retorno sobre o custo <b>'+(r.roi==null?'—':A.pc(r.roi))+'</b></li></ul>'
      +'<button data-pr-usar="'+c.c.k+'" data-pr-preco="'+fx(c.x)+'">Usar este preço no produto</button></article>';}).join('')+'</div>';
    var tr=armadilhas(p,cs), trap=tr.length?'<section class="sx-bloco pr-trap"><h4>⚠ Armadilhas de faixa de taxa</h4>'+tr.map(function(t){return '<p>'+(t.canal==='Shopee'?'Na':'No')+' <b>'+A.h(t.canal)+'</b>, a partir de <b>'+A.br(t.b)+'</b> a taxa fixa sobe de '+A.br(t.fa)+' para '+A.br(t.fb)+': o lucro cai de <b>'+A.br(t.la)+'</b> (a '+A.br(t.b-0.01)+') para <b>'+A.br(t.lb)+'</b>.'+(t.rec?' Só volta a compensar acima de <b>'+A.br(t.rec)+'</b>.':'')+'</p>';}).join('')+'</section>':'';
    return h1+cards+trap;}

  /* mapa de preços */
  function mapaHtml(p){
    if(!temCusto(p)) return '';
    var c=A.CAN.filter(function(x){return x.k===mapaCanal;})[0], q=canalProd(p,c), m=meta(p), T=precoFinal(q,m.modo,m.v,p.pr_arred||'90'), pEq=resolver(q,'margem',0,0);
    if(T==null||pEq==null) return '<p class="sx-leve">Sem preço possível neste canal com esses números.</p>';
    var ini=Math.max(pEq*0.95,1), fim=T*1.6, rows=[], ant=null;
    var xs=[T]; for(var i=0;i<12;i++){xs.push(arredonda(ini+(fim-ini)*i/11,'90'));} xs.sort(function(a,b){return a-b;});
    xs.forEach(function(x){if(rows.length&&Math.abs(x-rows[rows.length-1].x)<0.005) return; rows.push({x:x,r:A.calc(Object.assign({},q,{preco:fx(x)}))});});
    var marcado=false;
    return '<div class="sx-rola"><table class="an-tab"><thead><tr><th>Preço</th><th>Taxas por venda</th><th>Lucro/un</th><th>Margem</th><th>Retorno s/ custo</th><th></th></tr></thead><tbody>'+rows.map(function(o){var r=o.r, nota='', fixa=r.linhas[1][1];
      if(ant!=null&&fixa>ant+0.005) nota='↑ taxa fixa sobe aqui'; if(ant!=null&&fixa<ant-0.005) nota='↓ taxa fixa cai aqui'; ant=fixa;
      var alvo=!marcado&&Math.abs(o.x-T)<0.005; if(alvo){marcado=true; nota=(nota?nota+' · ':'')+'sua meta';}
      return '<tr class="'+(alvo?'on':'')+'"><td>'+A.br(o.x)+'</td><td>'+A.br(r.taxasR)+' ('+A.pc(100*r.taxasR/r.preco)+')</td><td class="'+(r.lucro>0?'g':'p')+'">'+A.br(r.lucro)+'</td><td>'+A.pc(r.margem)+'</td><td>'+(r.roi==null?'—':A.pc(r.roi))+'</td><td>'+nota+'</td></tr>';}).join('')+'</tbody></table></div>';}

  /* concorrência */
  function mediana(a){var s=a.slice().sort(function(x,y){return x-y;}), m=Math.floor(s.length/2); return s.length%2?s[m]:(s[m-1]+s[m])/2;}
  function concRes(p){
    var vals=(p.conc||[]).map(function(c){return A.n(c.preco);}).filter(function(v){return v>0;});
    if(!vals.length) return '<p class="sx-leve">Adicione o preço de pelo menos um concorrente para ver se o seu preço compete.</p>';
    if(!temCusto(p)) return '<p class="sx-leve">Preencha o custo do produto para comparar.</p>';
    var menor=Math.min.apply(null,vals), maior=Math.max.apply(null,vals), med=mediana(vals), media=vals.reduce(function(s,v){return s+v;},0)/vals.length, mm=D.cfg.margemMin;
    var kp=function(t,v){return '<div><span>'+t+'</span><b>'+v+'</b></div>';};
    var stats='<div class="pl-res">'+kp('Menor preço',A.br(menor))+kp('Mediana',A.br(med))+kp('Média',A.br(media))+kp('Maior preço',A.br(maior))+kp('Concorrentes',vals.length)+'</div>';
    var linhas=A.CAN.map(function(c){var q=canalProd(p,c), pmin=precoFinal(q,'margem',mm,'90'), eq=A.calc(Object.assign({},q,{preco:fx(menor)})), v;
      if(pmin==null) v={k:'ruim',t:'Sem preço possível'}; else if(pmin<=menor) v={k:'bom',t:'Pode ser o mais barato'}; else if(pmin<=med) v={k:'atencao',t:'Compete na média'}; else v={k:'ruim',t:'Acima do mercado'};
      return '<tr><td>'+A.h(c.nome)+'</td><td>'+(pmin?A.br(pmin):'—')+'</td><td class="'+(eq.lucro>0?'g':'p')+'">'+A.br(eq.lucro)+'</td><td>'+A.pc(eq.margem)+'</td><td><span class="an-pill an-'+v.k+'">'+v.t+'</span></td></tr>';}).join('');
    return stats+'<div class="sx-rola"><table class="an-tab"><thead><tr><th>Canal</th><th>Preço mínimo (margem de '+A.pc(mm)+')</th><th>Lucro/un se igualar o menor</th><th>Margem se igualar o menor</th><th>Veredito</th></tr></thead><tbody>'+linhas+'</tbody></table></div>'
      +'<p class="sx-leve">“Pode ser o mais barato” = seu preço mínimo com a margem que você aceita fica abaixo do menor concorrente. “Compete na média” = fica abaixo da mediana. Preço não é tudo: frete grátis, reputação, Full e avaliações pesam na escolha do cliente.</p>';}
  function concLinhas(p){return (p.conc||[]).map(function(c){return '<tr data-id="'+A.h(c.id)+'"><td><input data-pr-cc="nome" value="'+A.h(c.nome)+'" placeholder="Vendedor ou anúncio" maxlength="60"></td><td><input data-pr-cc="preco" inputmode="decimal" value="'+A.h(c.preco)+'" placeholder="0,00"></td><td><input data-pr-cc="obs" value="'+A.h(c.obs)+'" placeholder="Ex.: Full, nota 4,8, 1.200 vendas" maxlength="90"></td><td><button data-pr-delc aria-label="Remover concorrente">✕</button></td></tr>';}).join('')||'<tr><td colspan="4" class="sx-leve">Nenhum concorrente anotado.</td></tr>';}

  /* telas */
  function campo(p,c,r,ph,dica){return '<label'+(dica?' title="'+A.h(dica)+'"':'')+'><span>'+r+'</span><input data-pr-c="'+c+'" inputmode="decimal" autocomplete="off" value="'+A.h(p[c])+'" placeholder="'+A.h(ph||'')+'"></label>';}
  function corpo(p){var m=p.pr_modo||'margem', cfg=D.cfg;
    return '<section class="sx-bloco"><h4>Custos do produto</h4><div class="an-grade"><label class="an-w"><span>Produto</span><input data-pr-c="nome" value="'+A.h(p.nome)+'" maxlength="90" placeholder="Ex.: Fone Bluetooth X"></label>'
      +campo(p,'custo','Custo do produto (R$)','0,00')+campo(p,'frete','Frete que você paga (R$)','0,00','Valor padrão para todos os canais. Para mudar por canal, use “Comparar canais” na Análise.')+campo(p,'extras','Embalagem e outros (R$)','0,00')
      +campo(p,'imposto','Imposto (%)','0')+campo(p,'ads','Anúncios (% do preço)','0')+campo(p,'devol','Devoluções e perdas (%)','0')+'</div></section>'
      +'<section class="sx-bloco"><h4>O que você quer ganhar</h4><div class="an-grade"><label><span>Como definir o preço</span><select data-pr-c="pr_modo">'+MODOS.map(function(o){return '<option value="'+o[0]+'"'+(o[0]===m?' selected':'')+'>'+o[1]+'</option>';}).join('')+'</select></label>'
      +(m==='empatar'?'':campo(p,'pr_valor',m==='lucro'?'Lucro por unidade (R$)':'Margem desejada (%)',m==='lucro'?'0,00':String(cfg.margemMin).replace('.',','),m==='lucro'?'':'Vazio usa a sua margem mínima das regras.'))
      +'<label><span>Arredondamento</span><select data-pr-c="pr_arred">'+ESTILOS.map(function(o){return '<option value="'+o[0]+'"'+(o[0]===(p.pr_arred||'90')?' selected':'')+'>'+o[1]+'</option>';}).join('')+'</select></label>'
      +campo(p,'pr_promo','Promoção que vai dar (%)','0','Mostra o preço de tabela para a promoção chegar no preço calculado.')+'</div></section>'
      +'<div id="pr-msg" class="sx-leve">'+msg+'</div><div id="pr-res">'+resHtml(p)+'</div>'
      +'<section class="sx-bloco"><div class="an-rk-h"><h4>Mapa de preços</h4><select data-pr-mc aria-label="Canal do mapa">'+A.CAN.map(function(c){return '<option value="'+c.k+'"'+(c.k===mapaCanal?' selected':'')+'>'+c.nome+'</option>';}).join('')+'</select></div><p class="sx-leve">Quanto sobra em cada preço, com a taxa fixa de cada faixa. Dá para ver onde subir o preço faz o lucro cair.</p><div id="pr-mapa">'+mapaHtml(p)+'</div></section>'
      +'<section class="sx-bloco"><div class="an-rk-h"><h4>Concorrência</h4><button data-pr-addc>+ Concorrente</button></div><div class="sx-rola"><table class="an-tab"><thead><tr><th>Quem</th><th>Preço (R$)</th><th>Observação</th><th></th></tr></thead><tbody id="pr-conc">'+concLinhas(p)+'</tbody></table></div><div id="pr-cres">'+concRes(p)+'</div></section>';}

  window.sisPreco=function(box){
    A=window.sisAnaliseApi; if(!A){box.innerHTML='<div class="sx-alerta">Módulo de análise não carregou.</div>'; return;}
    A.ler(); D=A.getD(); msg='';
    if(!D.itens.some(function(p){return p.id===A.getSel();})) A.setSel(D.itens.length?D.itens[0].id:'');
    function atual(){return D.itens.find(function(p){return p.id===A.getSel();});}
    function ver(){D=A.getD(); var p=atual();
      box.innerHTML='<p class="sx-guia">Diga o custo e o quanto quer ganhar. O sistema calcula o preço a cobrar na Shopee e no Mercado Livre, já com as taxas de cada faixa.</p><div class="an-barra"><button class="sx-ok" data-pr-novo>+ Novo produto</button></div>'
        +(p?'<label class="an-psel"><span>Produto</span><select data-pr-psel aria-label="Produto">'+D.itens.map(function(i){return '<option value="'+A.h(i.id)+'"'+(i.id===p.id?' selected':'')+'>'+A.h(i.nome||'Sem nome')+'</option>';}).join('')+'</select></label>'+corpo(p):'<div class="sx-vazio">Nenhum produto ainda. Clique em “+ Novo produto” para precificar.</div>');}
    function atualiza(){var p=atual(); if(!p) return; box.querySelector('#pr-res').innerHTML=resHtml(p); box.querySelector('#pr-mapa').innerHTML=mapaHtml(p); box.querySelector('#pr-cres').innerHTML=concRes(p); var m=box.querySelector('#pr-msg'); if(m) m.textContent=msg;}
    box.addEventListener('input',function(ev){var e=ev.target, p=atual(); if(!p) return;
      if(e.dataset.prC){p[e.dataset.prC]=e.value; msg=''; A.salvar(); if(e.dataset.prC==='nome'){var op=box.querySelector('[data-pr-psel] option:checked'); if(op) op.textContent=e.value||'Sem nome';} if(e.dataset.prC==='pr_modo'){ver(); return;} atualiza(); return;}
      if(e.dataset.prCc){var tr=e.closest('tr'), c=(p.conc||[]).find(function(x){return x.id===tr.dataset.id;}); if(!c) return; c[e.dataset.prCc]=e.value; A.salvar(); box.querySelector('#pr-cres').innerHTML=concRes(p);}});
    box.addEventListener('change',function(ev){var e=ev.target;
      if(e.hasAttribute('data-pr-psel')){A.setSel(e.value); msg=''; ver(); return;}
      if(e.hasAttribute('data-pr-mc')){mapaCanal=e.value; var p=atual(); if(p) box.querySelector('#pr-mapa').innerHTML=mapaHtml(p);}});
    box.addEventListener('click',function(ev){var b=ev.target.closest('button'); if(!b) return; var p=atual();
      if(b.hasAttribute('data-pr-novo')){var q=A.vazio(); D.itens.push(q); A.setSel(q.id); A.salvar(); msg=''; ver(); var i=box.querySelector('[data-pr-c=nome]'); if(i){i.focus(); i.scrollIntoView({block:'center'});} return;}
      if(!p) return;
      if(b.hasAttribute('data-pr-usar')){var c=A.CAN.filter(function(x){return x.k===b.dataset.prUsar;})[0], pr=b.dataset.prPreco.replace('.',','); p['preco'+c.k]=pr; if(c.nome===p.canal||!A.ov(p.preco)){p.preco=pr; p.canal=c.nome;} A.salvar(); msg='Preço de '+A.br(+b.dataset.prPreco)+' aplicado no produto ('+c.nome+'). Veja o resultado na aba Análise de produto.'; atualiza(); return;}
      if(b.hasAttribute('data-pr-addc')){(p.conc=p.conc||[]).push({id:Date.now().toString(36)+Math.random().toString(36).slice(2,5),nome:'',preco:'',obs:''}); A.salvar(); box.querySelector('#pr-conc').innerHTML=concLinhas(p); var ins=box.querySelectorAll('#pr-conc [data-pr-cc=nome]'); if(ins.length) ins[ins.length-1].focus(); return;}
      if(b.hasAttribute('data-pr-delc')){var id=b.closest('tr').dataset.id; p.conc=(p.conc||[]).filter(function(x){return x.id!==id;}); A.salvar(); box.querySelector('#pr-conc').innerHTML=concLinhas(p); box.querySelector('#pr-cres').innerHTML=concRes(p);}});
    ver();
  };
})();
