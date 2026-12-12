// ══════════════════════════════════════════════════════════════════════════
// js/central/viz.js — biblioteca visual da Central (gráficos em SVG, anéis, mapa de calor, rosca, contadores)
// ══════════════════════════════════════════════════════════════════════════
// QUANDO MEXER: para mudar o JEITO dos gráficos (cores, tamanhos, animação). O que cada gráfico mostra fica nos módulos (cockpit.js, planilha-binarias.js, financeiro.js).
// COMO: cada função devolve texto HTML/SVG pronto. Nada aqui lê ou grava dados.
// ══════════════════════════════════════════════════════════════════════════
window.JR=window.JR||{};
(function(J){
  var V=J.viz={}, cont=0, ULT={};
  var TEAL='#5fe0c8', RED='#ff8a78', GOLD='#ffd36b';
  function A(){return J.api;}
  function id(p){return (p||'g')+(++cont);}
  function esc(s){return A().esc(s);}
  V.cores={teal:TEAL,red:RED,gold:GOLD};

  /* ── números que contam até o valor (só anima quando o valor muda) ── */
  function fmt(f,v){
    var a=A();
    if(f==='money') return a.money(v);
    if(f==='sgn') return a.sgn(v);
    if(f==='pct0') return Math.round(v)+'%';
    if(f==='pct1') return a.nf(v,1)+'%';
    if(f==='dec2') return a.nf(v,2);
    return String(Math.round(v));
  }
  V.num=function(key,v,f,cls){
    if(v===null||v===undefined||!isFinite(v)) return '<span class="'+(cls||'')+'">—</span>';
    return '<span class="jr-cnt '+(cls||'')+'" data-k="'+esc(key)+'" data-v="'+v+'" data-f="'+f+'">'+esc(fmt(f,v))+'</span>';
  };
  V.contar=function(root){
    if(!root) return;
    var reduz=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    [].forEach.call(root.querySelectorAll('.jr-cnt[data-v]'),function(el){
      var v=parseFloat(el.getAttribute('data-v')), f=el.getAttribute('data-f')||'int', k=el.getAttribute('data-k')||'';
      if(!isFinite(v)) return;
      var de=(k in ULT)?ULT[k]:0; ULT[k]=v;
      if(reduz||de===v){ el.textContent=fmt(f,v); return; }
      var t0=null, dur=650;
      function passo(t){ if(t0===null) t0=t; var p=Math.min(1,(t-t0)/dur), e=1-Math.pow(1-p,3); el.textContent=fmt(f,de+(v-de)*e); if(p<1&&document.body.contains(el)) requestAnimationFrame(passo); else el.textContent=fmt(f,v); }
      requestAnimationFrame(passo);
    });
  };

  /* ── mini-gráfico de linha (sparkline) ── */
  V.spark=function(vals,o){
    o=o||{}; var w=o.w||180,h=o.h||46,n=vals?vals.length:0; if(n<2) return '';
    var mn=Math.min.apply(null,vals), mx=Math.max.apply(null,vals); if(mx===mn) mx=mn+1;
    var up=vals[n-1]>=vals[0], cor=o.cor||(up?TEAL:RED), g=id('sp'), d='', i;
    function X(k){return 2+(w-4)*k/(n-1);} function Y(v){return 3+(h-6)*(1-(v-mn)/(mx-mn));}
    for(i=0;i<n;i++) d+=(i?'L':'M')+X(i).toFixed(1)+' '+Y(vals[i]).toFixed(1);
    return '<svg class="jr-viz jr-spark" viewBox="0 0 '+w+' '+h+'" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="'+g+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+cor+'" stop-opacity=".38"/><stop offset="1" stop-color="'+cor+'" stop-opacity="0"/></linearGradient></defs>'
     +'<path d="'+d+'L'+X(n-1).toFixed(1)+' '+h+'L'+X(0).toFixed(1)+' '+h+'Z" fill="url(#'+g+')"/><path d="'+d+'" fill="none" stroke="'+cor+'" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" vector-effect="non-scaling-stroke"/></svg>';
  };

  /* ── gráfico de área com grade, brilho e ponto final ── */
  V.area=function(pts,o){
    o=o||{}; var W=o.w||640,H=o.h||230,pl=54,pr=16,pt=18,pb=28,n=pts?pts.length:0;
    if(n<2) return '<div class="jr-empty">'+esc(o.vazio||'Dados insuficientes para o gráfico.')+'</div>';
    var ys=pts.map(function(p){return p.y;}), mn=Math.min(0,Math.min.apply(null,ys)), mx=Math.max(0,Math.max.apply(null,ys)); if(mx===mn) mx=mn+1;
    var cor=o.cor||(ys[n-1]>=0?TEAL:RED), g=id('ar'), gl=id('gl'), i, d='';
    function X(k){return pl+(W-pl-pr)*k/(n-1);} function Y(v){return pt+(H-pt-pb)*(1-(v-mn)/(mx-mn));}
    for(i=0;i<n;i++) d+=(i?'L':'M')+X(i).toFixed(1)+' '+Y(ys[i]).toFixed(1);
    var z=Y(0), grade='', ticks=4, fm=o.fmt||function(v){return A().nf(v,0);};
    for(i=0;i<=ticks;i++){ var v=mn+(mx-mn)*i/ticks, y=Y(v); grade+='<line x1="'+pl+'" x2="'+(W-pr)+'" y1="'+y.toFixed(1)+'" y2="'+y.toFixed(1)+'" class="gl"/><text x="'+(pl-8)+'" y="'+(y+4).toFixed(1)+'" text-anchor="end">'+esc(fm(v))+'</text>'; }
    return '<svg class="jr-viz" viewBox="0 0 '+W+' '+H+'" role="img" aria-label="'+esc(o.rotulo||'Gráfico')+'"><defs><linearGradient id="'+g+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+cor+'" stop-opacity=".42"/><stop offset="1" stop-color="'+cor+'" stop-opacity="0"/></linearGradient>'
     +'<filter id="'+gl+'" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="3.2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>'
     +grade+'<line x1="'+pl+'" x2="'+(W-pr)+'" y1="'+z.toFixed(1)+'" y2="'+z.toFixed(1)+'" class="zl"/>'
     +'<path d="'+d+'L'+X(n-1).toFixed(1)+' '+z.toFixed(1)+'L'+X(0).toFixed(1)+' '+z.toFixed(1)+'Z" fill="url(#'+g+')"/>'
     +'<path d="'+d+'" fill="none" stroke="'+cor+'" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" filter="url(#'+gl+')"'+(o.anim?' class="jr-draw"':'')+'/>'
     +'<circle cx="'+X(n-1).toFixed(1)+'" cy="'+Y(ys[n-1]).toFixed(1)+'" r="4.5" fill="'+cor+'" stroke="#0b0a05" stroke-width="2"/>'
     +'<text x="'+pl+'" y="'+(H-7)+'">'+esc(pts[0].l||'')+'</text><text x="'+(W-pr)+'" y="'+(H-7)+'" text-anchor="end">'+esc(pts[n-1].l||'')+'</text></svg>';
  };

  /* ── anel de progresso ── */
  V.ring=function(pct,o){
    o=o||{}; var C=326.73, g=id('rg'), has=(pct!==null&&pct!==undefined&&isFinite(pct)), p=has?Math.max(0,Math.min(100,pct)):0, cor=o.cor||GOLD, cor2=o.cor2||cor;
    return '<div class="jr-ringw"><div class="jr-ringb"><svg class="jr-ring" viewBox="0 0 120 120" aria-hidden="true"><defs><linearGradient id="'+g+'" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="'+cor+'"/><stop offset="1" stop-color="'+cor2+'"/></linearGradient></defs>'
     +'<circle class="bg" cx="60" cy="60" r="52"/>'+(has?'<circle class="fg'+(o.anim?' anim':'')+'" cx="60" cy="60" r="52" stroke="url(#'+g+')" stroke-dasharray="'+C+'" style="stroke-dashoffset:'+(C*(1-p/100)).toFixed(2)+'"/>':'')+'</svg>'
     +'<div class="jr-ring-c">'+(has?V.num(o.key||('ring'+(o.rot||'')),pct,'pct0','jr-ring-v'):'<b class="jr-ring-v">—</b>')+(o.sub?'<small>'+esc(o.sub)+'</small>':'')+'</div></div><div class="jr-ring-l">'+esc(o.rot||'')+'</div></div>';
  };

  /* ── mapa de calor dos dias (estilo "contribuições") ── */
  V.heat=function(map,o){
    o=o||{}; var a=A(), semanas=o.semanas||26, hoje=new Date(), i, d, h='', meses='', ult=-1;
    hoje=new Date(hoje.getFullYear(),hoje.getMonth(),hoje.getDate());
    var ini=new Date(hoje.getFullYear(),hoje.getMonth(),hoje.getDate()-hoje.getDay()-(semanas-1)*7), mx=1, k, dt;
    for(k in map){ if(map[k].v!==null&&Math.abs(map[k].v)>mx) mx=Math.abs(map[k].v); }
    for(i=0;i<semanas;i++){
      var col='', w0=new Date(ini.getFullYear(),ini.getMonth(),ini.getDate()+i*7);
      if(w0.getMonth()!==ult){ ult=w0.getMonth(); meses+='<span style="grid-column:'+(i+1)+'">'+a.MES3[ult]+'</span>'; }
      for(d=0;d<7;d++){
        dt=new Date(w0.getFullYear(),w0.getMonth(),w0.getDate()+d); var ds=a.dstr(dt);
        if(dt>hoje){ col+='<i class="jr-hm-c x"></i>'; continue; }
        var m=map[ds], st='', ti=a.fmtD(ds);
        if(m){ if(m.v!==null){ var al=(0.22+0.78*Math.min(1,Math.abs(m.v)/mx)).toFixed(2); st=m.v>0?'background:rgba(95,224,200,'+al+')':(m.v<0?'background:rgba(255,138,120,'+al+')':'background:rgba(201,152,58,.35)'); ti+=' · '+a.sgn(m.v); } else { st='background:rgba(201,152,58,.35)'; ti+=' · '+m.n+' registro(s)'; } }
        col+='<button class="jr-hm-c'+(m?' has':'')+(ds===a.today()?' today':'')+'" style="'+st+'" data-jr="ov" data-t="dia" data-d="'+ds+'" title="'+esc(ti)+'" aria-label="'+esc(ti)+'"></button>';
      }
      h+='<div class="jr-hm-w">'+col+'</div>';
    }
    return '<div class="jr-hm"><div class="jr-hm-m" style="grid-template-columns:repeat('+semanas+',1fr)">'+meses+'</div><div class="jr-hm-g" style="grid-template-columns:repeat('+semanas+',1fr)">'+h+'</div>'
     +'<div class="jr-hm-l"><span>perdeu</span><i style="background:rgba(255,138,120,.9)"></i><i style="background:rgba(255,138,120,.4)"></i><i style="background:rgba(255,255,255,.07)"></i><i style="background:rgba(95,224,200,.4)"></i><i style="background:rgba(95,224,200,.9)"></i><span>ganhou</span></div></div>';
  };

  /* ── barras por dia (positivas e negativas) ── */
  V.barras=function(arr,o){
    o=o||{}; var W=o.w||560,H=o.h||170,pt=14,pb=22,n=arr.length, a=A();
    if(!n) return '';
    var mx=1; arr.forEach(function(x){if(Math.abs(x.v)>mx) mx=Math.abs(x.v);});
    var mid=pt+(H-pt-pb)/2, half=(H-pt-pb)/2-6, bw=(W-20)/n, h='', i;
    for(i=0;i<n;i++){ var x=arr[i], bh=Math.abs(x.v)/mx*half, xx=10+i*bw, y=x.v>=0?mid-bh:mid;
      h+='<rect x="'+(xx+bw*.16).toFixed(1)+'" y="'+y.toFixed(1)+'" width="'+(bw*.68).toFixed(1)+'" height="'+Math.max(bh,x.v?1.5:0).toFixed(1)+'" rx="2" fill="'+(x.v>=0?TEAL:RED)+'" opacity="'+(x.v?'.9':'0')+'"><title>'+esc(a.fmtD(x.d)+' · '+a.sgn(x.v))+'</title></rect>';
      if(x.d===a.today()) h+='<rect x="'+(xx+bw*.08).toFixed(1)+'" y="'+(pt-2)+'" width="'+(bw*.84).toFixed(1)+'" height="'+(H-pt-pb+4)+'" rx="3" fill="none" stroke="'+GOLD+'" stroke-opacity=".5" stroke-dasharray="3 3"/>';
    }
    return '<svg class="jr-viz" viewBox="0 0 '+W+' '+H+'" role="img" aria-label="'+esc(o.rotulo||'Resultado por dia')+'"><line x1="10" x2="'+(W-10)+'" y1="'+mid+'" y2="'+mid+'" class="zl"/>'+h
     +'<text x="10" y="'+(H-5)+'">'+esc(a.fmtD(arr[0].d).slice(0,5))+'</text><text x="'+(W-10)+'" y="'+(H-5)+'" text-anchor="end">'+esc(a.fmtD(arr[n-1].d).slice(0,5))+'</text></svg>';
  };

  /* ── rosca com legenda ── */
  V.donut=function(items,o){
    o=o||{}; var a=A(), tot=0, C=2*Math.PI*40, off=0, h='', leg='';
    items.forEach(function(x){tot+=x.v;});
    if(!tot) return '<div class="jr-empty">'+esc(o.vazio||'Nada para mostrar.')+'</div>';
    items.forEach(function(x){ var seg=x.v/tot*C; h+='<circle cx="60" cy="60" r="40" fill="none" stroke="'+x.c+'" stroke-width="16" stroke-dasharray="'+seg.toFixed(2)+' '+(C-seg).toFixed(2)+'" stroke-dashoffset="'+(-off).toFixed(2)+'" transform="rotate(-90 60 60)"><title>'+esc(x.l+' · '+a.money(x.v))+'</title></circle>'; off+=seg;
      leg+='<div class="jr-dn-i"><i style="background:'+x.c+'"></i><span>'+esc(x.l)+'</span><b>'+Math.round(x.v/tot*100)+'%</b></div>'; });
    return '<div class="jr-dn"><svg class="jr-viz" viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="40" fill="none" stroke="rgba(255,255,255,.05)" stroke-width="16"/>'+h+'<text x="60" y="58" text-anchor="middle" class="dn-t">'+esc(o.centro||'')+'</text><text x="60" y="72" text-anchor="middle" class="dn-s">'+esc(o.sub||'')+'</text></svg><div class="jr-dn-l">'+leg+'</div></div>';
  };

  /* ── barras horizontais ── */
  V.hbars=function(items){
    return '<div class="jr-hb">'+items.map(function(x){ return '<div class="jr-hb-i"><div class="jr-hb-t"><span>'+esc(x.l)+'</span><b>'+esc(x.txt||'')+'</b></div><div class="jr-hb-b"><i style="width:'+Math.max(2,Math.min(100,x.v))+'%;background:'+(x.c||GOLD)+'"></i></div></div>'; }).join('')+'</div>';
  };
})(window.JR);
