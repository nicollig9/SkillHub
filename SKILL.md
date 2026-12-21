# SkillHub — Arquitetura do Sistema & Auditoria DDD-Lite

> **Documento de Referência Arquitetural** — Revisão e diagnóstico completo sem alterações de código nesta etapa.  
> **Raiz Real da Aplicação Next.js:** `/` (`c:\Users\nicolisilva\SkillHub`, branch `projeto`)  
> **Stack:** Next.js 14.2 (App Router) • React 18 • TypeScript (strict) • Tailwind CSS • Leaflet / React-Leaflet • QRCode

---

## 1. Visão Geral do Sistema

O **SkillHub** é uma plataforma HR Tech voltada à empregabilidade jovem na **Região Metropolitana de Curitiba (RMC)** (Jovem Aprendiz — Lei 10.097/00, Estágio — Lei 11.788/08 e Primeiro Emprego). Reúne:

- **Capacitação Modular:** Catálogo com 33 cursos práticos em 3 níveis e 8 trilhas estruturadas.
- **Avaliação & Certificação:** Quizzes com nota de corte (Guardrail de 70%), badges oficiais e certificados Frente & Verso com código determinístico `SH-2026-[HASH]` e QR Code.
- **Validação Pública & Portfólio:** Consulta pública de autenticidade (`/validar` e `/validar/[codigo]`) e Passaporte de Competências (`/perfil`).
- **Empregabilidade Regional:** Mapa de proximidade (Leaflet/OpenStreetMap), match de vagas por competências/bairro, candidatura com protocolo LGPD e painel de RH (`/dashboard/empresa`).
- **Ferramentas Complementares:** Simulador de Holerite (`/holerite`), Gerador de Currículo ATS (`/curriculo`) e Modo Demonstração guiado.

---

## 2. Mapa Real do Projeto e Estrutura de Pastas

### 2.1 Raiz Real vs. Legados / Espelho
- **Raiz Real do App Next.js:** `c:\Users\nicolisilva\SkillHub` (`package.json`, `next.config.mjs`, `tsconfig.json`, `tailwind.config.js`, `src/`, `public/`).
- **Subpasta Espelho (`SkillHub/`):** Cópia local aninhada ignorada pelo Git via `.gitignore` (não afeta `origin/projeto` nem o build da Vercel).
- **Arquivos/Pastas Legados ou Inativos na Raiz:** `app.js`, `index.html`, `styles.css` (protótipo estático antigo), `prisma/schema.prisma`, `api/auth` e `scripts/` (vazio). O app atual opera 100% client-side com `localStorage` + catálogos estáticos, sem banco ativo.

### 2.2 Inventário da Camada `src/`
- **`src/app/` (Rotas App Router):**
  - `/` (`page.tsx`): Entrada híbrida (renderiza visões via `currentView` como SPA).
  - Auth: `/login`, `/cadastro`.
  - Painéis: `/dashboard` (redirect), `/dashboard/candidato`, `/dashboard/empresa`.
  - Aprendizagem: `/cursos`, `/cursos/[id]`, `/trilhas`, `/minhas-trilhas` (redirect para `/trilhas`).
  - Empregabilidade & Ferramentas: `/vagas`, `/holerite`, `/salario` (redirect), `/curriculo` (formulário de alto contraste e prévia A4), `/perfil`, `/sobre`.
  - Validação Pública: `/validar`, `/validar/[codigo]`.
  - API Route: `/api/course-image`.
- **`src/domain/` (Regras Puras de Domínio):**
  - `badgeEligibility.ts` (critérios explícitos de desbloqueio e elegibilidade dos selos oficiais: conclusão dos cursos vinculados + nota >= 70%), `certificate.ts`, `courseProgress.ts`, `courseQuiz.ts` (correção de quiz, formatação de tempo e regra `canUnlockCourseQuiz` sem atalho de pular tempo), `courseVideoConfig.ts`, `jobMapMatching.ts`, `passportProfile.ts`, `payrollCalculator.ts`, `profileAvatar.ts` (validação de formato/tamanho e geração de iniciais do avatar), `recruitmentMatching.ts`, `trackJourney.ts` (jornada passo a passo, foco prático, entregável/critério de evolução, selos e conexão com vagas da RMC).
- **`src/application/` (Casos de Uso / Orquestração):**
  - `authUseCases.ts`, `courseActions.ts`, `courseCatalogAdapter.ts`, `demoSeed.ts`, `navigationSync.ts`, `recruiterExport.ts`, `recruitmentActions.ts`, `trackCatalogAdapter.ts`.
