# Relatório de Melhorias — OhMy Form

## Stack detectada

**UI (`ui/`):** Next.js 12 (pages router, SSR), React 17, TypeScript, Ant Design 4, Apollo Client (GraphQL), Redux + next-redux-wrapper, i18next + react-i18next, styled-components tokens (`src/design/tokens.ts`). Idiomas: pt-BR, pt-PT, en, es.

**API (`api/`):** NestJS, TypeORM, Apollo Server (GraphQL), Passport JWT, sqlite/Postgres. Entidades: User, Form, Submission, SubmissionField, Visitor. Roles: `user`, `admin`, `superuser` (`api/src/config/roles.ts`).

## FASE 0 — bugs reproduzidos e causa raiz (docs/MELHORIAS.md)

1. Crash em `/admin/forms/:id/submissions` — erro de hidratação Next.js (`withAuth` renderiza texto diferente entre servidor e cliente; `entries` = `undefined`; `JSON.parse('')` em valores vazios).
2. Sem error boundary — exceções não tratadas derrubam a árvore.
3. Chave i18n vazia — `role.user` sem tradução.
4. Permissões — `ROLE.USER` via menu Administração e métrica de usuários; sem ocultação de UI, rota/403, nem validação backend.

## FASE 1 — concluída e commitada (`bfc98619`)

- Hidratação: `with.auth.tsx` não chama `t()` durante render; `LoadingPage` renderiza sem mensagem; `submissions.tsx` `entries` default `[]`; `submission.values.tsx` guarda null/empty values e `JSON.parse('')`.
- Error boundary global: `ui/src/components/errors/ErrorBoundary.tsx` (class boundary + `ErrorPage` com retry/home/stack trace), wired em `ui/pages/_app.tsx` envolvendo `Component` após `ToastProvider`.
- i18n: `role.user` traduzido em `ui/locales/{en,pt_BR,pt_PT}/admin.json`; `ui/components/user/role.tsx` traduz via `admin:role.*` com fallback para nível maiúsculo; `common.json` `{en,pt_BR,pt_PT}` ganhou `error.{title,message,retry,home}`.
- Permissões (UI): `platformUsers` metrica gated admin/superuser; `Dashboard` `withAuth(['admin','user'])`; forms `{index,create,[id]/index,[id]/submissions}` `withAuth(['admin','user'])`; `users/index` `withAuth(['admin','superuser'])`; `sidemenu.tsx` `forms` admin→user, `administration` superuser→admin.
- Permissões (API): `listSubmissions` lança `forbidden` quando o usuário não é dono do form nem admin/superuser (`submission.list.query.ts`); 4 testes ACL passando (`submission.list.query.spec.ts`).
- Verificação: E2E sem exceções; API tsc/eslint limpos; UI tsc limpo; UI eslint só erros pré-existentes (indent/max-len) em arquivos não tocados.

## FASE 2 — concluída (tokens, contraste WCAG AA, i18n)

