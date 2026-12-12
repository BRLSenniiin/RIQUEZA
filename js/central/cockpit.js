// ══════════════════════════════════════════════════════════════════════════
// js/central/cockpit.js — Cockpit: a tela inicial viva da Central (tudo visível, sem precisar clicar)
// ══════════════════════════════════════════════════════════════════════════
// QUANDO MEXER: para mudar o que aparece na tela inicial da Central (números do topo, anéis, mapa de calor, gráficos, cartões).
// COMO: este módulo só LÊ dados dos outros (registros, plano, planilha de binárias, financeiro). Nada aqui grava dados.
//       Cada cartão é uma chamada card(...) em render(). Para tirar um cartão, apague a linha dele.
// ══════════════════════════════════════════════════════════════════════════
(function(J){
  var V=function(){return J.viz;};
  function esc(s){return J.api.esc(s);}
  function card(titulo,icone,corpo,span,link,cls){
    var a=J.api;
    return '<section class="jc-card '+span+(cls?' '+cls:'')+'"><header><span>'+a.ic(icone,14)+titulo+'</span>'+(link?'<button class="jc-ln" data-jr="ws" data-w="'+link[0]+'">'+link[1]+' '+a.ic('arr',12)+'</button>':'')+'</header><div class="jc-b">'+corpo+'</div></section>';
  }
  function dayMap(list){
    var m={}; list.forEach(function(r){ var o=m[r.data]||(m[r.data]={s:0,nv:0,n:0,a:0,e:0}); o.n++; if(r.valor!=null){o.s+=r.valor;o.nv++;} if(r.resultado==='acerto')o.a++; else if(r.resultado==='erro')o.e++; });
    return m;
  }
  function somaPeriodo(dm,de,ate){var s=0,k; for(k in dm){ if(k>=de&&k<=ate&&dm[k].nv) s+=dm[k].s; } return s;}
  function addDias(ds,n){var a=J.api,p=a.parts(ds);return a.dstr(new Date(p.y,p.m,p.d+n));}
  function chip(l,v,key){var a=J.api; return '<div class="jc-chip '+a.cls(v)+'"><small>'+l+'</small><b>'+V().num(key,v,'sgn')+'</b></div>';}

  function onboarding(a){
    return '<div class="jc-hero jc-empty"><div class="jc-eyebrow">BEM-VINDO À CENTRAL</div><h2 class="jr-h">Vamos montar o seu <em>sistema</em></h2>'
     +'<p class="jr-sub" style="margin:8px 0 18px">Três passos e tudo passa a se conectar: o que você opera vira calendário, plano, estatística e saldo — sozinho.</p>'
     +'<div class="jc-steps">'
     +'<button class="jc-step" data-jr="ws" data-w="financeiro"><i>'+a.ic('wallet',22)+'</i><b>1 · Contas</b><span>Cadastre suas contas e a banca de trading. O saldo passa a andar com os resultados.</span></button>'
     +'<button class="jc-step" data-jr="ws" data-w="planilha"><i>'+a.ic('table',22)+'</i><b>2 · Planilha</b><span>Lance as operações de opções binárias como no Excel. Cada linha vira um registro.</span></button>'
     +'<button class="jc-step" data-jr="ws" data-w="maquina"><i>'+a.ic('cpu',22)+'</i><b>3 · Plano</b><span>Defina a meta e deixe a máquina montar os dias de lucro e sem lucro.</span></button></div></div>';
  }

  var animou=false;
  function render(a){
    var anim=!animou; animou=true;
    var S=a.S, t=a.today(), list=a.regsCtx(), all=a.regsCtx(true), st=a.stats(list), dm=dayMap(all), fin=J.fin, tem=fin&&fin.temContas&&fin.temContas();
    if(!S.registros.length&&!tem&&!S.sistemas.length) return onboarding(a);
    var mk=t.slice(0,7), mi=mk+'-01', i;
    // ── topo: número principal + variações
    var pat=tem?fin.patrimonio():(st.nv?st.soma:null);
    var h7=somaPeriodo(dm,addDias(t,-6),t), hoje=somaPeriodo(dm,t,t), mes=somaPeriodo(dm,mi,t);
    var serie=st.curva.slice(-40).map(function(p){return p.y;});
    // ── anéis
    var pl=S.planos[mk], meta=pl?pl.p.meta:0, pctMeta=meta>0?mes/meta*100:null;
    var dec=st.a+st.e, taxa=dec?st.a/dec*100:null, bin=list.filter(function(r){return r.bin&&r.bin.payout;}), be=null;
    if(bin.length){ var ps=0; bin.forEach(function(r){ps+=r.bin.payout;}); be=100/(100+ps/bin.length)*100; }
    var corTaxa=taxa===null?'#ffd36b':(taxa>=(be||50)?'#5fe0c8':'#ff8a78');
    var aderOk=0, aderN=0; if(pl){ var rm=a.realMes(mk); Object.keys(pl.d).forEach(function(d){ if(d<=t&&rm[d]&&rm[d].nv){ aderN++; var n=rm[d].s; if((pl.d[d]==='L'&&n>0)||(pl.d[d]==='S'&&n<=0)) aderOk++; } }); }
    var pctAd=aderN?aderOk/aderN*100:null;
    var hero='<div class="jc-hero"><div class="jc-h-l"><div class="jc-eyebrow">'+(tem?'PATRIMÔNIO TOTAL':'RESULTADO ACUMULADO')+'</div>'
      +'<div class="jc-big">'+(pat===null?'<span>—</span>':V().num('pat',pat,tem?'money':'sgn',a.cls(pat)))+'</div>'
      +'<div class="jc-chips">'+chip('HOJE',hoje,'c-hoje')+chip('7 DIAS',h7,'c-7')+chip('NO MÊS',mes,'c-mes')+'</div>'
      +'<div class="jc-spark">'+V().spark(serie,{w:360,h:54})+'</div></div>'
      +'<div class="jc-h-r">'
      +V().ring(pctMeta,{rot:'Meta do mês',key:'r-meta',sub:meta>0?a.money(mes)+' de '+a.money(meta):'defina no Montador',cor:'#ffd36b',cor2:'#c9983a',anim:anim})
      +V().ring(taxa,{rot:'Taxa de acerto',key:'r-taxa',sub:be?'mínimo '+a.nf(be,1)+'%':(dec?st.a+' ✓ · '+st.e+' ✗':'sem registros'),cor:corTaxa,cor2:corTaxa,anim:anim})
      +V().ring(pctAd,{rot:'Aderência ao plano',key:'r-ad',sub:aderN?aderOk+' de '+aderN+' dias':'sem plano ainda',cor:'#9a8cff',cor2:'#5fe0c8',anim:anim})
      +'</div></div>';
    // ── mapa de calor + hoje
    var hm={}; Object.keys(dm).forEach(function(k){hm[k]={v:dm[k].nv?dm[k].s:null,n:dm[k].n};});
    var tp=pl&&pl.d[t]||'', tn=dm[t], hojeTxt='';
    if(tp){ var val=tp==='L'?pl.p.ganho:-pl.p.perda; hojeTxt='<div class="jc-row"><span>Plano de hoje</span><b class="'+(tp==='L'?'jr-pos':'jr-neg')+'">'+(tp==='L'?'Dia de lucro':'Dia sem lucro')+' · '+a.sgn(val)+'</b></div>'; }
    else if(pl) hojeTxt='<div class="jc-row"><span>Plano de hoje</span><b>Folga</b></div>';
    else hojeTxt='<div class="jc-row"><span>Plano de hoje</span><button class="jc-ln" data-jr="ws" data-w="maquina">montar plano '+a.ic('arr',12)+'</button></div>';
    var stop=J.bin&&J.bin.stopHoje?J.bin.stopHoje():null;
    var hojeCard='<div class="jc-hoje"><div class="jc-eyebrow">'+esc(a.longD(t))+'</div><div class="jc-big sm">'+V().num('hoje',tn&&tn.nv?tn.s:0,'sgn',a.cls(tn&&tn.nv?tn.s:0))+'</div>'
      +'<div class="jc-row"><span>Registros hoje</span><b>'+(tn?tn.n:0)+'</b></div>'+hojeTxt
      +(stop?'<div class="jc-stop '+stop.cls+'">'+a.ic(stop.ic,14)+' '+esc(stop.txt)+'</div>':'')+'</div>';
    // ── curvas
    var pts=st.curva.slice(-120).map(function(p){return {l:a.fmtD(p.d).slice(0,5),y:p.y};});
    var dias=[]; for(i=29;i>=0;i--){ var d=addDias(t,-i); dias.push({d:d,v:dm[d]&&dm[d].nv?dm[d].s:0}); }
    // ── por ativo (binárias)
    var byA={}; all.forEach(function(r){ if(!r.bin||!r.bin.ativo) return; var o=byA[r.bin.ativo]||(byA[r.bin.ativo]={w:0,l:0,p:0}); if(r.bin.res==='W')o.w++; else if(r.bin.res==='L')o.l++; if(r.valor!=null)o.p+=r.valor; });
    var ativos=Object.keys(byA).map(function(k){var o=byA[k],d=o.w+o.l;return {l:k,v:d?o.w/d*100:0,p:o.p,d:d};}).filter(function(x){return x.d>0;}).sort(function(x,y){return y.p-x.p;}).slice(0,5);
    var corAt=ativos.length?V().hbars(ativos.map(function(x){return {l:x.l,v:x.v,txt:Math.round(x.v)+'% · '+a.sgn(x.p),c:x.p>=0?'#5fe0c8':'#ff8a78'};})):'<div class="jc-vz">Lance operações na Planilha para ver o ranking dos ativos.</div>';
    // ── financeiro
    var orc=fin&&fin.orcamentoMes?fin.orcamentoMes():[], metas=fin&&fin.metasResumo?fin.metasResumo():[];
    var corOrc=orc.length?V().hbars(orc.slice(0,4).map(function(x){return {l:x.cat,v:x.p,txt:Math.round(x.p)+'% de '+a.money(x.limite),c:x.p>=100?'#ff8a78':(x.p>=80?'#ffd36b':'#5fe0c8')};})):'<div class="jc-vz">Defina limites por categoria no Financeiro para acompanhar o orçamento.</div>';
    var corMetas=metas.length?V().hbars(metas.slice(0,3).map(function(x){return {l:x.nome,v:x.p,txt:Math.round(x.p)+'%'+(x.eta?' · '+x.eta:''),c:'#9a8cff'};})):'<div class="jc-vz">Crie metas (reserva, viagem, banca) no Financeiro.</div>';
    // ── atividade
    var rec=list.slice().sort(a.sortDesc).slice(0,6).map(function(r){
      return '<button class="jr-li" data-jr="ov" data-t="reg" data-id="'+esc(r.id)+'"><span class="jr-chip '+(r.resultado==='acerto'?'ok':(r.resultado==='erro'?'er':'nt'))+'">'+(r.bin?(r.bin.dir==='PUT'?'PUT':'CALL'):(r.resultado==='acerto'?'Acerto':(r.resultado==='erro'?'Erro':'Neutro')))+'</span><span class="t">'+esc(r.titulo||'Sem título')+'<small>'+esc(a.sisName(r.sistemaId))+'</small></span>'+(r.valor!=null?'<span class="v '+a.cls(r.valor)+'">'+a.short(r.valor)+'</span>':'')+'<span class="d">'+a.fmtD(r.data).slice(0,5)+'</span></button>';}).join('')||'<div class="jc-vz">Nada registrado ainda.</div>';

    return hero
     +'<div class="jc-grid">'
     +card('Mapa dos dias','cal',V().heat(hm,{semanas:26}),'jc-s8')
     +card('Hoje','gauge',hojeCard,'jc-s4','')
     +card('Curva de capital','chart','<div class="jc-vzs">'+V().area(pts,{anim:anim,h:230,rotulo:'Curva de capital',vazio:'Lance resultados com valor para ver a curva.'})+'</div>','jc-s7',['diario','diário'])
     +card('Resultado por dia · 30 dias','chart',V().barras(dias,{rotulo:'Resultado por dia'}),'jc-s5')
     +card('Ativos que mais rendem','table',corAt,'jc-s4',['planilha','planilha'])
     +card('Orçamento do mês','pie',corOrc,'jc-s4',['financeiro','financeiro'])
     +card('Metas','target',corMetas,'jc-s4',['financeiro','financeiro'])
     +card('Atividade recente','list',rec,'jc-s7',['diario','diário'])
     +card('Papel de hoje','paper',a.papelHTML(false),'jc-s5',['maquina','máquina'])
     +'</div>';
  }

  J.registrar({
    id:'cockpit',titulo:'Cockpit',icone:'gauge',ordem:10,ctx:true,
    normalizar:function(x){return (x&&typeof x==='object')?x:{};},
    render:render
  });
})(window.JR);