- **`src/infrastructure/` (Persistência e Adaptadores):**
  - `avatarImageProcessor.ts` (redimensionamento/compressão de avatar via Canvas), `qrCode.ts`, `storage.ts`, `userStorage.ts`.
- **`src/utils/`:**
  - `certificateUtils.ts` (fachada de compatibilidade que delega regras puras para `src/domain/certificate.ts` e geração de QR Code para `src/infrastructure/qrCode.ts`).
- **`src/context/AppContext.tsx`:** Estado global (`AppProvider` / `useApp`) atuando como fachada reativa sobre `src/application/` e `src/infrastructure/`.
- **`src/data/`:** `coursesData.ts` (~8.005 linhas), `courseAliases.ts` (aliases leves sem catálogo), `catalogMeta.ts` (contagens leves para `/login`), `jobsData.ts`, `mockData.ts`, `recruiterMockData.ts`.
- **`src/types/index.ts`:** Contratos e interfaces centrais do domínio (incluindo `CourseVideoItem` compartilhado entre `Course`, `TrackStep` e `TrackJourneyStep`).
- **`src/components/`:**
  - Navegação e Guias: `Header.tsx` (menu do perfil enxuto com `Sobre o SkillHub`, `Reiniciar Demonstração` e `Sair da Conta`), `header/HeaderDemoBanner.tsx`, `header/HeaderCommandPalette.tsx`, `header/HeaderSupportModal.tsx`, `Sidebar.tsx`, `Footer.tsx` (unificado com variante `editorial`), `SiteFooter.tsx` (wrapper compatível), `ToastContainer.tsx`, `DemoGuide.tsx`, `demo/demoGuideContent.tsx`, `DemoPageGuide.tsx` e `DemoFeatureGuide.tsx` (wrappers compatíveis).
  - Fluxo do Aluno: `StudentDashboard.tsx`, `CoursesView.tsx`, `CourseViewer.tsx` (845 linhas; `CourseView.tsx` é re-export), `course/CourseHeroHeader.tsx`, `course/CourseModulesOverview.tsx`, `course/CourseVideoPlayers.tsx`, `course/CourseQuizSection.tsx`, `MyCoursesView.tsx`, `MyEvaluationsView.tsx`, `TracksView.tsx` (filtros enxutos por busca, status e nível), `tracks/TrackJourneyTimeline.tsx`, `BadgeWallet.tsx` (carteira LGPD e galeria com desbloqueio condicionado a `badgeEligibility.ts`), `profile/ProfileAvatar.tsx`, `profile/AvatarUploadControl.tsx`, `PremiumCertificateModal.tsx` (Frente & Verso em fluxo limpo sem confetes nem alturas fixas), `HoleriteSimulator.tsx`, `OrcamentoMindMap.tsx`.
  - Vagas e Mapas: `CuritibaProximityMap.tsx`, `map/JobsInteractiveView.tsx`, `map/LeafletJobsMap.tsx`, `JobDetailsModal.tsx` (~324 linhas), `jobs/jobDetailsHelpers.ts`, `jobs/JobDetailsSections.tsx`, `JobApplicationModal.tsx`.
  - Empresa/RH & Auth: `RecruiterDashboard.tsx` (854 linhas), `recruiter/RecruiterPublishVacancyTab.tsx`, `recruiter/RecruiterActiveSearchTab.tsx`, `recruiter/RecruiterKanbanTab.tsx`, `recruiter/RecruiterEmployerBrandTab.tsx`, `recruiter/RecruiterModals.tsx`, `DashboardRoute.tsx`, `LoginPage.tsx`, `LandingPage.tsx`.

---

## 3. Regras de Fronteira DDD-Lite & Compatibilidade com Vercel

### 3.1 Regras de Fronteira DDD-Lite
1. **Domínio (`src/domain/`):** Funções puras e invariantes de negócio sem dependência de React, JSX, `window`/`localStorage` ou fontes concretas (`src/data/`).
2. **Aplicação (`src/application/`):** Orquestração de casos de uso, preparação de payloads/estados e coordenação entre domínio e interfaces de persistência.
3. **Infraestrutura (`src/infrastructure/`):** Acesso isolado ao `localStorage` (com guarda SSR e `try/catch`), geração de QR Code e futuros adaptadores de API/banco.
4. **Apresentação (`src/app/`, `src/components/`, `src/context/`):** Rotas, componentes visuais e estado React fino (`AppContext.tsx`) consumindo casos de uso e funções de domínio.

