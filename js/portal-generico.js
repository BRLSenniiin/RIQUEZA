// ══════════════════════════════════════════════════════════════════════════
// js/portal-generico.js — desenha a página de um portal
// ══════════════════════════════════════════════════════════════════════════
// QUANDO MEXER: para mudar o LAYOUT das páginas simples (as que não têm pasta em paginas/): monetização, tópicos, roteiro, recursos, próximos portais.
// COMO: os textos vêm de dados/portais.js; aqui fica só o molde.
// ══════════════════════════════════════════════════════════════════════════

/* Monta uma página que tem abas (paginas/<id>/): topo + abas (as não baixadas viram espaços vazios) + fim. */
function montarPagina(id) {
  const pg = PAGINAS[id]
  let h = pg.topo
  pg.abas.forEach(a => {
    const c = ABAS[id + '/' + a]
    h += c !== undefined ? c : '<div class="' + (a.indexOf('mk-') === 0 ? 'ec-section mk-section' : 'ec-section') + '" id="' + a + '"></div>'
  })
  h += pg.fim
  document.getElementById('portal-page-content').innerHTML = h
  if (pg.abrir) (pg.abrir.indexOf('mk-') === 0 ? mkTab : ecTab)(pg.abrir.slice(3))
}


function renderPortalPage(p) {
  if (p.id === 'sistemas') { renderSistemasPage(); return; }         // página feita em JS: js/sistemas.js
  if (p.id === 'estrategia') { renderEstrategiaPage(); return; }   // página feita em JS: js/central-estrategia.js
  if (PAGINAS[p.id]) { montarPagina(p.id); return; }              // portais com abas: pasta paginas/<id>/

  const monetizeHtml = p.monetize ? `
    <div class="ppage-monetize" style="margin-bottom:0;border-bottom:1px solid var(--border)">
      <span class="ppage-monetize-icon">💡</span>
      <div>
        <div class="ppage-monetize-label">Monetização</div>
        <div class="ppage-monetize-text">${p.monetize}</div>
      </div>
    </div>` : '';

  const topicsHtml = (p.topics || []).map((t, i) => `
    <div class="ppage-topic-card">
      <span class="ppage-topic-n">${String(i+1).padStart(2,'0')}</span>
      <span class="ppage-topic-name">${t}</span>
    </div>`).join('');

  const roadmapHtml = p.roadmap ? p.roadmap.map(r => `
    <div class="ppage-rm-step" data-n="${r.n}">
      <div class="ppage-rm-label">${r.label}</div>
      <div class="ppage-rm-word">${r.word}</div>
      <div class="ppage-rm-desc">${r.desc}</div>
    </div>`).join('') : '';

  const resourcesHtml = p.resources ? p.resources.map(r => `
    <div class="ppage-res-card">
      <span class="ppage-res-icon">${r.icon}</span>
      <div class="ppage-res-title">${r.title}</div>
      <div class="ppage-res-body">${r.body || r.desc || ''}</div>
    </div>`).join('') : '';

  const nextPortals = (p.next || []).map(nid => {
    const np = PORTAIS.find(x => x.id === nid);
    if (!np) return '';
    return `
      <div class="ppage-next-card" onclick="openPortalPage('${np.id}')">
        <span class="ppage-next-emoji">${np.emoji}</span>
        <div>
          <div class="ppage-next-name">${np.name}</div>
          <div class="ppage-next-desc">${np.desc}</div>
        </div>
      </div>`;
  }).join('');

  const tagsHtml = (p.tags || []).map(t => `<span class="ppage-tag">${t}</span>`).join('');

  document.getElementById('portal-page-content').innerHTML = `
    <div class="ppage-hero">
      <button class="ppage-back" onclick="showHome()">TODOS OS PORTAIS</button>
      <div class="ppage-eyebrow">PORTAL · ${p.name.toUpperCase()}</div>
      <h1 class="ppage-title">${p.emoji} <em>${p.name}</em></h1>
      <p class="ppage-lead">${p.lead}</p>
      <div class="ppage-tags">${tagsHtml}</div>
    </div>

    ${monetizeHtml}

    <div class="ppage-topics-section">
      <div class="section-eyebrow">CONTEÚDO DO PORTAL</div>
      <div class="section-title">Tópicos que <em>você vai dominar</em></div>
      <div class="ppage-topics-grid">${topicsHtml}</div>
    </div>

    ${roadmapHtml ? `
    <div class="ppage-roadmap">
      <div class="section-eyebrow">ROTEIRO</div>
      <div class="section-title">Passo a passo para <em>${p.name}</em></div>
      <div class="ppage-rm-steps">${roadmapHtml}</div>
    </div>` : ''}

    ${resourcesHtml ? `
    <div class="ppage-resources">
      <div class="section-eyebrow">RECURSOS</div>
      <div class="section-title">Ferramentas e <em>Referências</em></div>
      <div class="ppage-res-grid">${resourcesHtml}</div>
    </div>` : ''}

    ${nextPortals ? `
    <div class="ppage-next">
      <div class="section-eyebrow">CONTINUAR APRENDENDO</div>
      <div class="section-title">Portais <em>Relacionados</em></div>
      <div class="ppage-next-grid">${nextPortals}</div>
    </div>` : ''}

    <footer class="footer">
      <div class="footer-brand">Universo da Riqueza Digital</div>
      <div class="footer-copy">CONHECIMENTO → HABILIDADE → VALOR → PATRIMÔNIO</div>
    </footer>`;
}
