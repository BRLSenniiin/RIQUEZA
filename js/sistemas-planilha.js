// js/sistemas-planilha.js — planilha diária de Opções binárias (estilo Excel) e texto dos botões da página SISTEMAS.
// Dados próprios em 'sis:binarias:dias:v1'. As operações do diário antigo entram somadas no dia (só leitura).
(function(){
  var KEY='sis:binarias:dias:v1', antigo=false, mes=null, D, pode, aviso='';
  var SUB={binarias:'Operações, dias, diário e estatística',planilhas:'Ganhos e perdas por dia, operações simuladas',estudos:'Padrões e comportamentos do gráfico',clockify:'Horas de estudo',marketplaces:'Vendas, custos e margem',marketing:'Campanhas e retorno',investimentos:'Aportes e concentração',afiliados:'Divulgações e comissões',conteudo:'Publicações e alcance'};
  var SEM=['Domingo','Segunda','Terça','Quarta','Quinta','Sexta','Sábado'];
  function jl(k){try{return JSON.parse(localStorage.getItem(k));}catch(e){return null;}}
  function ler(){
    pode=true; aviso='';
    try{var t=localStorage.getItem(KEY); if(t){D=JSON.parse(t); if(!D||typeof D.dias!=='object') throw 0; return;}}catch(e){pode=false; aviso='Não consegui ler a planilha salva. Nada será gravado por cima dela.';}
    var v=jl('sis:binarias:v1'); D={banca:v&&v.banca>=0?+v.banca:1000,dias:{}};
  }
  function salvar(){if(!pode) return; try{localStorage.setItem(KEY,JSON.stringify(D)); aviso='';}catch(e){aviso='O navegador não gravou a última mudança. Baixe o backup.';}}
  function num(v){v=String(v).trim(); if(v.indexOf(',')>-1) v=v.replace(/\./g,'').replace(',','.'); v=parseFloat(v); return isFinite(v)&&v>0?Math.round(v*100)/100:0;}
  function br(v){return v.toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2});}
  function rs(v){return (v<-0.004?'−':v>0.004?'+':'')+'R$ '+br(Math.abs(v));}
  function h(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return '&#'+c.charCodeAt(0)+';';});}
  function iso(d){return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2);}
  function diario(){
    var m={}, v=jl('sis:binarias:v1'); ((v&&v.ops)||[]).forEach(function(o){var x=m[o.data]=m[o.data]||{w:0,l:0,g:0,p:0}; if(o.res==='W'){x.w++; x.g+=o.valor*o.payout/100;} if(o.res==='L'){x.l++; x.p+=+o.valor;}});
    return m;
  }
  function dia(k,dj){var a=D.dias[k]||{}, b=dj[k]||{}; var x={w:(+a.w||0)+(b.w||0),l:(+a.l||0)+(b.l||0),g:(+a.g||0)+(b.g||0),p:(+a.p||0)+(b.p||0)}; x.r=x.g-x.p; x.tem=!!(x.w||x.l||x.g||x.p); return x;}
  function calc(root){
    var dj=diario(), pre=mes+'-', antes=D.banca, chaves=Object.keys(Object.assign({},D.dias,dj));
    chaves.forEach(function(k){if(k<pre+'01') antes+=dia(k,dj).r;});
    var banca=antes, T={w:0,l:0,g:0,p:0,pos:0,neg:0};
    root.querySelectorAll('tr[data-d]').forEach(function(tr){
      var k=tr.dataset.d, x=dia(k,dj), cl=!x.tem?'':x.r>0.004?'ganho':x.r<-0.004?'perda':'zero';
      banca+=x.r; T.w+=x.w; T.l+=x.l; T.g+=x.g; T.p+=x.p; if(cl==='ganho') T.pos++; if(cl==='perda') T.neg++;
      tr.className=(tr.dataset.fds?'fds ':'')+(k===iso(new Date())?'hoje ':'')+cl;
      tr.querySelector('.res').textContent=x.tem?rs(x.r):'';
      tr.querySelector('.sit').textContent={ganho:'▲ GANHO',perda:'▼ PERDA',zero:'= ZERO','':''}[cl];
      tr.querySelector('.ban').textContent=br(banca);
      var q=root.querySelector('[data-q="'+k+'"]'); q.className=cl; q.querySelector('small').textContent=x.tem?(x.r<0?'−':'+')+Math.abs(x.r).toLocaleString('pt-BR',{maximumFractionDigits:0}):'';
    });
    var n=T.w+T.l, c=function(r,v,cl){return '<div class="'+cl+'"><span>'+r+'</span><b>'+v+'</b></div>';};
    root.querySelector('.pl-res').innerHTML=c('Ganhos no mês','R$ '+br(T.g),'ganho')+c('Perdas no mês','R$ '+br(T.p),'perda')+c('Resultado do mês',rs(T.g-T.p),T.g>=T.p?'ganho':'perda')+c('Dias',T.pos+' <em class="g">verdes</em> · '+T.neg+' <em class="p">vermelhos</em>','')+c('Acerto',n?br(100*T.w/n)+'%':'—','')+c('Banca no fim do mês','R$ '+br(banca),'');
    root.querySelector('tfoot').innerHTML='<tr><th></th><th>TOTAL</th><th></th><td class="g">'+br(T.g)+'</td><td class="p">'+br(T.p)+'</td><td class="'+(T.g<T.p?'p':'g')+'">'+rs(T.g-T.p)+'</td><td></td><td>'+T.w+'</td><td>'+T.l+'</td><td>'+br(banca)+'</td><td></td></tr>';
    root.querySelector('.pl-aviso').textContent=aviso;
  }
  function desenhar(root){
    var p=mes.split('-'), ano=+p[0], m=+p[1]-1, qt=new Date(ano,m+1,0).getDate(), dj=diario(), linhas='', quad='';
    for(var i=1;i<=qt;i++){
      var d=new Date(ano,m,i), k=iso(d), a=D.dias[k]||{}, fds=d.getDay()%6===0;
      var inp=function(c,dec){return '<td><input data-c="'+c+'" inputmode="'+(c==='obs'?'text':dec?'decimal':'numeric')+'" aria-label="'+c+' dia '+i+'" value="'+h(a[c]?(dec?br(+a[c]):a[c]):'')+'"></td>';};
      linhas+='<tr data-d="'+k+'"'+(fds?' data-fds="1"':'')+'><th>'+i+'</th><td class="dt">'+('0'+i).slice(-2)+'/'+p[1]+(dj[k]?' <i title="Inclui operações do diário">●</i>':'')+'</td><td>'+SEM[d.getDay()]+'</td>'+inp('g',1)+inp('p',1)+'<td class="res"></td><td class="sit"></td>'+inp('w')+inp('l')+'<td class="ban"></td>'+inp('obs')+'</tr>';
      quad+='<button data-q="'+k+'"><b>'+i+'</b><small></small></button>';
    }
    var nome=new Date(ano,m,1).toLocaleDateString('pt-BR',{month:'long',year:'numeric'});
    root.innerHTML='<p class="pl-aviso sx-alerta"></p><header class="pl-topo"><div><h3>Planilha de ganhos e perdas</h3><p>Preencha o dia: quantas vitórias e derrotas, quanto ganhou e quanto perdeu. O resto calcula sozinho.</p></div><label>Banca inicial (R$)<input data-banca inputmode="decimal" value="'+br(D.banca)+'"></label></header>'
      +'<div class="pl-mes"><button data-m="-1" aria-label="Mês anterior">◀</button><b>'+nome.charAt(0).toUpperCase()+nome.slice(1)+'</b><button data-m="1" aria-label="Próximo mês">▶</button><button data-m="0">Hoje</button><span></span><button data-csv>Baixar para Excel</button><button data-bk>Baixar backup</button><label class="sx-imp">Restaurar backup<input type="file" accept=".json" data-rs></label></div>'
      +'<div class="pl-res"></div><div class="pl-quad">'+quad+'</div>'
      +'<div class="pl-rola"><table><thead><tr class="letras"><th></th>'+'ABCDEFGHIJ'.split('').map(function(l){return '<th>'+l+'</th>';}).join('')+'</tr><tr><th>#</th><th>Data</th><th>Dia</th><th>Ganho R$</th><th>Perda R$</th><th>Resultado</th><th>Situação</th><th>Vitórias</th><th>Derrotas</th><th>Banca R$</th><th>Observação</th></tr></thead><tbody>'+linhas+'</tbody><tfoot></tfoot></table></div>'
      +'<p class="sx-leve">Enter desce para o dia seguinte. O ponto dourado marca dias que já somam operações do diário antigo.</p><button data-velho>Abrir diário e testes anteriores</button>';
    calc(root);
  }
  function baixar(nome,texto,tipo){var a=document.createElement('a'); a.href=URL.createObjectURL(new Blob([texto],{type:tipo})); a.download=nome; a.click();}
  function montar(root){
    ler(); if(!mes) mes=iso(new Date()).slice(0,7);
    root.addEventListener('change',function(ev){
      var e=ev.target;
      if(e.hasAttribute('data-rs')){ if(e.files[0]) e.files[0].text().then(function(t){try{var x=JSON.parse(t); if(!x||typeof x.dias!=='object') throw 0; Object.keys(x.dias).forEach(function(k){if(/^\d{4}-\d\d-\d\d$/.test(k)&&!D.dias[k]) D.dias[k]=x.dias[k];}); salvar(); desenhar(root);}catch(err){aviso='Esse arquivo não é um backup desta planilha.'; calc(root);}}); return;}
      if(e.hasAttribute('data-banca')){D.banca=num(e.value); e.value=br(D.banca);}
      else if(e.dataset.c){var k=e.closest('tr').dataset.d, c=e.dataset.c, v=c==='obs'?e.value.slice(0,200):num(e.value); if(c==='w'||c==='l') v=Math.round(v); var x=D.dias[k]=D.dias[k]||{}; if(v) x[c]=v; else delete x[c]; if(!Object.keys(x).length) delete D.dias[k]; e.value=v?(c==='g'||c==='p'?br(v):v):'';}
      else return;
      salvar(); calc(root);
    });
    root.addEventListener('keydown',function(ev){
      var e=ev.target; if(ev.key!=='Enter'||!e.dataset.c) return; ev.preventDefault();
      var prox=e.closest('tr').nextElementSibling; if(prox) prox.querySelector('[data-c="'+e.dataset.c+'"]').focus(); else e.blur();
    });
    root.addEventListener('click',function(ev){
      var b=ev.target.closest('button'); if(!b) return;
      if(b.dataset.m){var p=mes.split('-'); mes=b.dataset.m==='0'?iso(new Date()).slice(0,7):iso(new Date(+p[0],+p[1]-1+ +b.dataset.m,1)).slice(0,7); desenhar(root);}
      else if(b.dataset.q){var i=root.querySelector('tr[data-d="'+b.dataset.q+'"] input'); i.focus({preventScroll:true}); i.closest('tr').scrollIntoView({block:'center'});}
      else if(b.hasAttribute('data-bk')) baixar('planilha-binarias-backup.json',JSON.stringify(D),'application/json');
      else if(b.hasAttribute('data-csv')){
        var linhas=[].map.call(root.querySelectorAll('thead tr:last-child,tbody tr'),function(tr){return [].slice.call(tr.children,1).map(function(td){var i=td.querySelector('input'), t=i?i.value:td.textContent.replace(/[●▲▼=]/g,'').replace('R$ ','').replace('−','-').trim(); if(i&&/^[=+\-@]/.test(t)) t="'"+t; return '"'+t.replace(/"/g,'""')+'"';}).join(';');});
        baixar('opcoes-binarias-'+mes+'.csv','\ufeff'+linhas.join('\r\n'),'text/csv;charset=utf-8');
      }
      else if(b.hasAttribute('data-velho')){antigo=true; window.renderSistemasPage();}
    });
    desenhar(root);
  }
  var anterior=window.renderSistemasPage;
  window.renderSistemasPage=function(){
    anterior();
    var menu=document.getElementById('sx-menu');
    menu.querySelectorAll('button[data-s]').forEach(function(b){var s=document.createElement('small'); s.textContent=SUB[b.dataset.s]||'Seu sistema da Central'; b.appendChild(s);});
    var on=menu.querySelector('.on'); if(!on||(on.dataset.s!=='binarias'&&on.dataset.s!=='planilhas')){antigo=false; return;}
    var root=document.getElementById('sx');
    if(antigo){var v=document.createElement('button'); v.textContent='← Voltar à planilha'; v.onclick=function(){antigo=false; window.renderSistemasPage();}; root.prepend(v); return;}
    var novo=document.createElement('div'); novo.id='sx'; novo.className='pl'; root.replaceWith(novo); montar(novo);
  };
})();
