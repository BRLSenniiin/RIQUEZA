// ══════════════════════════════════════════════════════════════════════════
// js/central/financeiro.js — CONTROLE FINANCEIRO: contas, lançamentos (planilha), orçamento, fluxo de caixa e metas
// ══════════════════════════════════════════════════════════════════════════
// QUANDO MEXER: para mudar contas, categorias, orçamento, metas ou o que a tela Financeiro calcula.
// COMO: os dados ficam em S.ext.financeiro = { contas, lanc, orc, metas }.
//   LIGAÇÃO COM O RESTO: cada conta pode ser ligada a "sistemas" (ex.: a conta Banca ligada ao sistema Opções binárias).
//   O saldo da conta = saldo inicial + lançamentos + resultado (valor) dos registros desses sistemas.
//   Assim, o que você opera na Planilha e anota no Diário entra no saldo e no patrimônio sozinho.
//   O Cockpit lê este módulo por JR.fin (patrimonio, orcamentoMes, metasResumo, temContas).
// ══════════════════════════════════════════════════════════════════════════
(function(J){
  var M={k:'',conta:'',tab:'lanc'}, Q={tipo:'out',data:'',desc:'',cat:'',conta:'',destino:'',valor:''}, grade=null;
  var CAT_OUT=['Moradia','Alimentação','Transporte','Saúde','Lazer','Educação','Assinaturas','Impostos e taxas','Investimentos','Outros'];
  var CAT_IN=['Salário','Renda extra','Dividendos','Vendas','Reembolso','Outros'];
  var TIPOS=[{id:'corrente',l:'Conta corrente'},{id:'reserva',l:'Reserva'},{id:'banca',l:'Banca de trading'},{id:'invest',l:'Investimentos'},{id:'cartao',l:'Cartão / dívida'},{id:'outra',l:'Outra'}];
  var PAL=['#5fe0c8','#ffd36b','#9a8cff','#ff8a78','#6ea8ff','#e29ad8','#a0d468','#f5a85a','#8de0ff','#c9b28a'];
  function A(){return J.api;}
  function esc(s){return A().esc(s);}
  function F(){return A().S.ext.financeiro;}
  function r2(v){return Math.round(v*100)/100;}
  function mes(){return M.k||A().mkNow();}

  /* ── dados ── */
  function normalizar(x){
    var n=function(v,d,mn,mx){v=typeof v==='number'&&isFinite(v)?v:d;return Math.max(mn,Math.min(mx,v));};
    var s=function(v,m){return typeof v==='string'?v.slice(0,m):'';};
    x=(x&&typeof x==='object')?x:{};
    var o={contas:[],lanc:[],orc:{},metas:[]};
    (Array.isArray(x.contas)?x.contas:[]).forEach(function(c){ if(c&&c.id) o.contas.push({id:s(String(c.id),60),nome:s(c.nome,60)||'Conta',tipo:TIPOS.some(function(t){return t.id===c.tipo;})?c.tipo:'outra',saldo0:n(c.saldo0,0,-1e12,1e12),cor:/^#[0-9a-fA-F]{6}$/.test(c.cor)?c.cor:PAL[0],sistemas:Array.isArray(c.sistemas)?c.sistemas.map(function(v){return s(String(v),60);}).slice(0,30):[],ativo:c.ativo!==false}); });
    (Array.isArray(x.lanc)?x.lanc:[]).forEach(function(l){ if(l&&l.id&&/^\d{4}-\d{2}-\d{2}$/.test(l.data)) o.lanc.push({id:s(String(l.id),60),data:l.data,tipo:(l.tipo==='in'||l.tipo==='tr')?l.tipo:'out',desc:s(l.desc,120),cat:s(l.cat,40),conta:s(String(l.conta||''),60),destino:s(String(l.destino||''),60),valor:n(l.valor,0,0,1e12),t:n(l.t,0,0,1e15)}); });
    if(x.orc&&typeof x.orc==='object') Object.keys(x.orc).slice(0,60).forEach(function(k){ var v=x.orc[k]; if(typeof v==='number'&&isFinite(v)&&v>0) o.orc[k.slice(0,40)]=v; });
    (Array.isArray(x.metas)?x.metas:[]).forEach(function(m){ if(m&&m.id) o.metas.push({id:s(String(m.id),60),nome:s(m.nome,60)||'Meta',alvo:n(m.alvo,0,0,1e13),conta:s(String(m.conta||''),60),prazo:/^\d{4}-\d{2}-\d{2}$/.test(m.prazo)?m.prazo:''}); });
    return o;
  }
  function contas(){return F().contas.filter(function(c){return c.ativo!==false;});}
  function contaPor(id){return A().byId(F().contas,id);}
  function pnl(c,ate,de){
    var set={},s=0; c.sistemas.forEach(function(i){set[i]=1;});
    A().S.registros.forEach(function(r){ if(set[r.sistemaId]&&r.valor!=null&&(!ate||r.data<=ate)&&(!de||r.data>=de)) s+=r.valor; });
    return s;
  }
  function saldo(c,ate){
    var s=c.saldo0;
    F().lanc.forEach(function(l){ if(ate&&l.data>ate) return; if(l.tipo==='in'&&l.conta===c.id) s+=l.valor; else if(l.tipo==='out'&&l.conta===c.id) s-=l.valor; else if(l.tipo==='tr'){ if(l.conta===c.id) s-=l.valor; if(l.destino===c.id) s+=l.valor; } });
    return r2(s+pnl(c,ate));
  }
  function patrimonio(ate){return r2(contas().reduce(function(a,c){return a+saldo(c,ate);},0));}
  function ligados(){var m={};contas().forEach(function(c){c.sistemas.forEach(function(i){m[i]=1;});});return m;}
  function resMes(k){
    var e=0,sd=0,cats={},tr=0,lg=ligados();
    F().lanc.forEach(function(l){ if(l.data.slice(0,7)!==k) return; if(l.tipo==='in') e+=l.valor; else if(l.tipo==='out'){ sd+=l.valor; var c=l.cat||'Outros'; cats[c]=(cats[c]||0)+l.valor; } });
    A().S.registros.forEach(function(r){ if(r.data.slice(0,7)===k&&lg[r.sistemaId]&&r.valor!=null) tr+=r.valor; });
    var saldoMes=e+tr-sd, base=e+(tr>0?tr:0);
    return {e:r2(e),s:r2(sd),t:r2(tr),saldo:r2(saldoMes),cats:cats,taxa:base>0?saldoMes/base*100:null};
  }
  function kShift(k,d){var a=A(),p=a.parts(k+'-01'),x=new Date(p.y,p.m+d,1);return x.getFullYear()+'-'+a.pad(x.getMonth()+1);}
  function ultimoDia(k){var a=A(),p=a.parts(k+'-01');return a.dstr(new Date(p.y,p.m+1,0));}
  function serie(n){
    var out=[],k=A().mkNow(),i; for(i=n-1;i>=0;i--){ var kk=kShift(k,-i), r=resMes(kk); out.push({k:kk,e:r.e,s:r.s,t:r.t,pat:patrimonio(ultimoDia(kk))}); } return out;
  }
  function orcamentoMes(){
    var k=A().mkNow(), r=resMes(k), o=F().orc;
    return Object.keys(o).map(function(c){var g=r.cats[c]||0;return {cat:c,gasto:g,limite:o[c],p:g/o[c]*100};}).sort(function(a,b){return b.p-a.p;});
  }
  function metaInfo(m){
    var a=A(), c=m.conta?contaPor(m.conta):null, atual=c?saldo(c):patrimonio(), p=m.alvo>0?Math.max(0,atual/m.alvo*100):0, eta='';
    var ate0=ultimoDia(kShift(a.mkNow(),-3)), antes=c?saldo(c,ate0):patrimonio(ate0), rit=(atual-antes)/3;   // ritmo = quanto a própria conta/patrimônio cresceu por mês nos últimos 3 meses
    if(atual>=m.alvo) eta='batida ✓';
    else if(rit>0){ var meses=Math.ceil((m.alvo-atual)/rit); eta='~'+meses+(meses===1?' mês':' meses'); }
    var preciso=null;
    if(m.prazo&&atual<m.alvo){ var hoje=new Date(), pz=a.parts(m.prazo), mm=(pz.y-hoje.getFullYear())*12+(pz.m-hoje.getMonth()); if(mm>0) preciso=(m.alvo-atual)/mm; }
    return {atual:atual,p:p,eta:eta,preciso:preciso};
  }
  function metasResumo(){return F().metas.map(function(m){var i=metaInfo(m);return {nome:m.nome,p:i.p,eta:i.eta};}).sort(function(a,b){return b.p-a.p;});}
  J.fin={temContas:function(){return contas().length>0;},patrimonio:function(){return patrimonio();},orcamentoMes:orcamentoMes,metasResumo:metasResumo};

  /* ── gráficos ── */
  function fluxoSVG(ser){
    var a=A(),W=660,H=230,pl=58,pr=12,pt=14,pb=28,n=ser.length,mx=1,mn=0;
    ser.forEach(function(m){mx=Math.max(mx,m.e,m.t);mn=Math.min(mn,-m.s,m.t);});
    if(mx===mn) mx=mn+1;
    function Y(v){return pt+(H-pt-pb)*(1-(v-mn)/(mx-mn));}
    var g=(W-pl-pr)/n, bw=g*0.24, h='', i, z=Y(0), ticks='';
    for(i=0;i<=4;i++){ var v=mn+(mx-mn)*i/4,y=Y(v); ticks+='<line x1="'+pl+'" x2="'+(W-pr)+'" y1="'+y.toFixed(1)+'" y2="'+y.toFixed(1)+'" class="gl"/><text x="'+(pl-8)+'" y="'+(y+4).toFixed(1)+'" text-anchor="end">'+a.nf(v,0)+'</text>'; }
    ser.forEach(function(m,j){
      var x0=pl+j*g+g*0.12;
      function bar(v,off,cor,tt){ var y1=Y(Math.max(v,0)),y2=Y(Math.min(v,0)),hh=Math.max(Math.abs(y2-y1),v?1.5:0); return '<rect x="'+(x0+off).toFixed(1)+'" y="'+y1.toFixed(1)+'" width="'+bw.toFixed(1)+'" height="'+hh.toFixed(1)+'" rx="2" fill="'+cor+'" opacity=".92"><title>'+esc(tt)+'</title></rect>'; }
      var p=a.parts(m.k+'-01'), lb=a.MES3[p.m];
      h+=bar(m.e,0,'#5fe0c8',lb+' · Entradas '+a.money(m.e))+bar(-m.s,bw+2,'#ff8a78',lb+' · Saídas '+a.money(m.s))+bar(m.t,(bw+2)*2,'#ffd36b',lb+' · Trading '+a.sgn(m.t))
       +'<text x="'+(x0+bw*1.6).toFixed(1)+'" y="'+(H-8)+'" text-anchor="middle">'+lb+'</text>';
    });
    return '<svg class="jr-viz" viewBox="0 0 '+W+' '+H+'" role="img" aria-label="Fluxo de caixa dos últimos 12 meses">'+ticks+'<line x1="'+pl+'" x2="'+(W-pr)+'" y1="'+z.toFixed(1)+'" y2="'+z.toFixed(1)+'" class="zl"/>'+h+'</svg>'
     +'<div class="jr-leg" style="margin-top:6px"><span><i class="jr-dot" style="background:#5fe0c8"></i>Entradas</span><span><i class="jr-dot" style="background:#ff8a78"></i>Saídas</span><span><i class="jr-dot" style="background:#ffd36b"></i>Resultado de trading</span></div>';
  }

  /* ── planilha de lançamentos ── */
  function visiveis(){
    return F().lanc.filter(function(l){ return l.data.slice(0,7)===mes()&&(!M.conta||l.conta===M.conta||l.destino===M.conta); }).sort(function(x,y){return x.data<y.data?-1:(x.data>y.data?1:x.t-y.t);});
  }
  function optsContas(vazio){var o=vazio?[{v:'',l:'—'}]:[]; contas().forEach(function(c){o.push({v:c.id,l:c.nome});}); return o;}
  function nomeConta(id){var c=contaPor(id);return c?c.nome:'—';}
  function catsLista(){ var m={},l=[]; CAT_OUT.concat(CAT_IN).concat(F().lanc.map(function(x){return x.cat;})).forEach(function(c){ if(c&&!m[c]){m[c]=1;l.push(c);} }); return l; }
  function colunas(){
    var a=A(), sv=function(fn){return function(l,v){fn(l,v);a.save();};};
    return [
     {k:'data',t:'Data',tipo:'data',w:92,get:function(l){return l.data;},set:sv(function(l,v){l.data=v;})},
     {k:'tipo',t:'Tipo',tipo:'sel',w:96,opts:[{v:'in',l:'↑ Entrada'},{v:'out',l:'↓ Saída'},{v:'tr',l:'⇄ Transf.'}],keys:{e:'in',s:'out',t:'tr',entrada:'in',receita:'in',saida:'out','saída':'out',despesa:'out',transf:'tr','transferência':'tr',transferencia:'tr'},get:function(l){return l.tipo;},set:sv(function(l,v){l.tipo=v; if(v!=='tr') l.destino='';}),
       exib:function(l){return '<span class="jf-tp '+l.tipo+'">'+(l.tipo==='in'?'↑ Entrada':(l.tipo==='out'?'↓ Saída':'⇄ Transf.'))+'</span>';}},
     {k:'desc',t:'Descrição',tipo:'texto',w:210,max:120,get:function(l){return l.desc;},set:sv(function(l,v){l.desc=v;})},
     {k:'cat',t:'Categoria',tipo:'texto',w:130,max:40,lista:catsLista,get:function(l){return l.cat;},set:sv(function(l,v){l.cat=v;})},
     {k:'conta',t:'Conta',tipo:'sel',w:128,opts:optsContas(false),get:function(l){return l.conta;},set:sv(function(l,v){l.conta=v;}),exib:function(l){return esc(nomeConta(l.conta));}},
     {k:'destino',t:'Destino',tipo:'sel',w:128,opts:optsContas(true),get:function(l){return l.destino;},set:function(l,v){ if(l.tipo!=='tr'&&v){return false;} l.destino=v; a.save(); },exib:function(l){return l.tipo==='tr'?esc(nomeConta(l.destino)):'<span class="jr-neu">—</span>';}},
     {k:'valor',t:'Valor',tipo:'num',num:true,w:110,min:0,get:function(l){return l.valor;},set:sv(function(l,v){l.valor=v;}),val:function(l){return l.tipo==='in'?l.valor:(l.tipo==='out'?-l.valor:null);},
       exib:function(l){return '<span class="'+(l.tipo==='in'?'jr-pos':(l.tipo==='out'?'jr-neg':'jr-neu'))+'">'+(l.tipo==='in'?'+':(l.tipo==='out'?'−':''))+a.money(l.valor)+'</span>';},fmtN:function(v){return a.sgn(v);}}
    ];
  }
  function montarGrade(){
    var a=A();
    grade=J.grade.criar({
      id:'fin',rotulo:'Lançamentos',cols:colunas(),linhas:visiveis,vazio:'Nenhum lançamento neste mês. Use o formulário acima ou cole linhas do Excel (Ctrl+V).',
      linhaCls:function(l){return 'jf-r-'+l.tipo;},
      acoes:function(l){return '<button class="jg-ab dng" data-jr="fin-del" data-id="'+esc(l.id)+'" title="Excluir lançamento" aria-label="Excluir lançamento">'+a.ic('trash',13)+'</button>';},
      rodape:function(rows){var e=0,s=0;rows.forEach(function(l){if(l.tipo==='in')e+=l.valor;else if(l.tipo==='out')s+=l.valor;});return {desc:'<b>'+rows.length+'</b> lançamentos',valor:'<b class="'+a.cls(e-s)+'">'+a.sgn(r2(e-s))+'</b>'};},
      dica:'Enter/digitar edita · E/S/T muda o tipo · Ctrl+V cola do Excel (Data, Tipo, Descrição, Categoria, Conta, Destino, Valor)',
      novaLinha:function(){return novoLanc({});},
      aoNovaLinha:function(){var l=novoLanc({}); grade.sel={r:l.id,c:'desc',m:'cell'}; M.editar=true; a.drawMain();},
      aoMudar:function(){ a.drawMain(); }
    });
    return grade;
  }
  function novoLanc(o){
    var a=A(), l={id:a.uid(),data:o.data||a.today(),tipo:o.tipo||'out',desc:o.desc||'',cat:o.cat||'',conta:o.conta||(contas()[0]?contas()[0].id:''),destino:o.destino||'',valor:o.valor||0,t:Date.now()};
    F().lanc.push(l); a.save(); return l;
  }

  /* ── tela ── */
  function card(tit,icn,corpo,span,extra){var a=A();return '<section class="jc-card '+span+'"><header><span>'+a.ic(icn,14)+tit+'</span>'+(extra||'')+'</header><div class="jc-b">'+corpo+'</div></section>';}
  function render(a){
    var f=F(), V=J.viz, k=mes(), mp=a.parts(k+'-01'), cs=contas(), r=resMes(k), pat=patrimonio(), ser=serie(12); montarGrade();
    var h='';
    if(!f.contas.length){
      h+='<div class="jf-hero jf-vazio"><div class="jc-eyebrow">CONTROLE FINANCEIRO</div><h2 class="jr-h">Comece pelas suas <em>contas</em></h2><p class="jr-sub" style="margin:8px auto 18px">Cadastre onde o seu dinheiro está (conta corrente, reserva, banca de trading). O saldo da banca anda sozinho com os resultados da Planilha e do Diário.</p>'
       +'<div class="jr-actions" style="justify-content:center"><button class="jr-lever" data-jr="fin-seed">'+a.ic('wallet',16)+'Criar contas padrão</button><button class="jr-btn sec" data-jr="fin-conta">'+a.ic('plus',13)+'Criar a minha conta</button></div></div>';
      return h;
    }
    // topo
    var poup=r.taxa;
    h+='<div class="jf-hero"><div class="jf-h-l"><div class="jc-eyebrow">PATRIMÔNIO TOTAL</div><div class="jc-big">'+V.num('fin-pat',pat,'money',a.cls(pat))+'</div>'
      +'<div class="jc-chips"><div class="jc-chip jr-pos"><small>ENTRADAS · '+a.MES3[mp.m].toUpperCase()+'</small><b>'+V.num('f-e',r.e,'money')+'</b></div><div class="jc-chip jr-neg"><small>SAÍDAS</small><b>'+V.num('f-s',r.s,'money')+'</b></div><div class="jc-chip '+a.cls(r.t)+'"><small>TRADING</small><b>'+V.num('f-t',r.t,'sgn')+'</b></div><div class="jc-chip '+a.cls(r.saldo)+'"><small>SALDO DO MÊS</small><b>'+V.num('f-sm',r.saldo,'sgn')+'</b></div></div></div>'
      +'<div class="jf-h-r">'+V.ring(poup,{rot:'Taxa de poupança',key:'f-poup',sub:poup===null?'sem entradas no mês':'do que entrou ficou',cor:poup!==null&&poup>=0?'#5fe0c8':'#ff8a78',cor2:'#ffd36b'})+'</div></div>';
    // contas
    var kk=a.mkNow(), ini=kk+'-01';
    h+='<div class="jf-bar"><div class="jb-mes"><button class="jr-ib" data-jr="fin-prev" aria-label="Mês anterior">'+a.ic('arl')+'</button><b>'+a.MESES[mp.m]+' '+mp.y+'</b><button class="jr-ib" data-jr="fin-next" aria-label="Próximo mês">'+a.ic('arr')+'</button></div><span class="jb-sp"></span><button class="jr-btn sec" data-jr="fin-conta">'+a.ic('plus',13)+'Conta</button><button class="jr-btn sec" data-jr="fin-meta">'+a.ic('target',13)+'Meta</button><button class="jr-btn sec" data-jr="fin-csv">'+a.ic('dl',13)+'CSV</button></div>';
    h+='<div class="jf-contas">'+cs.map(function(c){
      var sd=saldo(c), delta=pnl(c,null,ini)+f.lanc.reduce(function(s,l){ if(l.data<ini) return s; return s+(l.tipo==='in'&&l.conta===c.id?l.valor:(l.tipo==='out'&&l.conta===c.id?-l.valor:(l.tipo==='tr'?(l.conta===c.id?-l.valor:(l.destino===c.id?l.valor:0)):0))); },0);
      var lig=c.sistemas.map(function(i){return a.sisName(i);}).filter(function(x){return x!=='Sem sistema';});
      return '<div class="jf-conta'+(M.conta===c.id?' on':'')+'" style="--c:'+esc(c.cor)+'"><button class="jf-cn" data-jr="fin-filtro" data-id="'+esc(c.id)+'" title="Filtrar lançamentos desta conta"><span class="jf-ct">'+esc(TIPOS.filter(function(t){return t.id===c.tipo;})[0].l)+'</span><b>'+esc(c.nome)+'</b></button>'
       +'<div class="jf-sd '+(sd<0?'jr-neg':'')+'">'+V.num('cs-'+c.id,sd,'money')+'</div><div class="jf-dl '+a.cls(delta)+'">'+a.sgn(r2(delta))+' no mês</div>'
       +(lig.length?'<div class="jf-lg">'+a.ic('layers',11)+' soma '+esc(lig.join(', '))+'</div>':'')+'<button class="jf-ed" data-jr="fin-conta" data-id="'+esc(c.id)+'" aria-label="Editar conta" title="Editar conta">'+a.ic('edit',13)+'</button></div>';}).join('')+'</div>';
    // gráficos
    var cats=Object.keys(r.cats).map(function(c,i){return {l:c,v:r.cats[c],c:PAL[i%PAL.length]};}).sort(function(x,y){return y.v-x.v;});
    h+='<div class="jc-grid" style="margin-top:16px">'
      +card('Fluxo de caixa · 12 meses','chart',fluxoSVG(ser),'jc-s7')
      +card('Para onde foi o dinheiro · '+a.MES3[mp.m],'pie',V.donut(cats,{centro:a.money(r.s),sub:'saídas',vazio:'Sem saídas neste mês.'}),'jc-s5')
      +card('Patrimônio ao longo do tempo','gauge',V.area(ser.map(function(m){var p=a.parts(m.k+'-01');return {l:a.MES3[p.m],y:m.pat};}),{h:200,rotulo:'Patrimônio',vazio:'Precisa de pelo menos 2 meses.',fmt:function(v){return a.nf(v,0);}}),'jc-s12')
      +'</div>';
    // lançamentos
    var q=Q; if(!q.data) q.data=''; if(!q.conta||!contaPor(q.conta)) q.conta=cs[0]?cs[0].id:'';
    h+='<div class="jf-sec"><div class="jf-sec-h"><span>'+a.ic('table',15)+' Lançamentos</span>'+(M.conta?'<button class="jr-btn sec sm" data-jr="fin-filtro" data-id="">filtro: '+esc(nomeConta(M.conta))+' ✕</button>':'')+'</div>'
      +'<div class="jf-add"><select class="jr-sel" data-jf-q="tipo" aria-label="Tipo"><option value="out"'+(q.tipo==='out'?' selected':'')+'>↓ Saída</option><option value="in"'+(q.tipo==='in'?' selected':'')+'>↑ Entrada</option><option value="tr"'+(q.tipo==='tr'?' selected':'')+'>⇄ Transferência</option></select>'
      +'<input class="jr-in" data-jf-q="data" placeholder="data (hoje)" value="'+esc(q.data)+'" aria-label="Data" style="max-width:112px">'
      +'<input class="jr-in" data-jf-q="desc" placeholder="Descrição" value="'+esc(q.desc)+'" aria-label="Descrição" style="flex:2;min-width:150px">'
      +'<input class="jr-in" data-jf-q="cat" list="jf-cats" placeholder="Categoria" value="'+esc(q.cat)+'" aria-label="Categoria" style="max-width:150px"><datalist id="jf-cats">'+catsLista().map(function(c){return '<option value="'+esc(c)+'">';}).join('')+'</datalist>'
      +'<select class="jr-sel" data-jf-q="conta" aria-label="Conta">'+optsContas(false).map(function(o){return '<option value="'+esc(o.v)+'"'+(q.conta===o.v?' selected':'')+'>'+esc(o.l)+'</option>';}).join('')+'</select>'
      +(q.tipo==='tr'?'<select class="jr-sel" data-jf-q="destino" aria-label="Conta destino"><option value="">→ destino</option>'+optsContas(false).map(function(o){return '<option value="'+esc(o.v)+'"'+(q.destino===o.v?' selected':'')+'>'+esc(o.l)+'</option>';}).join('')+'</select>':'')
      +'<input class="jr-in" data-jf-q="valor" inputmode="decimal" placeholder="Valor" value="'+esc(q.valor)+'" aria-label="Valor" style="max-width:110px"><button class="jr-lever sm" data-jr="fin-add">'+a.ic('plus',14)+'Lançar</button></div>'
      +grade.html()+'</div>';
    // orçamento + metas
    var orc=f.orc, cu=r.cats, todas={}; Object.keys(orc).forEach(function(c){todas[c]=1;}); Object.keys(cu).forEach(function(c){todas[c]=1;});
    var linhasO=Object.keys(todas).map(function(c){var g=cu[c]||0,l=orc[c]||0;return {c:c,g:g,l:l,p:l?g/l*100:0};}).sort(function(x,y){return (y.l?1:0)-(x.l?1:0)||y.p-x.p||y.g-x.g;});
    var hO=linhasO.length?linhasO.map(function(x){ var cor=!x.l?'#8a7d5e':(x.p>=100?'#ff8a78':(x.p>=80?'#ffd36b':'#5fe0c8'));
      return '<div class="jf-or"><div class="jf-or-t"><span>'+esc(x.c)+'</span><span><b>'+a.money(x.g)+'</b> de <input class="jf-lim" data-jf-o="'+esc(x.c)+'" inputmode="decimal" value="'+(x.l?esc(String(x.l).replace('.',',')):'')+'" placeholder="limite" aria-label="Limite de '+esc(x.c)+'"></span></div><div class="jr-hb-b"><i style="width:'+Math.max(2,Math.min(100,x.p))+'%;background:'+cor+'"></i></div></div>'; }).join(''):'<div class="jc-vz">Sem gastos neste mês. Defina limites digitando em "limite".</div>';
    hO+='<div class="jf-or-add"><input class="jr-in" id="jf-oc" list="jf-cats" placeholder="Nova categoria" aria-label="Categoria do limite"><input class="jr-in" id="jf-ov" inputmode="decimal" placeholder="Limite mensal" aria-label="Limite mensal"><button class="jr-btn sm" data-jr="fin-orc-add">'+a.ic('plus',12)+'Definir</button></div>';
    var hM=f.metas.length?f.metas.map(function(m){ var i=metaInfo(m),cc=m.conta?contaPor(m.conta):null;
      return '<div class="jf-meta"><div class="jf-or-t"><span><b>'+esc(m.nome)+'</b> <small>'+esc(cc?cc.nome:'patrimônio total')+'</small></span><button class="jf-ed sm" data-jr="fin-meta" data-id="'+esc(m.id)+'" aria-label="Editar meta">'+a.ic('edit',12)+'</button></div><div class="jr-hb-b"><i style="width:'+Math.max(2,Math.min(100,i.p))+'%;background:linear-gradient(90deg,#9a8cff,#5fe0c8)"></i></div>'
       +'<div class="jf-mi"><span>'+a.money(i.atual)+' de '+a.money(m.alvo)+' · <b>'+Math.round(i.p)+'%</b></span><span>'+(i.eta?'no ritmo atual: '+esc(i.eta):'sem ritmo positivo ainda')+(i.preciso?' · precisa guardar '+a.money(i.preciso)+'/mês até '+esc(a.fmtD(m.prazo)):'')+'</span></div></div>'; }).join(''):'<div class="jc-vz">Crie metas: reserva de emergência, viagem, banca de R$ 5.000... A Central calcula o seu ritmo e quando você chega lá.</div>';
    h+='<div class="jc-grid" style="margin-top:16px">'+card('Orçamento do mês','pie',hO,'jc-s7')+card('Metas','target',hM,'jc-s5')+'</div>';
    return h;
  }
  function depois(a){
    if(!grade) return; grade.restaurar(!M.editar);
    if(M.editar){ M.editar=false; grade.mostrarSel(true); setTimeout(function(){grade.editar();},30); } else grade.aplicarMov();
  }

  /* ── formulários em gaveta ── */
  function formConta(id){
    var a=A(), c=id?contaPor(id):null, S=a.S; c=c||{nome:'',tipo:'corrente',saldo0:0,cor:PAL[0],sistemas:[],ativo:true};
    return '<div class="jr-form"><div><label class="jr-lbl" for="jf-c-n">Nome</label><input class="jr-in" id="jf-c-n" maxlength="60" value="'+esc(c.nome)+'"></div>'
     +'<div><label class="jr-lbl" for="jf-c-t">Tipo</label><select class="jr-sel" id="jf-c-t">'+TIPOS.map(function(t){return '<option value="'+t.id+'"'+(c.tipo===t.id?' selected':'')+'>'+t.l+'</option>';}).join('')+'</select></div>'
     +'<div><label class="jr-lbl" for="jf-c-s">Saldo inicial</label><input class="jr-in" id="jf-c-s" inputmode="decimal" value="'+esc(String(c.saldo0).replace('.',','))+'"></div>'
     +'<div><span class="jr-lbl">Cor</span><div class="jr-sw">'+PAL.map(function(p,i){return '<input type="radio" name="jf-c-cor" id="jf-cc'+i+'" value="'+p+'"'+(c.cor===p?' checked':'')+'><label for="jf-cc'+i+'" style="background:'+p+'"></label>';}).join('')+'</div></div>'
     +'<div class="full"><span class="jr-lbl">Soma o resultado destes sistemas (ligação com o Diário e a Planilha)</span><div class="jf-chk">'+(S.sistemas.length?S.sistemas.map(function(s){return '<label><input type="checkbox" name="jf-c-sis" value="'+esc(s.id)+'"'+(c.sistemas.indexOf(s.id)>-1?' checked':'')+'> <i class="jr-dot" style="background:'+esc(s.cor)+'"></i>'+esc(s.nome)+'</label>';}).join(''):'<span class="jr-kpi-s">Nenhum sistema ainda — crie na Central.</span>')+'</div><div class="jr-kpi-s">Ex.: ligue a conta “Banca de trading” ao sistema “Opções binárias”: cada WIN/LOSS da planilha altera o saldo dela.</div></div>'
     +'<div class="full"><label style="font-size:12px;color:var(--creamDim)"><input type="checkbox" id="jf-c-a"'+(c.ativo!==false?' checked':'')+'> Conta ativa (entra no patrimônio)</label></div></div>'
     +'<div class="jr-actions" style="margin-top:16px"><button class="jr-btn" data-jr="fin-conta-save" data-id="'+esc(id||'')+'">'+a.ic('check',13)+'Salvar</button><button class="jr-btn sec" data-jr="ov-back">Cancelar</button>'+(id?'<button class="jr-btn dng" data-jr="fin-conta-del" data-id="'+esc(id)+'" style="margin-left:auto">'+a.ic('trash',13)+'</button>':'')+'</div>';
  }
  function formMeta(id){
    var a=A(), m=id?a.byId(F().metas,id):null; m=m||{nome:'',alvo:0,conta:'',prazo:''};
    return '<div class="jr-form"><div class="full"><label class="jr-lbl" for="jf-m-n">Nome da meta</label><input class="jr-in" id="jf-m-n" maxlength="60" placeholder="ex.: Reserva de emergência" value="'+esc(m.nome)+'"></div>'
     +'<div><label class="jr-lbl" for="jf-m-a">Valor alvo</label><input class="jr-in" id="jf-m-a" inputmode="decimal" value="'+(m.alvo?esc(String(m.alvo).replace('.',',')):'')+'"></div>'
     +'<div><label class="jr-lbl" for="jf-m-c">Medir por</label><select class="jr-sel" id="jf-m-c"><option value="">Patrimônio total</option>'+contas().map(function(c){return '<option value="'+esc(c.id)+'"'+(m.conta===c.id?' selected':'')+'>'+esc(c.nome)+'</option>';}).join('')+'</select></div>'
     +'<div><label class="jr-lbl" for="jf-m-p">Prazo (opcional, dd/mm/aaaa)</label><input class="jr-in" id="jf-m-p" placeholder="ex.: 31/12/2027" value="'+esc(m.prazo?a.fmtD(m.prazo):'')+'"></div></div>'
     +'<div class="jr-actions" style="margin-top:16px"><button class="jr-btn" data-jr="fin-meta-save" data-id="'+esc(id||'')+'">'+a.ic('check',13)+'Salvar</button><button class="jr-btn sec" data-jr="ov-back">Cancelar</button>'+(id?'<button class="jr-btn dng" data-jr="fin-meta-del" data-id="'+esc(id)+'" style="margin-left:auto">'+a.ic('trash',13)+'</button>':'')+'</div>';
  }
  function val(id){var e=document.getElementById(id);return e?e.value:'';}

  function clique(act,b,a){
    if(act.indexOf('fin-')!==0) return false;
    var id=b.getAttribute('data-id'), f=F();
    if(!grade) montarGrade();
    switch(act){
    case 'fin-prev': M.k=kShift(mes(),-1); a.drawMain(); return true;
    case 'fin-next': M.k=kShift(mes(),1); a.drawMain(); return true;
    case 'fin-filtro': M.conta=(M.conta===id||!id)?'':id; a.drawMain(); return true;
    case 'fin-seed':
      var bin=a.S.sistemas.filter(function(s){return /bin[aá]ri/i.test(s.nome);})[0], b0=a.S.ext.planilha?a.S.ext.planilha.banca0:0;
      f.contas.push({id:a.uid(),nome:'Conta corrente',tipo:'corrente',saldo0:0,cor:PAL[0],sistemas:[],ativo:true},{id:a.uid(),nome:'Reserva de emergência',tipo:'reserva',saldo0:0,cor:PAL[2],sistemas:[],ativo:true},{id:a.uid(),nome:'Banca de trading',tipo:'banca',saldo0:b0||0,cor:PAL[1],sistemas:bin?[bin.id]:[],ativo:true});
      a.save(); a.toast('Contas criadas. Ajuste os saldos iniciais clicando no lápis de cada conta.'); a.drawMain(); return true;
    case 'fin-conta': a.ovOpen({t:'plug',titulo:id?'Editar conta':'Nova conta',html:function(){return formConta(id);}},true); return true;
    case 'fin-conta-save':
      var nome=val('jf-c-n').trim(); if(!nome){a.toast('Dê um nome à conta.');return true;}
      var s0=a.parseNum(val('jf-c-s')===''?'0':val('jf-c-s')); if(s0===null){a.toast('Saldo inicial inválido.');return true;}
      var cor=document.querySelector('input[name="jf-c-cor"]:checked'), sis=[].map.call(document.querySelectorAll('input[name="jf-c-sis"]:checked'),function(x){return x.value;});
      var o={nome:nome,tipo:val('jf-c-t'),saldo0:s0,cor:cor?cor.value:PAL[0],sistemas:sis,ativo:document.getElementById('jf-c-a').checked};
      if(id){ var c=contaPor(id); if(c) for(var k in o) c[k]=o[k]; } else { o.id=a.uid(); f.contas.push(o); }
      a.save(); a.toast('Conta salva.'); a.ovBack(); a.drawMain(); return true;
    case 'fin-conta-del':
      if(!a.twice(b)) return true; f.contas=f.contas.filter(function(c){return c.id!==id;}); f.lanc=f.lanc.filter(function(l){return l.conta!==id&&l.destino!==id;}); f.metas.forEach(function(m){if(m.conta===id)m.conta='';}); if(M.conta===id) M.conta='';
      a.save(); a.toast('Conta e lançamentos dela excluídos.'); a.ovClose(); a.drawMain(); return true;
    case 'fin-add':
      var q=Q, G=J.grade, d=q.data.trim()?G.parseData(q.data):a.today(), v=a.parseNum(String(q.valor).trim()===''?'':q.valor);
      if(!contas().length){a.toast('Crie uma conta primeiro.');return true;}
      if(d===null){a.toast('Data inválida. Ex.: 09/12 ou 09/12/2026.');return true;}
      if(v===null||v<=0){a.toast('Informe um valor maior que zero.');return true;}
      if(q.tipo==='tr'&&(!q.destino||q.destino===q.conta)){a.toast('Escolha uma conta de destino diferente.');return true;}
      novoLanc({data:d,tipo:q.tipo,desc:q.desc.trim(),cat:q.cat.trim(),conta:q.conta,destino:q.tipo==='tr'?q.destino:'',valor:v});
      if(d.slice(0,7)!==mes()) M.k=d.slice(0,7);
      q.desc='';q.valor='';q.data='';
      a.toast('Lançado.'); a.drawMain(); var nx=document.querySelector('[data-jf-q="desc"]'); if(nx) nx.focus(); return true;
    case 'fin-del': if(!a.twice(b)) return true; f.lanc=f.lanc.filter(function(l){return l.id!==id;}); a.save(); a.toast('Lançamento excluído.'); a.drawMain(); return true;
    case 'fin-csv':
      a.download('lancamentos-'+a.stamp()+'.csv','text/csv;charset=utf-8',grade.csv()); a.toast('CSV baixado.'); return true;
    case 'fin-orc-add':
      var c2=val('jf-oc').trim(), l2=a.parseNum(val('jf-ov')); if(!c2||l2===null||l2<=0){a.toast('Informe a categoria e um limite maior que zero.');return true;}
      f.orc[c2.slice(0,40)]=l2; a.save(); a.toast('Limite definido.'); a.drawMain(); return true;
    case 'fin-meta': a.ovOpen({t:'plug',titulo:id?'Editar meta':'Nova meta',html:function(){return formMeta(id);}},true); return true;
    case 'fin-meta-save':
      var mn=val('jf-m-n').trim(), ma=a.parseNum(val('jf-m-a')); if(!mn||ma===null||ma<=0){a.toast('Informe o nome e um valor alvo maior que zero.');return true;}
      var pz=val('jf-m-p').trim()?J.grade.parseData(val('jf-m-p')):''; if(pz===null){a.toast('Prazo inválido.');return true;}
      var mo={nome:mn,alvo:ma,conta:val('jf-m-c'),prazo:pz};
      if(id){ var m=a.byId(f.metas,id); if(m) for(var k2 in mo) m[k2]=mo[k2]; } else { mo.id=a.uid(); f.metas.push(mo); }
      a.save(); a.toast('Meta salva.'); a.ovBack(); a.drawMain(); return true;
    case 'fin-meta-del': if(!a.twice(b)) return true; f.metas=f.metas.filter(function(m){return m.id!==id;}); a.save(); a.ovClose(); a.drawMain(); return true;
    }
    return false;
  }
  function entrada(t,f,g,a){
    var q=t.getAttribute&&t.getAttribute('data-jf-q'); if(!q) return false;
    Q[q]=t.value; return true;
  }
  function mudar(t,a){
    var q=t.getAttribute('data-jf-q'), o=t.getAttribute('data-jf-o');
    if(q){ Q[q]=t.value; if(q==='tipo'||q==='conta') a.drawMain(); return true; }
    if(o){ var v=t.value.trim()===''?0:a.parseNum(t.value); if(v===null||v<0){a.toast('Limite inválido.');return true;} if(v===0) delete F().orc[o]; else F().orc[o]=v; a.save(); a.drawMain(); return true; }
    return false;
  }
  function tecla(e,a){
    var q=e.target&&e.target.getAttribute&&e.target.getAttribute('data-jf-q');
    if(q&&e.key==='Enter'){ e.preventDefault(); Q[q]=e.target.value; var btn=document.querySelector('[data-jr="fin-add"]'); if(btn) btn.click(); return true; }
    return false;
  }
  J.registrar({
    id:'financeiro',titulo:'Financeiro',icone:'wallet',ordem:30,ctx:false,
    normalizar:normalizar, render:render, depois:depois, clique:clique, input:entrada, mudar:mudar, tecla:tecla,
    mesclar:function(atual,novo){ ['contas','lanc','metas'].forEach(function(k){ var tem={}; atual[k].forEach(function(x){tem[x.id]=1;}); novo[k].forEach(function(x){ if(!tem[x.id]) atual[k].push(x); }); }); Object.keys(novo.orc||{}).forEach(function(c){ if(!(c in atual.orc)) atual.orc[c]=novo.orc[c]; }); },
    palavras:function(q,a){ var out=[]; if(!q||'lançamento financeiro conta orçamento meta'.indexOf(q)>-1) out.push({g:'Ações',i:'wallet',t:'Ir para o Financeiro',k:'área',a:'data-jr="ws" data-w="financeiro"'}); return out; }
  });
})(window.JR);
