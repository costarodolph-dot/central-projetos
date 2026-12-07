/* ==========================================================
   Central de Projetos — lógica
   Para adicionar um projeto, inclua um item em PROJECTS.
   ========================================================== */
(() => {
  'use strict';

  /* ---------- Projetos e ícones ---------- */

  // art: forma da escultura de vidro da capa (rotação, escala, posição da esfera e da órbita)
  const PROJECTS = [
    { id: 'meu-caixa',       name: 'Meu Caixa',       icon: 'wallet', art: { rot: -8,  sx: 1.0,  sy: 0.95, orb: [395, 112, 34], ring: -10 } },
    { id: 'orquestra',       name: 'Orquestra',       icon: 'music',  art: { rot: 24,  sx: 0.95, sy: 1.05, orb: [205, 205, 26], ring: 14 } },
    { id: 'origin',          name: 'Origin',          icon: 'origin', art: { rot: 0,   sx: 0.9,  sy: 0.9,  orb: [380, 200, 22], ring: -18 } },
    { id: 'origin-mentoria', name: 'Origin Mentoria', icon: 'people', art: { rot: -32, sx: 1.05, sy: 0.9,  orb: [215, 108, 30], ring: 8 } },
    { id: 'origin-organico', name: 'Origin Orgânico', icon: 'leaf',   art: { rot: 58,  sx: 0.92, sy: 1.0,  orb: [392, 190, 28], ring: -4 } },
  ];

  /* ---------- Escultura de vidro da capa ---------- */

  const BLOB = 'M300 72 C352 60 402 96 396 146 C390 192 354 216 314 212 C284 209 268 236 232 228 C192 220 184 180 199 150 C211 125 204 100 229 85 C250 72 276 77 300 72 Z';

  function coverArt({ rot, sx, sy, orb, ring }) {
    const [ox, oy, or] = orb;
    return `
      <defs>
        <radialGradient id="ga-body" cx="36%" cy="28%" r="78%">
          <stop offset="0" stop-color="#FFFFFF"/>
          <stop offset=".38" stop-color="#EEEDE9"/>
          <stop offset=".72" stop-color="#C4C3BE"/>
          <stop offset="1" stop-color="#8E8D89"/>
        </radialGradient>
        <radialGradient id="ga-core" cx="68%" cy="74%" r="55%">
          <stop offset="0" stop-color="#3E403F" stop-opacity=".42"/>
          <stop offset="1" stop-color="#3E403F" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="ga-rim" cx="30%" cy="85%" r="40%">
          <stop offset="0" stop-color="#FFFFFF" stop-opacity=".75"/>
          <stop offset="1" stop-color="#FFFFFF" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="ga-spec" cx="50%" cy="50%" r="50%">
          <stop offset="0" stop-color="#FFFFFF" stop-opacity="1"/>
          <stop offset="1" stop-color="#FFFFFF" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="ga-orb" cx="35%" cy="30%" r="75%">
          <stop offset="0" stop-color="#FFFFFF"/>
          <stop offset=".55" stop-color="#D9D8D3"/>
          <stop offset="1" stop-color="#7F7E7A"/>
        </radialGradient>
        <filter id="ga-blur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="9"/></filter>
        <filter id="ga-soft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3"/></filter>
      </defs>
      <ellipse cx="300" cy="262" rx="130" ry="13" fill="#292B2B" opacity=".18" filter="url(#ga-blur)"/>
      <ellipse cx="300" cy="150" rx="205" ry="54" fill="none" stroke="#292B2B" stroke-opacity=".10" transform="rotate(${ring} 300 150)"/>
      <ellipse cx="300" cy="150" rx="232" ry="70" fill="none" stroke="#292B2B" stroke-opacity=".06" stroke-dasharray="2 6" transform="rotate(${ring + 6} 300 150)"/>
      <g transform="translate(300 150) rotate(${rot}) scale(${sx} ${sy}) translate(-300 -150)">
        <path d="${BLOB}" fill="url(#ga-body)"/>
        <path d="${BLOB}" fill="url(#ga-core)"/>
        <path d="${BLOB}" fill="url(#ga-rim)"/>
        <path d="${BLOB}" fill="none" stroke="#FFFFFF" stroke-opacity=".7" stroke-width="1.4"/>
        <ellipse cx="262" cy="108" rx="40" ry="16" fill="url(#ga-spec)" transform="rotate(-28 262 108)" filter="url(#ga-soft)"/>
        <ellipse cx="352" cy="128" rx="10" ry="5" fill="#FFFFFF" opacity=".8" transform="rotate(40 352 128)"/>
      </g>
      <ellipse cx="${ox}" cy="${oy + or + 22}" rx="${or * 1.1}" ry="5" fill="#292B2B" opacity=".12" filter="url(#ga-soft)"/>
      <circle cx="${ox}" cy="${oy}" r="${or}" fill="url(#ga-orb)"/>
      <ellipse cx="${ox - or * 0.32}" cy="${oy - or * 0.38}" rx="${or * 0.34}" ry="${or * 0.2}" fill="#FFFFFF" opacity=".9" transform="rotate(-30 ${ox} ${oy})"/>`;
  }

  const ICONS = {
    wallet: '<rect x="3.5" y="6.5" width="17" height="13" rx="3"/><path d="M6.5 6.5V6a2.5 2.5 0 0 1 2.5-2.5h7.5"/><path d="M15.5 13h2"/>',
    music: '<path d="M9 17.5V6l10-2v11.5"/><circle cx="6.75" cy="17.5" r="2.25"/><circle cx="16.75" cy="15.5" r="2.25"/>',
    origin: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="3"/>',
    people: '<circle cx="9" cy="8.5" r="3.25"/><path d="M3 19.5c.7-3.3 3.1-5 6-5s5.3 1.7 6 5"/><path d="M15.5 5.4a3.25 3.25 0 0 1 0 6.2"/><path d="M17.5 14.8c1.7.6 3 2.2 3.5 4.7"/>',
    leaf: '<path d="M5 19.5C5.5 10.5 11 5 20 4.5c-.5 9-6 14.5-15 15z"/><path d="M5 19.5c3-4 6.5-7 10.5-9"/>',
  };

  const svgIcon = (paths) =>
    `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;

  /* ---------- Modelo inicial de documento ---------- */

  const template = () => [
    '<h2>Visão geral</h2>',
    '<p>Descreva o projeto em poucas linhas: o que é, para quem existe e qual problema resolve.</p>',
    '<h2>Objetivos</h2>',
    '<ul><li>Objetivo principal</li><li>Objetivos de apoio</li></ul>',
    '<h2>Estrutura</h2>',
    '<h3>Escopo</h3>',
    '<p>O que faz parte do projeto e o que fica de fora.</p>',
    '<h3>Responsáveis</h3>',
    '<p>Quem conduz cada frente e como falar com essa pessoa.</p>',
    '<h2>Decisões</h2>',
    '<blockquote>Registre aqui as decisões importantes, com a data e o motivo de cada uma.</blockquote>',
    '<h2>Próximos passos</h2>',
    '<p>Liste as próximas entregas, da mais urgente para a menos urgente.</p>',
  ].join('');

  /* ---------- Documentos já escritos ----------
     Conteúdo que acompanha o app. Entra no lugar do modelo enquanto a pessoa não
     editou o documento neste navegador; edições feitas aqui não são sobrescritas, salvo
     quando ainda são só o modelo com um retoque (veja isTemplateLike, mais abaixo).
     Ao mudar um texto abaixo, troque também o "version" para ele chegar a quem já abriu. */

  const situacao = (texto) => `<p><b>Situação atual:</b> ${texto}</p>`;

  const SEEDS = {
    'meu-caixa': {
      version: '2026-12-07',
      updatedAt: Date.UTC(2026, 11, 7, 12, 0),
      description: 'Origin Aurum · sistema de gestão, organização e planejamento financeiro',
      html: [
        '<h2>Visão geral</h2>',
        '<p>Sistema de gestão, organização e planejamento financeiro, desenvolvido inicialmente para uso próprio.</p>',
        '<p>O sistema nasceu como Meu Caixa, atualmente utiliza o nome Origin Aurum e futuramente será integrado ao ecossistema Origin.</p>',

        '<h2>Objetivos</h2>',
        '<p>Centralizar toda a vida financeira em um único ambiente, permitindo compreender rapidamente:</p>',
        '<ul>',
        '<li>Quanto dinheiro tenho.</li>',
        '<li>Quanto gastei.</li>',
        '<li>Quanto devo.</li>',
        '<li>Quais são meus compromissos.</li>',
        '<li>Como estará minha situação financeira nos próximos meses.</li>',
        '</ul>',

        '<h2>Estrutura atual</h2>',
        '<p>O sistema possui seis páginas principais.</p>',

        '<h3>01. Visão Geral</h3>',
        '<p>Painel central de acompanhamento financeiro, permitindo visualizar:</p>',
        '<ul>',
        '<li>Saldo disponível.</li>',
        '<li>Compromissos financeiros.</li>',
        '<li>Gastos realizados.</li>',
        '<li>Pagamentos efetuados e pendentes.</li>',
        '<li>Contas bancárias, cartões e dívidas.</li>',
        '<li>Projeção financeira dos próximos meses.</li>',
        '<li>Metas e planejamento financeiro.</li>',
        '</ul>',
        situacao('atende às minhas necessidades. Não pretendo realizar novas alterações neste momento.'),

        '<h3>02. Contas e Cartões</h3>',
        '<p>Centralização de todas as contas bancárias, cartões de crédito e dívidas, incluindo compromissos financeiros com terceiros.</p>',
        '<p>Permite gerenciar saldos, limites, faturas, parcelamentos, vencimentos e histórico de pagamentos.</p>',
        '<p>A intenção é cadastrar todas as minhas contas, mesmo aquelas que não possuem saldo, mantendo todas as informações centralizadas.</p>',
        situacao('atende às minhas necessidades.'),

        '<h3>03. Planejamento de Compras</h3>',
        '<p>Área destinada ao planejamento de futuras aquisições, permitindo avaliar se determinada compra é financeiramente viável antes de realizá-la.</p>',
        '<p>Permite analisar parcelamentos, limites disponíveis, impacto mensal e comprometimento financeiro futuro.</p>',
        situacao('sem alterações prioritárias.'),

        '<h3>04. Entradas e Despesas</h3>',
        '<p>Área responsável pelo registro e controle das movimentações financeiras.</p>',
        '<p>Permite acompanhar receitas, despesas pessoais e profissionais, ferramentas, assinaturas, custos recorrentes e gastos não recorrentes.</p>',
        situacao('atende às minhas necessidades.'),

        '<h3>05. Cenários</h3>',
        '<p>Área destinada à simulação e comparação de diferentes situações financeiras, permitindo avaliar custos, faturamento e projeções futuras.</p>',
        situacao('precisa ser revisada futuramente. Ainda não defini quais alterações serão realizadas.'),

        '<h3>06. Perfis</h3>',
        '<p>Permite criar diferentes perfis financeiros e alternar entre eles, mantendo seus registros organizados individualmente.</p>',
        situacao('estrutura existente, que deverá ser adequada ao modelo de autenticação individual.'),

        '<h2>Desenvolvimento atual</h2>',
        '<p>Neste momento, estou transformando o sistema em um Web App para permitir sua utilização em diferentes dispositivos e por diferentes usuários.</p>',
        '<p>Anteriormente, o sistema não possuía autenticação individual, permitindo que outras pessoas visualizassem minhas informações financeiras.</p>',

        '<h2>Próximas etapas</h2>',
        '<h3>Prioridade 01 — Web App e autenticação</h3>',
        '<ul>',
        '<li>Concluir a transformação em Web App.</li>',
        '<li>Implementar login individual.</li>',
        '<li>Garantir o isolamento e a privacidade dos dados de cada usuário.</li>',
        '<li>Permitir acesso por diferentes dispositivos.</li>',
        '</ul>',
        '<h3>Prioridade 02 — Responsividade mobile</h3>',
        '<ul>',
        '<li>Adaptar toda a interface para celulares.</li>',
        '<li>Melhorar a navegação em telas menores.</li>',
        '<li>Garantir uma experiência confortável de utilização pelo celular.</li>',
        '</ul>',
        '<h3>Backlog</h3>',
        '<ul>',
        '<li>Revisar e melhorar a página de Cenários.</li>',
        '<li>Integrar o Origin Aurum ao ecossistema Origin.</li>',
        '</ul>',

        '<h2>Direcionamento atual</h2>',
        '<blockquote>Não adicionar novas funcionalidades ao sistema neste momento. O foco é finalizar a transformação em Web App, garantir a privacidade dos dados e tornar a interface responsiva para celulares.</blockquote>',
      ].join(''),
    },
  };

  /* ---------- Armazenamento ---------- */

  const STORE_KEY = 'central-projetos:docs:v1';
  const LAST_KEY = 'central-projetos:last';

  const readStore = () => {
    try { return JSON.parse(localStorage.getItem(STORE_KEY)) || {}; } catch { return {}; }
  };
  const writeStore = () => {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(store)); return true; } catch { return false; }
  };

  let store = readStore();

  /* Um documento editado aqui antes de o texto do projeto existir pode ser só o modelo
     com algum retoque (ex.: uma palavra digitada para testar). Nesse caso o texto do
     projeto entra no lugar, e a versão antiga fica guardada em REPLACED_KEY. */
  const REPLACED_KEY = 'central-projetos:substituidos:v1';
  const parseHtml = (html) => new DOMParser().parseFromString(`<body>${html || ''}</body>`, 'text/html').body;
  const headingsOf = (html) => [...parseHtml(html).querySelectorAll('h2, h3')].map((h) => h.textContent.trim());
  const wordsOf = (html) => parseHtml(html).textContent.toLowerCase().match(/[\p{L}\p{N}]+/gu) || [];
  const MAX_NEW_WORDS = 8;
  // Modelo com retoque: nenhum título novo e, somando documento e descrição, no máximo
  // MAX_NEW_WORDS palavras que não estão no modelo. Uma frase de verdade já passa disso.
  const isTemplateLike = (doc) => {
    const base = template();
    const baseHeadings = new Set(headingsOf(base));
    if (!headingsOf(doc.html).every((h) => baseHeadings.has(h))) return false;
    const baseWords = new Set(wordsOf(base));
    const written = [...wordsOf(doc.html), ...wordsOf(doc.description)];
    return written.filter((w) => !baseWords.has(w)).length <= MAX_NEW_WORDS;
  };

  const keepReplaced = (id, doc) => {
    try {
      const kept = JSON.parse(localStorage.getItem(REPLACED_KEY)) || {};
      kept[id] = { ...doc, replacedAt: Date.now() };
      localStorage.setItem(REPLACED_KEY, JSON.stringify(kept));
      return true;
    } catch { return false; }
  };

  const getDoc = (id) => {
    let doc = store[id];
    const seed = SEEDS[id];
    // Editado só como retoque do modelo: guarda a versão antiga e deixa o texto do projeto entrar.
    const replaced = Boolean(seed && doc && doc.updatedAt && !doc.seed && isTemplateLike(doc) && keepReplaced(id, doc));
    if (replaced) doc = null;
    // O documento escrito entra se o daqui nunca foi editado, ou se veio de uma versão anterior dele.
    if (seed && (!doc || !doc.updatedAt || (doc.seed && doc.seed !== seed.version))) {
      store[id] = { html: seed.html, description: seed.description, updatedAt: seed.updatedAt, seed: seed.version };
    } else if (!doc) {
      store[id] = { html: template(), description: '', updatedAt: null };
    }
    // Grava a troca para a versão antiga não voltar ao recarregar (só este projeto, sobre o que está salvo).
    if (replaced) {
      const seeded = store[id];
      store = readStore();
      store[id] = seeded;
      writeStore();
    }
    return store[id];
  };

  /* ---------- Elementos ---------- */

  const $ = (s) => document.querySelector(s);
  const nav = $('#nav');
  const editor = $('#editor');
  const titleEl = $('#doc-title');
  const descEl = $('#doc-desc');
  const metaEl = $('#doc-meta');
  const crumbEl = $('#crumb-current');
  const statusEl = $('#status');
  const statusText = $('#status-text');
  const tocEl = $('#toc');
  const toolbar = $('.toolbar');
  const editToggle = $('#edit-toggle');
  const editLabel = $('#edit-label');
  const newSectionBtn = $('#new-section');

  let editing = false; // modo leitura por padrão: nada muda até apertar Editar
  let currentId = null;
  let dirty = false;
  let saveTimer = null;
  let tocTimer = null;
  let tocItems = [];
  let lastSpy = -1;

  const BLOCK_TAGS = new Set(['P', 'H1', 'H2', 'H3', 'H4', 'UL', 'OL', 'BLOCKQUOTE', 'HR', 'PRE', 'DIV']);
  const PLACEHOLDERS = {
    P: 'Escreva, ou digite # para um título',
    H2: 'Título da seção',
    H3: 'Subtítulo',
    BLOCKQUOTE: 'Escreva a nota',
  };
  const SHORTCUTS = { '#': 'h2', '##': 'h3', '-': 'ul', '*': 'ul', '>': 'blockquote' };

  /* ---------- Movimento ----------
     tasteskill motion.md: transform e opacidade apenas, nada anima com a rolagem,
     entrada do título uma vez, indicador que viaja em 240ms. Tempos e distâncias
     de troca seguem os tokens transitions.dev (stagger 40ms, text swap 4px). */

  const EASE_UI = 'cubic-bezier(.2, .8, .2, 1)';
  const EASE_ENTER = 'cubic-bezier(.22, 1, .36, 1)';
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const canAnimate = () => !reducedMotion.matches && typeof Element.prototype.animate === 'function';

  // O indicador (padrão m-tab-ind): toma o novo tamanho na hora, nasce escalado ao
  // tamanho antigo no lugar antigo e assenta em escala 1 no novo, só por transform.
  function createIndicator(container, radius) {
    const ind = document.createElement('span');
    ind.className = 'ind';
    ind.setAttribute('aria-hidden', 'true');
    if (radius) ind.style.setProperty('--ind-r', radius);
    container.prepend(ind);
    container.classList.add('has-ind');
    let at = null;
    const set = (b, sx = 1, sy = 1) => {
      ind.style.setProperty('--x', `${b.x}px`);
      ind.style.setProperty('--y', `${b.y}px`);
      ind.style.setProperty('--w', `${b.w}px`);
      ind.style.setProperty('--h', `${b.h}px`);
      ind.style.setProperty('--sx', String(sx));
      ind.style.setProperty('--sy', String(sy));
    };
    const jump = (on) => ind.classList.toggle('is-jump', on);
    return {
      place(target, animate) {
        if (!target || !target.offsetWidth) { ind.style.opacity = '0'; at = null; return; }
        ind.style.opacity = '';
        const to = { x: target.offsetLeft, y: target.offsetTop, w: target.offsetWidth, h: target.offsetHeight };
        if (!animate || !at || !canAnimate()) {
          jump(true); set(to); ind.getBoundingClientRect(); jump(false);
        } else if (at.x !== to.x || at.y !== to.y || at.w !== to.w || at.h !== to.h) {
          jump(true);
          set({ ...to, x: at.x, y: at.y }, at.w / to.w, at.h / to.h);
          ind.getBoundingClientRect();
          jump(false);
          set(to);
        }
        at = to;
      },
    };
  }

  // Entrada do título (motion.md): cada palavra sobe da sua máscara, 700ms,
  // as linhas 80ms uma da outra; a descrição sobe 12px em 520ms; a escultura
  // assenta de .98 a 1 em 900ms, sem sumir.
  function maskTitle(text) {
    titleEl.textContent = '';
    text.split(' ').forEach((word, i, arr) => {
      const mask = document.createElement('span');
      mask.className = 'w-mask';
      const w = document.createElement('span');
      w.className = 'w';
      w.textContent = word;
      mask.appendChild(w);
      titleEl.appendChild(mask);
      if (i < arr.length - 1) titleEl.appendChild(document.createTextNode(' '));
    });
  }

  function enterHero() {
    const root = document.documentElement;
    const done = () => { root.classList.add('m-enter-done'); root.classList.remove('m-enter'); };
    if (!canAnimate()) { done(); return; }
    const words = [...titleEl.querySelectorAll('.w')];
    const tops = [...new Set(words.map((w) => w.parentNode.offsetTop))];
    done();
    words.forEach((w) => {
      const line = tops.indexOf(w.parentNode.offsetTop);
      w.animate(
        [{ transform: 'translateY(105%)' }, { transform: 'translateY(0)' }],
        { duration: 700, easing: EASE_ENTER, delay: Math.min(line * 80, 240), fill: 'backwards' }
      );
    });
    descEl.animate(
      [{ opacity: 0, transform: 'translateY(12px)' }, { opacity: 1, transform: 'translateY(0)' }],
      { duration: 520, easing: EASE_ENTER, delay: 350 + Math.min((tops.length - 1) * 80, 240), fill: 'backwards' }
    );
    $('#cover-art').animate(
      [{ transform: 'scale(.98)' }, { transform: 'scale(1)' }],
      { duration: 900, easing: EASE_ENTER }
    );
  }

  // Troca de projeto: os painéis trocam em 200ms, 8px na direção da lista,
  // 40ms entre um e outro (transitions.dev: page side-by-side, sem blur).
  function swapPanels(dir) {
    if (!canAnimate()) return;
    [$('.page-head'), $('.cover'), $('.doc-card')].forEach((el, i) => {
      el.animate(
        [{ opacity: 0, transform: `translateX(${8 * dir}px)` }, { opacity: 1, transform: 'translateX(0)' }],
        { duration: 200, easing: EASE_UI, delay: i * 40, fill: 'backwards' }
      );
    });
  }

  // Troca de texto (transitions.dev "text swap"): 150ms, 4px.
  function swapText(el, text) {
    if (el.textContent === text) return;
    el.textContent = text;
    if (!canAnimate()) return;
    el.animate(
      [{ opacity: 0, transform: 'translateY(4px)' }, { opacity: 1, transform: 'translateY(0)' }],
      { duration: 150, easing: 'ease-in-out' }
    );
  }

  /* ---------- Navegação ---------- */

  nav.innerHTML = PROJECTS.map((p) =>
    `<button type="button" class="nav-item" data-id="${p.id}">${svgIcon(ICONS[p.icon])}<span>${p.name}</span>` +
    '<svg class="nav-arrow" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg></button>'
  ).join('');
  $('#ws-sub').textContent = `${PROJECTS.length} projetos`;
  const navInd = createIndicator(nav, '12px');
  const blockInd = createIndicator($('#block-seg'), '10px');

  nav.addEventListener('click', (e) => {
    const btn = e.target.closest('.nav-item');
    if (btn && btn.dataset.id !== currentId) openProject(btn.dataset.id);
  });

  function openProject(id, { initial = false } = {}) {
    const project = PROJECTS.find((p) => p.id === id) || PROJECTS[0];
    flush();
    // Todo projeto abre só para leitura, inclusive ao trocar de projeto no meio de uma edição.
    setEditing(false);
    const fromIndex = PROJECTS.findIndex((p) => p.id === currentId);
    const toIndex = PROJECTS.indexOf(project);
    currentId = project.id;
    const doc = getDoc(project.id);

    $('#cover-art').innerHTML = coverArt(project.art);

    nav.querySelectorAll('.nav-item').forEach((b) => {
      const active = b.dataset.id === project.id;
      b.classList.toggle('is-active', active);
      if (active) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current');
    });

    crumbEl.textContent = project.name;
    maskTitle(project.name);
    document.title = `${project.name} · Central de Projetos`;
    descEl.textContent = doc.description;
    editor.innerHTML = doc.html;
    normalize();
    renderMeta(doc);
    setStatus('saved');
    buildToc();
    updateToolbar();
    window.scrollTo(0, 0);

    const activeItem = nav.querySelector('.nav-item.is-active');
    navInd.place(activeItem, !initial);
    if (activeItem && nav.scrollWidth > nav.clientWidth) {
      nav.scrollTo({ left: activeItem.offsetLeft - 12, behavior: canAnimate() && !initial ? 'smooth' : 'auto' });
    }

    if (initial) enterHero();
    else swapPanels(toIndex >= fromIndex ? 1 : -1);

    history.replaceState(null, '', `#${project.id}`);
    try { localStorage.setItem(LAST_KEY, project.id); } catch { /* sem armazenamento */ }
  }

  /* ---------- Salvamento ---------- */

  const STATUS_TEXT = {
    saved: 'Salvo',
    saving: 'Salvando…',
    error: 'Não foi possível salvar',
    synced: 'Atualizado em outra aba',
  };

  function setStatus(state) {
    statusEl.dataset.state = state;
    swapText(statusText, STATUS_TEXT[state] || STATUS_TEXT.saved);
  }

  const dateFmt = new Intl.DateTimeFormat('pt-BR', { day: 'numeric', month: 'short' });
  const timeFmt = new Intl.DateTimeFormat('pt-BR', { hour: '2-digit', minute: '2-digit' });

  function renderMeta(doc) {
    if (!doc.updatedAt) { metaEl.textContent = 'Ainda não editado'; return; }
    const d = new Date(doc.updatedAt);
    const today = new Date().toDateString() === d.toDateString();
    swapText(metaEl, `${today ? 'Hoje' : dateFmt.format(d)}, ${timeFmt.format(d)}`);
  }

  function markDirty() {
    dirty = true;
    setStatus('saving');
    clearTimeout(saveTimer);
    saveTimer = setTimeout(flush, 600);
  }

  const RETRY_MS = 5000;

  function flush() {
    clearTimeout(saveTimer);
    saveTimer = null;
    if (!dirty || !currentId) return true;
    // Sem "seed": editado aqui, passa a ser da pessoa e nunca é sobrescrito pelo texto que vem com o app.
    const doc = { html: serialize(), description: descEl.textContent.trim(), updatedAt: Date.now() };
    // Relê o que está gravado agora e troca só este projeto: se outra aba salvou
    // outros projetos nesse meio-tempo, as edições dela continuam lá.
    store = readStore();
    store[currentId] = doc;
    const ok = writeStore();
    if (ok) {
      dirty = false;
    } else {
      // A mudança continua pendente e o app tenta de novo; fechar a aba antes disso pede confirmação.
      saveTimer = setTimeout(flush, RETRY_MS);
    }
    setStatus(ok ? 'saved' : 'error');
    if (ok) renderMeta(doc);
    return ok;
  }

  function serialize() {
    const clone = editor.cloneNode(true);
    clone.querySelectorAll('[data-placeholder], .is-empty, [style]').forEach((n) => {
      n.removeAttribute('data-placeholder');
      n.removeAttribute('style');
      n.classList.remove('is-empty');
      if (!n.className) n.removeAttribute('class');
    });
    return clone.innerHTML;
  }

  window.addEventListener('beforeunload', (e) => {
    if (flush()) return;
    // Não deu para gravar: o navegador pergunta antes de fechar, para a edição não sumir em silêncio.
    e.preventDefault();
    e.returnValue = '';
  });
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') flush(); });

  // Ctrl+S (ou Cmd+S) salva em qualquer ponto da página, não só dentro do editor.
  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && !e.altKey && e.key.toLowerCase() === 's') {
      e.preventDefault();
      flush();
    }
  });

  // Outra aba gravou: a lista fica em dia e, se este projeto mudou lá e não há
  // edição pendente aqui, a versão nova aparece no lugar da antiga.
  window.addEventListener('storage', (e) => {
    if (e.key !== STORE_KEY) return;
    store = readStore();
    const doc = currentId && store[currentId];
    if (!doc || dirty) return;
    if (doc.html === serialize() && doc.description === descEl.textContent.trim()) return;
    descEl.textContent = doc.description;
    editor.innerHTML = doc.html;
    normalize();
    updatePlaceholders();
    renderMeta(doc);
    buildToc();
    updateToolbar();
    setStatus('synced');
  });

  /* ---------- Utilidades de seleção ---------- */

  const sel = () => window.getSelection();

  function selectionInEditor() {
    const s = sel();
    return s.rangeCount > 0 && editor.contains(s.getRangeAt(0).commonAncestorContainer);
  }

  // Bloco de topo (filho direto do editor) que contém o cursor.
  function currentBlock() {
    const s = sel();
    if (!s.rangeCount) return null;
    let n = s.getRangeAt(0).startContainer;
    if (n === editor) return editor.children[Math.min(s.getRangeAt(0).startOffset, editor.children.length - 1)] || null;
    if (!editor.contains(n)) return null;
    while (n.parentNode !== editor) n = n.parentNode;
    return n.nodeType === 1 ? n : null;
  }

  // Item de lista ou bloco de topo onde um nó está.
  function itemAt(node) {
    let n = node.nodeType === 3 ? node.parentNode : node;
    let li = null;
    while (n && n !== editor) {
      if (n.tagName === 'LI' && !li) li = n;
      if (n.parentNode === editor) return li || n;
      n = n.parentNode;
    }
    return null;
  }

  function offsetWithin(el, range) {
    const pre = document.createRange();
    pre.selectNodeContents(el);
    pre.setEnd(range.startContainer, range.startOffset);
    return pre.toString().length;
  }

  const caretOffset = (el) => (sel().rangeCount ? offsetWithin(el, sel().getRangeAt(0)) : 0);

  function placeCaret(el, offset = 0) {
    const r = document.createRange();
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    let node, rest = offset, placed = false;
    while ((node = walker.nextNode())) {
      if (rest <= node.length) { r.setStart(node, rest); placed = true; break; }
      rest -= node.length;
    }
    if (!placed) r.setStart(el, 0);
    r.collapse(true);
    const s = sel();
    s.removeAllRanges();
    s.addRange(r);
  }

  const typeOf = (b) => (b.tagName === 'UL' || b.tagName === 'OL' ? 'ul' : b.tagName.toLowerCase());
  const isEmpty = (el) => el.textContent.replace(/​/g, '').trim() === '';

  function moveChildren(from, to) { while (from.firstChild) to.appendChild(from.firstChild); }
  function ensureBr(el) { if (!el.textContent && !el.querySelector('br')) el.appendChild(document.createElement('br')); }
  function newP() { const p = document.createElement('p'); p.appendChild(document.createElement('br')); return p; }

  /* ---------- Normalização ---------- */

  function normalize() {
    if (!editor.firstElementChild && isEmpty(editor)) {
      editor.innerHTML = '<p><br></p>';
      if (document.activeElement === editor) placeCaret(editor.firstChild, 0);
      return;
    }
    const s = sel();
    const anchor = s.rangeCount ? { node: s.anchorNode, off: s.anchorOffset } : null;
    let moved = false;
    let run = null;

    [...editor.childNodes].forEach((n) => {
      const isBlock = n.nodeType === 1 && BLOCK_TAGS.has(n.tagName);
      if (isBlock) {
        run = null;
        if (n.tagName === 'DIV' || n.tagName === 'H1' || n.tagName === 'H4' || n.tagName === 'PRE') {
          const tag = n.tagName === 'H1' ? 'h2' : n.tagName === 'H4' ? 'h3' : 'p';
          const el = document.createElement(tag);
          moveChildren(n, el);
          ensureBr(el);
          n.replaceWith(el);
          moved = true;
        }
        return;
      }
      if (n.nodeType === 3 && !n.textContent.trim() && !run) { n.remove(); return; }
      if (n.nodeType !== 1 && n.nodeType !== 3) { n.remove(); return; }
      if (!run) { run = document.createElement('p'); n.before(run); }
      run.appendChild(n);
      moved = true;
    });

    if (moved && anchor && anchor.node && editor.contains(anchor.node)) {
      const r = document.createRange();
      const max = anchor.node.nodeType === 3 ? anchor.node.length : anchor.node.childNodes.length;
      r.setStart(anchor.node, Math.min(anchor.off, max));
      r.collapse(true);
      s.removeAllRanges();
      s.addRange(r);
    }
  }

  /* ---------- Placeholder do bloco em foco ---------- */

  function updatePlaceholders() {
    editor.querySelectorAll('.is-empty').forEach((n) => {
      n.classList.remove('is-empty');
      n.removeAttribute('data-placeholder');
      if (!n.className) n.removeAttribute('class');
    });
    let target = null;
    if (editor.children.length === 1 && isEmpty(editor.firstElementChild)) {
      target = editor.firstElementChild;
    } else if (document.activeElement === editor && selectionInEditor()) {
      const b = currentBlock();
      if (b && PLACEHOLDERS[b.tagName] && isEmpty(b)) target = b;
    }
    if (target && PLACEHOLDERS[target.tagName]) {
      target.classList.add('is-empty');
      target.dataset.placeholder = PLACEHOLDERS[target.tagName];
    }
  }

  /* ---------- Conversão de blocos ---------- */

  function retag(block, tag) {
    if (block.tagName.toLowerCase() === tag) return block;
    const el = document.createElement(tag);
    moveChildren(block, el);
    ensureBr(el);
    block.replaceWith(el);
    return el;
  }

  // Converte alguns itens de uma lista em blocos, dividindo a lista em antes/depois.
  function splitList(list, lis, tag) {
    const items = [...list.children];
    const idx = lis.map((li) => items.indexOf(li)).filter((i) => i >= 0);
    const start = Math.min(...idx), end = Math.max(...idx);
    const frag = document.createDocumentFragment();
    const created = [];
    const wrap = (arr) => { const l = document.createElement(list.tagName); l.append(...arr); frag.appendChild(l); };
    if (start > 0) wrap(items.slice(0, start));
    items.slice(start, end + 1).forEach((li) => {
      const el = document.createElement(tag);
      moveChildren(li, el);
      ensureBr(el);
      frag.appendChild(el);
      created.push(el);
    });
    if (end < items.length - 1) wrap(items.slice(end + 1));
    list.replaceWith(frag);
    return created;
  }

  function setBlockType(tag, { toggle = true } = {}) {
    const s = sel();
    if (!s.rangeCount) return;
    const range = s.getRangeAt(0);
    if (!editor.contains(range.commonAncestorContainer) && range.commonAncestorContainer !== editor) return;

    const blocks = [...editor.children].filter((b) => range.intersectsNode(b) && b.tagName !== 'HR');
    if (!blocks.length) return;

    const target = toggle && tag !== 'p' && blocks.every((b) => typeOf(b) === tag) ? 'p' : tag;
    const collapsed = range.collapsed;
    const startItem = itemAt(range.startContainer);
    const offset = collapsed && startItem ? offsetWithin(startItem, range) : 0;
    const plan = blocks.map((b) => ({
      b,
      lis: typeOf(b) === 'ul' ? [...b.children].filter((li) => range.intersectsNode(li)) : null,
    }));
    const created = [];

    if (target === 'ul') {
      const prev = blocks[0].previousElementSibling;
      let list;
      if (prev && prev.tagName === 'UL' && typeOf(blocks[0]) !== 'ul') list = prev;
      else { list = document.createElement('ul'); blocks[0].before(list); }
      plan.forEach(({ b }) => {
        if (typeOf(b) === 'ul') {
          const items = [...b.children];
          list.append(...items);
          created.push(...items);
          b.remove();
        } else {
          const li = document.createElement('li');
          moveChildren(b, li);
          ensureBr(li);
          list.appendChild(li);
          b.remove();
          created.push(li);
        }
      });
    } else {
      plan.forEach(({ b, lis }) => {
        if (lis) created.push(...splitList(b, lis.length ? lis : [...b.children], target));
        else created.push(retag(b, target));
      });
    }

    if (!created.length) return;
    if (collapsed) {
      const el = startItem && startItem.isConnected && editor.contains(startItem) ? startItem : created[0];
      placeCaret(el, offset);
    } else {
      const r = document.createRange();
      r.setStart(created[0], 0);
      const last = created[created.length - 1];
      r.setEnd(last, last.childNodes.length);
      s.removeAllRanges();
      s.addRange(r);
    }
  }

  function insertDivider() {
    const b = currentBlock();
    if (!b) return;
    const hr = document.createElement('hr');
    if (b.tagName === 'P' && isEmpty(b)) {
      b.before(hr);
      placeCaret(b, 0);
    } else {
      const p = newP();
      b.after(hr, p);
      placeCaret(p, 0);
    }
  }

  function addSection() {
    if (!editing) return;
    const h = document.createElement('h2');
    h.appendChild(document.createElement('br'));
    const last = editor.lastElementChild;
    if (last && last.tagName === 'P' && isEmpty(last)) last.replaceWith(h);
    else editor.appendChild(h);
    editor.focus({ preventScroll: true });
    placeCaret(h, 0);
    h.scrollIntoView({ behavior: 'smooth', block: 'center' });
    changed();
  }

  /* ---------- Eventos do editor ---------- */

  function changed() {
    normalize();
    updatePlaceholders();
    updateToolbar();
    markDirty();
    clearTimeout(tocTimer);
    tocTimer = setTimeout(buildToc, 150);
  }

  editor.addEventListener('input', changed);

  editor.addEventListener('keydown', (e) => {
    if (e.isComposing) return;
    const b = currentBlock();
    if (!b) return;
    const collapsed = sel().rangeCount && sel().getRangeAt(0).collapsed;

    // Atalhos markdown: "# ", "## ", "- ", "* ", "> "
    if (e.key === ' ' && b.tagName === 'P' && collapsed) {
      const text = b.textContent;
      const tag = SHORTCUTS[text];
      if (tag && caretOffset(b) === text.length) {
        e.preventDefault();
        b.innerHTML = '<br>';
        placeCaret(b, 0);
        setBlockType(tag, { toggle: false });
        changed();
      }
      return;
    }

    if (e.key === 'Enter' && !e.shiftKey && collapsed) {
      // "---" + Enter vira divisor
      if (b.tagName === 'P' && b.textContent.trim() === '---') {
        e.preventDefault();
        const hr = document.createElement('hr');
        const p = newP();
        b.replaceWith(hr);
        hr.after(p);
        placeCaret(p, 0);
        changed();
        return;
      }
      // Enter no fim de título ou nota cria um parágrafo
      if (['H2', 'H3', 'BLOCKQUOTE'].includes(b.tagName) && caretOffset(b) === b.textContent.length) {
        e.preventDefault();
        const p = newP();
        b.after(p);
        placeCaret(p, 0);
        changed();
        return;
      }
    }

    // Backspace no início de título ou nota volta para parágrafo
    if (e.key === 'Backspace' && collapsed && ['H2', 'H3', 'BLOCKQUOTE'].includes(b.tagName) && caretOffset(b) === 0) {
      e.preventDefault();
      setBlockType('p', { toggle: false });
      changed();
    }
  });

  editor.addEventListener('paste', (e) => {
    e.preventDefault();
    const text = (e.clipboardData || window.clipboardData).getData('text/plain');
    document.execCommand('insertText', false, text);
  });

  editor.addEventListener('focus', updatePlaceholders);
  editor.addEventListener('blur', () => { updatePlaceholders(); updateToolbar(); });

  /* ---------- Descrição ---------- */

  descEl.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') { e.preventDefault(); descEl.blur(); }
  });
  descEl.addEventListener('paste', (e) => {
    e.preventDefault();
    const text = (e.clipboardData || window.clipboardData).getData('text/plain').replace(/\s+/g, ' ');
    document.execCommand('insertText', false, text);
  });
  descEl.addEventListener('input', () => {
    if (!descEl.textContent) descEl.innerHTML = '';
    markDirty();
  });

  /* ---------- Toolbar ---------- */

  toolbar.addEventListener('mousedown', (e) => {
    if (e.target.closest('button')) e.preventDefault(); // mantém a seleção no editor
  });

  toolbar.addEventListener('click', (e) => {
    const btn = e.target.closest('button');
    if (!btn) return;
    if (!selectionInEditor()) {
      editor.focus({ preventScroll: true });
      const last = editor.lastElementChild;
      if (last) placeCaret(last, last.textContent.length);
    }
    const { block, action } = btn.dataset;
    if (block) setBlockType(block);
    else if (action === 'hr') insertDivider();
    else if (action === 'bold' || action === 'italic') document.execCommand(action);
    changed();
  });

  function updateToolbar() {
    const inEditor = selectionInEditor();
    const b = inEditor ? currentBlock() : null;
    const t = b ? typeOf(b) : '';
    let activeBlock = null;
    toolbar.querySelectorAll('[data-block]').forEach((btn) => {
      const on = btn.dataset.block === t;
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-pressed', String(on));
      if (on) activeBlock = btn;
    });
    blockInd.place(activeBlock, true);
    ['bold', 'italic'].forEach((cmd) => {
      const btn = toolbar.querySelector(`[data-action="${cmd}"]`);
      let on = false;
      try { on = inEditor && document.queryCommandState(cmd); } catch { on = false; }
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-pressed', String(on));
    });
  }

  document.addEventListener('selectionchange', () => {
    if (document.activeElement !== editor) return;
    updateToolbar();
    updatePlaceholders();
  });

  $('#new-section').addEventListener('click', addSection);

  document.addEventListener('keydown', (e) => {
    if (e.altKey && !e.ctrlKey && !e.metaKey && e.code === 'KeyN') { e.preventDefault(); addSection(); }
  });

  /* ---------- Modo leitura / edição ---------- */

  function setEditing(on) {
    if (!on) flush(); // sair da edição grava o que estiver pendente
    editing = on;
    document.documentElement.classList.toggle('is-editing', on);
    [editor, descEl].forEach((el) => {
      el.contentEditable = on ? 'true' : 'false';
      el.setAttribute('aria-readonly', String(!on));
    });
    newSectionBtn.disabled = !on;
    newSectionBtn.title = on ? 'Adicionar uma seção ao fim do documento (Alt+N)' : 'Aperte Editar para adicionar seções';
    swapText(editLabel, on ? 'Concluir edição' : 'Editar');
    editToggle.title = on ? 'Salvar e voltar ao modo leitura (Esc)' : 'Liberar o documento para edição';
    if (!on && (editor.contains(document.activeElement) || descEl.contains(document.activeElement) || document.activeElement === editor || document.activeElement === descEl)) {
      document.activeElement.blur();
    }
    updatePlaceholders();
    updateToolbar();
    // A barra estava oculta: o indicador encaixa no lugar certo assim que ela aparece.
    if (on) requestAnimationFrame(() => blockInd.place(toolbar.querySelector('[data-block].is-active'), false));
  }

  editToggle.addEventListener('click', () => {
    if (editing) { setEditing(false); return; }
    setEditing(true);
    editor.focus({ preventScroll: true });
    updatePlaceholders();
    updateToolbar();
  });

  // Esc dentro do documento ou da descrição conclui a edição.
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape' || !editing) return;
    if (!editor.contains(document.activeElement) && !descEl.contains(document.activeElement)) return;
    e.preventDefault();
    setEditing(false);
    editToggle.focus({ preventScroll: true });
  });

  $('#print').addEventListener('click', () => { flush(); window.print(); });

  /* ---------- Sumário ---------- */

  function buildToc() {
    tocItems = [...editor.children].filter((h) => (h.tagName === 'H2' || h.tagName === 'H3') && !isEmpty(h));
    tocEl.querySelectorAll('.toc-link, .toc-empty').forEach((n) => n.remove());
    lastSpy = -1;
    if (!tocItems.length) {
      const empty = document.createElement('p');
      empty.className = 'toc-empty';
      empty.textContent = 'Os títulos que você criar aparecem aqui.';
      tocEl.appendChild(empty);
      return;
    }
    tocItems.forEach((h, i) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `toc-link${h.tagName === 'H3' ? ' is-sub' : ''}`;
      btn.dataset.i = String(i);
      btn.textContent = h.textContent.trim();
      tocEl.appendChild(btn);
    });
    spy(true);
  }

  tocEl.addEventListener('click', (e) => {
    const btn = e.target.closest('.toc-link');
    if (!btn) return;
    const h = tocItems[Number(btn.dataset.i)];
    if (h) h.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  // O sumário só muda de estado com a rolagem; nada viaja (motion.md: nada anima com a rolagem).
  function spy(force = false) {
    if (!tocItems.length) return;
    let active = 0;
    tocItems.forEach((h, i) => { if (h.getBoundingClientRect().top < 160) active = i; });
    // No fim da página, o último título visível fica ativo.
    const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
    if (atBottom && window.scrollY > 0) {
      tocItems.forEach((h, i) => { if (h.getBoundingClientRect().top < window.innerHeight - 80) active = i; });
    }
    if (active === lastSpy && !force) return;
    lastSpy = active;
    tocEl.querySelectorAll('.toc-link').forEach((l, i) => {
      l.classList.toggle('is-active', i === active);
      if (i === active) l.setAttribute('aria-current', 'location'); else l.removeAttribute('aria-current');
    });
  }

  let spyFrame = 0;
  window.addEventListener('scroll', () => {
    cancelAnimationFrame(spyFrame);
    spyFrame = requestAnimationFrame(() => spy());
  }, { passive: true });

  // Ao redimensionar (ou quando as fontes chegam), os indicadores encaixam sem viajar.
  let resizeFrame = 0;
  window.addEventListener('resize', () => {
    cancelAnimationFrame(resizeFrame);
    resizeFrame = requestAnimationFrame(() => {
      navInd.place(nav.querySelector('.nav-item.is-active'), false);
      blockInd.place(toolbar.querySelector('[data-block].is-active'), false);
    });
  });

  /* ---------- Exportar em Markdown ---------- */

  function inlineMd(node) {
    let out = '';
    node.childNodes.forEach((n) => {
      if (n.nodeType === 3) { out += n.textContent; return; }
      if (n.nodeType !== 1) return;
      const inner = inlineMd(n);
      if (n.tagName === 'BR') out += '\n';
      else if ((n.tagName === 'B' || n.tagName === 'STRONG') && inner.trim()) out += `**${inner}**`;
      else if ((n.tagName === 'I' || n.tagName === 'EM') && inner.trim()) out += `*${inner}*`;
      else out += inner;
    });
    return out;
  }

  function toMarkdown() {
    const project = PROJECTS.find((p) => p.id === currentId);
    const parts = [`# ${project.name}`];
    const desc = descEl.textContent.trim();
    if (desc) parts.push(desc);
    [...editor.children].forEach((b) => {
      const text = inlineMd(b).trim();
      switch (b.tagName) {
        case 'H2': if (text) parts.push(`## ${text}`); break;
        case 'H3': if (text) parts.push(`### ${text}`); break;
        case 'HR': parts.push('---'); break;
        case 'BLOCKQUOTE': if (text) parts.push(text.split('\n').map((l) => `> ${l}`).join('\n')); break;
        case 'UL':
        case 'OL': {
          const items = [...b.children].map((li, i) => {
            const t = inlineMd(li).trim().replace(/\n/g, ' ');
            return t ? `${b.tagName === 'OL' ? `${i + 1}.` : '-'} ${t}` : '';
          }).filter(Boolean);
          if (items.length) parts.push(items.join('\n'));
          break;
        }
        default: if (text) parts.push(text);
      }
    });
    return `${parts.join('\n\n')}\n`;
  }

  $('#export').addEventListener('click', () => {
    flush();
    const blob = new Blob([toMarkdown()], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${currentId}.md`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });

  /* ---------- Início ---------- */

  // Foco pelo teclado: o editor só ganha contorno quando se chega a ele com Tab.
  document.addEventListener('keydown', (e) => { if (e.key === 'Tab') document.documentElement.classList.add('kb'); }, true);
  document.addEventListener('pointerdown', () => document.documentElement.classList.remove('kb'), true);

  try { document.execCommand('defaultParagraphSeparator', false, 'p'); } catch { /* ignorado */ }

  const fromHash = () => PROJECTS.find((p) => p.id === decodeURIComponent(location.hash.slice(1)));
  let last = null;
  try { last = localStorage.getItem(LAST_KEY); } catch { /* sem armazenamento */ }
  openProject((fromHash() || PROJECTS.find((p) => p.id === last) || PROJECTS[0]).id, { initial: true });
  // As fontes mudam as medidas: reencaixa os indicadores quando carregam.
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => window.dispatchEvent(new Event('resize')));
  }

  window.addEventListener('hashchange', () => {
    const p = fromHash();
    if (p && p.id !== currentId) openProject(p.id);
  });
})();
