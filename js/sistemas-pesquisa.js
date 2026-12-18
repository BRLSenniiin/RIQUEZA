// js/sistemas-pesquisa.js — Diário de operações, Planilha estatística e Laboratório (Opções binárias), ligados entre si.
// Campos: 'chave|Rótulo' (texto) · 'chave|Rótulo|A,B' (lista) · '*chave|Rótulo' (texto longo) · '#chave|Rótulo' (número/data/hora pelo tipo).
(function(){
  var KEY='sis:binarias:pesquisa:v1', tela='oper', D, pode, aviso='';
  var DIARIO=[['Identificação',['data:date|Data','hora:time|Horário','ativo|Ativo','conta|Conta (só Real entra no Ganho total)|Demo,Real','plataforma|Plataforma','est|Estratégia|@']],
   ['Condições de mercado',['tend|Tendência|Alta,Baixa,Lateral','volat|Volatilidade|Baixa,Média,Alta','regiao|Suporte ou resistência','indic|Indicadores usados','tf|Período gráfico|M1,M5,M15,M30,H1']],
   ['Justificativa',['*porque|Por que viu uma oportunidade?','*condic|Condições presentes','*criterios|Critérios atendidos','*contra|Fatores contrários']],
   ['Parâmetros',['valor:number|Valor hipotético','payout:number|Retorno (%)','custo:number|Custos','expira|Prazo de expiração','dir|Direção prevista|CALL,PUT']],
   ['Resultado',['res|Resultado|Positivo,Negativo,Empate','obs|Resultado observado']],
   ['Emocional',['calmo|Estava tranquilo?|Sim,Não','pressa|Com pressa?|Não,Sim','recup|Tentando recuperar perda?|Não,Sim','regra|Critérios|Segui,Improvisei']],
   ['Erros',['erro|Erro identificado|Nenhum,Entrada fora do critério,Interpretação incorreta,Indicador mal usado,Falta de confirmação,Problema de execução']],
   ['Conclusão',['*houve|O que aconteceu?','*aprendi|O que aprendeu?','*invest|O que investigar depois?']]];
  var LAB=['nome|Nome','fund|Fundamento','*hip|Hipótese: o que será investigado e como avaliar','*regras|Indicador, parâmetros e timeframe','*entrada|Como identificar a oportunidade e quando encerrar','*empates|Empates e dados ausentes','*dados|Dados históricos: fonte e período','*limites|Limitações e problemas','*concl|Conclusão','*prox|Próximos experimentos'];
  var ROB=['Muda em outro período?','Funciona em outros ativos?','Depende de um horário?','Muda muito com ajuste pequeno?','Resiste a custos e atrasos?'];
  function h(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return '&#'+c.charCodeAt(0)+';';});}
  function n(v){v=parseFloat(String(v).replace(',','.'));return isFinite(v)&&v>0?v:0;}
  function br(v){return v.toLocaleString('pt-BR',{maximumFractionDigits:2});}
  function rs(v){return (v<0?'−':'')+'R$ '+Math.abs(v).toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2});}
  function pc(a,b){return b?br(100*a/b)+'%':'—';}
  function id(){return Date.now().toString(36)+Math.random().toString(36).slice(2,6);}
  function ler(){pode=true;D={ops:[],est:[],seq:0};try{var t=localStorage.getItem(KEY);if(t){var x=JSON.parse(t);if(!Array.isArray(x.ops)||!Array.isArray(x.est))throw 0;D=x;}}catch(e){pode=false;aviso='Não consegui ler os dados salvos. Nada será gravado por cima deles.';}}
  function salvar(){if(!pode)return false;try{localStorage.setItem(KEY,JSON.stringify(D));aviso='';window.dispatchEvent(new Event('sis:mudou'));return true;}catch(e){aviso='Sem espaço no navegador: isto não foi gravado. Baixe o backup e apague imagens antigas.';ler();return false;}}
  function cod(e){return e.cod+' v'+e.ver;}
  function sugEst(){var s={'Sem estratégia':1};D.est.forEach(function(e){s[cod(e)]=1;});D.ops.forEach(function(o){if(o.est)s[o.est]=1;});return '<datalist id="dl-est">'+Object.keys(s).map(function(k){return '<option value="'+h(k)+'">';}).join('')+'</datalist>';}
  function campo(def,val){var p=def.split('|'),k=p[0].replace(/^\*/,'').split(':'),longo=p[0][0]==='*',nm=k[0],v=val==null?'':val,c;
    if(p[2]==='@')c='<input name="'+nm+'" list="dl-est" value="'+h(v)+'" placeholder="Sem estratégia">';
    else if(p[2]){var o=p[2].split(',');c='<select name="'+nm+'">'+o.map(function(x){return '<option'+(x===v?' selected':'')+'>'+h(x)+'</option>';}).join('')+'</select>';}
    else if(longo)c='<textarea name="'+nm+'" rows="2">'+h(v)+'</textarea>';
    else c='<input name="'+nm+'" type="'+(k[1]||'text')+'" step="any" value="'+h(v)+'">';
    return '<label class="'+(longo?'pq-l':'')+'"><span>'+p[1]+'</span>'+c+'</label>';}
  function lucro(o){return (o.res==='Positivo'?n(o.valor)*n(o.payout)/100:o.res==='Negativo'?-n(o.valor):0)-n(o.custo);}
  function ordem(){return D.ops.slice().sort(function(a,b){return (a.data+a.hora).localeCompare(b.data+b.hora);});}
  function diario(){
    var hoje=new Date(Date.now()-new Date().getTimezoneOffset()*6e4).toISOString().slice(0,10),pad={data:hoje,hora:new Date().toTimeString().slice(0,5),ativo:'EUR/USD',valor:10,payout:80,custo:0};
    return sugEst()+'<form data-f="op">'+DIARIO.map(function(g,i){return '<details class="pq-g"'+(i<1?' open':'')+'><summary>'+g[0]+'</summary><div class="sx-form">'+g[1].map(function(c){return campo(c,pad[c.split(/[:|]/)[0]]);}).join('')+'</div></details>';}).join('')
      +'<details class="pq-g"><summary>Imagens do gráfico</summary><div class="sx-form">'+['Antes','Na decisão','Depois'].map(function(t,i){return '<label><span>'+t+'</span><input type="file" accept="image/*" name="img'+i+'"></label>';}).join('')+'</div></details><button class="sx-ok">Guardar operação</button></form><div class="pq-lista">'
      +(ordem().reverse().map(function(o){var v=lucro(o);return '<details class="sx-op '+(v>0?'sx-W':v<0?'sx-L':'')+'" data-id="'+h(o.id)+'"><summary><b>'+h(o.cod)+' · '+h(o.ativo)+' · '+h(o.est)+'</b><strong>'+rs(v)+'</strong><small>'+h(o.data.split('-').reverse().join('/'))+' '+h(o.hora)+' · '+h(o.res)+'</small></summary>'
        +DIARIO.map(function(g){var l=g[1].map(function(c){var p=c.split('|'),k=p[0].replace(/^\*/,'').split(':')[0];return o[k]!==''&&o[k]!=null?'<li><em>'+p[1]+':</em> '+h(o[k])+'</li>':'';}).join('');return l?'<h5>'+g[0]+'</h5><ul>'+l+'</ul>':'';}).join('')
        +'<div class="pq-img">'+(o.img||[]).filter(function(s){return /^data:image\//.test(s);}).map(function(s){return '<img src="'+h(s)+'" alt="Gráfico" data-zoom>';}).join('')+'</div><div class="sx-bts"><button data-del="ops">Excluir</button></div></details>';}).join('')||'<div class="sx-vazio">Nenhuma operação registrada.</div>')+'</div>';
  }
  function medir(l){var r={n:l.length,w:0,l:0,g:0,p:0,liq:0,dd:0,seq:0},a=0,pico=0,s=0,pts=[0];
    l.forEach(function(o){var v=lucro(o);if(o.res==='Positivo')r.w++;if(o.res==='Negativo'){r.l++;s++;}else if(o.res==='Positivo')s=0;r.seq=Math.max(r.seq,s);if(v>0)r.g+=v;else r.p-=v;a+=v;pts.push(a);pico=Math.max(pico,a);r.dd=Math.max(r.dd,pico-a);});r.liq=a;r.pts=pts;return r;}
  function tabela(tit,l,chave,rev,fmt){var m={};l.forEach(function(o){[].concat(chave(o)).forEach(function(k){if(k)(m[k]=m[k]||[]).push(o);});});
    if(!Object.keys(m).length)return '';
    return '<section class="sx-bloco"><h4>'+tit+'</h4><div class="sx-rola"><table><tr><th></th><th>Operações</th><th>Acerto</th><th>Expectativa</th><th>Resultado</th></tr>'+Object.keys(m).sort(function(a,b){return rev?(a<b?1:-1):(a<b?-1:1);}).map(function(k){var r=medir(m[k]);return '<tr><td>'+h(fmt?fmt(k):k)+'</td><td>'+r.n+'</td><td>'+pc(r.w,r.n)+'</td><td>'+rs(r.liq/r.n)+'</td><td class="'+(r.liq<0?'p':'g')+'">'+rs(r.liq)+'</td></tr>';}).join('')+'</table></div></section>';}
  function stats(){var l=ordem();if(!l.length)return '<div class="sx-vazio">Os indicadores aparecem assim que você registrar uma operação no Diário.</div>';
    var r=medir(l),pay=l.reduce(function(s,o){return s+n(o.payout);},0)/r.n,mx=Math.max.apply(null,r.pts),mn=Math.min.apply(null,r.pts),y=function(v){return 150-(v-mn)/((mx-mn)||1)*140;};
    var k=[['Operações',r.n],['Taxa de acerto',pc(r.w,r.n)],['Taxa de erro',pc(r.l,r.n)],['Acerto mínimo p/ empatar',pc(100,100+pay)],['Expectativa por operação',rs(r.liq/r.n)],['Profit factor',r.p?br(r.g/r.p):'—'],['Drawdown máximo',rs(r.dd)],['Perdas seguidas',r.seq],['Resultado líquido',rs(r.liq)]];
    var dias=['Domingo','Segunda','Terça','Quarta','Quinta','Sexta','Sábado'];
    return (r.n<30?'<div class="sx-alerta">Só '+r.n+' operações: ainda é pouco para tirar conclusões.</div>':'')+'<div class="sx-kpis">'+k.map(function(x){return '<div class="sx-kpi"><span>'+x[0]+'</span><b>'+x[1]+'</b></div>';}).join('')+'</div>'
      +'<section class="sx-bloco"><h4>Acertos e erros</h4><div class="pq-dist"><i style="width:'+100*r.w/r.n+'%"></i><s style="width:'+100*r.l/r.n+'%"></s></div><p class="sx-leve">'+r.w+' positivas · '+r.l+' negativas · '+(r.n-r.w-r.l)+' empates</p></section>'
      +'<section class="sx-bloco"><h4>Evolução do resultado</h4><svg viewBox="0 0 600 160" preserveAspectRatio="none"><line class="z" x1="0" x2="600" y1="'+y(0)+'" y2="'+y(0)+'"/><polyline points="'+r.pts.map(function(v,i){return i*600/(r.pts.length-1)+','+y(v);}).join(' ')+'"/></svg></section>'
      +tabela('Por estratégia',l,function(o){return o.est;})+tabela('Por ativo',l,function(o){return o.ativo;})+tabela('Por horário',l,function(o){return o.hora.slice(0,2)+'h';})+tabela('Por indicador',l,function(o){return String(o.indic).split(',').map(function(s){return s.trim();});})
      +tabela('Por dia da semana',l,function(o){return dias[new Date(o.data+'T12:00').getDay()];})+tabela('Por timeframe',l,function(o){return o.tf;})+tabela('Por tendência',l,function(o){return o.tend;})+tabela('Por volatilidade',l,function(o){return o.volat;})+tabela('Por mês',l,function(o){return o.data.slice(0,7);})+tabela('Erros cometidos',l,function(o){return o.erro;});
  }

  function seg(d){var x=new Date(d+'T12:00');x.setDate(x.getDate()-(x.getDay()+6)%7);return x.toISOString().slice(0,10);}
  function brd(d){return d.split('-').reverse().join('/');}
  function resumoOp(){var l=D.ops;if(!l.length)return '<div class="sx-vazio">Clique em “+ Nova linha” e preencha a primeira operação: os cálculos aparecem aqui.</div>';
    var r=medir(ordem()),loss=l.reduce(function(s,o){var v=lucro(o);return v<0?s-v:s;},0),hs={};
    l.forEach(function(o){var k=(o.hora||'00').slice(0,2)+'h';hs[k]=hs[k]||{v:0,n:0};hs[k].v+=lucro(o);hs[k].n++;});
    var ks=Object.keys(hs).sort(function(a,b){return hs[b].v-hs[a].v;}),fh=function(k){return k?k+' · '+rs(hs[k].v)+' ('+hs[k].n+' op.)':'—';};
    var k=[['Operações',r.n,''],['Vitórias',r.w,'g'],['Derrotas',r.l,'p'],['Taxa de acerto',pc(r.w,r.n),''],['Lucro líquido',rs(r.liq),r.liq<0?'p':'g'],['Prejuízo acumulado',rs(-loss),loss?'p':''],['Melhor horário',fh(ks[0]),'g'],['Pior horário',ks.length>1?fh(ks[ks.length-1]):'—','p']];
    return '<div class="sx-kpis">'+k.map(function(x){return '<div class="sx-kpi"><span>'+x[0]+'</span><b class="'+x[2]+'">'+x[1]+'</b></div>';}).join('')+'</div>';}
  function periodos(){if(!D.ops.length)return '';var l=ordem();
    return '<div class="op-per">'+tabela('Resultado por dia',l,function(o){return o.data;},1,brd)+tabela('Resultado por semana (início na segunda)',l,function(o){return seg(o.data);},1,function(k){return 'Semana de '+brd(k).slice(0,5);})+tabela('Resultado por mês',l,function(o){return o.data.slice(0,7);},1,function(k){return k.slice(5)+'/'+k.slice(0,4);})+tabela('Desempenho por ativo',l,function(o){return o.ativo;})+tabela('Desempenho por estratégia',l,function(o){return o.est;})+'</div>';}
  function linhaOp(o,i){var v=lucro(o),c=function(k,t){return '<td><input data-c="'+k+'" type="'+(t||'text')+'" value="'+h(o[k])+'"></td>';};
    return '<tr data-id="'+h(o.id)+'" class="'+(v>0?'ganho':v<0?'perda':'')+'"><th>'+(i+1)+'</th>'+c('data','date')+c('hora','time')+c('ativo')+'<td><select data-c="dir"><option'+(o.dir==='CALL'?' selected':'')+'>CALL</option><option'+(o.dir==='PUT'?' selected':'')+'>PUT</option></select></td>'+c('expira')+c('valor')+c('payout')
      +'<td><select data-c="res">'+[['Positivo','Vitória'],['Negativo','Derrota'],['Empate','Empate']].map(function(x){return '<option value="'+x[0]+'"'+(o.res===x[0]?' selected':'')+'>'+x[1]+'</option>';}).join('')+'</select></td><td class="lc">'+rs(v)+'</td>'
      +'<td><input data-c="est" list="dl-est" value="'+h(o.est)+'"></td>'+'<td><select data-c="conta"><option'+(o.conta==='Real'?' selected':'')+'>Real</option><option'+(o.conta!=='Real'?' selected':'')+'>Demo</option></select></td>'+c('porque')+'<td><button data-del="ops" aria-label="Excluir linha">✕</button></td></tr>';}
  function oper(){
    return sugEst()+'<div class="pl-topo"><div><h3>Planilha de operações</h3><p>Uma linha por operação. Tudo calcula sozinho, e as mesmas operações aparecem no Diário. <b>Só as de conta Real somam no Ganho total</b> lá em cima; as Demo ficam só aqui.</p></div></div><div class="pl-mes"><button data-addop>+ Nova linha</button><button data-csvop>Baixar para Excel</button></div><div id="op-res">'+resumoOp()+'</div>'
      +'<div class="pl-rola"><table class="op-tab"><thead><tr class="letras"><th></th>'+'ABCDEFGHIJKLM'.split('').map(function(x){return '<th>'+x+'</th>';}).join('')+'<th></th></tr><tr><th>#</th><th>Data</th><th>Horário</th><th>Ativo</th><th>Direção</th><th>Expiração</th><th>Valor R$</th><th>Payout %</th><th>Resultado</th><th>Lucro / prejuízo</th><th>Estratégia</th><th>Conta</th><th>Observações da entrada</th><th></th></tr></thead><tbody>'
      +(D.ops.map(linhaOp).join('')||'<tr><td colspan="13">Nenhuma operação ainda.</td></tr>')+'</tbody><tfoot><tr><th></th><th colspan="8">TOTAL</th><td id="op-tot"></td><td colspan="4"></td></tr></tfoot></table></div><div id="op-per">'+periodos()+'</div>';}
  function fase(e,f){var x=e[f];return x.w+x.l+x.e;}
  function lab(){
    var comp=D.est.length?'<section class="sx-bloco"><h4>Comparação de estratégias</h4><div class="sx-rola"><table><tr><th></th><th>Backtest</th><th>Acerto</th><th>Forward</th><th>Acerto</th></tr>'+D.est.map(function(e){return '<tr><td>'+h(cod(e))+' · '+h(e.nome)+'</td><td>'+fase(e,'bt')+'</td><td>'+pc(e.bt.w,fase(e,'bt'))+'</td><td>'+fase(e,'fw')+'</td><td>'+pc(e.fw.w,fase(e,'fw'))+'</td></tr>';}).join('')+'</table></div></section>':'';
    return '<details class="pq-g"'+(D.est.length?'':' open')+'><summary>+ Nova estratégia</summary><form data-f="est" class="sx-form">'+LAB.slice(0,8).map(function(c){return campo(c);}).join('')+'<button class="sx-ok">Criar</button></form></details>'+comp
      +D.est.map(function(e){return '<details class="sx-card pq-e" data-id="'+h(e.id)+'"><summary><b>'+h(cod(e))+' · '+h(e.nome)+'</b><small>'+h(e.fund)+'</small></summary><form data-f="salva" class="sx-form">'+LAB.map(function(c){return campo(c,e[c.split('|')[0].replace('*','')]);}).join('')
        +[['bt','Backtest (dados antigos)'],['fw','Forward (tempo real, simulado)']].map(function(f){return '<fieldset><legend>'+f[1]+'</legend>'+[['w','Acertos'],['l','Perdas'],['e','Empates']].map(function(c){return campo(f[0]+c[0]+':number|'+c[1],e[f[0]][c[0]]);}).join('')+'</fieldset>';}).join('')
        +'<fieldset class="pq-rob"><legend>Testes de robustez já verificados</legend>'+ROB.map(function(q,i){return '<label><input type="checkbox" name="rob'+i+'"'+(e.rob[i]?' checked':'')+'> '+q+'</label>';}).join('')+'</fieldset><button class="sx-ok">Salvar alterações</button></form><div class="sx-bts"><button data-ver>Criar nova versão</button><button data-rel>Baixar relatório</button><button data-del="est">Excluir</button></div></details>';}).join('');
  }
  function baixar(nome,t,tipo){var a=document.createElement('a');a.href=URL.createObjectURL(new Blob([t],{type:tipo}));a.download=nome;a.click();}
  function foto(f){return new Promise(function(ok){if(!f||!f.size)return ok('');var u=URL.createObjectURL(f),i=new Image();i.onload=function(){var k=Math.min(1,800/i.width),c=document.createElement('canvas');c.width=i.width*k;c.height=i.height*k;c.getContext('2d').drawImage(i,0,0,c.width,c.height);URL.revokeObjectURL(u);ok(c.toDataURL('image/jpeg',.6));};i.onerror=function(){ok('');};i.src=u;});}
  function montar(root){
    function ver(){root.innerHTML=(aviso?'<div class="sx-alerta">'+h(aviso)+'</div>':'')+({oper:oper,diario:diario,stats:stats,lab:lab})[tela]()+'<footer class="sx-rodape"><button data-bk>Baixar backup</button><label class="sx-imp">Restaurar backup<input type="file" accept=".json" data-rs></label></footer>';if(tela==='oper')atualizaOp();}
    function atualizaOp(){var el=root.querySelector('#op-res');if(!el)return;el.innerHTML=resumoOp();root.querySelector('#op-per').innerHTML=periodos();var t=root.querySelector('#op-tot'),v=D.ops.reduce(function(s,o){return s+lucro(o);},0);t.textContent=rs(v);t.className=v<0?'p':'g';}
    root.addEventListener('change',function(ev){var e=ev.target,tr=e.closest('tr[data-id]');if(tela!=='oper'||!e.dataset.c||!tr)return;var o=D.ops.find(function(x){return x.id===tr.dataset.id;});o[e.dataset.c]=e.type==='time'||e.type==='date'||e.tagName==='SELECT'||e.dataset.c==='porque'||e.dataset.c==='ativo'||e.dataset.c==='expira'||e.dataset.c==='est'?e.value:String(n(e.value)||'');if(e.dataset.c==='ativo')o.ativo=e.value.toUpperCase();if(e.dataset.c==='est'){o.est=e.value.trim()||'Sem estratégia';e.value=o.est;}if(!salvar())return ver();var v=lucro(o);tr.className=v>0?'ganho':v<0?'perda':'';tr.querySelector('.lc').textContent=rs(v);atualizaOp();});
    root.addEventListener('keydown',function(ev){var e=ev.target;if(ev.key!=='Enter'||tela!=='oper'||!e.dataset.c)return;ev.preventDefault();var p=e.closest('tr').nextElementSibling;if(p)p.querySelector('[data-c="'+e.dataset.c+'"]').focus();else e.blur();});
    root.addEventListener('click',function(ev){var b=ev.target.closest('button');if(!b||tela!=='oper')return;
      if(b.hasAttribute('data-addop')){var u=D.ops[D.ops.length-1]||{},hoje=new Date(Date.now()-new Date().getTimezoneOffset()*6e4);D.seq++;D.ops.push({id:id(),cod:'OP-'+('00'+D.seq).slice(-3),data:hoje.toISOString().slice(0,10),hora:hoje.toISOString().slice(11,16),ativo:u.ativo||'EUR/USD',dir:u.dir||'CALL',expira:u.expira||'5 min',valor:u.valor||'10',payout:u.payout||'80',res:'Empate',est:u.est||'Sem estratégia',conta:u.conta||'Demo',porque:'',custo:'',img:[]});salvar();ver();var ls=root.querySelectorAll('.op-tab tbody tr');ls[ls.length-1].scrollIntoView({block:'center'});}
      else if(b.hasAttribute('data-csvop')){var cab=[].map.call(root.querySelectorAll('.op-tab thead tr:last-child th'),function(x){return x.textContent;}).slice(0,13);var ln=D.ops.map(function(o,i){return [i+1,brd(o.data),o.hora,o.ativo,o.dir,o.expira,o.valor,o.payout,{Positivo:'Vitória',Negativo:'Derrota',Empate:'Empate'}[o.res],String(lucro(o).toFixed(2)).replace('.',','),o.est,o.conta==='Real'?'Real':'Demo',/^[=+\-@]/.test(o.porque||'')?"'"+o.porque:o.porque||''];});baixar('planilha-operacoes.csv','\ufeff'+[cab].concat(ln).map(function(r){return r.map(function(c){return '"'+String(c==null?'':c).replace(/"/g,'""')+'"';}).join(';');}).join('\r\n'),'text/csv;charset=utf-8');}
    });
    root.addEventListener('submit',function(ev){ev.preventDefault();var f=ev.target,v=Object.fromEntries(new FormData(f));
      if(f.dataset.f==='op')Promise.all([0,1,2].map(function(i){return foto(f.elements['img'+i].files[0]);})).then(function(img){delete v.img0;delete v.img1;delete v.img2;v.est=String(v.est||'').trim()||'Sem estratégia';v.id=id();v.cod='OP-'+('00'+(++D.seq)).slice(-3);v.img=img.filter(Boolean);D.ops.push(v);if(salvar())ver();else{var a=document.createElement('div');a.className='sx-alerta';a.textContent=aviso;f.prepend(a);}});
      else if(f.dataset.f==='est'){v.id=id();v.cod='ST-'+('00'+(D.est.reduce(function(m,e){return Math.max(m,+e.cod.slice(3));},0)+1)).slice(-3);v.ver='1.0';v.bt={w:0,l:0,e:0};v.fw={w:0,l:0,e:0};v.rob=[];D.est.push(v);salvar();ver();}
      else{var e=D.est.find(function(x){return x.id===f.closest('[data-id]').dataset.id;});LAB.forEach(function(c){var k=c.split('|')[0].replace('*','');e[k]=v[k];});['bt','fw'].forEach(function(z){['w','l','e'].forEach(function(c){e[z][c]=Math.round(n(v[z+c]));});});e.rob=ROB.map(function(q,i){return !!v['rob'+i];});salvar();ver();root.querySelector('[data-id="'+e.id+'"]').open=true;}
    });
    root.addEventListener('click',function(ev){if(ev.target.hasAttribute('data-zoom')){ev.target.classList.toggle('big');return;}var b=ev.target.closest('button');if(!b)return;var box=b.closest('[data-id]'),e=box&&D.est.find(function(x){return x.id===box.dataset.id;});
      if(b.dataset.del){if(!b.dataset.c){b.dataset.c=1;b.textContent='Clique de novo para excluir';return;}D[b.dataset.del]=D[b.dataset.del].filter(function(x){return x.id!==box.dataset.id;});salvar();ver();}
      else if(b.hasAttribute('data-ver')){var novo=JSON.parse(JSON.stringify(e)),maior=Math.max.apply(null,D.est.filter(function(x){return x.cod===e.cod;}).map(function(x){return Math.round(x.ver*10);}));novo.id=id();novo.ver=((maior+1)/10).toFixed(1);novo.bt={w:0,l:0,e:0};novo.fw={w:0,l:0,e:0};novo.rob=[];novo.concl='';D.est.push(novo);salvar();ver();root.querySelector('[data-id="'+novo.id+'"]').open=true;}
      else if(b.hasAttribute('data-rel'))baixar('relatorio-'+e.cod+'-v'+e.ver+'.txt','RELATÓRIO '+cod(e)+'\r\n\r\n'+LAB.map(function(c){var p=c.split('|');return p[1]+': '+(e[p[0].replace('*','')]||'—');}).join('\r\n')+'\r\n\r\n'+[['bt','Backtest'],['fw','Forward']].map(function(z){return z[1]+': '+fase(e,z[0])+' observações, '+e[z[0]].w+' acertos, '+e[z[0]].l+' perdas, '+e[z[0]].e+' empates, acerto '+pc(e[z[0]].w,fase(e,z[0]));}).join('\r\n')+'\r\n\r\nRobustez verificada: '+(ROB.filter(function(q,i){return e.rob[i];}).join(' ')||'nada ainda'),'text/plain;charset=utf-8');
      else if(b.hasAttribute('data-bk'))baixar('pesquisa-binarias-backup.json',JSON.stringify(D),'application/json');
    });
    root.addEventListener('change',function(ev){var e=ev.target;if(!e.hasAttribute('data-rs')||!e.files[0])return;e.files[0].text().then(function(t){try{var x=JSON.parse(t);
      var okId=function(i){return i&&/^[a-z0-9]+$/.test(i.id);};x.est.forEach(function(i){if(okId(i)&&/^ST-\d+$/.test(i.cod)&&i.bt&&i.fw&&Array.isArray(i.rob)&&!D.est.some(function(y){return y.id===i.id;}))D.est.push(i);});x.ops.forEach(function(i){if(okId(i)&&typeof i.data==='string'&&typeof i.hora==='string'&&!D.ops.some(function(y){return y.id===i.id;}))D.ops.push(i);});D.seq=Math.max(D.seq,+x.seq||0);salvar();}catch(err){aviso='Esse arquivo não é um backup deste sistema.';}ver();});});
    ver();
  }
  var anterior=window.renderSistemasPage;
  window.renderSistemasPage=function(){
    anterior();
    var menu=document.getElementById('sx-menu'),on=menu.querySelector('.on');if(!on||on.dataset.s!=='binarias')return;
    ler();
    var barra=document.createElement('nav');barra.className='ft-barra pq-barra';
    barra.innerHTML=[['oper','📒','Planilha de operações','Todas as operações e cálculos'],['plano','📅','Planilha de dias','Meta, feito e somatório'],['diario','📓','Diário de operações','O que fez e por quê'],['stats','📊','Planilha estatística','Números e comparações']].map(function(f){return '<button data-pq="'+f[0]+'" class="'+(f[0]===tela?'on':'')+'"><i>'+f[1]+'</i><b>'+f[2]+'</b><small>'+f[3]+'</small></button>';}).join('');
    barra.addEventListener('click',function(ev){var b=ev.target.closest('button');if(!b)return;tela=b.dataset.pq;window.renderSistemasPage();document.querySelector('.pq-barra').scrollIntoView({block:'start'});});
    menu.after(barra);
    var ft=document.querySelector('.ft-barra:not(.pq-barra)');if(ft)ft.remove();
    var novo=document.createElement('div');novo.id='sx';novo.className=tela==='plano'?'pl':tela==='oper'?'pl pq':'pq';document.getElementById('sx').replaceWith(novo);
    if(tela==='plano')window.montarPlano(novo);else montar(novo);
  };
})();
