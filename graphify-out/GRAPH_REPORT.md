# Graph Report - central-projetos  (2026-12-07)

## Corpus Check
- Corpus is ~8,056 words - fits in a single context window. You may not need a graph.

## Summary
- 52 nodes · 105 edges · 7 communities (6 shown, 1 thin omitted)
- Extraction: 81% EXTRACTED · 19% INFERRED · 0% AMBIGUOUS · INFERRED: 20 edges (avg confidence: 0.84)
- Token cost: 87,022 input · 0 output

## Community Hubs (Navigation)
- Abertura e troca de projeto
- Conversão de blocos do editor
- Estrutura da página e menu
- Edição e barra de ferramentas
- Áreas do documento e ações
- Salvamento e status
- Exportação Markdown

## God Nodes (most connected - your core abstractions)
1. `openProject()` - 11 edges
2. `setBlockType()` - 8 edges
3. `changed()` - 7 edges
4. `#editor Contenteditable Document Editor` - 7 edges
5. `flush()` - 6 edges
6. `normalize()` - 6 edges
7. `setStatus()` - 5 edges
8. `placeCaret()` - 5 edges
9. `moveChildren()` - 5 edges
10. `ensureBr()` - 5 edges

## Surprising Connections (you probably didn't know these)
- `changed()` --indirect_call--> `buildToc()`  [INFERRED]
  app.js → app.js  _Bridges community 3 → community 0_
- `openProject()` --calls--> `flush()`  [EXTRACTED]
  app.js → app.js  _Bridges community 0 → community 5_
- `openProject()` --calls--> `normalize()`  [EXTRACTED]
  app.js → app.js  _Bridges community 0 → community 1_
- `changed()` --calls--> `markDirty()`  [EXTRACTED]
  app.js → app.js  _Bridges community 5 → community 3_
- `addSection()` --calls--> `placeCaret()`  [EXTRACTED]
  app.js → app.js  _Bridges community 1 → community 3_

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Document authoring flow (toolbar, shortcuts, editor, TOC, autosave)** — index_toolbar, index_markdown_shortcuts, index_editor, index_toc, index_autosave_localstorage [INFERRED 0.85]
- **Document output actions (status, export, print)** — index_status, index_export, index_print [INFERRED 0.75]

## Communities (7 total, 1 thin omitted)

### Community 0 - "Abertura e troca de projeto"
Cohesion: 0.33
Nodes (7): buildToc(), coverArt(), enterHero(), maskTitle(), openProject(), spy(), swapPanels()

### Community 1 - "Conversão de blocos do editor"
Cohesion: 0.39
Nodes (9): ensureBr(), itemAt(), moveChildren(), normalize(), offsetWithin(), placeCaret(), retag(), setBlockType() (+1 more)

### Community 2 - "Estrutura da página e menu"
Cohesion: 0.22
Nodes (8): Central de Projetos (index.html), #nav Project Navigation, #new-section Button (Alt+N), Page Head (#doc-title, #doc-desc), Documented Projects (Meu Caixa, Orquestra, Origin, Origin Mentoria, Origin Organico), Sidebar Menu (brand, workspace card, project nav), #status Save Status Indicator, styles.css

### Community 3 - "Edição e barra de ferramentas"
Cohesion: 0.32
Nodes (8): addSection(), changed(), currentBlock(), insertDivider(), newP(), selectionInEditor(), updatePlaceholders(), updateToolbar()

### Community 4 - "Áreas do documento e ações"
Cohesion: 0.29
Nodes (7): #continue Continue Writing Button, Cover Card with Glass Sculpture (#cover-art), #editor Contenteditable Document Editor, #export Markdown Export Button, #print Print / PDF Button, #toc Table of Contents (Nesta pagina), Formatting Toolbar (#block-seg: h2, h3, p, ul, blockquote, hr, bold, italic)

### Community 5 - "Salvamento e status"
Cohesion: 0.47
Nodes (6): flush(), markDirty(), renderMeta(), serialize(), setStatus(), swapText()

## Knowledge Gaps
- **3 isolated node(s):** `#print Print / PDF Button`, `Page Head (#doc-title, #doc-desc)`, `styles.css`
  These have ≤1 connection - possible missing edges. (Counts symbols only; 5 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `#editor Contenteditable Document Editor` connect `Áreas do documento e ações` to `Abertura e troca de projeto`, `Estrutura da página e menu`?**
  _High betweenness centrality (0.201) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `changed()` (e.g. with `app.js` and `buildToc()`) actually correct?**
  _`changed()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `#print Print / PDF Button`, `Page Head (#doc-title, #doc-desc)`, `styles.css` to the rest of the system?**
  _3 weakly-connected nodes found - possible missing edges._
- **Why does `Central de Projetos (index.html)` connect `Estrutura da página e menu` to `Abertura e troca de projeto`?**
  _High betweenness centrality (0.074) - this node is a cross-community bridge._
- **Are the 5 inferred relationships involving `#editor Contenteditable Document Editor` (e.g. with `app.js` and `#continue Continue Writing Button`) actually correct?**
  _`#editor Contenteditable Document Editor` has 5 INFERRED edges - model-reasoned connections that need verification._
- **Why does `#nav Project Navigation` connect `Estrutura da página e menu` to `Abertura e troca de projeto`?**
  _High betweenness centrality (0.069) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `flush()` (e.g. with `app.js` and `markDirty()`) actually correct?**
  _`flush()` has 2 INFERRED edges - model-reasoned connections that need verification._