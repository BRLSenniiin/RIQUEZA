// js/sistemas-total.js — barra fixa de ganhos de todos os sistemas (página SISTEMAS). Dados em 'sis:ganhos:v1'.
(function(){
  var KEY='sis:ganhos:v1', aberto=false, escolhido=null, mes=null;
  function h(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return '&#'+c.charCodeAt(0)+';';});}
  function num(v){v=String(v).trim().replace('−','-').replace('R$','').replace(/\s/g,'');if(v.indexOf(',')>-1)v=v.replace(/\./g,'').replace(',','.');else if(/^-?\d{1,3}(\.\d{3})+$/.test(v))v=v.replace(/\./g,'');return v===''?NaN:Number(v);}
  function rs(v){return (v<-0.004?'−':'')+'R$ '+Math.abs(v).toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2});}
  function nomeMes(m){var p=m.split('-');return new Date(+p[0],p[1]-1,1).toLocaleDateString('pt-BR',{month:'short',year:'numeric'});}
  function hoje(){return new Date(Date.now()-new Date().getTimezoneOffset()*6e4).toISOString().slice(0,7);}
  function valido(x){return x&&/^[a-z0-9]+$/.test(x.id)&&/^\d{4}-(0[1-9]|1[0-2])$/.test(x.m)&&isFinite(x.v)&&typeof x.s==='string';}
  function nOp(v){v=parseFloat(String(v).replace(',','.'));return isFinite(v)&&v>0?v:0;}
  function autoBinarias(nome){
    var m={},x;try{x=JSON.parse(localStorage.getItem('sis:binarias:pesquisa:v1'));}catch(e){x=null;}
    ((x&&Array.isArray(x.ops)&&x.ops)||[]).forEach(function(o){
      if(!o||o.conta!=='Real'||typeof o.data!=='string'||!/^\d{4}-\d\d/.test(o.data))return;
      var v=(o.res==='Positivo'?nOp(o.valor)*nOp(o.payout)/100:o.res==='Negativo'?-nOp(o.valor):0)-nOp(o.custo);
      m[o.data.slice(0,7)]=(m[o.data.slice(0,7)]||0)+v;});
    return Object.keys(m).map(function(k){return {id:'auto'+k.replace('-',''),s:'binarias',nome:nome+' · automático',m:k,v:Math.round(m[k]*100)/100,auto:true};});
  }
  var refazer=null;window.addEventListener('sis:mudou',function(){if(refazer)refazer();});
  function montar(sistemas){
    var host=document.getElementById('portal-page-content'), pode=true, aviso='', L=[];
    try{var t=localStorage.getItem(KEY);if(t){var x=JSON.parse(t);if(!Array.isArray(x.l))throw 0;L=x.l.filter(valido);}}catch(e){pode=false;aviso='Não consegui ler os ganhos salvos. Nada será gravado por cima deles.';}
    var bar=document.createElement('div');bar.id='sx-total';host.prepend(bar);
    var cab=document.querySelector('.sb-topbar'), cs=cab&&getComputedStyle(cab);
    host.style.setProperty('--gt-topo',(cs&&cs.position==='sticky'&&cs.display!=='none'?cab.offsetHeight:0)+'px');
    function salvar(){if(!pode)return false;try{localStorage.setItem(KEY,JSON.stringify({l:L}));aviso='';return true;}catch(e){aviso='O navegador não gravou esse lançamento.';return false;}}
    var nomeBin=(sistemas.filter(function(s){return s[0]==='binarias';})[0]||['','Opções binárias'])[1];
    function todas(){return L.concat(autoBinarias(nomeBin));}
    function soma(f){return todas().filter(f||Boolean).reduce(function(s,x){return s+x.v;},0);}
    function ver(){
      var m=mes||hoje(), por={}, TD=todas(), manualBin=L.some(function(x){return x.s==='binarias';});TD.forEach(function(x){por[x.s]=por[x.s]||{n:x.nome||x.s,t:0,m:0};por[x.s].t+=x.v;if(x.m===m)por[x.s].m+=x.v;});
      var total=soma(), doMes=soma(function(x){return x.m===m;});
      bar.innerHTML='<div class="gt-linha"><div class="gt-total"><span>Ganho total</span><b class="'+(total<0?'p':'')+'">'+rs(total)+'</b></div><div><span>'+nomeMes(m)+'</span><b class="'+(doMes<0?'p':'')+'">'+rs(doMes)+'</b></div><button data-abrir aria-expanded="'+aberto+'">'+(aberto?'Fechar ▲':'+ Lançar ganho')+'</button></div>'
        +(aviso?'<p class="p">'+aviso+'</p>':'')
        +(aberto?'<div class="gt-painel"><form><label><span>Sistema</span><select name="s">'+sistemas.map(function(s){return '<option value="'+h(s[0])+'"'+(s[0]===escolhido&&s[0]!=='binarias'?' selected':'')+(s[0]==='binarias'?' disabled':'')+'>'+h(s[1])+(s[0]==='binarias'?' (soma sozinho)':'')+'</option>';}).join('')+'</select></label><label><span>Mês</span><input type="month" name="m" value="'+m+'" required></label><label><span>Quanto ganhou (R$)</span><input name="v" inputmode="text" placeholder="Ex.: 1.500,00" required></label><button>Somar ao total</button></form><p class="gt-dica">Cada lançamento soma ao anterior. Para prejuízo, use o sinal de menos. <b>Opções binárias soma sozinho</b>, pelas operações de conta Real da planilha.</p>'+(manualBin?'<p class="gt-dica p">Atenção: há lançamentos manuais de Opções binárias na lista. Exclua-os para não contar duas vezes o que a planilha já soma.</p>':'')
          +(TD.length?'<h4>Por sistema</h4><table><tr><th>Sistema</th><th>'+nomeMes(m)+'</th><th>Total</th></tr>'+Object.keys(por).map(function(k){return '<tr><td>'+h(por[k].n)+'</td><td>'+rs(por[k].m)+'</td><td>'+rs(por[k].t)+'</td></tr>';}).join('')+'</table><h4>Lançamentos</h4>'
            +TD.slice().sort(function(a,b){return a.m<b.m?1:a.m>b.m?-1:0;}).map(function(x){return '<div class="gt-item"><span>'+nomeMes(x.m)+'</span><p>'+h(x.nome)+'</p><b class="'+(x.v<0?'p':'g')+'">'+rs(x.v)+'</b>'+(x.auto?'<small title="Vem da Planilha de operações (conta Real)">auto</small>':'<button data-del="'+x.id+'" aria-label="Excluir lançamento">✕</button>')+'</div>';}).join(''):'')
          +'<div class="gt-bk"><button data-bk>Baixar backup</button><label>Restaurar backup<input type="file" accept=".json" data-rs></label></div></div>':'');
      var alt=bar.querySelector('.gt-linha').offsetHeight;
      host.style.setProperty('--gt-alt',alt+'px');
    }
    bar.addEventListener('submit',function(ev){ev.preventDefault();var f=ev.target,v=num(f.elements.v.value),s=f.elements.s;
      if(!isFinite(v)||!v){f.elements.v.setCustomValidity('Digite um valor, por exemplo 1.500,00');f.elements.v.reportValidity();return;}
      escolhido=s.value;mes=f.elements.m.value;L.push({id:Date.now().toString(36)+Math.random().toString(36).slice(2,6),s:s.value,nome:s.options[s.selectedIndex].text,m:mes,v:Math.round(v*100)/100});if(!salvar())L.pop();ver();});
    bar.addEventListener('input',function(ev){if(ev.target.name==='v')ev.target.setCustomValidity('');});
    bar.addEventListener('change',function(ev){var e=ev.target;
      if(e.name==='m'&&e.value){var v=bar.querySelector('[name=v]').value;mes=e.value;escolhido=bar.querySelector('[name=s]').value;ver();bar.querySelector('[name=v]').value=v;}
      if(e.hasAttribute('data-rs')&&e.files[0])e.files[0].text().then(function(t){try{var x=JSON.parse(t);x.l.filter(valido).forEach(function(i){if(!L.some(function(y){return y.id===i.id;}))L.push(i);});salvar();}catch(err){aviso='Esse arquivo não é um backup de ganhos.';}ver();});});
    bar.addEventListener('click',function(ev){var b=ev.target.closest('button');if(!b)return;
      if(b.hasAttribute('data-abrir')){aberto=!aberto;var on=document.querySelector('#sx-menu .on');if(aberto&&on)escolhido=on.dataset.s;ver();}
      else if(b.dataset.del){if(!b.dataset.c){b.dataset.c=1;b.textContent='Excluir?';return;}L=L.filter(function(x){return x.id!==b.dataset.del;});salvar();ver();}
      else if(b.hasAttribute('data-bk')){var a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify({l:L})],{type:'application/json'}));a.download='ganhos-backup.json';a.click();}});
    refazer=ver;ver();
  }
  var anterior=window.renderSistemasPage;
  window.renderSistemasPage=function(){
    anterior();
    var antiga=document.getElementById('sx-total');if(antiga)antiga.remove();
    montar([].map.call(document.querySelectorAll('#sx-menu button[data-s]:not([data-sg])'),function(b){return [b.dataset.s,b.querySelector('b').textContent];}));
  };
})();
