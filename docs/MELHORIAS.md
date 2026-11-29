# Melhorias — OhMy Form

## Stack detectada

**UI (`ui/`):** Next.js 12 (pages router, SSR), React 17, TypeScript, Ant Design 4, Apollo Client (GraphQL), Redux + next-redux-wrapper, i18next + react-i18next, styled-components. Roteamento por páginas Next.js. Estilização via CSS modules + styled-components tokens (`src/design/tokens.ts`). Idioma: pt-BR (locales em `ui/locales/pt_BR/*`), fallback en.

**API (`api/`):** NestJS, TypeORM, Apollo Server (GraphQL), Passport JWT, Postgres (docker) com suporte a sqlite/mariada. Entidades: User, Form, Submission, SubmissionField, Visitor. Roles: `user`, `admin`, `superuser` (`api/src/config/roles.ts`). Guard `RolesGuard` protege mutações (ex. `createForm` @Roles('admin')), mas consultas de listagem/submissões não têm validação de papel.

## FASE 0 — bugs reproduzidos e causa raiz

1. **Crash em `/admin/forms/:id/submissions` ("Application error: a client-side exception has occurred").**
   - Reproduzido via navegador real (Chrome headless + CDP) contra a API local (sqlite) com 1 resposta salva.
   - Causa raiz confirmada: **erro de hidratação (hydration mismatch) do Next.js**. O `withAuth` renderiza no servidor `<LoadingPage message={t('loadingCredentials')} />` em inglês (o i18next não consegue ler `localStorage`/`navigator` no SSR, cai no `fallbackLng: 'en'` → "Loading Credentials"), enquanto o cliente hidrata em pt-BR ("Carregando credenciais"). Textos diferentes entre servidor e cliente disparam o erro de hidratação do Next.js → overlay "Application error".
   - Fatores agravantes (defesa em profundidade): `entries` iniciado como `undefined` (tabela recebe `dataSource={undefined}`); `AbstractType.displayValue` faz `JSON.parse('')` que lança para valores de resposta vazios.

2. **Sem error boundary.** Qualquer exceção não tratada derruba a árvore sem tela amigável.

3. **Chave i18n vazia:** `ROLE.USER` não tem tradução em `locales/*/admin.json` (só existem `role.admin` e `role.superuser`). Pode vazar a chave crua na UI.

4. **Permissões:** `ROLE.USER` vê o menu "Administração > Usuários" e a métrica "Usuários na plataforma"; não há ocultação de UI, proteção de rota (redirect/403) nem validação no backend para listagem de usuários/submissões.

## Plano por fase

- Fase 1: corrigir hidratação (submissions), error boundary global/por rota (tema escuro), mapeamento role→label com fallback, permissões por papel (UI + API + testes).
- Fase 2: tokens centralizados (primário = roxo), contraste WCAG AA, foco/teclado, aria-labels, foco preso em modais, `prefers-reduced-motion`, botão destrutivo vermelho com confirmação.
- Fase 3: revisão tradução pt-BR (formulário não "conversa", termos).
- Fase 4: dashboard por papel, lista de formulários, estado vazio, sidebar rodapé, header.
- Fase 5: criar formulário (templates reais, validação inline).
- Fase 6: modal tipos de pergunta (tema escuro, categorias, busca).
- Fase 7: editor (obrigatório, validação, arrastar-soltar, autosave, preview sticky).
- Fase 8: página de respostas (tabela, drawer, CSV UTF-8+BOM, skeleton, empty, erro).
- Fase 9: toasts, 404/403, responsividade mobile, performance.

## Critérios de aceite

Lint, type-check, testes e build passando; nenhum texto ilegível (AA); nenhuma chave i18n crua visível; usuário comum sem acesso a Administração (UI + API); `/submissions` sem erro com dados reais e vazios.
