// ══════════════════════════════════════════════════════════════════════════
// js/central/grade.js — motor de PLANILHA estilo Excel (seleção, edição na célula, teclado, colar do Excel, fórmulas)
// ══════════════════════════════════════════════════════════════════════════
// QUANDO MEXER: para mudar o COMPORTAMENTO de qualquer planilha da Central (teclas, edição, colar, barra de fórmula).
// COMO: cada planilha (planilha-binarias.js, financeiro.js) descreve suas colunas e o motor faz o resto. Veja G.criar({...}) lá.
//   coluna: { k:'chave', t:'Título', tipo:'data|num|texto|sel', get:linha=>valor, set:(linha,valor)=>true|false,
//             calc:true (só leitura), formula:linha=>'texto da fórmula', exib:linha=>'html', num:true, w:largura, opts/keys (tipo sel), lista:()=>[...] }
// ══════════════════════════════════════════════════════════════════════════
window.JR=window.JR||{};
(function(J){
  var G=J.grade={}, INST={}, PEND={}, LET='ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  function A(){return J.api;}
  function esc(s){return A().esc(s);}

  /* ── leitura de texto digitado/colado ── */
  G.parseData=function(t){
    var a=A(); t=String(t==null?'':t).trim().toLowerCase(); if(!t) return null;
    if(t==='hoje'||t==='h') return a.today();
    var m=/^(\d{1,2})[\/\-.](\d{1,2})(?:[\/\-.](\d{2,4}))?$/.exec(t), d, mo, y, dt;
    if(m){ d=+m[1]; mo=+m[2]; y=m[3]?+m[3]:new Date().getFullYear(); if(y<100) y+=2000; dt=new Date(y,mo-1,d);
      return (dt.getFullYear()===y&&dt.getMonth()===mo-1&&dt.getDate()===d)?a.dstr(dt):null; }
    if(/^\d{4}-\d{2}-\d{2}/.test(t)){ t=t.slice(0,10); return a.isDate(t)?t:null; }
    return null;
  };
  function parseCell(col,txt){
    var a=A(); txt=String(txt==null?'':txt).trim();
    if(col.tipo==='data'){ var d=G.parseData(txt); return d===null?{ok:false}:{ok:true,v:d}; }
    if(col.tipo==='num'){
      if(txt==='') return col.opcional?{ok:true,v:null}:{ok:false};
      var n=a.parseNum(txt.replace(/%$/,'')); if(n===null) return {ok:false};
      if(col.min!==undefined&&n<col.min) return {ok:false}; if(col.max!==undefined&&n>col.max) return {ok:false};
      return {ok:true,v:n};
    }
    if(col.tipo==='sel'){
      var low=txt.toLowerCase(), i, o;
      if(col.keys&&col.keys[low]!==undefined) return {ok:true,v:col.keys[low]};
      for(i=0;i<col.opts.length;i++){ o=col.opts[i]; if(String(o.v).toLowerCase()===low||String(o.l).toLowerCase()===low) return {ok:true,v:o.v}; }
      return {ok:false};
    }
    return {ok:true,v:col.max?txt.slice(0,col.max):txt};
  }
  function ensureVisible(sc,el){
    if(!sc||!el) return;
    var th=sc.querySelector('thead'), hh=th?th.offsetHeight:0, r=el.getBoundingClientRect(), c=sc.getBoundingClientRect();
    if(r.top<c.top+hh) sc.scrollTop-=(c.top+hh-r.top); else if(r.bottom>c.bottom) sc.scrollTop+=(r.bottom-c.bottom);
    if(r.left<c.left+46) sc.scrollLeft-=(c.left+46-r.left); else if(r.right>c.right) sc.scrollLeft+=(r.right-c.right);
  }

  G.criar=function(def){
    var inst={def:def,sel:(INST[def.id]?INST[def.id].sel:{r:null,c:null,m:'cell'}),ed:null,snap:null,cancel:false};
    INST[def.id]=inst;
    inst.cols=function(){return def.cols.filter(function(c){return !c.oculta;});};
    inst.colsEdit=function(){return inst.cols().filter(function(c){return !c.calc;});};
    inst.rows=function(){return def.linhas();};
    inst.colBy=function(k){var l=inst.cols(),i;for(i=0;i<l.length;i++) if(l[i].k===k) return l[i]; return null;};
    inst.rowBy=function(id){var l=inst.rows(),i;for(i=0;i<l.length;i++) if(String(l[i].id)===String(id)) return l[i]; return null;};
    inst.host=function(){return document.querySelector('.jg[data-g="'+def.id+'"]');};
    inst.cellEl=function(r,c){var h=inst.host();if(!h)return null;var l=h.querySelectorAll('td.jg-c'),i;for(i=0;i<l.length;i++) if(l[i].getAttribute('data-r')===String(r)&&l[i].getAttribute('data-c')===c) return l[i]; return null;};
    function txtDe(col,row){ if(col.txt) return String(col.txt(row)); var v=col.get?col.get(row):''; if(v===null||v===undefined) return ''; if(col.tipo==='data') return A().fmtD(v); if(col.tipo==='sel'){var o=col.opts.filter(function(x){return String(x.v)===String(v);})[0];return o?String(o.l):String(v);} return String(v); }
    function exibir(col,row){
      var v=col.get?col.get(row):'';
      if(col.exib) return col.exib(row,v);
      if(col.tipo==='data') return esc(A().fmtD(v));
      if(col.tipo==='num') return (v===null||v===''||v===undefined)?'':esc(col.fmt?col.fmt(v,row):A().nf(v,2));
      if(col.tipo==='sel'){var o=col.opts.filter(function(x){return String(x.v)===String(v);})[0];return esc(o?o.l:v);}
      return esc(v==null?'':v);
    }
    function celula(row,col){
      var cl='jg-c'+(col.num?' n':'')+(col.calc?' calc':'')+(col.cls?' '+col.cls(row):'');
      return '<td class="'+cl+'" data-r="'+esc(row.id)+'" data-c="'+col.k+'">'+exibir(col,row)+'</td>';
    }
    inst.html=function(){
      var cols=inst.cols(), rows=inst.rows(), h='', i;
      h+='<div class="jg" data-g="'+def.id+'" tabindex="0" role="grid" aria-label="'+esc(def.rotulo||'Planilha')+'">';
      h+='<div class="jg-fx"><span class="jg-addr">—</span><span class="jg-fxl">fx</span><input class="jg-fxi" readonly placeholder="Clique numa célula · digite para editar · Ctrl+V cola do Excel" aria-label="Barra de fórmulas"></div>';
      h+='<div class="jg-sc"><table class="jg-t"><thead><tr class="jg-l"><th class="jg-corner"></th>'+cols.map(function(c,k){return '<th class="jg-lt" data-gcol="'+c.k+'">'+LET[k]+'</th>';}).join('')+(def.acoes?'<th class="jg-lt"></th>':'')+'</tr>';
      h+='<tr class="jg-h"><th class="jg-corner">#</th>'+cols.map(function(c){return '<th class="jg-ct'+(c.num?' n':'')+'" data-gcol="'+c.k+'" style="min-width:'+(c.w||90)+'px">'+esc(c.t)+'</th>';}).join('')+(def.acoes?'<th class="jg-ct"></th>':'')+'</tr></thead><tbody>';
      if(!rows.length) h+='<tr><td class="jg-vazio" colspan="'+(cols.length+2)+'">'+(def.vazio||'Sem linhas.')+'</td></tr>';
      rows.forEach(function(row,ri){
        h+='<tr data-row="'+esc(row.id)+'" class="'+(def.linhaCls?def.linhaCls(row):'')+'"><th class="jg-rh" data-rh="'+esc(row.id)+'">'+(def.numero?def.numero(row,ri):ri+1)+'</th>';
        cols.forEach(function(c){h+=celula(row,c);});
        h+=(def.acoes?'<td class="jg-ac">'+def.acoes(row)+'</td>':'')+'</tr>';
      });
      h+='</tbody>';
      if(def.rodape&&rows.length){ var f=def.rodape(rows)||{}; h+='<tfoot><tr class="jg-f"><th class="jg-rh">Σ</th>'+cols.map(function(c){return '<td class="jg-c'+(c.num?' n':'')+'">'+(f[c.k]||'')+'</td>';}).join('')+(def.acoes?'<td></td>':'')+'</tr></tfoot>'; }
      h+='</table></div><div class="jg-st"></div>';
      cols.forEach(function(c){ if(c.lista){ h+='<datalist id="jgl-'+def.id+'-'+c.k+'">'+c.lista().map(function(x){return '<option value="'+esc(x)+'">';}).join('')+'</datalist>'; } });
      return h+'</div>';
    };
    inst.guardar=function(){var h=inst.host(),sc=h&&h.querySelector('.jg-sc'); inst.snap=sc?{st:sc.scrollTop,sl:sc.scrollLeft}:null;};
    inst.restaurar=function(foco){
      var h=inst.host(); if(!h) return; var sc=h.querySelector('.jg-sc');
      if(inst.snap&&sc){ sc.scrollTop=inst.snap.st; sc.scrollLeft=inst.snap.sl; }
      inst.mostrarSel(false); if(foco!==false) h.focus({preventScroll:true});
    };
    inst.render=function(){
      var h=inst.host(); if(!h) return; inst.guardar();
      var tmp=document.createElement('div'); tmp.innerHTML=inst.html(); h.parentNode.replaceChild(tmp.firstChild,h); inst.restaurar(true);
    };
    inst.mudou=function(){ inst.guardar(); if(def.aoMudar) def.aoMudar(); else inst.render(); };
    inst.mostrarSel=function(rolar){
      var h=inst.host(); if(!h) return; var s=inst.sel, i, l;
      l=h.querySelectorAll('.jg-cs,.jg-rs,.jg-cl,.jg-on'); for(i=0;i<l.length;i++) l[i].classList.remove('jg-cs','jg-rs','jg-cl','jg-on');
      var col=s.c?inst.colBy(s.c):null, row=s.r?inst.rowBy(s.r):null, sc=h.querySelector('.jg-sc'), el=null;
      if(s.m==='cell'&&row&&col){ el=inst.cellEl(s.r,s.c); if(el) el.classList.add('jg-cs'); var rh=h.querySelector('th[data-rh="'+String(s.r).replace(/"/g,'\\"')+'"]'); if(rh) rh.classList.add('jg-on'); }
      else if(s.m==='row'&&row){ var tr=h.querySelector('tr[data-row="'+String(s.r).replace(/"/g,'\\"')+'"]'); if(tr){ tr.classList.add('jg-rs'); el=tr; } }
      else if(s.m==='col'&&col){ l=h.querySelectorAll('[data-gcol="'+col.k+'"],td[data-c="'+col.k+'"]'); for(i=0;i<l.length;i++) l[i].classList.add('jg-cl'); }
      if(rolar&&el) ensureVisible(sc,el);
      inst.fx(); inst.status();
    };
    inst.fx=function(){
      var h=inst.host(); if(!h) return; var s=inst.sel, ad=h.querySelector('.jg-addr'), fi=h.querySelector('.jg-fxi'), col=s.c?inst.colBy(s.c):null, row=s.r?inst.rowBy(s.r):null;
      if(!col||!row||s.m!=='cell'){ ad.textContent=s.m==='col'&&col?LET[inst.cols().indexOf(col)]+':'+LET[inst.cols().indexOf(col)]:(s.m==='row'&&row?'linha '+(inst.rows().indexOf(row)+1):'—'); fi.value=''; fi.readOnly=true; return; }
      ad.textContent=LET[inst.cols().indexOf(col)]+(inst.rows().indexOf(row)+1);
      if(col.calc){ fi.readOnly=true; fi.value=(col.formula?'= '+col.formula(row):txtDe(col,row)); }
      else { fi.readOnly=false; fi.value=col.tipo==='data'?A().fmtD(col.get(row)):(col.tipo==='num'?(col.get(row)==null?'':String(col.get(row)).replace('.',',')):txtDe(col,row)); }
    };
    inst.status=function(){
      var h=inst.host(); if(!h) return; var st=h.querySelector('.jg-st'), rows=inst.rows(), s=inst.sel, col=s.c?inst.colBy(s.c):null, a=A(), t='<span><b>'+rows.length+'</b> linha'+(rows.length===1?'':'s')+'</span>';
      function nv(r){var v=col.val?col.val(r):(col.get?col.get(r):null);return (typeof v==='number'&&isFinite(v))?v:null;}
      if(col&&col.num){
        var f=col.fmtN||function(v){return a.nf(v,2);};
        if(s.m==='col'){ var vs=rows.map(nv).filter(function(v){return v!==null;}); if(vs.length){ var sm=vs.reduce(function(x,y){return x+y;},0); t+='<span>Soma <b>'+esc(f(sm))+'</b></span><span>Média <b>'+esc(f(sm/vs.length))+'</b></span><span>Mín <b>'+esc(f(Math.min.apply(null,vs)))+'</b></span><span>Máx <b>'+esc(f(Math.max.apply(null,vs)))+'</b></span><span>Cont. <b>'+vs.length+'</b></span>'; } }
      }
      st.innerHTML=t+(def.dica?'<span class="jg-dica">'+def.dica+'</span>':'');
    };
    inst.selecionar=function(r,c,m){
      inst.sel={r:r,c:c,m:m||'cell'}; if(inst.sel.m==='row'&&!c) inst.sel.c=inst.sel.c; inst.mostrarSel(true);
    };
    inst.mover=function(dr,dc){
      var rows=inst.rows(), cols=inst.cols(); if(!rows.length) return;
      var ri=Math.max(0,rows.indexOf(inst.rowBy(inst.sel.r))), ci=Math.max(0,cols.indexOf(inst.colBy(inst.sel.c)));
      var nr=Math.max(0,Math.min(rows.length-1,ri+dr)), nc=ci+dc;
      if(nc>=cols.length){ nc=0; if(dr===0&&dc>0) nr=Math.min(rows.length-1,ri+1); } if(nc<0){ nc=cols.length-1; if(dr===0&&dc<0) nr=Math.max(0,ri-1); }
      inst.selecionar(rows[nr].id,cols[nc].k,'cell');
    };
    /* ── edição ── */
    inst.editar=function(ini){
      var s=inst.sel, col=inst.colBy(s.c), row=inst.rowBy(s.r); if(!col||!row||col.calc||s.m!=='cell') return;
      var el=inst.cellEl(s.r,s.c); if(!el) return; inst.ed={r:s.r,c:s.c}; inst.cancel=false;
      var raw=col.get?col.get(row):'';
      if(col.tipo==='sel'){
        el.innerHTML='<select class="jg-ed">'+col.opts.map(function(o){return '<option value="'+esc(o.v)+'"'+(String(raw)===String(o.v)?' selected':'')+'>'+esc(o.l)+'</option>';}).join('')+'</select>';
        var sl=el.firstChild; sl.focus(); return;
      }
      var v=ini!==undefined?ini:(col.tipo==='data'?A().fmtD(raw):(col.tipo==='num'?(raw==null?'':String(raw).replace('.',',')):String(raw==null?'':raw)));
      el.innerHTML='<input class="jg-ed" value="'+esc(v)+'" autocomplete="off" spellcheck="false"'+(col.lista?' list="jgl-'+def.id+'-'+col.k+'"':'')+'>';
      var i=el.firstChild; i.focus(); if(ini===undefined) i.select(); else i.setSelectionRange(v.length,v.length);
    };
    inst.aplicar=function(row,col,txt){
      var p=parseCell(col,txt); if(!p.ok) return false;
      return col.set(row,p.v)!==false;
    };
    inst.commit=function(txt,mov){
      var ed=inst.ed; if(!ed) return; inst.ed=null;
      var col=inst.colBy(ed.c), row=inst.rowBy(ed.r), ok=true;
      if(col&&row){ ok=inst.aplicar(row,col,txt); if(!ok) A().toast('Valor inválido em "'+col.t+'".'); }
      inst.sel={r:ed.r,c:ed.c,m:'cell'};
      if(mov){ PEND[def.id]=mov; }
      inst.mudou(); if(!def.aoMudar&&mov) inst.aplicarMov();
    };
    /* o movimento pedido (Enter/Tab) é guardado fora da instância: depois de redesenhar a tela a instância é outra */
    inst.aplicarMov=function(){ var m=PEND[def.id]; if(m){ PEND[def.id]=null; inst.mover(m.dr,m.dc); } };
    inst.limpar=function(){
      var s=inst.sel, col=inst.colBy(s.c), row=inst.rowBy(s.r); if(s.m!=='cell'||!col||!row||col.calc) return;
      var txt=(col.tipo==='sel')?'':''; if(!inst.aplicar(row,col,txt)) A().toast('Esta célula não pode ficar vazia.'); else inst.mudou();
    };
    inst.copiar=function(){
      var s=inst.sel, rows=inst.rows(), cols=inst.cols(), col=s.c?inst.colBy(s.c):null, row=s.r?inst.rowBy(s.r):null, t='';
      if(s.m==='cell'&&col&&row) t=txtDe(col,row);
      else if(s.m==='row'&&row) t=cols.map(function(c){return txtDe(c,row);}).join('\t');
      else if(s.m==='col'&&col) t=rows.map(function(r){return txtDe(col,r);}).join('\n');
      if(t!=='') A().copiar(t,'Copiado: '+(t.length>40?t.slice(0,40)+'…':t));
    };
    inst.colar=function(txt,opt){
      opt=opt||{}; var cols=inst.colsEdit(), rows=inst.rows().slice(), linhas=String(txt).replace(/\r/g,'').split('\n');
      while(linhas.length&&linhas[linhas.length-1]==='') linhas.pop(); if(!linhas.length) return;
      var sep=txt.indexOf('\t')>-1?'\t':(txt.indexOf(';')>-1?';':(linhas.length>1||txt.indexOf(',')>-1?',':'\t'));
      var c0=0, r0=rows.length;
      if(!opt.fim){ var ci=cols.indexOf(inst.colBy(inst.sel.c)); c0=ci<0?0:ci; var ri=rows.indexOf(inst.rowBy(inst.sel.r)); r0=ri<0?rows.length:ri; }
      var ok=0,bad=0,novas=0;
      linhas.forEach(function(lin,i){
        var row=rows[r0+i];
        if(!row){ row=def.novaLinha&&def.novaLinha(); if(!row){bad++;return;} rows.push(row); novas++; }
        lin.split(sep).forEach(function(cel,j){ var col=cols[c0+j]; if(!col){bad++;return;} if(cel.trim()===''&&!col.opcional&&col.tipo!=='texto'&&col.tipo!=='sel') return; if(inst.aplicar(row,col,cel)) ok++; else bad++; });
      });
      A().toast('Colado: '+ok+' células'+(novas?' · '+novas+' linha'+(novas>1?'s':'')+' nova'+(novas>1?'s':''):'')+(bad?' · '+bad+' ignorada'+(bad>1?'s':''):'')+'.');
      inst.mudou();
    };
    inst.csv=function(){
      var cols=inst.cols(); return '\ufeff'+[cols.map(function(c){return A().csvEsc(c.t);}).join(';')].concat(inst.rows().map(function(r){return cols.map(function(c){return A().csvEsc(txtDe(c,r));}).join(';');})).join('\r\n');
    };
    /* ── teclado ── */
    inst.tecla=function(e){
      var k=e.key, ctrl=e.ctrlKey||e.metaKey, s=inst.sel, col=s.c?inst.colBy(s.c):null, row=s.r?inst.rowBy(s.r):null, tratou=true;
      if(ctrl&&(k==='c'||k==='C')){ inst.copiar(); }
      else if(ctrl&&k==='Enter'){ if(def.aoNovaLinha) def.aoNovaLinha(); }
      else if(ctrl||e.altKey){ return false; }
      else if(k==='ArrowDown') inst.mover(1,0); else if(k==='ArrowUp') inst.mover(-1,0);
      else if(k==='ArrowRight') inst.mover(0,1); else if(k==='ArrowLeft') inst.mover(0,-1);
      else if(k==='Tab') inst.mover(0,e.shiftKey?-1:1);
      else if(k==='Enter'||k==='F2') inst.editar();
      else if(k==='Delete'||k==='Backspace') inst.limpar();
      else if(k==='Escape'){ inst.sel={r:null,c:null,m:'cell'}; inst.mostrarSel(false); }
      else if(k.length===1&&s.m==='cell'&&col&&row&&!col.calc){
        if(col.tipo==='sel'){ var v=col.keys&&col.keys[k.toLowerCase()]; if(v!==undefined){ if(col.set(row,v)!==false) inst.mudou(); } else tratou=false; }
        else inst.editar(k);
      } else tratou=false;
      return tratou;
    };
    bind();
    return inst;
  };
  G.inst=function(id){return INST[id];};

  /* ── eventos (uma vez só, valem para todas as planilhas) ── */
  var ligado=false;
  function achar(el){ var g=el&&el.closest?el.closest('.jg'):null; return g?{g:g,inst:INST[g.getAttribute('data-g')]}:null; }
  function bind(){
    if(ligado) return; ligado=true;
    document.addEventListener('keydown',function(e){
      var f=achar(e.target); if(!f||!f.inst) return; var inst=f.inst, el=e.target;
      if(el.classList.contains('jg-ed')){
        if(e.key==='Enter'){ e.preventDefault(); e.stopPropagation(); inst.commit(el.value,{dr:e.shiftKey?-1:1,dc:0}); }
        else if(e.key==='Tab'){ e.preventDefault(); e.stopPropagation(); inst.commit(el.value,{dr:0,dc:e.shiftKey?-1:1}); }
        else if(e.key==='Escape'){ e.preventDefault(); e.stopPropagation(); inst.cancel=true; inst.ed=null; inst.render(); }
        else e.stopPropagation();
        return;
      }
      if(el.classList.contains('jg-fxi')){
        if(e.key==='Enter'&&!el.readOnly){ e.preventDefault(); e.stopPropagation(); var s=inst.sel; inst.ed={r:s.r,c:s.c}; inst.commit(el.value,{dr:1,dc:0}); } else e.stopPropagation(); return; }
      if(/^(INPUT|SELECT|TEXTAREA|BUTTON)$/.test(el.tagName)) return;
      if(inst.tecla(e)){ e.preventDefault(); e.stopPropagation(); }
    },true);
    document.addEventListener('focusout',function(e){
      var el=e.target; if(!el.classList||!el.classList.contains('jg-ed')) return; var f=achar(el); if(!f||!f.inst) return;
      var inst=f.inst; if(!inst.ed||inst.cancel) return; setTimeout(function(){ if(inst.ed) inst.commit(el.value,null); },0);
    });
    document.addEventListener('change',function(e){
      var el=e.target; if(!el.classList||!el.classList.contains('jg-ed')||el.tagName!=='SELECT') return; var f=achar(el); if(f&&f.inst&&f.inst.ed){ e.stopPropagation(); f.inst.commit(el.value,null); }
    },true);
    document.addEventListener('click',function(e){
      var f=achar(e.target); if(!f||!f.inst) return; var inst=f.inst, t=e.target;
      if(t.closest('.jg-ed')||t.closest('.jg-fxi')) return;
      if(t.closest('button,a,input,select,textarea,.jg-ac')) return;
      var td=t.closest('td.jg-c[data-r]'), rh=t.closest('th[data-rh]'), ch=t.closest('th[data-gcol]');
      if(td){ var r=td.getAttribute('data-r'), c=td.getAttribute('data-c'), ja=(inst.sel.m==='cell'&&String(inst.sel.r)===r&&inst.sel.c===c); inst.selecionar(r,c,'cell'); f.g.focus({preventScroll:true}); var col=inst.colBy(c); if(ja&&col&&col.tipo==='sel'&&!col.calc) inst.editar(); return; }
      if(rh){ inst.selecionar(rh.getAttribute('data-rh'),inst.sel.c,'row'); f.g.focus({preventScroll:true}); return; }
      if(ch){ inst.selecionar(null,ch.getAttribute('data-gcol'),'col'); f.g.focus({preventScroll:true}); }
    });
    document.addEventListener('dblclick',function(e){
      var f=achar(e.target); if(!f||!f.inst) return; var td=e.target.closest('td.jg-c[data-r]'); if(!td) return;
      if(e.target.closest('.jg-ed')) return; f.inst.selecionar(td.getAttribute('data-r'),td.getAttribute('data-c'),'cell'); f.inst.editar();
    });
    document.addEventListener('paste',function(e){
      var ae=document.activeElement, f=achar(ae); if(!f||!f.inst) return; if(ae.classList.contains('jg-ed')||ae.classList.contains('jg-fxi')) return;
      var txt=(e.clipboardData||window.clipboardData).getData('text'); if(!txt) return; e.preventDefault(); f.inst.colar(txt);
    });
  }
})(window.JR);
