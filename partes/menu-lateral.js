// partes/menu-lateral.js — o HTML do menu lateral. NÃO use crases nem ${ dentro do HTML.
const PARTE_MENU_LATERAL = `  <!-- ══ BARRA SUPERIOR / FUNDO DA GAVETA (menu) ══ -->
  <div class="sb-topbar" id="sb-topbar">
    <button class="sb-open" id="sb-open" type="button" aria-label="Abrir ou fechar o menu de páginas" aria-controls="sidebar" aria-expanded="false">≡ <span>Menu</span></button>
    <span class="sb-top-t">Universo da Riqueza Digital</span>
    <button class="sb-sbtn" id="sb-sbtn" type="button" aria-label="Buscar página">⌕</button>
  </div>
  <div class="sb-backdrop" id="sb-backdrop"></div>

  <!-- ══ SIDEBAR ══ -->
  <aside class="sidebar" id="sidebar">
    <button class="sb-collapse" id="sb-collapse" type="button" aria-label="Recolher menu" title="Recolher menu"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg></button>
    <div class="sb-logo" onclick="showHome()">
      <div class="sb-logo-mark">Portal</div>
      <div class="sb-logo-name">Universo da<br>Riqueza Digital</div>
    </div>

    <div class="sb-search">
      <span class="sb-search-icon">⌕</span>
      <input type="text" id="search-input" placeholder="Buscar área ou tópico..." oninput="filterNav(this.value)">
    </div>

    <button class="mob-toggle" onclick="document.getElementById('sidebar').classList.toggle('mob-open')">
      <span>✕ FECHAR MENU</span>
    </button>

    <nav class="sb-nav" id="sb-nav">
      <div class="sb-section-label">Início</div>
      <a class="sb-link" href="#hero" onclick="showHome()"><span class="sb-emoji">🏠</span> Início</a>
      <a class="sb-link" href="#portais" onclick="showHome()"><span class="sb-emoji">🌐</span> Todos os Portais</a>
      <a class="sb-link" href="#mapa" onclick="showHome()"><span class="sb-emoji">🗺️</span> Mapa da Riqueza</a>
      <a class="sb-link" href="#filosofia" onclick="showHome()"><span class="sb-emoji">💡</span> Filosofia Central</a>
      <a class="sb-link" href="#roadmap-global" onclick="showHome()"><span class="sb-emoji">📍</span> Roadmap Global</a>

      <div class="sb-section-label">Estratégia</div>
      <a class="sb-link" data-portal="estrategia" onclick="openPortalPage('estrategia')"><span class="sb-emoji">📓</span> Central de Estratégia</a>
      <a class="sb-link" data-portal="sistemas" onclick="openPortalPage('sistemas')"><span class="sb-emoji">🧪</span> Sistemas</a>

      <div class="sb-section-label">Finanças</div>
      <a class="sb-link" data-portal="financas" onclick="openPortalPage('financas')"><span class="sb-emoji">💰</span> Finanças Pessoais</a>
      <a class="sb-link" data-portal="investimentos" onclick="openPortalPage('investimentos')"><span class="sb-emoji">📈</span> Investimentos</a>
      <a class="sb-link" data-portal="patrimonio" onclick="openPortalPage('patrimonio')"><span class="sb-emoji">🏦</span> Patrimônio</a>
      <a class="sb-link" data-portal="livros" onclick="openPortalPage('livros')"><span class="sb-emoji">📚</span> Livros</a>
      <a class="sb-link" data-portal="afiliados" onclick="openPortalPage('afiliados')"><span class="sb-emoji">🔗</span> Afiliados</a>
      <a class="sb-link" data-portal="consultoria" onclick="openPortalPage('consultoria')"><span class="sb-emoji">🎯</span> Consultoria</a>
      <a class="sb-link" data-portal="cripto" onclick="openPortalPage('cripto')"><span class="sb-emoji">₿</span> Criptomoedas</a>

      <div class="sb-section-label">Tecnologia</div>
      <a class="sb-link" data-portal="programacao" onclick="openPortalPage('programacao')"><span class="sb-emoji">💻</span> Programação</a>
      <a class="sb-link" data-portal="web" onclick="openPortalPage('web')"><span class="sb-emoji">🌐</span> Desenvolvimento Web</a>
      <a class="sb-link" data-portal="apps" onclick="openPortalPage('apps')"><span class="sb-emoji">📱</span> Apps Mobile</a>
      <a class="sb-link" data-portal="ia" onclick="openPortalPage('ia')"><span class="sb-emoji">🤖</span> Inteligência Artificial</a>

      <div class="sb-section-label">Criação</div>
      <a class="sb-link" data-portal="jogos" onclick="openPortalPage('jogos')"><span class="sb-emoji">🎮</span> Desenvolvimento de Jogos</a>
      <a class="sb-link" data-portal="3d" onclick="openPortalPage('3d')"><span class="sb-emoji">🎨</span> Modelagem 3D</a>
      <a class="sb-link" data-portal="assets" onclick="openPortalPage('assets')"><span class="sb-emoji">🧩</span> Assets para Jogos</a>
      <a class="sb-link" data-portal="conteudo" onclick="openPortalPage('conteudo')"><span class="sb-emoji">🎥</span> Criação de Conteúdo</a>

      <div class="sb-section-label">Negócios</div>
      <a class="sb-link" data-portal="marketing" onclick="openPortalPage('marketing')"><span class="sb-emoji">📈</span> Marketing Digital</a>
      <a class="sb-link" data-portal="saas" onclick="openPortalPage('saas')"><span class="sb-emoji">☁️</span> SaaS</a>
      <a class="sb-link" data-portal="ecommerce" onclick="openPortalPage('ecommerce')"><span class="sb-emoji">🛒</span> E-commerce</a>
      <a class="sb-link" data-portal="freelance" onclick="openPortalPage('freelance')"><span class="sb-emoji">👨‍💻</span> Freelance</a>
      <a class="sb-link" data-portal="mercados" onclick="openPortalPage('mercados')"><span class="sb-emoji">🔗</span> Mercados Digitais</a>

      <div class="sb-section-label">Outros</div>
      <a class="sb-link" data-portal="blogs" onclick="openPortalPage('blogs')"><span class="sb-emoji">📝</span> Blogs e SEO</a>
      <a class="sb-link" data-portal="newsletter" onclick="openPortalPage('newsletter')"><span class="sb-emoji">📧</span> Newsletter</a>
      <a class="sb-link" data-portal="comunidades" onclick="openPortalPage('comunidades')"><span class="sb-emoji">👥</span> Comunidades</a>
      <a class="sb-link" data-portal="ativos" onclick="openPortalPage('ativos')"><span class="sb-emoji">🏗️</span> Criação de Ativos</a>
      <a class="sb-link" data-portal="especulativos" onclick="openPortalPage('especulativos')"><span class="sb-emoji">⚠️</span> Mercados Especulativos</a>
      <a class="sb-link" data-portal="impressao3d" onclick="openPortalPage('impressao3d')"><span class="sb-emoji">🖨️</span> Impressão 3D</a>
    </nav>
  </aside>

  

`