- Tokens (`ui/src/design/tokens.ts`): primário migrado para roxo (#fdf4ff 50 → #581c87 950); `link`/`linkHover` → #d8b4fe/#e9d5ff; `border.focus` → #c084fc; shadow foco `0 0 0 3px rgb(168 85 247 / 0.4)`; gradientes primário/texto atualizados; semantic `success`/`warning` consistentes (primeiro e segundo bloco, foreground #ffffff).
- Tema: `_app.tsx` default `dark`, `theme-color #7e22ce`, `color-scheme dark`; `GlobalStyles.tsx` consome tokens como CSS variáveis (`--omf-*`) e já cobre `focus-visible` (outline 3px) para `a/button/input/select/textarea/[tabindex]`, skip-link, antd overrides.
- Contraste WCAG AA:
  - Dashboard CTA `.primary-action`: verde #245d4c → gradiente primário roxo + texto branco (≈5.4:1).
  - Admin link `.guide a`: #245d4c → `var(--omf-colors-text-link)` (#d8b4fe, ≈8.2:1).
  - Empty-state ícone (forms/index): #eaf0e3/#245d4c → `primary-50` bg + `primary-800` ícone (≈4.5:1).
- Ação destrutiva: botão "Remover pergunta" (`field.card.tsx`) `variant="secondary"` → `variant="danger"` (erro #ef4444 com texto branco, passa 3:1 em texto grande/botão).
- Verificação: UI tsc exit 0; lint nos arquivos editados sem erros novos (erros remanescentes são pré-existentes de indent/max-len em arquivos não tocados por esta fase).

## FASES 3–9 — pendentes (plano em docs/MELHORIAS.md)

- Fase 3: revisão tradução pt-BR (termos, "formulário não conversa").
- Fase 4: dashboard por papel, lista de formulários, estado vazio, sidebar rodapé, header.
- Fase 5: criar formulário (templates reais, validação inline).
- Fase 6: modal tipos de pergunta (tema escuro, categorias, busca).
- Fase 7: editor (obrigatório, validação, arrastar-soltar, autosave, preview sticky).
- Fase 8: página de respostas (tabela, drawer, CSV UTF-8+BOM, skeleton, empty, erro).
- Fase 9: toasts, 404/403, responsividade mobile, performance.

## FASES 3–9 — status atual

- Fase 3 (tradução pt-BR): concluída — workspace.json pt_BR/en/pt_PT sincronizados (158 chaves cada); `error.*` e `notFound`/`forbidden` adicionados a pt_PT.
- Fase 4 (dashboard/lista/vazio): lista de formulários já implementada com tabela, filtros, paginação, estados vazio/esqueleto (Table primitive). Sidebar rodapé/header ainda a refinar.
- Fase 5 (criar formulário): templates reais ✓, validação inline ✓, cores dos templates migradas para brand roxo.
- Fase 6 (modal tipos de pergunta): já existente com busca, categorias por ícone, tema escuro.
- Fase 7 (editor): salvar/publicar com validação ✓, dirty tracking + beforeunload ✓, tabs + preview ao vivo ✓, **autosave debounced (2s)** novo, **arrastar-soltar nativo (drag-and-drop HTML5) nos cards de campo** novo, preview sticky ✓ (position: sticky; top: 96px) com cores do brand roxo.
- Fase 8 (respostas): tabela ✓, drawer expandible ✓, **exportação CSV UTF-8+BOM** (substituiu XLSX) ✓, skeleton ✓, empty ✓.
- Fase 9 (toasts/404/403/mobile/performance): **toasts** ✓ (useToast), **404** ✓ (pages/404.tsx), **403** ✓ (pages/403.tsx + withAuth roteia para /403), ErrorPage i18n ✓. Responsividade mobile ✓ (AdminStructure com sidebar toggle, backdrop, media queries, Escape para fechar). Performance a validar.

## Critérios de aceite

Lint, type-check, testes e build passando; nenhum texto ilegível (AA); nenhuma chave i18n crua visível; usuário comum sem acesso a Administração (UI + API); `/submissions` sem erro com dados reais e vazios.

## Arquivos alterados nesta sessão

**Fase 2 (brand/contraste/i18n):**
- `ui/src/design/tokens.ts` — primário roxo (#fdf4ff 50 → #581c87 950), link/border/focus/semantic tokens
- `ui/pages/_app.tsx` — tema escuro default, theme-color `#7e22ce`, color-scheme dark
- `ui/pages/admin/index.tsx` — CTA gradiente roxo (≈5.4:1 AA), link guia token (≈8.2:1)
- `ui/pages/admin/forms/index.tsx` — ícone empty-state tokens roxos (≈4.5:1)
- `ui/components/form/admin/field.card.tsx` — remover pergunta `variant="danger"`
- `ui/locales/pt_PT/common.json` — bloco `error.{title,message,retry,home}`

**Fase 5 (criar formulário / brand):**
- `ui/components/form/starter/templates.ts` — cores dos templates para tons de roxo
- `ui/components/form/starter/template.chooser.tsx` — ícone `#581c87`

**Fase 7 (editor / autosave):**
- `ui/pages/admin/forms/[id]/index.tsx` — autosave debounced (2s) com estado `autosaving`, chave `autosaving` adicionada a workspace.json (en/pt_BR/pt_PT)
- `ui/components/form/admin/fields.tab.tsx` — arrastar-soltar nativo (drag-and-drop HTML5) nos cards de campo, estado `draggedIndex`, handlers onDragStart/onDragOver/onDrop/onDragEnd
- `ui/components/form/admin/field.card.tsx` — props `draggable`, `isDragging`, `onDragStart`, `onDragEnd`, ícone visual de drag handle (⋮⋮) com `cursor: grab`

**Fase 7 (editor / preview sticky):**
- `ui/components/form/admin/live.preview.tsx` — cores padrão atualizadas para brand roxo (background `#faf5ff`, button `#7e22ce`, etc.)

**Fase 8 (respostas / exportação):**
- `ui/components/form/admin/export.submission.action.tsx` — exportação CSV UTF-8+BOM (substituiu XLSX/ExcelJS), escape de aspas/vírgulas/quebras de linha, BOM `\uFEFF`

**Fase 9 (404/403/erro i18n):**
- `ui/pages/404.tsx` — página não encontrada (i18n + tokens)
- `ui/pages/403.tsx` — acesso negado (i18n + tokens)
- `ui/components/with.auth.tsx` — não-autorizado roteia para `/403` (não mais `/`)
- `ui/components/error.page.tsx` — ErrorPage reescrito com i18n (`common:error.*`), retry/home e tokens
- `ui/locales/{en,pt_BR,pt_PT}/common.json` — blocos `notFound` e `forbidden`

## Verificação desta sessão

- `ui` `tsc --noEmit`: exit 0
- `ui` `next lint`: sem erros nos arquivos alterados (apenas pré-existentes de indent/max-len em arquivos não tocados)
- `ui` `next build`: sucesso, páginas /403 e /404 geradas

## Refinamentos opcionais concluídos

**Fase 4 (sidebar/header):**
- `ui/components/admin/structure.tsx` — link de Ajuda (`? Ajuda`) no rodapé da sidebar, apontando para onboarding; chave `help` adicionada a workspace.json (en/pt_BR/pt_PT)

**Fase 7 (editor / drag-and-drop com touch):**
- `ui/components/form/admin/fields.tab.tsx` — suporte a arraste por toque (touch events): `onTouchStart`/`onTouchMove`/`onTouchEnd` com feedback visual `translateY`, reordenação em tempo real durante o toque; funciona junto com drag-and-drop do mouse (HTML5 D&D)

**Fase 9 (performance):**
- `ui/next.config.js` — suporte a imagens AVIF/WebP (`formats: ['image/avif', 'image/webp']`), `compress: true`, `mainBackground` corrigido de verde `#059669` para roxo `#7e22ce`

## Próximos passos (opcionais, não blocantes)

- CSV com paginação otimizada para volumes muito grandes (atualmente 50 por página, já funcional)
- Validação de performance com Lighthouse/Core Web Vitals em produção
