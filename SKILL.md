# SkillHub — Arquitetura do Sistema & Análise DDD-Lite

> **Documento de Referência Arquitetural** — Revisão estrutural sem alteração de código-fonte.  
> **Raiz Real da Aplicação Next.js:** `/` (`c:\Users\nicolisilva\SkillHub`)  
> **Stack:** Next.js 14 (App Router) • React 18 • TypeScript (strict) • Tailwind CSS • Leaflet / React-Leaflet • QRCode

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

### 2.1 Raiz Real vs. Subpasta Aninhada
- **Raiz Real do App Next.js:** A raiz do repositório (`package.json`, `next.config.mjs`, `tsconfig.json`, `tailwind.config.js`, `.git` -> `nicollig9/SkillHub.git`, `src/`, `public/`).
- **Subpasta Aninhada (`SkillHub/`):** Contém uma cópia espelhada completa do repositório (incluindo `.git`, `package.json`, `src/` e o antigo `SkillHub/SKILL.md`). Essa duplicação exige sincronização manual e gera risco de divergência entre arquivos.
- **Arquivos/Pastas Legados ou Não Integrados na Raiz:** `app.js`, `index.html`, `styles.css` (protótipo estático anterior), `prisma/schema.prisma`, `api/auth` e `scripts/` (vazio). Atualmente o frontend em `src/` opera 100% client-side com `localStorage` e catálogos estáticos, sem consumir Prisma ou APIs de banco.

### 2.2 Inventário da Camada `src/`
- **`src/app/` (Rotas App Router):**
  - `/` (`page.tsx`): Ponto de entrada híbrido (renderiza telas por estado `currentView` como SPA).
  - Autenticação: `/login`, `/cadastro`.
  - Painéis: `/dashboard` (redirect), `/dashboard/candidato`, `/dashboard/empresa`.
  - Aprendizagem: `/cursos`, `/cursos/[id]`, `/trilhas`, `/minhas-trilhas`.
  - Empregabilidade & Ferramentas: `/vagas`, `/holerite`, `/salario` (redirect para `/holerite`), `/curriculo`, `/perfil`, `/sobre`.
  - Validação Pública: `/validar`, `/validar/[codigo]`.
  - API Route: `/api/course-image`.
- **`src/components/` (Apresentação e Fluxos):**
  - Navegação e Guias: `Header.tsx`, `Sidebar.tsx`, `Footer.tsx`, `SiteFooter.tsx`, `ToastContainer.tsx`, `DemoPageGuide.tsx`, `DemoFeatureGuide.tsx`.
  - Fluxo do Aluno: `StudentDashboard.tsx`, `CoursesView.tsx`, `CourseViewer.tsx` (`CourseView.tsx` é re-export) + `course/CourseHeroHeader.tsx` + `course/CourseModulesOverview.tsx` + `course/CourseVideoPlayers.tsx` + `course/CourseQuizSection.tsx`, `MyCoursesView.tsx`, `MyEvaluationsView.tsx`, `TracksView.tsx`, `BadgeWallet.tsx`, `PremiumCertificateModal.tsx`, `HoleriteSimulator.tsx`, `OrcamentoMindMap.tsx`.
  - Vagas e Mapas: `CuritibaProximityMap.tsx`, `map/JobsInteractiveView.tsx`, `map/LeafletJobsMap.tsx`, `JobDetailsModal.tsx`, `JobApplicationModal.tsx`.
  - Empresa/RH & Auth: `RecruiterDashboard.tsx` + `recruiter/RecruiterPublishVacancyTab.tsx` + `recruiter/RecruiterActiveSearchTab.tsx` + `recruiter/RecruiterKanbanTab.tsx` + `recruiter/RecruiterEmployerBrandTab.tsx` + `recruiter/RecruiterModals.tsx`, `DashboardRoute.tsx`, `LoginPage.tsx`, `LandingPage.tsx`.
