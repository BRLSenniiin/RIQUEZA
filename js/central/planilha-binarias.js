// ══════════════════════════════════════════════════════════════════════════
// js/central/planilha-binarias.js — Planilha de OPÇÕES BINÁRIAS (estilo Excel) ligada a tudo
// ══════════════════════════════════════════════════════════════════════════
// QUANDO MEXER: para mudar colunas, fórmulas ou estatísticas da planilha de binárias.
// COMO: cada LINHA da planilha é um registro do diário com um bloco "bin" ({ativo, dir, exp, hora, stake, payout, res, gale}).
//   Por isso cada operação aparece sozinha no calendário, na linha do tempo, no plano (realizado), nas estatísticas e na busca.
//   Fórmulas: Lucro = WIN → valor × payout% · LOSS → −valor · EMPATE → 0 · Banca = banca inicial + soma dos lucros até a linha.
//   Dados próprios deste módulo (banca inicial, payout padrão, stops, lista de ativos) ficam em S.ext.planilha.
// ══════════════════════════════════════════════════════════════════════════
(function(J){
  var B={mes:'',ativo:'',res:'',cfg:false,imp:false,editar:false}, grade=null;
  function A(){return J.api;}
  function esc(s){return A().esc(s);}
  function cfg(){return A().S.ext.planilha;}
  function r2(v){return Math.round(v*100)/100;}
  function agora(){var d=new Date();return A().pad(d.getHours())+':'+A().pad(d.getMinutes());}

  /* ── dados ── */
  function normalizar(x){
    var n=function(v,d,mn,mx){v=typeof v==='number'&&isFinite(v)?v:d;return Math.max(mn,Math.min(mx,v));};
    x=(x&&typeof x==='object')?x:{};
    var at=Array.isArray(x.ativos)?x.ativos.map(function(s){return String(s).slice(0,30).toUpperCase();}).filter(Boolean).slice(0,60):['EUR/USD','GBP/USD','USD/JPY','AUD/USD','BTC/USD'];
    return {banca0:n(x.banca0,1000,0,1e12),payout:n(x.payout,85,0,1000),stake:n(x.stake,10,0,1e12),stopWin:n(x.stopWin,0,0,1e12),stopLoss:n(x.stopLoss,0,0,1e12),
      ativos:at,ultimoAtivo:typeof x.ultimoAtivo==='string'?x.ultimoAtivo.slice(0,30):'',sistemaId:typeof x.sistemaId==='string'?x.sistemaId.slice(0,60):''};
  }
  function sysBin(){
    var a=A(),S=a.S,c=cfg(),s=c.sistemaId&&a.byId(S.sistemas,c.sistemaId);
    if(s) return s;
    s=S.sistemas.filter(function(x){return /bin[aá]ri/i.test(x.nome);})[0];
    if(!s){ s={id:a.uid(),nome:'Opções binárias',area:'Planilha de operações',portal:'especulativos',cor:'#c04030',descricao:'Operações lançadas na planilha.',regras:'',estudo:'',ativo:true}; S.sistemas.push(s); }
    c.sistemaId=s.id; return s;
  }
  function cmp(x,y){ return x.data<y.data?-1:(x.data>y.data?1:(((x.bin.hora||'')<(y.bin.hora||''))?-1:(((x.bin.hora||'')>(y.bin.hora||''))?1:(x.criado-y.criado)))); }
  function ops(){return A().S.registros.filter(function(r){return r.bin;}).sort(cmp);}
  function lucro(r){var b=r.bin; if(b.res==='W') return r2(b.stake*b.payout/100); if(b.res==='L') return -r2(b.stake); if(b.res==='E') return 0; return null;}
  function sync(r){
    var b=r.bin; r.sistemaId=sysBin().id;
    r.titulo=(b.dir||'CALL')+' '+(b.ativo||'?')+(b.exp?' '+b.exp:'');
    var at=(b.ativo||'').replace(/[^A-Za-z0-9]/g,'');
    r.tags=['binárias'].concat(at?[at]:[]).concat(b.gale>0?['gale'+b.gale]:[]);
    var l=lucro(r);
    r.valor=l; r.resultado=b.res==='W'?'acerto':(b.res==='L'?'erro':'neutro');
  }
  function mut(fn){return function(r,v){fn(r,v);sync(r);A().save();};}
  function novaOp(){
    var a=A(),c=cfg(),r={id:a.uid(),data:a.today(),sistemaId:'',titulo:'',resultado:'neutro',valor:null,tags:[],nota:'',aprendizado:'',criado:Date.now(),
      bin:{ativo:c.ultimoAtivo||c.ativos[0]||'',dir:'CALL',exp:'1m',hora:agora(),stake:c.stake,payout:c.payout,res:'',gale:0}};
    sync(r); a.S.registros.push(r); a.save(); return r;
  }
  function mesAtual(){return B.mes||A().mkNow();}
  function visiveis(){
    var m=mesAtual();
    return ops().filter(function(r){ return (m==='all'||r.data.slice(0,7)===m)&&(!B.ativo||r.bin.ativo===B.ativo)&&(!B.res||(B.res==='P'?!r.bin.res:r.bin.res===B.res)); });
  }
  function bancaMapa(){
    var m={},cum=cfg().banca0; ops().forEach(function(r){ var l=lucro(r); if(l!==null) cum=r2(cum+l); m[r.id]=cum; }); m._final=cum; return m;
  }

  /* ── estatísticas ── */
  function stat(rows){
    var o={n:rows.length,w:0,l:0,e:0,p:0,lucro:0,vol:0,pays:[],dd:0,seq:{t:'',n:0},melhor:0,pior:0,cur:[]},cum=0,pk=0,last='',cnt=0;
    rows.forEach(function(r){
      var b=r.bin,l=lucro(r);
      if(l===null){o.p++;return;}
      if(b.res==='W')o.w++; else if(b.res==='L')o.l++; else o.e++;
      o.lucro+=l; o.vol+=b.stake; if(b.payout) o.pays.push(b.payout);
      cum+=l; if(cum>pk)pk=cum; if(pk-cum>o.dd)o.dd=pk-cum; o.cur.push(cum);
      if(b.res!=='E'){ if(b.res===last)cnt++; else {last=b.res;cnt=1;} if(last==='W'&&cnt>o.melhor)o.melhor=cnt; if(last==='L'&&cnt>o.pior)o.pior=cnt; }
    });
    o.seq={t:last,n:cnt}; o.dec=o.w+o.l; o.taxa=o.dec?o.w/o.dec*100:null; o.fech=o.w+o.l+o.e;
    o.pay=o.pays.length?o.pays.reduce(function(x,y){return x+y;},0)/o.pays.length:null;
    o.be=o.pay?100/(100+o.pay)*100:null; o.ev=o.fech?o.lucro/o.fech:null; o.roi=o.vol?o.lucro/o.vol*100:null;
    return o;
  }
  function stopHoje(){
    var a=A(),c=cfg(),t=a.today(),hoje=ops().filter(function(r){return r.data===t;}), fech=hoje.filter(function(r){return lucro(r)!==null;});
    var pl=a.S.planos[a.mkNow()], sw=c.stopWin||(pl?pl.p.ganho:0), sl=c.stopLoss||(pl?pl.p.perda:0), s=0;
    fech.forEach(function(r){s+=lucro(r);});
    if(!ops().length) return null;
    var txtS=(sw?'meta +'+a.money(sw):'')+(sw&&sl?' · ':'')+(sl?'stop −'+a.money(sl):'');
    if(sw&&s>=sw) return {cls:'ok',ic:'check',txt:'Meta do dia batida ('+a.sgn(s)+'). Considere parar por hoje.',s:s,sw:sw,sl:sl};
    if(sl&&s<=-sl) return {cls:'bad',ic:'x',txt:'Stop loss atingido ('+a.sgn(s)+'). Pare por hoje.',s:s,sw:sw,sl:sl};
    var ult=fech.slice(-2); if(ult.length===2&&ult[0].bin.res==='L'&&ult[1].bin.res==='L') return {cls:'bad',ic:'x',txt:'2 perdas seguidas hoje. Respire antes da próxima entrada.',s:s,sw:sw,sl:sl};
    return {cls:'mid',ic:'gauge',txt:fech.length?('Hoje '+a.sgn(s)+' em '+fech.length+' operação(ões)'+(txtS?' · '+txtS:'')+'.'):('Nenhuma operação fechada hoje'+(txtS?' · '+txtS:'')+'.'),s:s,sw:sw,sl:sl};
  }
  J.bin={stopHoje:stopHoje};

  /* ── colunas da planilha ── */
  function colunas(){
    var a=A(), bm=null;
    return [
     {k:'data',t:'Data',tipo:'data',w:92,get:function(r){return r.data;},set:mut(function(r,v){r.data=v;})},
     {k:'hora',t:'Hora',tipo:'texto',w:58,max:5,get:function(r){return r.bin.hora;},set:function(r,v){ var m=/^(\d{1,2})[:h.](\d{2})$/.exec(String(v).trim()); if(!m||+m[1]>23||+m[2]>59) return false; r.bin.hora=a.pad(+m[1])+':'+m[2]; sync(r); a.save(); }},
     {k:'ativo',t:'Ativo',tipo:'texto',w:100,max:30,lista:function(){return cfg().ativos;},get:function(r){return r.bin.ativo;},set:function(r,v){ v=String(v).toUpperCase(); r.bin.ativo=v; cfg().ultimoAtivo=v; if(v&&cfg().ativos.indexOf(v)<0){ cfg().ativos.push(v); } sync(r); a.save(); }},
     {k:'dir',t:'Direção',tipo:'sel',w:84,opts:[{v:'CALL',l:'CALL ▲'},{v:'PUT',l:'PUT ▼'}],keys:{c:'CALL',p:'PUT',call:'CALL',put:'PUT',compra:'CALL',venda:'PUT',alta:'CALL',baixa:'PUT'},get:function(r){return r.bin.dir;},set:mut(function(r,v){r.bin.dir=v;}),
       exib:function(r){return '<span class="jb-dir '+(r.bin.dir==='PUT'?'put':'call')+'">'+(r.bin.dir==='PUT'?'▼ PUT':'▲ CALL')+'</span>';}},
     {k:'exp',t:'Exp.',tipo:'texto',w:50,max:10,get:function(r){return r.bin.exp;},set:mut(function(r,v){r.bin.exp=v;})},
     {k:'stake',t:'Valor',tipo:'num',num:true,w:80,min:0,get:function(r){return r.bin.stake;},set:mut(function(r,v){r.bin.stake=v;}),fmt:function(v){return a.nf(v,2);}},
     {k:'payout',t:'Payout',tipo:'num',num:true,w:70,min:0,max:1000,get:function(r){return r.bin.payout;},set:mut(function(r,v){r.bin.payout=v;}),fmt:function(v){return a.nf(v,0)+'%';},fmtN:function(v){return a.nf(v,1)+'%';}},
     {k:'res',t:'Resultado',tipo:'sel',w:94,opts:[{v:'',l:'… aguardando'},{v:'W',l:'WIN'},{v:'L',l:'LOSS'},{v:'E',l:'EMPATE'}],keys:{w:'W',l:'L',e:'E',win:'W',loss:'L',empate:'E',ganhou:'W',perdeu:'L',gain:'W',g:'W',p:'L'},get:function(r){return r.bin.res;},set:mut(function(r,v){r.bin.res=v;}),
       exib:function(r){var v=r.bin.res;return '<span class="jb-res '+(v==='W'?'w':(v==='L'?'l':(v==='E'?'e':'p')))+'">'+(v==='W'?'WIN':(v==='L'?'LOSS':(v==='E'?'EMPATE':'…')))+'</span>';}},
     {k:'lucro',t:'Lucro',num:true,calc:true,w:92,get:lucro,val:lucro,txt:function(r){var l=lucro(r);return l===null?'':String(l).replace('.',',');},
       exib:function(r){var l=lucro(r);return l===null?'<span class="jr-neu">—</span>':'<span class="'+a.cls(l)+'">'+a.sgn(l)+'</span>';},
       formula:function(r){var b=r.bin; if(b.res==='W') return 'VALOR × PAYOUT% = '+a.nf(b.stake,2)+' × '+a.nf(b.payout,0)+'% = '+a.nf(lucro(r),2); if(b.res==='L') return '−VALOR = −'+a.nf(b.stake,2); if(b.res==='E') return '0 (empate: valor devolvido)'; return '(aguardando resultado)';}},
     {k:'banca',t:'Banca',num:true,calc:true,w:104,val:function(r){var m=bm||(bm=bancaMapa());return m[r.id];},get:function(r){var m=bm||(bm=bancaMapa());return m[r.id];},
       txt:function(r){var m=bm||(bm=bancaMapa());return String(m[r.id]).replace('.',',');},
       exib:function(r){var m=bm||(bm=bancaMapa());return '<span class="jb-banca">'+a.money(m[r.id])+'</span>';},
       formula:function(r){return 'BANCA INICIAL + soma dos lucros até esta linha = '+a.money(bancaMapa()[r.id]);}},
     {k:'gale',t:'Gale',tipo:'num',num:true,w:48,opcional:true,min:0,max:20,get:function(r){return r.bin.gale;},set:mut(function(r,v){r.bin.gale=v===null?0:Math.round(v);}),fmt:function(v){return v?String(v):'';}},
     {k:'obs',t:'Observações',tipo:'texto',w:150,max:300,get:function(r){return r.nota;},set:function(r,v){r.nota=v;a.save();}}
    ];
  }

  function montarGrade(){
    var a=A();
    grade=J.grade.criar({
      id:'bin',rotulo:'Planilha de opções binárias',cols:colunas(),
      linhas:visiveis,vazio:'Nenhuma operação neste filtro. Use <b>+ Operação</b> (ou Ctrl+Enter) ou cole as linhas do Excel com Ctrl+V.',
      numero:function(r,i){return i+1;},
      linhaCls:function(r){var l=r.bin.res;return l==='W'?'jb-rw':(l==='L'?'jb-rl':'');},
      acoes:function(r){return '<button class="jg-ab" data-jr="bin-dup" data-id="'+esc(r.id)+'" title="Duplicar como gale (valor ×2)" aria-label="Duplicar como gale">'+a.ic('layers',13)+'</button><button class="jg-ab dng" data-jr="bin-del" data-id="'+esc(r.id)+'" title="Excluir linha" aria-label="Excluir linha">'+a.ic('trash',13)+'</button>';},
      rodape:function(rows){var s=stat(rows);return {data:'<b>'+rows.length+'</b> ops',res:s.dec?'<b>'+a.nf(s.taxa,1)+'%</b> win':'',stake:'<b>'+a.nf(s.vol,2)+'</b>',lucro:'<b class="'+a.cls(s.lucro)+'">'+a.sgn(r2(s.lucro))+'</b>'};},
      dica:'↑↓←→ navegam · Enter/digitar edita · W/L/E define o resultado · C/P define CALL/PUT · Ctrl+Enter nova linha · Ctrl+V cola do Excel',
      aoNovaLinha:function(){ B.editar='ativo'; var r=novaOp(); grade.sel={r:r.id,c:'ativo',m:'cell'}; a.drawMain(); },
      novaLinha:function(){return novaOp();},
      aoMudar:function(){ a.drawMain(); }
    });
    return grade;
  }

  /* ── tela ── */
  function led(l,v,c){return A().led(l,v,c);}
  function render(a){
    var c=cfg(), S=a.S; montarGrade();
    var V=J.viz, all=ops(), rows=visiveis(), s=stat(rows), bm=bancaMapa(), banca=bm._final, m=mesAtual(), mp=m==='all'?null:a.parts(m+'-01');
    var stat0=stat(all), st=stopHoje();
    var serie=all.filter(function(r){return lucro(r)!==null;}), pts=[{l:'início',y:c.banca0}].concat(serie.slice(-150).map(function(r){return {l:a.fmtD(r.data).slice(0,5),y:bm[r.id]};}));
    var mesLuc=0; all.forEach(function(r){ if(r.data.slice(0,7)===a.mkNow()&&lucro(r)!==null) mesLuc+=lucro(r); });
    var h='<div class="jb-hero"><div class="jb-h-l"><div class="jc-eyebrow">BANCA ATUAL · OPÇÕES BINÁRIAS</div><div class="jc-big">'+V.num('bin-banca',banca,'money','')+'</div>'
      +'<div class="jc-chips"><div class="jc-chip '+a.cls(banca-c.banca0)+'"><small>DESDE O INÍCIO</small><b>'+V.num('bin-tot',banca-c.banca0,'sgn')+'</b></div><div class="jc-chip '+a.cls(mesLuc)+'"><small>NESTE MÊS</small><b>'+V.num('bin-mes',mesLuc,'sgn')+'</b></div><div class="jc-chip"><small>BANCA INICIAL</small><b>'+a.money(c.banca0)+'</b></div></div>'
      +'<div class="jc-vzs jb-curva">'+V.area(pts,{h:170,w:560,anim:false,rotulo:'Curva da banca',vazio:'Feche algumas operações para ver a curva da banca.',fmt:function(v){return a.nf(v,0);}})+'</div></div>'
      +'<div class="jb-h-r">'+V.ring(stat0.taxa,{rot:'Win rate (total)',key:'bin-ring',sub:stat0.be?'mínimo '+a.nf(stat0.be,1)+'%':'sem operações',cor:stat0.taxa!==null&&stat0.be&&stat0.taxa>=stat0.be?'#5fe0c8':'#ff8a78',cor2:'#ffd36b'})
      +'<div class="jb-hoje"><div class="jc-eyebrow">HOJE</div>'+(st?'<div class="jc-big sm">'+V.num('bin-hoje',st.s,'sgn',a.cls(st.s))+'</div><div class="jc-stop '+st.cls+'">'+a.ic(st.ic,14)+' '+esc(st.txt)+'</div>':'<div class="jc-vz">Lance a primeira operação para ver o stop do dia.</div>')+'</div></div></div>';
    // barra de ferramentas
    var mesLbl=m==='all'?'Todo o período':(a.MESES[mp.m]+' '+mp.y);
    h+='<div class="jb-bar"><div class="jb-mes"><button class="jr-ib" data-jr="bin-mes-prev" aria-label="Mês anterior">'+a.ic('arl')+'</button><b>'+esc(mesLbl)+'</b><button class="jr-ib" data-jr="bin-mes-next" aria-label="Próximo mês">'+a.ic('arr')+'</button><button class="jr-btn sec sm" data-jr="bin-mes-all">'+(m==='all'?'Mês atual':'Tudo')+'</button></div>'
      +'<select class="jr-sel jb-f" data-jb-f="ativo" aria-label="Filtrar por ativo"><option value="">Todos os ativos</option>'+c.ativos.map(function(x){return '<option'+(B.ativo===x?' selected':'')+'>'+esc(x)+'</option>';}).join('')+'</select>'
      +'<select class="jr-sel jb-f" data-jb-f="res" aria-label="Filtrar por resultado"><option value="">Todos os resultados</option>'+[['W','WIN'],['L','LOSS'],['E','EMPATE'],['P','Aguardando']].map(function(o){return '<option value="'+o[0]+'"'+(B.res===o[0]?' selected':'')+'>'+o[1]+'</option>';}).join('')+'</select>'
      +'<span class="jb-sp"></span><button class="jr-lever sm" data-jr="bin-add">'+a.ic('plus',14)+'Operação</button>'
      +'<button class="jr-btn sec" data-jr="bin-imp">'+a.ic('ul',13)+'Colar do Excel</button><button class="jr-btn sec" data-jr="bin-csv">'+a.ic('dl',13)+'CSV</button><button class="jr-btn sec" data-jr="bin-cfg">'+a.ic('sliders',13)+'Ajustes</button></div>';
    if(B.imp) h+='<div class="jb-imp"><label class="jr-lbl" for="jb-imp-t">Cole aqui as linhas (colunas: Data, Hora, Ativo, Direção, Exp., Valor, Payout, Resultado, Gale, Obs.) — separadas por TAB, ; ou vírgula</label><textarea class="jr-ta" id="jb-imp-t" placeholder="09/12/2026\t10:15\tEUR/USD\tCALL\t1m\t20\t85\tWIN"></textarea><div class="jr-actions"><button class="jr-btn" data-jr="bin-imp-run">'+a.ic('check',13)+'Importar linhas novas</button><button class="jr-btn sec" data-jr="bin-imp">Cancelar</button></div></div>';
    if(B.cfg) h+='<div class="jb-cfg"><div class="jr-form">'
      +'<div><label class="jr-lbl" for="jb-c-b0">Banca inicial</label><input class="jr-in" id="jb-c-b0" data-jb-c="banca0" inputmode="decimal" value="'+esc(String(c.banca0).replace('.',','))+'"></div>'
      +'<div><label class="jr-lbl" for="jb-c-st">Valor padrão da entrada</label><input class="jr-in" id="jb-c-st" data-jb-c="stake" inputmode="decimal" value="'+esc(String(c.stake).replace('.',','))+'"></div>'
      +'<div><label class="jr-lbl" for="jb-c-pa">Payout padrão (%)</label><input class="jr-in" id="jb-c-pa" data-jb-c="payout" inputmode="decimal" value="'+esc(String(c.payout).replace('.',','))+'"></div>'
      +'<div><label class="jr-lbl" for="jb-c-sw">Meta do dia (0 = usa o plano)</label><input class="jr-in" id="jb-c-sw" data-jb-c="stopWin" inputmode="decimal" value="'+esc(String(c.stopWin).replace('.',','))+'"></div>'
      +'<div><label class="jr-lbl" for="jb-c-sl">Stop loss do dia (0 = usa o plano)</label><input class="jr-in" id="jb-c-sl" data-jb-c="stopLoss" inputmode="decimal" value="'+esc(String(c.stopLoss).replace('.',','))+'"></div>'
      +'<div class="full"><label class="jr-lbl" for="jb-c-at">Lista de ativos (separados por vírgula)</label><input class="jr-in" id="jb-c-at" data-jb-c="ativos" value="'+esc(c.ativos.join(', '))+'"></div></div></div>';
    h+=grade.html();
    // estatísticas abaixo
    var por={}; rows.forEach(function(r){ var k=r.bin.ativo||'—',o=por[k]||(por[k]={w:0,l:0,lu:0,n:0}); o.n++; if(r.bin.res==='W')o.w++; else if(r.bin.res==='L')o.l++; var l=lucro(r); if(l!==null)o.lu+=l; });
    var porL=Object.keys(por).map(function(k){var o=por[k],d=o.w+o.l;return {l:k,v:d?o.w/d*100:0,txt:o.n+' op · '+(d?Math.round(o.w/d*100)+'% · ':'')+a.sgn(r2(o.lu)),c:o.lu>=0?'#5fe0c8':'#ff8a78',lu:o.lu};}).sort(function(x,y){return y.lu-x.lu;}).slice(0,6);
    var dirs={CALL:{w:0,l:0,lu:0},PUT:{w:0,l:0,lu:0}}; rows.forEach(function(r){var o=dirs[r.bin.dir]; if(!o) return; if(r.bin.res==='W')o.w++; else if(r.bin.res==='L')o.l++; var l=lucro(r); if(l!==null)o.lu+=l;});
    function dirRow(k){var o=dirs[k],d=o.w+o.l;return {l:(k==='CALL'?'▲ CALL':'▼ PUT'),v:d?o.w/d*100:0,txt:d+' op · '+(d?Math.round(o.w/d*100)+'% · ':'')+a.sgn(r2(o.lu)),c:k==='CALL'?'#5fe0c8':'#ff8a78'};}
    h+='<div class="jb-stats"><div class="jb-kp">'
      +led('OPERAÇÕES',s.n+(s.p?' ('+s.p+' aguard.)':''))+led('WIN / LOSS / EMP.',s.w+' / '+s.l+' / '+s.e)+led('WIN RATE',s.taxa!==null?a.nf(s.taxa,1)+'%':'—',s.taxa!==null&&s.be?(s.taxa>=s.be?'pos':'neg'):'')
      +led('MÍNIMO P/ LUCRAR',s.be?a.nf(s.be,1)+'%':'—')+led('LUCRO NO FILTRO',s.fech?a.sgn(r2(s.lucro)):'—',s.lucro>0?'pos':(s.lucro<0?'neg':''))+led('RETORNO (ROI)',s.roi!==null?a.nf(s.roi,1)+'%':'—',s.roi>0?'pos':(s.roi<0?'neg':''))
      +led('EXPECTATIVA / OP.',s.ev!==null?a.sgn(r2(s.ev)):'—',s.ev>0?'pos':(s.ev<0?'neg':''))+led('MAIOR QUEDA',s.fech?a.money(-r2(s.dd)):'—','neg')+led('SEQUÊNCIA ATUAL',s.seq.n?s.seq.n+(s.seq.t==='W'?' WIN':' LOSS'):'—',s.seq.t==='W'?'pos':(s.seq.t==='L'?'neg':''))+led('MELHOR / PIOR SEQ.',s.melhor+' / '+s.pior)+'</div>'
      +'<div class="jc-grid" style="margin-top:16px"><section class="jc-card jc-s7"><header><span>'+a.ic('table',14)+'Desempenho por ativo</span></header><div class="jc-b">'+(porL.length?V.hbars(porL):'<div class="jc-vz">Sem operações neste filtro.</div>')+'</div></section>'
      +'<section class="jc-card jc-s5"><header><span>'+a.ic('gauge',14)+'CALL × PUT</span></header><div class="jc-b">'+V.hbars([dirRow('CALL'),dirRow('PUT')])+'<div class="jc-vz" style="margin-top:12px">Com payout médio de '+(s.pay?a.nf(s.pay,1)+'%':'—')+' você precisa acertar ao menos '+(s.be?a.nf(s.be,1)+'%':'—')+' para empatar. Cada entrada sem gale a menos desse número é lucro estatístico.</div></div></section></div></div>';
    return h;
  }
  function depois(a){
    if(!grade) return;
    grade.restaurar(!B.editar);
    if(B.editar){ var ed=B.editar; B.editar=false; grade.mostrarSel(true); setTimeout(function(){ grade.editar(); },30); }
    else grade.aplicarMov();
  }

  function clique(act,b,a){
    var id=b.getAttribute('data-id');
    if(act.indexOf('bin-')!==0) return false;
    if(!grade) montarGrade();
    switch(act){
    case 'bin-add': var r=novaOp(); if(a.UI.ws!=='planilha'){ a.UI.ws='planilha'; a.saveUI(); a.ovClose(); } grade.sel={r:r.id,c:'ativo',m:'cell'}; B.editar='ativo'; a.drawMain(); return true;
    case 'bin-dup':
      var o=a.byId(a.S.registros,id); if(!o) return true;
      var n=JSON.parse(JSON.stringify(o)); n.id=a.uid(); n.criado=Date.now(); n.bin.hora=agora(); n.bin.res=''; n.bin.stake=r2(o.bin.stake*2); n.bin.gale=(o.bin.gale||0)+1; n.data=a.today(); n.nota=''; sync(n); a.S.registros.push(n); a.save();
      grade.sel={r:n.id,c:'res',m:'cell'}; a.toast('Gale criado: valor '+a.nf(n.bin.stake,2)+' (gale '+n.bin.gale+'). Defina o resultado.'); a.drawMain(); return true;
    case 'bin-del':
      if(!a.twice(b)) return true; a.S.registros=a.S.registros.filter(function(x){return x.id!==id;}); a.save(); a.toast('Operação excluída.'); a.drawMain(); return true;
    case 'bin-mes-prev': B.mes=mesShift(-1); a.drawMain(); return true;
    case 'bin-mes-next': B.mes=mesShift(1); a.drawMain(); return true;
    case 'bin-mes-all': B.mes=(B.mes==='all')?a.mkNow():'all'; a.drawMain(); return true;
    case 'bin-cfg': B.cfg=!B.cfg; a.drawMain(); return true;
    case 'bin-imp': B.imp=!B.imp; a.drawMain(); return true;
    case 'bin-imp-run':
      var ta=document.getElementById('jb-imp-t'); if(!ta||!ta.value.trim()){a.toast('Cole as linhas primeiro.');return true;}
      B.imp=false; grade.colar(ta.value,{fim:true}); return true;
    case 'bin-csv': a.download('planilha-binarias-'+a.stamp()+'.csv','text/csv;charset=utf-8',grade?grade.csv():''); a.toast('CSV baixado.'); return true;
    }
    return false;
  }
  function mesShift(d){ var a=A(),m=mesAtual(); if(m==='all') m=a.mkNow(); var p=a.parts(m+'-01'),x=new Date(p.y,p.m+d,1); return x.getFullYear()+'-'+a.pad(x.getMonth()+1); }
  function mudar(t,a){
    var f=t.getAttribute('data-jb-f'), c=t.getAttribute('data-jb-c');
    if(f){ B[f]=t.value; a.drawMain(); return true; }
    if(c){
      var cf=cfg();
      if(c==='ativos'){ cf.ativos=t.value.split(',').map(function(x){return x.trim().toUpperCase();}).filter(Boolean).slice(0,60); }
      else { var v=a.parseNum(t.value===''?'0':t.value); if(v===null||v<0){a.toast('Valor inválido.');return true;} cf[c]=v; }
      a.save(); a.drawMain(); return true;
    }
    return false;
  }
  J.registrar({
    id:'planilha',titulo:'Planilha',icone:'table',ordem:20,ctx:false,
    normalizar:normalizar, render:render, depois:depois, clique:clique, mudar:mudar,
    mesclar:function(atual,novo){ if(novo&&novo.ativos) novo.ativos.forEach(function(x){ if(atual.ativos.indexOf(x)<0) atual.ativos.push(x); }); },
    palavras:function(q,a){ var out=[]; if(!q||'planilha binárias opções operação'.indexOf(q)>-1) out.push({g:'Ações',i:'table',t:'Nova operação na planilha',k:'binárias',a:'data-jr="bin-add"'}); return out; }
  });
})(window.JR);
