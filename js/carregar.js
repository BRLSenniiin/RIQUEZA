// ESTA É A LISTA DE ARQUIVOS DO SITE. Todas as páginas (index.html, marketing.html...) carregam só este arquivo,
// e ele carrega o resto, na ordem abaixo. A ORDEM IMPORTA: não troque os arquivos de lugar.
// NÃO estão aqui, de propósito: paginas/<id>/estrutura.js e paginas/<id>/abas/*.js. Eles são baixados só quando a pessoa abre aquele portal/aba
// (veja js/nucleo.js). É por isso que o site abre leve mesmo tendo milhares de textos.
const ARQUIVOS_DO_SITE = [
  'partes/menu-lateral.js',
  'partes/inicio.js',
  'js/casca.js',
  'dados/home.js',
  'dados/portais.js',
  'paginas/lista.js',
  'js/nucleo.js',
  'js/fichas.js',
  'js/portal-generico.js',
  'js/home.js',
  'js/inicio-extras.js',
  'js/central-estrategia.js',
  'js/central/viz.js',
  'js/central/grade.js',
  'js/central/cockpit.js',
  'js/central/planilha-binarias.js',
  'js/central/financeiro.js',
  'js/central/guia.js',
  'js/sistemas.js',
  'js/sistemas-areas.js',
  'js/sistemas-planilha.js',
  'js/sistemas-ferramentas.js',
  'js/sistemas-analise.js',
  'js/sistemas-preco.js',
  'js/sistemas-plano.js',
  'js/sistemas-pesquisa.js',
  'js/sistemas-total.js',
  'js/menu-lateral.js',
  'js/iniciar.js'
]

// Os scripts entram sem travar a página e rodam NA ORDEM da lista (async = false).
ARQUIVOS_DO_SITE.forEach(f => {
  const s = document.createElement('script')
  s.async = false
  s.src = f
  document.body.appendChild(s)
})