- **`src/context/AppContext.tsx`:** Estado global (`AppProvider` / `useApp`) atuando como camada fina sobre os casos de uso.
- **`src/data/`:** `coursesData.ts` (catálogo de 33 cursos, 8 trilhas e `resolveCourseAlias`), `jobsData.ts`, `mockData.ts`, `recruiterMockData.ts` (presets de empresas e candidatos da Busca Ativa).
- **`src/types/index.ts`:** Contratos e interfaces centrais do domínio.
- **`src/domain/courseProgress.ts`:** Regras puras de cálculo de progresso de seções, módulos, cursos (com base no total real de módulos), trilhas e listagem de cursos concluídos.
- **`src/domain/courseQuiz.ts`:** Correção pura da avaliação oficial do curso (`gradeCourseQuiz`) e formatação de cronômetro (`formatStudyTime`).
- **`src/domain/courseVideoConfig.ts`:** Resolução canônica de curso, flags temáticas, links/IDs de vídeo do YouTube e duração do temporizador (`resolveCourseAndVideoConfig`).
- **`src/domain/payrollCalculator.ts`:** Regras puras trabalhistas e fiscais 2026 (INSS progressivo, IRPF, Vale-Transporte, FGTS, adicionais e impacto anual) consumidas pelo `HoleriteSimulator.tsx`.
- **`src/domain/recruitmentMatching.ts`:** Regras puras de match de badges, filtros de vagas/candidatos (Busca Ativa e Kanban), guardrails anti-fraude/anti-assédio e validação de CNPJ.
- **`src/application/demoSeed.ts`:** Construção do estado modelo do Modo Demonstração (`buildDemoSessionData`) para Candidato (*Lucas Andrade*) e Empresa (*Renault do Brasil*).
- **`src/application/courseActions.ts`:** Casos de uso de avaliação de quiz (`evaluateCourseQuizUseCase`, corte 70%) e conclusão integral de curso (`claimCourseCompletionUseCase`).
- **`src/application/recruitmentActions.ts`:** Casos de uso de candidatura com protocolo LGPD (`createJobApplicationUseCase`) e publicação de vaga com varredura anti-fraude (`publishVacancyUseCase`).
- **`src/application/authUseCases.ts`:** Casos de uso de criação de sessão/cadastro de candidato e empresa (`buildNewCandidateSession`, `buildCandidateRegistration`, `buildCompanyRegistration`).
- **`src/application/navigationSync.ts`:** Sincronizador de rota (`resolveViewFromPathname`) que alinha `pathname` do App Router ao `currentView` global.
- **`src/application/recruiterExport.ts`:** Geração pura de CSV e nome de arquivo para exportação do funil Kanban do recrutador.
- **`src/infrastructure/storage.ts`:** Persistência centralizada em `localStorage` (`STORAGE_KEYS`, `skillhub_sections_*`, `skillhub_timer_*`, sessão, tema e dados de usuário) com guarda SSR (`typeof window !== 'undefined'`) e `try/catch`.
- **`src/infrastructure/userStorage.ts`:** Repositório de contas e progresso salvo (`loadUserRecord`, `saveUserRecord`, `recordAccountInStorage`, `getKnownAccountsFromStorage`, `resolveLoginEmailOrUsername`).
- **`src/utils/certificateUtils.ts`:** Geração determinística de código `SH-2026-[HASH]`, validação de certificados, URL do LinkedIn e geração de QR Code.

---

## 3. Análise sob a Ótica de DDD-Lite

Em uma arquitetura **DDD-Lite**, o código organiza-se em quatro camadas leves com fronteiras claras:

| Camada DDD-Lite | Responsabilidade Ideal | Situação Atual no SkillHub |
| :--- | :--- | :--- |
| **Domínio (`domain/`)** | Entidades, regras puras, invariantes (nota de corte, cálculo de progresso, match de vagas, holerite, hash de certificado), sem React ou browser APIs. | **Consolidando:** Tipos em `src/types/index.ts`; regras puras extraídas para `src/domain/courseProgress.ts`, `src/domain/payrollCalculator.ts`, `src/domain/recruitmentMatching.ts`, além de `src/utils/certificateUtils.ts`. |
| **Aplicação (`application/`)** | Casos de uso / orquestração (concluir seção/módulo, submeter quiz, candidatar-se, publicar vaga, modo demonstração). | **Estruturada:** Casos de uso isolados em `demoSeed.ts`, `courseActions.ts`, `recruitmentActions.ts`, `authUseCases.ts` e `navigationSync.ts`. `AppContext.tsx` atua agora como camada fina de estado React + `useApp()`. |
| **Infraestrutura (`infrastructure/`)** | Persistência (`localStorage`, futuros adapters Prisma/HTTP), geração de imagens/QR Code, leitura de catálogos. | **Melhorada:** `src/infrastructure/storage.ts` centraliza chaves e acesso seguro ao `localStorage`. `src/app/layout.tsx` foi limpo de escritas em disco (`fs`) para compatibilidade serverless na Vercel. |
| **Apresentação (`app/` & `components/`)** | Rotas Next.js, componentes visuais, formulários e consumo de casos de uso. | **Modularizada:** `HoleriteSimulator.tsx`, `CourseViewer.tsx` (com `CourseVideoPlayers.tsx` e `CourseQuizSection.tsx`), `RecruiterDashboard.tsx` (fatiado em 4 abas + `RecruiterModals.tsx`), `TracksView.tsx` e `perfil/page.tsx` delegam regras puras para `src/domain/` e `src/application/`. |

