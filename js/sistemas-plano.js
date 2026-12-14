// js/sistemas-plano.js — planilha de dias (meta, stop, entrada, feito e somatório) de Opções binárias.
(function(){
  var KEY='sis:binarias:plano:v1';
  function h(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return '&#'+c.charCodeAt(0)+';';});}
  function num(v){v=String(v).trim().replace('−','-');if(v.indexOf(',')>-1)v=v.replace(/\./g,'').replace(',','.');v=parseFloat(v);return isFinite(v)?v:0;}
  function br(v){return v.toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2});}
  function sinal(v){return (v>0.004?'+':v<-0.004?'−':'')+'R$ '+br(Math.abs(v));}
  function baixar(nome,t,tipo){var a=document.createElement('a');a.href=URL.createObjectURL(new Blob([t],{type:tipo}));a.download=nome;a.click();}
  window.montarPlano=function(root){
    var pode=true,aviso='',D={banca:100,meta:3,stop:5,ent:2,dias:30,ini:new Date(Date.now()-new Date().getTimezoneOffset()*6e4).toISOString().slice(0,10),f:{}};
    try{var t=localStorage.getItem(KEY);if(t){var x=JSON.parse(t);if(!x||typeof x.f!=='object')throw 0;Object.assign(D,x);}}catch(e){pode=false;aviso='Não consegui ler a planilha salva. Nada será gravado por cima dela.';}
    function salvar(){if(!pode)return;try{localStorage.setItem(KEY,JSON.stringify(D));aviso='';}catch(e){aviso='O navegador não gravou a última mudança. Baixe o backup.';}}
    function data(i){var d=new Date((D.ini||'2026-01-01')+'T12:00');d.setDate(d.getDate()+i);return d.toLocaleDateString('pt-BR',{day:'2-digit',month:'2-digit'});}
    function calc(){
      var banca=+D.banca,prev=+D.banca,g=0,p=0,feitos=0,batidas=0;
      root.querySelectorAll('tbody tr').forEach(function(tr,i){
        var d=i+1,x=D.f[d],ini=banca,meta=ini*D.meta/100,v=x?+x.v:meta;prev*=1+D.meta/100;
        banca=ini+v;if(x){feitos++;if(v>0)g+=v;else p-=v;if(x.s==='meta')batidas++;}
        var c=function(k,t){tr.querySelector('.'+k).textContent=t;};
        c('bi',br(ini));c('me',br(meta));c('st',br(ini*D.stop/100));c('en',br(ini*D.ent/100));c('bf',br(banca));c('bp',br(prev));c('ac',x?sinal(banca-D.banca):'');
        var inp=tr.querySelector('input');if(document.activeElement!==inp)inp.value=x?br(v):'';
        tr.querySelector('select').value=x?x.s:'';tr.className=x?(v>0?'ganho':v<0?'perda':''):'futuro';
      });
      var real=+D.banca+g-p,k=function(r,v,cl){return '<div class="'+(cl||'')+'"><span>'+r+'</span><b>'+v+'</b></div>';};
      root.querySelector('.pl-res').innerHTML=k('Somatório',sinal(g-p),g>=p?'ganho':'perda')+k('Banca atual','R$ '+br(real))+k('Dias feitos',feitos+' de '+D.dias)+k('Ganhos','R$ '+br(g),'ganho')+k('Perdas','R$ '+br(p),'perda')+k('Metas batidas',batidas);
      root.querySelector('.pd-barra i').style.width=100*feitos/D.dias+'%';
      root.querySelector('.pl-aviso').textContent=aviso;
    }
    function desenhar(){
      var linhas='';for(var i=0;i<D.dias;i++)linhas+='<tr data-d="'+(i+1)+'"><th>'+(i+1)+'</th><td>'+data(i)+'</td><td class="bi"></td><td class="me"></td><td class="st"></td><td class="en"></td><td><select aria-label="Feito no dia '+(i+1)+'"><option value="">☐ A fazer</option><option value="meta">✔ Meta batida</option><option value="stop">✖ Stop</option><option value="outro">✎ Outro valor</option></select></td><td><input inputmode="text" aria-label="Resultado do dia '+(i+1)+'"></td><td class="bf"></td><td class="ac"></td><td class="bp"></td></tr>';
      var campo=function(k,r,tipo){return '<label><span>'+r+'</span><input data-k="'+k+'" type="'+(tipo||'text')+'" value="'+h(tipo?D[k]:br(+D[k]).replace(/,00$/,''))+'"></label>';};
      root.innerHTML='<p class="pl-aviso sx-alerta"></p><div class="pl-topo"><div><h3>Planilha de dias</h3><p>Defina as regras. A cada dia, marque em <b>Feito</b> se bateu a meta, se parou no stop ou digite o valor real.</p></div></div>'
        +'<div class="sx-form pd-regras">'+campo('banca','Banca inicial (R$)')+campo('meta','Meta por dia (%)')+campo('stop','Stop por dia (%)')+campo('ent','Valor por entrada (%)')+campo('dias','Quantos dias','number')+campo('ini','Começa em','date')+'</div>'
        +'<div class="pl-res"></div><div class="pd-barra"><i></i></div><div class="pl-mes"><button data-csv>Baixar para Excel</button><button data-bk>Baixar backup</button><label class="sx-imp">Restaurar backup<input type="file" accept=".json" data-rs></label></div>'
        +'<div class="pl-rola"><table class="pd-tab"><thead><tr><th>Dia</th><th>Data</th><th>Banca do dia</th><th>Meta R$</th><th>Stop R$</th><th>Entrada R$</th><th>Feito</th><th>Resultado R$</th><th>Banca final</th><th>Somatório</th><th>Banca prevista</th></tr></thead><tbody>'+linhas+'</tbody></table></div><p class="sx-leve">Linhas apagadas são projeção. “Banca prevista” é só a conta de bater a meta todos os dias, não uma previsão de resultado.</p>';
      calc();
    }
    root.addEventListener('change',function(ev){
      var e=ev.target;
      if(e.hasAttribute('data-rs')){if(e.files[0])e.files[0].text().then(function(t){try{var x=JSON.parse(t);if(!x||typeof x.f!=='object')throw 0;['banca','meta','stop','ent','dias'].forEach(function(k){if(isFinite(x[k]))D[k]=+x[k];});if(/^\d{4}-\d\d-\d\d$/.test(x.ini))D.ini=x.ini;D.dias=Math.min(366,Math.max(1,D.dias));Object.keys(x.f).forEach(function(d){var y=x.f[d];if(y&&/^(meta|stop|outro)$/.test(y.s)&&isFinite(y.v))D.f[d]=y;});salvar();desenhar();}catch(err){aviso='Esse arquivo não é um backup desta planilha.';calc();}});return;}
      if(e.dataset.k){var k=e.dataset.k;D[k]=k==='ini'?e.value:k==='dias'?Math.min(366,Math.max(1,Math.round(num(e.value))||30)):Math.max(0,num(e.value));salvar();desenhar();return;}
      var tr=e.closest('tr');if(!tr)return;var d=tr.dataset.d,ini=num(tr.querySelector('.bi').textContent);
      if(e.tagName==='SELECT'){if(!e.value)delete D.f[d];else D.f[d]={s:e.value,v:Math.round((e.value==='meta'?ini*D.meta/100:e.value==='stop'?-ini*D.stop/100:D.f[d]?D.f[d].v:0)*100)/100};}
      else if(e.value.trim()==='')delete D.f[d];else D.f[d]={s:'outro',v:num(e.value)};
      salvar();calc();
    });
    root.addEventListener('click',function(ev){
      var b=ev.target.closest('button');if(!b)return;
      if(b.hasAttribute('data-bk'))baixar('planilha-de-dias-backup.json',JSON.stringify(D),'application/json');
      if(b.hasAttribute('data-csv'))baixar('planilha-de-dias.csv','\ufeff'+[].map.call(root.querySelectorAll('.pd-tab tr'),function(tr){return [].map.call(tr.children,function(c){var f=c.querySelector('select,input'),v=!f?c.textContent:f.tagName==='SELECT'?f.options[f.selectedIndex].text.slice(2):f.value;return '"'+v.replace('R$ ','').replace('−','-').replace(/"/g,'""')+'"';}).join(';');}).join('\r\n'),'text/csv;charset=utf-8');
    });
    desenhar();
  };
})();
