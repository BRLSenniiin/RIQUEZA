// ══════════════════════════════════════════════════════════════════════════
// js/nucleo.js — o "motor" de navegação (trocar de página, abrir abas, baixar o que falta)
// ══════════════════════════════════════════════════════════════════════════
// QUANDO MEXER: só se for mudar o COMPORTAMENTO da navegação. Para mexer em conteúdo, use paginas/ e dados/.
// COMO: mudanças pequenas e testadas: tudo depende deste arquivo.
// ══════════════════════════════════════════════════════════════════════════

let currentPortal = null

/* Registro das páginas: cada paginas/<id>/estrutura.js preenche PAGINAS e cada abas/<aba>.js preenche ABAS (via ABA()). */
const PAGINAS = {}
const ABAS = {}
function ABA(portal, aba, html) { ABAS[portal + '/' + aba] = html }

/* ── Baixa arquivos só quando precisa (portais e abas). Funciona também abrindo o index.html direto do computador. ── */
const ARQ_FEITO = {}
const ARQ_ESPERA = {}
let CARREGANDO = 0
function carregando(d) { CARREGANDO += d; document.body.classList.toggle('carregando', CARREGANDO > 0) }
function carregarArquivo(f, depois) {
  if (ARQ_FEITO[f]) { depois(true); return }
  if (ARQ_ESPERA[f]) { ARQ_ESPERA[f].push(depois); return }     // já está a caminho
  ARQ_ESPERA[f] = [depois]
  carregando(1)
  const s = document.createElement('script')
  const fim = ok => { if (ok) ARQ_FEITO[f] = true; const fila = ARQ_ESPERA[f]; delete ARQ_ESPERA[f]; carregando(-1); fila.forEach(g => g(ok)) }
  s.onload = () => fim(true)
  s.onerror = () => { s.remove(); fim(false) }                   // se falhar, tenta de novo na próxima vez
  s.src = f
  document.body.appendChild(s)
}
const PASTA_DIFERENTE = { livros: 'Livros' }   // pasta com nome diferente do id (o GitHub diferencia maiúsculas)
function garantirAba(portal, aba, depois) {
  const k = portal + '/' + aba
  if (ABAS[k] !== undefined) { depois(true); return }
  carregarArquivo('paginas/' + (PASTA_DIFERENTE[portal] || portal) + '/abas/' + aba + '.js', ok => depois(ok && ABAS[k] !== undefined))
}
function garantirPortal(id, depois) {
  if (PAGINAS_DISPONIVEIS.indexOf(id) < 0) { depois(true); return }     // portal simples: não tem arquivos próprios
  carregarArquivo('paginas/' + (PASTA_DIFERENTE[id] || id) + '/estrutura.js', ok => {
    const pg = PAGINAS[id]
    if (!ok || !pg) { depois(false); return }
    const ini = [pg.ativa]
    if (pg.abrir && pg.abrir !== pg.ativa) ini.push(pg.abrir)
    let faltam = ini.length
    ini.forEach(a => garantirAba(id, a, () => { if (--faltam === 0) depois(true) }))
  })
}
/* Se a aba ainda é um espaço vazio, baixa o conteúdo e coloca no lugar; depois chama depois(). */
function abaPronta(prefixo, tab, depois) {
  const dom = prefixo + '-' + tab                 // id real da aba na página (ex.: mk-fundamentos)
  const el = document.getElementById(dom)
  if (!el || el.firstChild || !currentPortal || !PAGINAS[currentPortal]) { depois(); return }
  const portal = currentPortal
  garantirAba(portal, dom, ok => {
    const e2 = document.getElementById(dom)
    if (!e2 || currentPortal !== portal) return
    if (ok && !e2.firstChild) e2.outerHTML = ABAS[portal + '/' + dom]
    depois()
  })
}

/* O endereço acompanha a página quando o site está hospedado (http/https). Aberto do computador (file://) não mexe. */
function urlPagina(arq) { try { if (/^https?:$/.test(location.protocol)) history.replaceState(null, '', arq) } catch (e) {} }

// ── ABAS ──
function ecTab(id) {
  abaPronta('ec', id, () => {
    document.querySelectorAll('.ec-section').forEach(s => s.classList.remove('active'));
    document.querySelectorAll('.ec-sub-btn').forEach(b => b.classList.remove('active'));
    document.getElementById('ec-' + id).classList.add('active');
    document.getElementById('ecbtn-' + id).classList.add('active');
  })
}
function mkTab(id) {
  abaPronta('mk', id, () => {
    document.querySelectorAll('.mk-section').forEach(s => s.classList.remove('active'));
    document.querySelectorAll('.mk-sub-btn').forEach(b => b.classList.remove('active'));
    document.getElementById('mk-' + id).classList.add('active');
    document.getElementById('mkbtn-' + id).classList.add('active');
  })
}

// ── VIEW MANAGER ──
function showHome() {
  document.getElementById('view-home').classList.add('active');
  document.getElementById('view-portal').classList.remove('active');
  currentPortal = null;
  updateSidebarActive(null);
  urlPagina('index.html');
}

/* depois (opcional): função chamada quando a página já está na tela. */
function openPortalPage(id, depois) {
  const p = PORTAIS.find(x => x.id === id);
  if (!p) return;
  currentPortal = id;
  garantirPortal(id, ok => {
    if (currentPortal !== id) return          // a pessoa já foi para outra tela enquanto baixava
    if (ok) renderPortalPage(p);
    else document.getElementById('portal-page-content').innerHTML = '<div style="padding:60px 24px;color:var(--creamDim);font-size:14px;line-height:1.8">Não foi possível carregar esta página. Confira a conexão e tente de novo.</div>';
    document.getElementById('view-home').classList.remove('active');
    document.getElementById('view-portal').classList.add('active');
    updateSidebarActive(id);
    if (ok) urlPagina(id + '.html');
    if (ok && depois) depois();
  })
}

function updateSidebarActive(id) {
  document.querySelectorAll('.sb-link[data-portal]').forEach(l => {
    l.classList.toggle('active', l.dataset.portal === id);
  });
}