---

## 4. Principais Fluxos do Sistema

1. **Autenticação & Modo Demonstração (`LoginPage.tsx` -> `AppContext.tsx`):**
   - Suporta login/cadastro local (indexado em `localStorage`) e Modo Demonstração pré-populado para Candidato (*Lucas Andrade*, 4 cursos concluídos + 1 em andamento) e Empresa (*Renault do Brasil*).
   - `DemoPageGuide.tsx` (acoplado ao `Header.tsx`) exibe roteiro contextual por rota quando `isDemoMode` está ativo.
2. **Cursos, Módulos e Progresso (`CoursesView.tsx` -> `CourseViewer.tsx` -> `AppContext.tsx`):**
   - `CourseViewer.tsx` gerencia leitura por seções (`skillhub_sections_*`), timer mínimo (`skillhub_timer_*`) e envio do Quiz.
   - `submitCourseQuiz` (corte $\ge 70\%$) e `completeCourseAndClaimBadge` gravam `completedModules`, `quizResults` e `badgesEarned`, recalculando `cursosInscritos`, `horasEstudadas` e `progressoGeral`.
3. **Certificação, QR Code & Validação (`PremiumCertificateModal.tsx` -> `certificateUtils.ts` -> `/validar/[codigo]`):**
   - Gera código determinístico `SH-2026-[2 hex índice][6 hex FNV-1a]` a partir de `courseId` e `studentName`.
   - Emite QR Code apontando para `/validar/[codigo]`, onde `validateCertificateCode` decodifica o índice do curso e exibe selo, ementa e competências.
4. **Trilhas, Vagas e Passaporte (`/trilhas`, `/vagas`, `/perfil`):**
   - `TracksView.tsx` calcula progresso das 8 trilhas.
   - `JobsInteractiveView.tsx` cruza vagas de `mockData.ts`/`jobsData.ts` com localização e badges, emitindo protocolo LGPD via `applyToJob`.
   - `perfil/page.tsx` consolida certificados, horas, skills, trilhas e resumo profissional para LinkedIn/CV.

---

## 5. Melhorias Aplicadas & Pendências para Próximas Etapas

### 5.1 Resolvido nas Etapas Recentes (Vercel + DDD-Lite)
- **Remoção de I/O em disco no `src/app/layout.tsx`:** Removidas chamadas síncronas de `fs.copyFileSync` e `fs.writeFileSync` em runtime do App Router para compatibilidade serverless na Vercel.
- **Domínio de Progresso (`src/domain/courseProgress.ts`):** Centralizadas as funções `isCourseCompleted`, `calculateCourseProgress`, `calculateModuleSectionProgress`, `calculateTrackProgress` e `getCompletedCourses`.
- **Domínio de Holerite (`src/domain/payrollCalculator.ts`):** Extraídos cálculos de INSS, IRPF, VT, FGTS, adicionais e resumo anual de `HoleriteSimulator.tsx`.
- **Domínio de Recrutamento & Guardrails (`src/domain/recruitmentMatching.ts`):** Extraídos match de badges, filtros de vagas/candidatos/Kanban, varredura anti-fraude, filtro anti-assédio e validação de CNPJ de `RecruiterDashboard.tsx` e `AppContext.tsx`.
- **Aplicação — Modo Demonstração (`src/application/demoSeed.ts`):** Extraída a montagem de sessão modelo (`buildDemoSessionData`) do `AppContext.tsx`.
- **Persistência Centralizada (`src/infrastructure/storage.ts`):** Unificadas as chaves de `localStorage` (`STORAGE_KEYS`, `skillhub_sections_*`, `skillhub_timer_*`, sessão e tema) com guarda `typeof window !== 'undefined'` e `try/catch`.

