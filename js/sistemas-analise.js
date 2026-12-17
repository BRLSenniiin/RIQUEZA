// js/sistemas-analise.js — aba "Análise de produto" do sistema Marketplaces (Shopee, Mercado Livre).
// Três partes: Análise (lucro, margem, prazo), Comparar canais (Shopee × Mercado Livre competindo) e Funil de produtos (ideia → decisão).
// Dados só neste navegador: 'sis:marketplaces:analise:v1'. Taxas: Shopee de out/2026 e médias do Mercado Livre; confira na Central do Vendedor.
(function(){
  var KEY='sis:marketplaces:analise:v1', PADRAO={margemMin:15,diasMax:30,mlC:12,mlP:17,mlFixa:6.5}, CANAIS=['Shopee','Mercado Livre Clássico','Mercado Livre Premium','Outro canal'];
  var CAN=[{k:'S',nome:'Shopee'},{k:'C',nome:'Mercado Livre Clássico'},{k:'P',nome:'Mercado Livre Premium'}];
  var ETAPAS=[['Ideia','Anotou, ainda sem análise'],['Pesquisa','Olhando demanda e concorrência'],['Teste','Vendendo poucas unidades'],['Escalar','Aprovado: vale investir mais'],['Descartado','Não vale o esforço']];
  var CHK=[['demanda','Há demanda: o produto vende bem nas buscas ou nos mais vendidos'],['concorrencia','Olhei os concorrentes: preço, fotos e avaliações'],['custo','Custo confirmado com o fornecedor, já com o frete até você'],['frete','Conferi frete e taxas na calculadora do canal'],['regras','Conferi se o canal permite o produto e se exige marca ou autorização'],['teste','Fiz um teste de venda com poucas unidades']];
  var CRIT=[['lucroUn','Lucro por unidade'],['margem','Margem'],['lucro30','Lucro em 30 dias'],['roi','Retorno sobre o custo'],['dias','Prazo para a meta (menor é melhor)']];
  var pode=true, aviso='', D, sel='', sub='analise', crit='lucroUn';
  function ler(){pode=true; aviso=''; D={itens:[],cfg:Object.assign({},PADRAO)};
    try{var t=localStorage.getItem(KEY); if(t){var x=JSON.parse(t); if(!x||!Array.isArray(x.itens)) throw 0; D.itens=x.itens.map(function(i){return Object.assign({etapa:'Ideia',chk:{},nota:''},i);}); D.cfg=Object.assign({},PADRAO,x.cfg||{});}}catch(e){pode=false; aviso='Não consegui ler as análises salvas. Nada será gravado por cima delas.';}}
  function salvar(){if(!pode) return; try{localStorage.setItem(KEY,JSON.stringify(D)); aviso='';}catch(e){aviso='O navegador não gravou a última mudança. Baixe o backup.';}}
  function h(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return '&#'+c.charCodeAt(0)+';';});}
  function n(v){var s=String(v==null?'':v).trim(); if(!s) return 0; if(s.indexOf(',')>-1) s=s.replace(/\./g,'').replace(',','.'); var x=parseFloat(s); return isFinite(x)?x:0;}
  function br(v){return (v<0?'−':'')+'R$ '+Math.abs(v).toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2});}
  function pc(v){return (v<0?'−':'')+Math.abs(v).toLocaleString('pt-BR',{minimumFractionDigits:1,maximumFractionDigits:1})+'%';}
  function dd(v){return v<1?'menos de 1 dia':v<2?'1 dia':Math.ceil(v)+' dias';}
  function novoId(){return Date.now().toString(36)+Math.random().toString(36).slice(2,6);}
  function vazio(){return {id:novoId(),nome:'',canal:'Shopee',preco:'',custo:'',frete:'',extras:'',com:'',fixa:'',imposto:'',ads:'',devol:'',vendasDia:'',estoque:'',meta:'',etapa:'Ideia',chk:{},nota:''};}
  function ov(x){return String(x==null?'':x).trim()!=='';}

  /* ── taxas e cálculo ── */
  function auto(canal,preco){var c=D.cfg;
    if(canal==='Shopee'){if(preco<8) return {com:20,fixa:preco/2}; if(preco<80) return {com:20,fixa:4.5}; if(preco<100) return {com:14,fixa:16}; if(preco<200) return {com:14,fixa:20}; return {com:14,fixa:26};}
    if(canal==='Mercado Livre Clássico') return {com:c.mlC,fixa:preco<79?c.mlFixa:0};
    if(canal==='Mercado Livre Premium') return {com:c.mlP,fixa:preco<79?c.mlFixa:0};
    return {com:0,fixa:0};}
  function precoPara(p,m){
    var fixo=n(p.custo)+n(p.frete)+n(p.extras), imp=n(p.imposto), ads=n(p.ads), dev=n(p.devol), oc=ov(p.com), of=ov(p.fixa), best=null;
    var b=(oc&&of)?[0,Infinity]:p.canal==='Shopee'?[8,80,100,200,Infinity]:/Mercado/.test(p.canal)?[0,79,Infinity]:[0,Infinity];
    for(var i=0;i<b.length-1;i++){var lo=b[i], hi=b[i+1], a=auto(p.canal,lo+0.01), com=oc?n(p.com):a.com, fx=of?n(p.fixa):a.fixa, den=1-(com+imp+ads+dev)/100-m/100; if(den<=0) continue;
      var pr=(fixo+fx)/den; if(pr<lo) pr=lo; if(pr<hi&&(best==null||pr<best)) best=pr;}
    return best;}
  function calc(p){
    var preco=n(p.preco), custo=n(p.custo), frete=n(p.frete), extras=n(p.extras), imp=n(p.imposto), ads=n(p.ads), dev=n(p.devol), vd=n(p.vendasDia), est=n(p.estoque), meta=n(p.meta), cfg=D.cfg;
    var a=auto(p.canal,preco), com=ov(p.com)?n(p.com):a.com, fixa=ov(p.fixa)?n(p.fixa):a.fixa;
    var linhas=[['Comissão do canal ('+pc(com)+')',preco*com/100],['Taxa fixa do canal',fixa],['Imposto',preco*imp/100],['Anúncios',preco*ads/100],['Devoluções e perdas',preco*dev/100],['Custo do produto',custo],['Frete pago por você',frete],['Embalagem e outros',extras]];
    var saidas=linhas.reduce(function(s,l){return s+l[1];},0), taxasR=linhas.slice(0,5).reduce(function(s,l){return s+l[1];},0), lucro=preco-saidas, margem=preco>0?100*lucro/preco:0, capUn=custo+extras, roi=capUn>0?100*lucro/capUn:null;
    var pEq=precoPara(p,0), pMin=precoPara(p,cfg.margemMin), lucroDia=lucro*vd;
    var diasMeta=(lucro>0&&vd>0&&meta>0)?meta/lucroDia:null, unMeta=(lucro>0&&meta>0)?Math.ceil(meta/lucro):null;
    var v;
    if(preco<=0||(custo<=0&&frete<=0&&extras<=0)) v={k:'',s:'—',t:'Preencha o preço e o custo para ver se vale a pena.',d:''};
    else if(lucro<=0) v={k:'ruim',s:'Não vale',t:'Não vale: você perde dinheiro em cada venda.',d:pEq?'Para não perder, o preço precisa ser pelo menos '+br(pEq)+'.':'Com esses custos e taxas não há preço que dê lucro.'};
    else if(margem<cfg.margemMin) v={k:'atencao',s:'Atenção',t:'Dá lucro, mas a margem está abaixo dos '+pc(cfg.margemMin)+' que você definiu.',d:pMin?'Para chegar em '+pc(cfg.margemMin)+' o preço precisa ser '+br(pMin)+'.':'Reveja custos e taxas.'};
    else if(diasMeta!=null&&diasMeta>cfg.diasMax) v={k:'atencao',s:'Demora',t:'Margem boa, mas leva '+dd(diasMeta)+' para chegar na meta, mais que os '+cfg.diasMax+' dias que você aceita.',d:'Precisa vender mais por dia, baixar o custo ou aceitar um prazo maior.'};
    else v={k:'bom',s:'Vale o foco',t:'Vale o foco: lucro de '+br(lucro)+' por unidade e margem de '+pc(margem)+'.',d:diasMeta!=null?'Você chega em '+br(meta)+' de lucro em '+dd(diasMeta)+'.':'Informe as vendas por dia e a meta para ver o prazo.'};
    return {preco:preco,linhas:linhas,taxasR:taxasR,pv:(com+imp+ads+dev)/100,lucro:lucro,margem:margem,roi:roi,capUn:capUn,pEq:pEq,pMin:pMin,vd:vd,est:est,meta:meta,lucroDia:lucroDia,diasMeta:diasMeta,unMeta:unMeta,v:v,a:a};}
  function calcCanal(p,c){var p2=Object.assign({},p,{canal:c.nome}); if(ov(p['preco'+c.k])) p2.preco=p['preco'+c.k]; if(ov(p['frete'+c.k])) p2.frete=p['frete'+c.k]; if(c.nome!==p.canal){p2.com=''; p2.fixa='';} return calc(p2);}
  function checklist(p,r){var cfg=D.cfg, ok1=r.v.k&&r.lucro>0&&r.margem>=cfg.margemMin, ok2=r.diasMeta!=null&&r.diasMeta<=cfg.diasMax, man=CHK.filter(function(k){return p.chk&&p.chk[k[0]];}).length;
    return {ok1:!!ok1,ok2:!!ok2,man:man,feitos:man+(ok1?1:0)+(ok2?1:0),total:CHK.length+2};}

  /* ── Análise ── */
  function campo(p,c,r,ph,dica){return '<label'+(dica?' title="'+h(dica)+'"':'')+'><span>'+r+'</span><input data-an-c="'+c+'" inputmode="decimal" autocomplete="off" value="'+h(p[c])+'" placeholder="'+h(ph||'')+'"></label>';}
  function listaHtml(){
    if(!D.itens.length) return '<div class="sx-vazio">Nenhum produto analisado ainda. Clique em “+ Novo produto” para começar.</div>';
    return '<div class="sx-rola"><table class="an-tab"><thead><tr><th>Produto</th><th>Canal</th><th>Preço</th><th>Lucro/un</th><th>Margem</th><th>Prazo p/ meta</th><th>Veredito</th></tr></thead><tbody>'
      +D.itens.map(function(p){var r=calc(p); return '<tr data-an-sel="'+h(p.id)+'" class="'+(p.id===sel?'on':'')+'" tabindex="0"><td>'+h(p.nome||'Sem nome')+'</td><td>'+h(p.canal)+'</td><td>'+(r.preco?br(r.preco):'—')+'</td><td class="'+(r.v.k?(r.lucro>0?'g':'p'):'')+'">'+(r.v.k?br(r.lucro):'—')+'</td><td>'+(r.v.k?pc(r.margem):'—')+'</td><td>'+(r.diasMeta!=null?dd(r.diasMeta):'—')+'</td><td><span class="an-pill an-'+(r.v.k||'nada')+'">'+r.v.s+'</span></td></tr>';}).join('')+'</tbody></table></div>';}
  function valorCrit(r,c){if(!r.v.k) return null; if(c==='lucroUn') return r.lucro; if(c==='margem') return r.margem; if(c==='lucro30') return r.vd>0?r.lucroDia*30:null; if(c==='roi') return r.roi; return r.diasMeta;}
  function fmtCrit(v,c){return c==='margem'||c==='roi'?pc(v):c==='dias'?dd(v):br(v);}
  function rankBody(){
    var l=D.itens.map(function(p){var r=calc(p); return {p:p,v:valorCrit(r,crit)};}).filter(function(x){return x.v!=null;});
    if(l.length<1) return '<p class="sx-leve">Nenhum produto tem esse número ainda. Preencha preço, custo'+(crit==='lucro30'||crit==='dias'?', vendas por dia e meta':'')+' nos produtos.</p>';
    l.sort(function(a,b){return crit==='dias'?a.v-b.v:b.v-a.v;});
    var ref=crit==='dias'?l[0].v:Math.max.apply(null,l.map(function(x){return Math.abs(x.v);}))||1, medalhas=['🥇','🥈','🥉'];
    return '<ol class="an-rank">'+l.map(function(x,i){var w=crit==='dias'?(x.v>0?100*ref/x.v:100):100*Math.abs(x.v)/ref; return '<li><span class="an-md">'+(medalhas[i]||(i+1)+'º')+'</span><b>'+h(x.p.nome||'Sem nome')+'</b><div class="an-bar"><i class="'+(x.v<0?'neg':'')+'" style="width:'+Math.max(3,Math.min(100,w)).toFixed(1)+'%"></i></div><span class="an-v">'+fmtCrit(x.v,crit)+'</span></li>';}).join('')+'</ol>'
      +(l.length>1?'<p class="sx-leve">Quem lidera em “'+CRIT.filter(function(c){return c[0]===crit;})[0][1].toLowerCase()+'”: <b>'+h(l[0].p.nome||'Sem nome')+'</b>. Ranking não é decisão: confira margem e prazo antes de focar.</p>':'');}
  function rankHtml(){if(D.itens.length<2) return ''; return '<section class="sx-bloco"><div class="an-rk-h"><h4>Ranking de produtos</h4><select data-an-crit aria-label="Critério do ranking">'+CRIT.map(function(c){return '<option value="'+c[0]+'"'+(c[0]===crit?' selected':'')+'>'+c[1]+'</option>';}).join('')+'</select></div><div id="an-rankb">'+rankBody()+'</div></section>';}
  function resultadoHtml(p){var r=calc(p), c=D.cfg;
    var kp=function(t,v,k){return '<div class="'+(k||'')+'"><span>'+t+'</span><b>'+v+'</b></div>';};
    var h1='<div class="an-ver an-'+(r.v.k||'nada')+'"><b>'+h(r.v.t)+'</b>'+(r.v.d?'<span>'+h(r.v.d)+'</span>':'')+'</div>';
    if(!r.v.k) return h1;
    var kpis='<div class="pl-res">'+kp('Lucro por unidade',br(r.lucro),r.lucro>0?'ganho':'perda')+kp('Margem',pc(r.margem))+kp('Retorno sobre o custo',r.roi==null?'—':pc(r.roi))+kp('Preço de equilíbrio (lucro zero)',r.pEq?br(r.pEq):'—')+kp('Preço para margem de '+pc(c.margemMin),r.pMin?br(r.pMin):'—')+kp('Desconto máximo sem prejuízo',r.pEq&&r.preco>r.pEq?pc(100*(r.preco-r.pEq)/r.preco):'—')+'</div>';
    var fluxo='<section class="sx-bloco"><h4>Para onde vai o dinheiro de cada venda</h4><div class="sx-rola"><table class="an-tab"><tr><td>Preço de venda</td><td>'+br(r.preco)+'</td></tr>'+r.linhas.filter(function(l){return l[1]>0;}).map(function(l){return '<tr><td>− '+l[0]+'</td><td>'+br(l[1])+'</td></tr>';}).join('')+'<tr class="an-total"><td>= Lucro por unidade</td><td class="'+(r.lucro>0?'g':'p')+'">'+br(r.lucro)+'</td></tr></table></div></section>';
    var tempo='<section class="sx-bloco"><h4>Em quanto tempo gera o dinheiro</h4>';
    if(r.lucro<=0) tempo+='<p class="sx-leve">Sem lucro por unidade não há prazo para calcular.</p>';
    else{
      tempo+='<ul class="an-tempo">';
      if(r.meta>0) tempo+='<li>Para lucrar <b>'+br(r.meta)+'</b>: vender <b>'+r.unMeta+'</b> unidades'+(r.vd>0?', cerca de <b>'+dd(r.diasMeta)+'</b> vendendo '+r.vd.toLocaleString('pt-BR')+' por dia':'')+'. Dinheiro parado em estoque: <b>'+br(r.unMeta*r.capUn)+'</b>.</li>'; else tempo+='<li class="sx-leve">Digite uma meta de lucro (R$) para ver unidades e prazo.</li>';
      if(r.est>0&&r.vd>0) tempo+='<li>Estoque de <b>'+r.est+'</b> unidades: vende tudo em <b>'+dd(r.est/r.vd)+'</b> e deixa <b>'+br(r.est*r.lucro)+'</b> de lucro sobre <b>'+br(r.est*r.capUn)+'</b> investidos.</li>'; else if(r.est>0) tempo+='<li>Estoque de <b>'+r.est+'</b> unidades rende <b>'+br(r.est*r.lucro)+'</b> de lucro sobre <b>'+br(r.est*r.capUn)+'</b> investidos. Informe as vendas por dia para ver o prazo.</li>';
      tempo+='</ul><div class="sx-rola"><table class="an-tab"><thead><tr><th>Vendas por dia</th><th>Lucro por dia</th><th>Lucro em 30 dias</th><th>Dias para a meta</th></tr></thead><tbody>'
        +[0.5,1,2,5,10].map(function(x){var ld=r.lucro*x; return '<tr><td>'+x.toLocaleString('pt-BR')+'</td><td>'+br(ld)+'</td><td>'+br(ld*30)+'</td><td>'+(r.meta>0?dd(r.meta/ld):'—')+'</td></tr>';}).join('')+'</tbody></table></div>';}
    return h1+kpis+fluxo+tempo+'</section>';}
  function editorHtml(p){
    var a=auto(p.canal,n(p.preco));
    return '<section class="sx-bloco an-ed"><h4>Analisar este produto</h4><div class="an-grade">'
      +'<label class="an-w"><span>Produto</span><input data-an-c="nome" value="'+h(p.nome)+'" maxlength="90" placeholder="Ex.: Fone Bluetooth X"></label>'
      +'<label><span>Canal</span><select data-an-c="canal">'+CANAIS.map(function(c){return '<option'+(c===p.canal?' selected':'')+'>'+c+'</option>';}).join('')+'</select></label>'
      +campo(p,'preco','Preço de venda (R$)','0,00')+campo(p,'custo','Custo do produto (R$)','0,00')+campo(p,'frete','Frete que você paga (R$)','0,00','Frete grátis que o vendedor banca. Mercado Livre cobra parte do frete a partir de R$ 79.')+campo(p,'extras','Embalagem e outros (R$)','0,00')
      +campo(p,'imposto','Imposto (%)','0')+campo(p,'ads','Anúncios (% do preço)','0')+campo(p,'devol','Devoluções e perdas (%)','0')
      +campo(p,'com','Comissão do canal (%)','auto: '+a.com.toLocaleString('pt-BR'),'Deixe vazio para usar a taxa automática do canal. Digite para usar a da sua categoria.')+campo(p,'fixa','Taxa fixa do canal (R$)','auto: '+a.fixa.toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2}),'Deixe vazio para usar a automática.')
      +campo(p,'vendasDia','Vendas por dia (un)','0')+campo(p,'estoque','Estoque inicial (un)','0')+campo(p,'meta','Meta de lucro (R$)','0,00')
      +'</div><div class="an-bts"><button data-an-dup>Duplicar</button><button data-an-del>Excluir produto</button></div></section><div id="an-res">'+resultadoHtml(p)+'</div>';}
  function analiseHtml(p){return '<p class="sx-guia">Preencha o produto e veja se o preço vale a pena, quanto sobra por venda e em quanto tempo ele gera o dinheiro que você quer.</p><div class="an-barra"><button class="sx-ok" data-an-novo>+ Novo produto</button></div><div id="an-lista">'+listaHtml()+'</div>'+rankHtml()+(p?editorHtml(p):'');}

  /* ── Comparar canais ── */
  function psel(){return '<label class="an-psel"><span>Produto</span><select data-an-psel aria-label="Produto">'+D.itens.map(function(i){return '<option value="'+h(i.id)+'"'+(i.id===sel?' selected':'')+'>'+h(i.nome||'Sem nome')+'</option>';}).join('')+'</select></label>';}
  function canaisBody(p){
    var rs=CAN.map(function(c){return {c:c,r:calcCanal(p,c)};}), ok=rs.filter(function(x){return x.r.v.k;});
    if(!ok.length) return '<div class="sx-vazio">Falta o preço e o custo deste produto. Preencha na parte “Análise”.</div>';
    ok.sort(function(a,b){return b.r.lucro-a.r.lucro;});
    var top=ok[0], seg=ok[1], medalhas=['🏆 Melhor','2º lugar','3º lugar'], ref=Math.max.apply(null,ok.map(function(x){return Math.abs(x.r.lucro);}))||1;
    var banner=top.r.lucro<=0?'<div class="an-ver an-ruim"><b>Nenhum canal dá lucro com esses números.</b><span>Reveja custo, frete ou preço.</span></div>'
      :'<div class="an-ver an-bom"><b>🏆 '+h(top.c.nome)+' paga mais: '+br(top.r.lucro)+' por unidade.</b><span>'+(seg?br(top.r.lucro-seg.r.lucro)+' a mais por unidade que o '+h(seg.c.nome)+(top.r.vd>0?', cerca de '+br((top.r.lucro-seg.r.lucro)*top.r.vd*30)+' em 30 dias nesse ritmo':'')+'.':'')+'</span></div>';
    var cards='<div class="an-cc">'+ok.map(function(x,i){var r=x.r, falta=i>0&&top.r.lucro>0?top.r.lucro-r.lucro:0, igual=falta>0&&(1-r.pv)>0?r.preco+falta/(1-r.pv):null;
      return '<article class="an-cx'+(i===0&&top.r.lucro>0?' venc':'')+'"><header><span>'+medalhas[i]+'</span><b>'+h(x.c.nome)+'</b></header><div class="an-big '+(r.lucro>0?'g':'p')+'">'+br(r.lucro)+'<small> por unidade</small></div><div class="an-bar"><i class="'+(r.lucro<0?'neg':'')+'" style="width:'+Math.max(3,100*Math.abs(r.lucro)/ref).toFixed(1)+'%"></i></div>'
        +'<ul><li>Margem <b>'+pc(r.margem)+'</b></li><li>Taxas por venda <b>'+br(r.taxasR)+'</b> ('+pc(r.preco>0?100*r.taxasR/r.preco:0)+')</li><li>Preço <b>'+br(r.preco)+'</b></li>'+(falta>0?'<li class="sx-leve">Para igualar o melhor, o preço aqui precisaria ser cerca de <b>'+br(igual)+'</b>.</li>':'')+'</ul></article>';}).join('')+'</div>';
    var tab='<div class="sx-rola"><table class="an-tab"><thead><tr><th>Canal</th><th>Preço</th><th>Lucro/un</th><th>Margem</th><th>Retorno s/ custo</th><th>Preço p/ margem mín.</th><th>Lucro em 30 dias</th><th>Dias p/ meta</th></tr></thead><tbody>'
      +ok.map(function(x,i){var r=x.r; return '<tr class="'+(i===0&&top.r.lucro>0?'on':'')+'"><td>'+h(x.c.nome)+'</td><td>'+br(r.preco)+'</td><td class="'+(r.lucro>0?'g':'p')+'">'+br(r.lucro)+'</td><td>'+pc(r.margem)+'</td><td>'+(r.roi==null?'—':pc(r.roi))+'</td><td>'+(r.pMin?br(r.pMin):'—')+'</td><td>'+(r.vd>0?br(r.lucroDia*30):'—')+'</td><td>'+(r.diasMeta!=null?dd(r.diasMeta):'—')+'</td></tr>';}).join('')+'</tbody></table></div>';
    return banner+cards+tab;}
  function canaisHtml(p){
    if(!p) return '<div class="sx-vazio">Crie um produto na parte “Análise” para comparar os canais.</div>';
    return '<p class="sx-guia">O mesmo produto na Shopee, no Mercado Livre Clássico e no Premium, cada um com as suas taxas. Veja onde sobra mais e quanto precisaria cobrar nos outros para empatar.</p>'+psel()
      +'<section class="sx-bloco"><h4>Preço e frete em cada canal</h4><p class="sx-leve">Deixe vazio para usar o preço e o frete do produto. Digite se você cobra ou paga diferente em algum canal.</p><div class="an-cin">'
      +CAN.map(function(c){return '<div class="an-ci"><b>'+h(c.nome)+'</b><label><span>Preço (R$)</span><input data-an-c="preco'+c.k+'" inputmode="decimal" autocomplete="off" value="'+h(p['preco'+c.k])+'" placeholder="'+h(p.preco||'0,00')+'"></label><label><span>Frete que você paga (R$)</span><input data-an-c="frete'+c.k+'" inputmode="decimal" autocomplete="off" value="'+h(p['frete'+c.k])+'" placeholder="'+h(p.frete||'0,00')+'"></label></div>';}).join('')+'</div></section><div id="an-canres">'+canaisBody(p)+'</div>';}

  /* ── Funil de produtos ── */
  function boardHtml(){
    return '<div class="an-board">'+ETAPAS.map(function(e){var its=D.itens.filter(function(p){return (p.etapa||'Ideia')===e[0];});
      return '<section class="an-col an-e-'+e[0].toLowerCase()+'"><header><b>'+e[0]+'</b><span>'+its.length+'</span></header><small>'+e[1]+'</small>'
        +its.map(function(p){var r=calc(p), ck=checklist(p,r), i=ETAPAS.map(function(x){return x[0];}).indexOf(p.etapa||'Ideia'); return '<article class="an-fc'+(p.id===sel?' on':'')+'" data-an-fid="'+h(p.id)+'" tabindex="0"><b>'+h(p.nome||'Sem nome')+'</b><span class="sx-leve">'+h(p.canal)+'</span><div><span class="an-pill an-'+(r.v.k||'nada')+'">'+r.v.s+'</span> '+(r.v.k?'<em class="'+(r.lucro>0?'g':'p')+'">'+br(r.lucro)+'/un</em>':'')+'</div><small>Validação: '+ck.feitos+' de '+ck.total+'</small><div class="an-mv"><button data-an-mv="-1"'+(i<=0?' disabled':'')+' aria-label="Voltar etapa">◀</button><button data-an-mv="1"'+(i>=ETAPAS.length-1?' disabled':'')+' aria-label="Avançar etapa">▶</button></div></article>';}).join('')
        +'</section>';}).join('')+'</div>';}
  function dicaFunil(p,r,ck){
    if(p.etapa==='Teste'&&ck.feitos===ck.total) return '<span class="g">Tudo validado: este produto está pronto para ir para “Escalar”.</span>';
    if(p.etapa==='Escalar'&&r.v.k!=='bom') return '<span class="p">Atenção: a análise deste produto não está verde. Confira antes de investir mais.</span>';
    if(p.etapa==='Descartado'&&!String(p.nota||'').trim()) return '<span>Anote o motivo do descarte para não repetir o erro.</span>';
    if(p.etapa==='Ideia'&&r.v.k) return '<span>Já tem análise: dá para avançar para “Pesquisa”.</span>';
    return '';}
  function detalheBody(p){var r=calc(p), ck=checklist(p,r), cfg=D.cfg; return {prog:ck.feitos+' de '+ck.total+' itens validados',dica:dicaFunil(p,r,ck),a1:ck.ok1,a2:ck.ok2,r:r};}
  function funilHtml(p){
    if(!D.itens.length) return '<div class="sx-vazio">Nenhum produto ainda.</div><div class="an-barra"><button class="sx-ok" data-an-novo>+ Novo produto</button></div>';
    var d=detalheBody(p), cfg=D.cfg;
    return '<p class="sx-guia">Cada produto caminha da ideia até a decisão. Mova com ◀ ▶ e use a validação para não escalar no escuro.</p><div class="an-barra"><button class="sx-ok" data-an-novo>+ Novo produto</button></div><div id="an-board">'+boardHtml()+'</div>'
      +'<section class="sx-bloco an-fdet"><div class="an-fh"><h4>Validação do produto</h4>'+psel()+'</div><div class="an-grade"><label><span>Etapa</span><select data-an-c="etapa">'+ETAPAS.map(function(e){return '<option'+(e[0]===(p.etapa||'Ideia')?' selected':'')+'>'+e[0]+'</option>';}).join('')+'</select></label><div class="an-prog"><span>Progresso</span><b id="an-prog">'+d.prog+'</b></div></div>'
      +'<ul class="an-chk"><li class="auto '+(d.a1?'ok':'')+'"><i>'+(d.a1?'✔':'✖')+'</i>Margem acima de '+pc(cfg.margemMin)+' <small>(automático, vem da Análise)</small></li><li class="auto '+(d.a2?'ok':'')+'"><i>'+(d.a2?'✔':'✖')+'</i>Chega na meta em até '+cfg.diasMax+' dias <small>(automático, precisa de vendas por dia e meta)</small></li>'
      +CHK.map(function(k){return '<li><label><input type="checkbox" data-an-chk="'+k[0]+'"'+(p.chk&&p.chk[k[0]]?' checked':'')+'><span>'+k[1]+'</span></label></li>';}).join('')+'</ul>'
      +'<label class="an-nota"><span>Anotações e motivo da decisão</span><textarea data-an-c="nota" rows="3" placeholder="Fornecedor, links dos concorrentes, resultado do teste, por que escalou ou descartou…">'+h(p.nota)+'</textarea></label><p id="an-dica" class="an-dica">'+d.dica+'</p></section>';}

  /* ── montagem ── */
  function cfgHtml(){var c=D.cfg, f=function(k,r){return '<label><span>'+r+'</span><input data-an-cfg="'+k+'" inputmode="decimal" value="'+h(String(c[k]).replace('.',','))+'"></label>';};
    return '<details class="sx-bloco an-cfg"><summary>Suas regras e taxas</summary><div class="an-grade">'+f('margemMin','Margem mínima que aceita (%)')+f('diasMax','Prazo máximo para a meta (dias)')+f('mlC','Mercado Livre Clássico: comissão média (%)')+f('mlP','Mercado Livre Premium: comissão média (%)')+f('mlFixa','Mercado Livre: custo por unidade abaixo de R$ 79 (R$)')+'</div>'
      +'<p class="sx-leve">Shopee (CNPJ, desde 1º/10/2026): 20% + R$ 4,50 até R$ 79,99; 14% + R$ 16 (R$ 80 a 99,99), R$ 20 (R$ 100 a 199,99) ou R$ 26 (a partir de R$ 200). Vendedor CPF com mais de 450 pedidos em 90 dias paga R$ 3 a mais por item. No Mercado Livre a comissão muda por categoria. Taxas mudam: confira na Central do Vendedor e, se a sua for diferente, preencha “Comissão” e “Taxa fixa” no produto.</p></details>';}
  window.sisAnaliseApi={ler:ler,salvar:salvar,getD:function(){return D;},getSel:function(){return sel;},setSel:function(s){sel=s;},calc:calc,auto:auto,n:n,ov:ov,br:br,pc:pc,dd:dd,h:h,vazio:vazio,CAN:CAN};
  window.sisAnalise=function(box){
    ler(); if(!D.itens.some(function(p){return p.id===sel;})) sel=D.itens.length?D.itens[0].id:'';
    function atual(){return D.itens.find(function(p){return p.id===sel;});}
    function ver(){var p=atual();
      var corpo=sub==='canais'?canaisHtml(p):sub==='funil'?funilHtml(p):analiseHtml(p);
      box.innerHTML=(aviso?'<div class="sx-alerta">'+h(aviso)+'</div>':'')+'<nav class="an-sub">'+[['analise','Análise'],['canais','Comparar canais'],['funil','Funil de produtos']].map(function(s){return '<button data-an-sub="'+s[0]+'" class="'+(s[0]===sub?'on':'')+'">'+s[1]+'</button>';}).join('')+'</nav>'+corpo+cfgHtml()
        +'<footer class="sx-rodape"><button data-an-bk>Baixar backup</button><label class="sx-imp">Restaurar backup<input type="file" accept=".json" data-an-rs></label></footer>';}
    function atualiza(){var p=atual(); if(!p) return;
      if(sub==='analise'){box.querySelector('#an-lista').innerHTML=listaHtml(); var rb=box.querySelector('#an-rankb'); if(rb) rb.innerHTML=rankBody(); box.querySelector('#an-res').innerHTML=resultadoHtml(p);
        var a=auto(p.canal,n(p.preco)), c=box.querySelector('[data-an-c=com]'), f=box.querySelector('[data-an-c=fixa]'); if(c) c.placeholder='auto: '+a.com.toLocaleString('pt-BR'); if(f) f.placeholder='auto: '+a.fixa.toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2});}
      else if(sub==='canais') box.querySelector('#an-canres').innerHTML=canaisBody(p);
      else if(sub==='funil'){box.querySelector('#an-board').innerHTML=boardHtml(); var d=detalheBody(p); box.querySelector('#an-prog').textContent=d.prog; box.querySelector('#an-dica').innerHTML=d.dica;
        var li=box.querySelectorAll('.an-chk li.auto'); [d.a1,d.a2].forEach(function(ok,i){if(li[i]){li[i].classList.toggle('ok',ok); li[i].querySelector('i').textContent=ok?'✔':'✖';}});}}
    box.addEventListener('input',function(ev){var e=ev.target, p=atual();
      if(e.dataset.anC&&p){p[e.dataset.anC]=e.value; salvar(); atualiza(); return;}
      if(e.dataset.anCfg){var v=n(e.value); if(v>=0){D.cfg[e.dataset.anCfg]=v; salvar(); atualiza();}}});
    box.addEventListener('change',function(ev){var e=ev.target, p=atual();
      if(e.hasAttribute('data-an-chk')&&p){p.chk=p.chk||{}; p.chk[e.dataset.anChk]=e.checked; salvar(); atualiza(); return;}
      if(e.hasAttribute('data-an-psel')){sel=e.value; ver(); return;}
      if(e.hasAttribute('data-an-crit')){crit=e.value; var rb=box.querySelector('#an-rankb'); if(rb) rb.innerHTML=rankBody(); return;}
      if(e.hasAttribute('data-an-rs')&&e.files[0]){e.files[0].text().then(function(t){try{var x=JSON.parse(t); if(!x||!Array.isArray(x.itens)) throw 0; x.itens.forEach(function(i){if(i&&/^[a-z0-9]+$/.test(i.id)&&CANAIS.indexOf(i.canal)>-1&&!D.itens.some(function(y){return y.id===i.id;})){D.itens.push(Object.assign(vazio(),i)); if(!sel) sel=i.id;}}); salvar();}catch(er){aviso='Esse arquivo não é um backup da Análise de produto.';} ver();});}});
    box.addEventListener('click',function(ev){
      var b=ev.target.closest('button');
      var tr=ev.target.closest('[data-an-sel]'); if(tr&&!b){sel=tr.dataset.anSel; ver(); var ed=box.querySelector('.an-ed'); if(ed) ed.scrollIntoView({block:'nearest'}); return;}
      var fc=ev.target.closest('[data-an-fid]'); if(fc&&!b){sel=fc.dataset.anFid; ver(); return;}
      if(!b) return;
      if(b.dataset.anSub){sub=b.dataset.anSub; ver(); return;}
      if(b.hasAttribute('data-an-mv')){var c=b.closest('[data-an-fid]'), q=D.itens.find(function(y){return y.id===c.dataset.anFid;}); if(!q) return; var i=ETAPAS.map(function(x){return x[0];}).indexOf(q.etapa||'Ideia')+(+b.dataset.anMv); if(i<0||i>=ETAPAS.length) return; q.etapa=ETAPAS[i][0]; sel=q.id; salvar(); ver(); return;}
      if(b.hasAttribute('data-an-novo')){var p=vazio(); D.itens.push(p); sel=p.id; salvar(); if(sub==='canais') sub='analise'; ver(); var inp=box.querySelector('[data-an-c=nome]'); if(inp){inp.scrollIntoView({block:'center'}); inp.focus({preventScroll:true});} return;}
      if(b.hasAttribute('data-an-dup')){var o=atual(); if(!o) return; var cp=Object.assign({},o,{id:novoId(),nome:(o.nome||'Produto')+' (cópia)',chk:Object.assign({},o.chk),etapa:'Ideia'}); D.itens.push(cp); sel=cp.id; salvar(); ver(); return;}
      if(b.hasAttribute('data-an-del')){if(!b.dataset.c){b.dataset.c=1; b.textContent='Clique de novo para excluir'; return;} D.itens=D.itens.filter(function(y){return y.id!==sel;}); sel=D.itens.length?D.itens[0].id:''; salvar(); ver(); return;}
      if(b.hasAttribute('data-an-bk')){var a=document.createElement('a'); a.href=URL.createObjectURL(new Blob([JSON.stringify(D)],{type:'application/json'})); a.download='marketplaces-analise-backup.json'; a.click();}});
    box.addEventListener('keydown',function(ev){var t=ev.target.closest&&ev.target.closest('[data-an-sel],[data-an-fid]'); if(t&&ev.target===t&&(ev.key==='Enter'||ev.key===' ')){ev.preventDefault(); sel=t.dataset.anSel||t.dataset.anFid; ver();}});
    ver();
  };
})();