### 3.2 Regras de Compatibilidade com Vercel (Runtime Serverless)
1. **Zero I/O em disco e caminhos locais:** Proibido usar `fs` (`copyFileSync`, `writeFileSync`, `readFileSync` dinâmico) ou caminhos absolutos locais (`C:/Users/...`) em rotas/API Routes; assets estáticos devem ser servidos diretamente de `public/`.
2. **Navegação que preserve estado:** Usar sempre `useRouter().push()` / `<Link>` do Next.js em vez de `window.location.href`, evitando *full page reloads* que apagam o estado em memória (crítico no Modo Demonstração).

---

## 4. Achados da Auditoria Arquitetural (Problemas & Riscos)

### 4.1 Compatibilidade com Vercel / Runtime Serverless
1. **[CONCLUÍDO na Fase 1] `src/app/api/course-image/route.ts`:**
   - Removidos `fs.copyFileSync` e caminhos absolutos locais; a rota agora redireciona diretamente para os assets estáticos em `public/` (`/mapa-mental-equilibrio.png` e `/mapa-mental-orcamento.png`).
2. **[CONCLUÍDO na Fase 1] `CourseViewer.tsx` — Navegação client-side:**
   - Substituído `window.location.href` por `useRouter().push(...)` + `usePathname()`, preservando o estado em memória (incluindo Modo Demonstração). *(Em `perfil/page.tsx` e `curriculo/page.tsx`, `window.location.href` é usado apenas para copiar o link para a área de transferência, sem navegação).*
3. **[MÉDIA] Persistência exclusivamente client-side (`localStorage`):**
   - `prisma/schema.prisma`, `api/auth` e `@prisma/client` estão presentes no repositório, mas desconectados do app. Dados do usuário não persistem entre dispositivos.

### 4.2 Separação de Camadas DDD-Lite
4. **[CONCLUÍDO na Fase 2] `src/domain/courseProgress.ts` e `src/domain/courseVideoConfig.ts` — Desacoplamento de `src/data/`:**
   - Removidas importações diretas de `@/data/coursesData`; funções recebem `CourseCatalogRef` / `CourseVideoCatalogInput` por parâmetro (adaptador `src/application/courseCatalogAdapter.ts`).
5. **[CONCLUÍDO na Fase 2] `src/application/` — Isolamento de `src/infrastructure/` e `src/data/`:**
   - `authUseCases.ts`, `demoSeed.ts`, `courseActions.ts` e `recruiterExport.ts` desacoplados via injeção de defaults/catálogo e contratos locais, sem importações diretas de `@/infrastructure/userStorage` ou `@/data/mockData`/`@/data/recruiterMockData`.
6. **[CONCLUÍDO na Fase 2] `src/utils/certificateUtils.ts` — Separação Domínio vs Infraestrutura:**
   - Lógica pura movida para `src/domain/certificate.ts` e geração de QR Code para `src/infrastructure/qrCode.ts`, mantendo `certificateUtils.ts` como fachada compatível.
7. **[CONCLUÍDO na Fase 2 e Fase 3] Lógica de domínio/apresentação e fatiamento de UI:**
   - Fase 2: extraídas regras puras de `src/app/perfil/page.tsx` para `src/domain/passportProfile.ts` e de `src/components/map/JobsInteractiveView.tsx` para `src/domain/jobMapMatching.ts`.
   - Fase 3: `Header.tsx` fatiado em `header/HeaderDemoBanner.tsx`, `header/HeaderCommandPalette.tsx` e `header/HeaderSupportModal.tsx`; `JobDetailsModal.tsx` fatiado em `jobs/jobDetailsHelpers.ts` e `jobs/JobDetailsSections.tsx`.
8. **[CONCLUÍDO na Fase 3] Sobreposições e Navegação Híbrida:**
   - `Footer.tsx` e `SiteFooter.tsx` consolidados em `Footer.tsx` (`variant="floating" | "editorial"`) com wrapper compatível em `SiteFooter.tsx`.
   - `DemoFeatureGuide.tsx` e `DemoPageGuide.tsx` unificados em `DemoGuide.tsx` + `demo/demoGuideContent.tsx` (com todos os hooks antes de retornos condicionais).
   - `src/app/page.tsx` otimizado com `next/dynamic` (`ssr: false`) para todas as views autenticadas e remoção de import não utilizado (`LandingPage`).
   - *(Legados inativos na raiz `app.js`, `index.html`, `styles.css` mantidos sem impacto no build Next.js).*

