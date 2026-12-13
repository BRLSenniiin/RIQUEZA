// partes/inicio.js — o HTML da página inicial. NÃO use crases nem ${ dentro do HTML.
const PARTE_INICIO = `    <!-- VIEW: HOME -->
    <div class="view active" id="view-home">

      <section class="hero" id="hero">
        <div class="hero-eyebrow">PORTAL EDUCACIONAL · ECONOMIA DIGITAL</div>
        <h1 class="hero-title">Universo da<br><em>Riqueza Digital</em></h1>
        <p class="hero-sub">O maior portal de conhecimento sobre como ganhar, administrar, proteger e multiplicar dinheiro na era digital. Do primeiro real ao primeiro milhão.</p>
        <div class="chain" id="chain-container"></div>
        <div class="hero-stats">
          <div class="hero-stat">
            <div class="hero-stat-n">25+</div>
            <div class="hero-stat-l">Portais</div>
          </div>
          <div class="hero-stat">
            <div class="hero-stat-n">300+</div>
            <div class="hero-stat-l">Tópicos</div>
          </div>
          <div class="hero-stat">
            <div class="hero-stat-n">10</div>
            <div class="hero-stat-l">Passos para a Liberdade</div>
          </div>
        </div>
      </section>

      <section class="section" id="portais">
        <div class="section-header">
          <div class="section-eyebrow">EXPLORAR</div>
          <h2 class="section-title">Todos os <em>Portais</em></h2>
        </div>
        <div class="portais-grid" id="portais-grid"></div>
      </section>

      <section class="section" id="mapa">
        <div class="section-header">
          <div class="section-eyebrow">ONDE COMEÇAR</div>
          <h2 class="section-title">Mapa da <em>Riqueza Digital</em></h2>
        </div>
        <div class="mapa-grid" id="mapa-grid"></div>
      </section>

      <section class="section" id="filosofia" style="display:grid;grid-template-columns:1fr 1fr;gap:48px;align-items:start">
        <div>
          <div class="section-header">
            <div class="section-eyebrow">FILOSOFIA CENTRAL</div>
            <h2 class="section-title">O Caminho do <em>Conhecimento</em><br>ao Patrimônio</h2>
          </div>
          <p style="font-size:13px;color:var(--creamDim);line-height:1.8;font-weight:300;max-width:400px">
            Riqueza não é sorte — é um sistema. Cada etapa depende da anterior. Conhecimento sem habilidade é teoria. Habilidade sem valor é hobby. Valor sem audiência é invisível. Este portal mapeia o caminho completo.
          </p>
        </div>
        <div class="filo-flow" id="filo-flow"></div>
      </section>

      <section class="section" id="roadmap-global">
        <div class="section-header">
          <div class="section-eyebrow">ROTEIRO COMPLETO</div>
          <h2 class="section-title">10 Passos para a <em>Liberdade Financeira</em></h2>
        </div>
        <div class="roadmap-steps" id="roadmap-steps"></div>
      </section>

      <footer class="footer">
        <div class="footer-brand">Universo da Riqueza Digital</div>
        <div class="footer-copy">CONHECIMENTO → HABILIDADE → VALOR → PATRIMÔNIO</div>
      </footer>

    </div><!-- /view-home -->

    

`