- **Orquestração & Repositório (`src/application/*` e `src/infrastructure/userStorage.ts`):** Extraídos de `AppContext.tsx` os casos de uso de avaliação/certificação (`courseActions.ts`), candidaturas/vagas (`recruitmentActions.ts`), cadastro/onboarding (`authUseCases.ts`) e repositório de usuários (`userStorage.ts`), reduzindo o `AppContext.tsx` para camada de estado React.
- **Sincronização de Navegação Híbrida (`src/application/navigationSync.ts` + `Header.tsx`):** Adicionado `resolveViewFromPathname(pathname)` para alinhar automaticamente `currentView` quando o usuário navega entre rotas App Router (`/cursos`, `/trilhas`, `/vagas`, `/holerite`, `/perfil`, etc.).
- **Fatiamento & Limpeza Segura:** `CourseViewer.tsx` foi reduzido para ~800 linhas ao extrair a resolução de curso/vídeos para `src/domain/courseVideoConfig.ts`, o cabeçalho/progresso para `src/components/course/CourseHeroHeader.tsx`, a visão modular para `src/components/course/CourseModulesOverview.tsx`, os players para `src/components/course/CourseVideoPlayers.tsx`, o Quiz para `src/components/course/CourseQuizSection.tsx` e a correção para `src/domain/courseQuiz.ts`. Em `RecruiterDashboard.tsx` (reduzido de ~2.770 para ~854 linhas), extraídos tipos/presets para `src/data/recruiterMockData.ts`, CSV para `src/application/recruiterExport.ts`, montagem de convite/triagem Kanban para `src/domain/recruitmentMatching.ts`, os 4 modais para `src/components/recruiter/RecruiterModals.tsx` e todas as 4 abas (`RecruiterPublishVacancyTab.tsx`, `RecruiterActiveSearchTab.tsx`, `RecruiterKanbanTab.tsx` e `RecruiterEmployerBrandTab.tsx`). Removidos 4 arquivos comprovadamente sem referências (`CourseCatalog.tsx`, `JobsPage.tsx`, `GuardrailsAndDERSecurity.tsx` e `src/data/courses.ts`).

### 5.2 Checklist & Guia Objetivo de Deploy na Vercel
1. **Branch e Raiz do Projeto:**
   - Repositório oficial na branch `projeto` (ou `main` via PR), com **Root Directory** apontando para a raiz `/` (`c:\Users\nicolisilva\SkillHub`).
   - A subpasta espelho `SkillHub/` e o `.env` estão isolados no `.gitignore` e não devem ser versionados.
2. **Build & Verificações Locais antes do Push:**
   - `npx tsc --noEmit` (deve retornar 0 erros).
   - `npm run build` (deve gerar todas as 20 rotas sem erros e sem I/O em disco).
3. **Configuração na Vercel:**
   - **Framework Preset:** Next.js.
   - **Build Command:** `npm run build` | **Install Command:** `npm install`.
   - **Variáveis de Ambiente:** O frontend atual opera 100% client-side (`localStorage` + catálogos estáticos). Caso o Prisma/PostgreSQL (`prisma/schema.prisma`) venha a ser ativado no futuro, cadastrar `DATABASE_URL` e chaves de autenticação diretamente no painel *Environment Variables* da Vercel.
4. **Melhorias Futuras (Pós-Deploy):**
   - Eliminar gradualmente a alternância por `currentView` em `src/app/page.tsx` em favor exclusivo das rotas App Router.
   - Avaliar consolidação de `Footer.tsx`/`SiteFooter.tsx` e `DemoFeatureGuide.tsx`/`DemoPageGuide.tsx` (atualmente ambos em uso).
   - Mover o catálogo pesado `src/data/coursesData.ts` (~488 KB) para Server Components / JSON sob demanda para reduzir o First Load JS client-side.
   - Remover localmente a cópia espelho `SkillHub/` após confirmar que nenhum script externo depende dela.

---

## 6. Diretriz Recomendada para Evolução Futura (DDD-Lite)

Quando houver decisão de refatorar, recomenda-se organizar `src/` incrementalmente em:
- `src/domain/`: Regras puras (progresso de curso/trilha, aprovação de quiz, cálculo de holerite, validação de vagas/guardrails, código de certificado).
- `src/application/`: Casos de uso e serviços de aplicação desacoplados do React.
- `src/infrastructure/`: Repositórios (`localStorage` adapters / API / Prisma) e serviços externos (QR Code).
- `src/presentation/` (ou `app/` + `components/`): Componentes enxutos focados apenas em renderização e interação.