### 4.3 Consistência de Tipos e Bundle/Build
9. **[CONCLUÍDO na Fase 2] Remoção dos 11 `as any` em 8 arquivos de apresentação:**
   - Substituídos por tipos estritos/unions (`JobApplicationModal.tsx`, `CoursesView.tsx`, `HoleriteSimulator.tsx`, `JobDetailsModal.tsx`, `JobsInteractiveView.tsx`, `RecruiterPublishVacancyTab.tsx`, `RecruiterDashboard.tsx`, `TracksView.tsx`), resultando em 0 ocorrências de `as any` em `src/`.
10. **[CONCLUÍDO na Fase 3] Otimização de bundle de `src/data/coursesData.ts`:**
    - Extraídos `src/data/courseAliases.ts` (usado por `src/infrastructure/storage.ts`) e `src/data/catalogMeta.ts` (usado por `LoginPage.tsx`), além de carregamento dinâmico do `HeaderCommandPalette` e das views autenticadas de `src/app/page.tsx`.

---

## 5. Plano de Refatoração em Fases

1. **Fase 1 — Blindagem Vercel & Navegação [CONCLUÍDA]:**
   - `src/app/api/course-image/route.ts` blindado sem `fs`/caminhos locais (redirecionamento seguro para `public/`).
   - Navegação interna em `CourseViewer.tsx` migrada de `window.location.href` para `useRouter().push(...)`, preservando o estado em memória no Modo Demonstração.
2. **Fase 2 — Pureza DDD-Lite & Remoção de `as any` [CONCLUÍDA]:**
   - `src/domain/` desacoplado de `@/data/` via `CourseCatalogRef` / `CourseVideoCatalogInput` (`src/application/courseCatalogAdapter.ts`), e lógica pura de `certificateUtils.ts` movida para `src/domain/certificate.ts` + `src/infrastructure/qrCode.ts`.
   - Regras de `perfil/page.tsx` e `JobsInteractiveView.tsx` extraídas para `src/domain/passportProfile.ts` e `src/domain/jobMapMatching.ts`; `src/application/` isolada de `src/infrastructure/` e `@/data/mockData` / `@/data/recruiterMockData`.
   - Eliminados todos os 11 casts `as any` com tipos literais/unions de `src/types/index.ts`.
3. **Fase 3 — Consolidação de UI, Rotas & Bundle [CONCLUÍDA]:**
   - Consolidados `Footer.tsx` + `SiteFooter.tsx` e unificados `DemoFeatureGuide.tsx` + `DemoPageGuide.tsx` em `DemoGuide.tsx` (`demo/demoGuideContent.tsx`) seguindo a regra dos hooks.
   - Fatiados `Header.tsx` (`HeaderDemoBanner`, `HeaderCommandPalette`, `HeaderSupportModal`) e `JobDetailsModal.tsx` (`jobDetailsHelpers.ts`, `JobDetailsSections.tsx`).
   - Otimizado `src/app/page.tsx` com `next/dynamic` (`ssr: false`) por view autenticada e extraídos `src/data/courseAliases.ts` + `src/data/catalogMeta.ts` para desacoplar `storage.ts` e `LoginPage.tsx` do catálogo completo `coursesData.ts`.

---

## 6. Estabilidade, Higiene e Checklist Vercel (`feat/profissionalizacao-skillhub`)

- **Estabilidade de chunks em `Header.tsx`:** `HeaderCommandPalette` e `HeaderSupportModal` importados estaticamente em `src/components/Header.tsx` (sem `next/dynamic` lazy), prevenindo `ChunkLoadError` em dev/rebuilds para modais leves do cabeçalho global.
- **Reset consistente de estado e `localStorage`:** `clearAllCourseProgressStorage()` em `src/infrastructure/storage.ts` limpa todas as chaves `skillhub_timer_*` e `skillhub_sections_*` durante `resetSimulator()` em `src/context/AppContext.tsx`, mantendo o alinhamento entre KPIs do Dashboard, lista de cursos em andamento e estado do utilizador ativo.
- **Regras fora da UI e rotas públicas:** Desbloqueio de selos/certificados (`src/domain/badgeEligibility.ts`) e aprovação mínima de 70% no quiz (`src/application/courseActions.ts`) permanecem validados nas camadas de domínio/aplicação; `src/app/api/course-image/route.ts` opera sem `fs` e sem segredos/mocks expostos via `process.env`.
- **Higiene do repositório:** Sem marcadores de conflito de merge (`<<<<<<<`, `=======`, `>>>>>>>`) em `src/`; ficheiros legados inativos na raiz (`app.js`, `index.html`, `styles.css`) não interferem no App Router e permanecem sinalizados para eventual remoção futura.
