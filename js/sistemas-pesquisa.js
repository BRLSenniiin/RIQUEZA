// js/sistemas-pesquisa.js — Diário de operações, Planilha estatística e Laboratório (Opções binárias), ligados entre si.
// Campos: 'chave|Rótulo' (texto) · 'chave|Rótulo|A,B' (lista) · '*chave|Rótulo' (texto longo) · '#chave|Rótulo' (número/data/hora pelo tipo).
(function(){
  var KEY='sis:binarias:pesquisa:v1', tela='plano', D, pode, aviso='';
  var DIARIO=[['Identificação',['data:date|Data','hora:time|Horário','ativo|Ativo','plataforma|Plataforma','est|Estratégia (do laboratório)|@']],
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
  function salvar(){if(!pode)return false;try{localStorage.setItem(KEY,JSON.stringify(D));aviso='';return true;}catch(e){aviso='Sem espaço no navegador: isto não foi gravado. Baixe o backup e apague imagens antigas.';ler();return false;}}
  function cod(e){return e.cod+' v'+e.ver;}
  function campo(def,val){var p=def.split('|'),k=p[0].replace(/^\*/,'').split(':'),longo=p[0][0]==='*',nm=k[0],v=val==null?'':val,c;
    if(p[2]){var o=p[2]==='@'?['Sem estratégia'].concat(D.est.map(cod)):p[2].split(',');c='<select name="'+nm+'">'+o.map(function(x){return '<option'+(x===v?' selected':'')+'>'+h(x)+'</option>';}).join('')+'</select>';}
    else if(longo)c='<textarea name="'+nm+'" rows="2">'+h(v)+'</textarea>';
    else c='<input name="'+nm+'" type="'+(k[1]||'text')+'" step="any" value="'+h(v)+'">';
    return '<label class="'+(longo?'pq-l':'')+'"><span>'+p[1]+'</span>'+c+'</label>';}
  function lucro(o){return (o.res==='Positivo'?n(o.valor)*n(o.payout)/100:o.res==='Negativo'?-n(o.valor):0)-n(o.custo);}
  function ordem(){return D.ops.slice().sort(function(a,b){return (a.data+a.hora).localeCompare(b.data+b.hora);});}
  function diario(){
    var hoje=new Date(Date.now()-new Date().getTimezoneOffset()*6e4).toISOString().slice(0,10),pad={data:hoje,hora:new Date().toTimeString().slice(0,5),ativo:'EUR/USD',valor:10,payout:80,custo:0};
    return '<form data-f="op">'+DIARIO.map(function(g,i){return '<details class="pq-g"'+(i<1?' open':'')+'><summary>'+g[0]+'</summary><div class="sx-form">'+g[1].map(function(c){return campo(c,pad[c.split(/[:|]/)[0]]);}).join('')+'</div></details>';}).join('')
      +'<details class="pq-g"><summary>Imagens do gráfico</summary><div class="sx-form">'+['Antes','Na decisão','Depois'].map(function(t,i){return '<label><span>'+t+'</span><input type="file" accept="image/*" name="img'+i+'"></label>';}).join('')+'</div></details><button class="sx-ok">Guardar operação</button></form><div class="pq-lista">'
      +(ordem().reverse().map(function(o){var v=lucro(o);return '<details class="sx-op '+(v>0?'sx-W':v<0?'sx-L':'')+'" data-id="'+h(o.id)+'"><summary><b>'+h(o.cod)+' · '+h(o.ativo)+' · '+h(o.est)+'</b><strong>'+rs(v)+'</strong><small>'+h(o.data.split('-').reverse().join('/'))+' '+h(o.hora)+' · '+h(o.res)+'</small></summary>'
        +DIARIO.map(function(g){var l=g[1].map(function(c){var p=c.split('|'),k=p[0].replace(/^\*/,'').split(':')[0];return o[k]!==''&&o[k]!=null?'<li><em>'+p[1]+':</em> '+h(o[k])+'</li>':'';}).join('');return l?'<h5>'+g[0]+'</h5><ul>'+l+'</ul>':'';}).join('')
        +'<div class="pq-img">'+(o.img||[]).filter(function(s){return /^data:image\//.test(s);}).map(function(s){return '<img src="'+h(s)+'" alt="Gráfico" data-zoom>';}).join('')+'</div><div class="sx-bts"><button data-del="ops">Excluir</button></div></details>';}).join('')||'<div class="sx-vazio">Nenhuma operação registrada.</div>')+'</div>';
  }
  function medir(l){var r={n:l.length,w:0,l:0,g:0,p:0,liq:0,dd:0,seq:0},a=0,pico=0,s=0,pts=[0];
    l.forEach(function(o){var v=lucro(o);if(o.res==='Positivo')r.w++;if(o.res==='Negativo'){r.l++;s++;}else if(o.res==='Positivo')s=0;r.seq=Math.max(r.seq,s);if(v>0)r.g+=v;else r.p-=v;a+=v;pts.push(a);pico=Math.max(pico,a);r.dd=Math.max(r.dd,pico-a);});r.liq=a;r.pts=pts;return r;}
  function tabela(tit,l,chave){var m={};l.forEach(function(o){[].concat(chave(o)).forEach(function(k){if(k)(m[k]=m[k]||[]).push(o);});});
    if(!Object.keys(m).length)return '';
    return '<section class="sx-bloco"><h4>'+tit+'</h4><div class="sx-rola"><table><tr><th></th><th>Operações</th><th>Acerto</th><th>Expectativa</th><th>Resultado</th></tr>'+Object.keys(m).sort().map(function(k){var r=medir(m[k]);return '<tr><td>'+h(k)+'</td><td>'+r.n+'</td><td>'+pc(r.w,r.n)+'</td><td>'+rs(r.liq/r.n)+'</td><td class="'+(r.liq<0?'p':'g')+'">'+rs(r.liq)+'</td></tr>';}).join('')+'</table></div></section>';}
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
    function ver(){root.innerHTML=(aviso?'<div class="sx-alerta">'+h(aviso)+'</div>':'')+({diario:diario,stats:stats,lab:lab})[tela]()+'<footer class="sx-rodape"><button data-bk>Baixar backup</button><label class="sx-imp">Restaurar backup<input type="file" accept=".json" data-rs></label></footer>';}
    root.addEventListener('submit',function(ev){ev.preventDefault();var f=ev.target,v=Object.fromEntries(new FormData(f));
      if(f.dataset.f==='op')Promise.all([0,1,2].map(function(i){return foto(f.elements['img'+i].files[0]);})).then(function(img){delete v.img0;delete v.img1;delete v.img2;v.id=id();v.cod='OP-'+('00'+(++D.seq)).slice(-3);v.img=img.filter(Boolean);D.ops.push(v);if(salvar())ver();else{var a=document.createElement('div');a.className='sx-alerta';a.textContent=aviso;f.prepend(a);}});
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
    barra.innerHTML=[['plano','📅','Planilha de dias','Meta, feito e somatório'],['diario','📓','Diário de operações','O que fez e por quê'],['stats','📊','Planilha estatística','Números e comparações'],['lab','🧪','Laboratório de testes','Estratégias à prova'],['ferr','🧰','Ferramentas','Planilha diária, gráfico, horas, notas']].map(function(f){return '<button data-pq="'+f[0]+'" class="'+(f[0]===tela?'on':'')+'"><i>'+f[1]+'</i><b>'+f[2]+'</b><small>'+f[3]+'</small></button>';}).join('');
    barra.addEventListener('click',function(ev){var b=ev.target.closest('button');if(!b)return;tela=b.dataset.pq;window.renderSistemasPage();document.querySelector('.pq-barra').scrollIntoView({block:'start'});});
    menu.after(barra);
    if(tela==='ferr')return;
    var ft=document.querySelector('.ft-barra:not(.pq-barra)');if(ft)ft.remove();
    var novo=document.createElement('div');novo.id='sx';novo.className=tela==='plano'?'pl':'pq';document.getElementById('sx').replaceWith(novo);
    if(tela==='plano')window.montarPlano(novo);else montar(novo);
  };
})();
