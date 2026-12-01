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
  - Fluxo do Aluno: `StudentDashboard.tsx`, `CoursesView.tsx`, `CourseViewer.tsx` (`CourseView.tsx` é re-export), `MyCoursesView.tsx`, `MyEvaluationsView.tsx`, `TracksView.tsx`, `BadgeWallet.tsx`, `PremiumCertificateModal.tsx`, `HoleriteSimulator.tsx`, `OrcamentoMindMap.tsx`.
  - Vagas e Mapas: `CuritibaProximityMap.tsx`, `map/JobsInteractiveView.tsx`, `map/LeafletJobsMap.tsx`, `JobDetailsModal.tsx`, `JobApplicationModal.tsx`.
  - Empresa/RH & Auth: `RecruiterDashboard.tsx`, `DashboardRoute.tsx`, `LoginPage.tsx`, `LandingPage.tsx`.
  - Legados/Não referenciados: `CourseCatalog.tsx`, `JobsPage.tsx`, `GuardrailsAndDERSecurity.tsx`.
- **`src/context/AppContext.tsx`:** Estado global único (`AppProvider` / `useApp`).
- **`src/data/`:** `coursesData.ts` (catálogo de 33 cursos, 8 trilhas e `resolveCourseAlias`), `courses.ts` (re-export), `jobsData.ts`, `mockData.ts`.
- **`src/types/index.ts`:** Contratos e interfaces centrais do domínio.
- **`src/domain/courseProgress.ts`:** Regras puras de cálculo de progresso de seções, módulos, cursos (com base no total real de módulos), trilhas e listagem de cursos concluídos.
- **`src/infrastructure/storage.ts`:** Persistência centralizada em `localStorage` (`STORAGE_KEYS`, `skillhub_sections_*`, `skillhub_timer_*`, sessão, tema e dados de usuário) com guarda SSR (`typeof window !== 'undefined'`) e `try/catch`.
- **`src/utils/certificateUtils.ts`:** Geração determinística de código `SH-2026-[HASH]`, validação de certificados, URL do LinkedIn e geração de QR Code.

---

## 3. Análise sob a Ótica de DDD-Lite

Em uma arquitetura **DDD-Lite**, o código organiza-se em quatro camadas leves com fronteiras claras:

| Camada DDD-Lite | Responsabilidade Ideal | Situação Atual no SkillHub |
| :--- | :--- | :--- |
| **Domínio (`domain/`)** | Entidades, regras puras, invariantes (nota de corte, cálculo de progresso, match de vagas, hash de certificado), sem React ou browser APIs. | **Em evolução:** Tipos em `src/types/index.ts`, lógica de progresso/conclusão extraída para `src/domain/courseProgress.ts`, lógica de certificados isolada em `src/utils/certificateUtils.ts` e aliases em `coursesData.ts`. Regras de vagas/guardrails e holerite ainda residem no `AppContext.tsx` e componentes. |
| **Aplicação (`application/`)** | Casos de uso / orquestração (concluir seção/módulo, submeter quiz, candidatar-se, publicar vaga, validar certificado). | **Parcial:** A orquestração permanece concentrada no `AppContext.tsx` e handlers de UI (`RecruiterDashboard.tsx`). |
| **Infraestrutura (`infrastructure/`)** | Persistência (`localStorage`, futuros adapters Prisma/HTTP), geração de imagens/QR Code, leitura de catálogos. | **Melhorada:** `src/infrastructure/storage.ts` centraliza chaves e acesso seguro ao `localStorage` (substituindo acessos diretos espalhados para seções, timer, tema e sessão). `src/app/layout.tsx` foi limpo de escritas em disco (`fs`) para compatibilidade serverless na Vercel. |
| **Apresentação (`app/` & `components/`)** | Rotas Next.js, componentes visuais, formulários e consumo de casos de uso. | **Em evolução:** `CourseViewer.tsx`, `TracksView.tsx` e `perfil/page.tsx` já delegam cálculos de progresso para `src/domain/courseProgress.ts`, mas componentes extensos (`RecruiterDashboard.tsx`, `HoleriteSimulator.tsx`, `Header.tsx`) ainda precisam de fatiamento futuro. |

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

### 5.1 Resolvido na Etapa Atual (Estabilidade Vercel + Domínio de Progresso)
- **Remoção de I/O em disco no `src/app/layout.tsx`:** Removidas chamadas síncronas de `fs.copyFileSync` e `fs.writeFileSync` em runtime do App Router, tornando o build e execução compatíveis com ambiente serverless da Vercel.
- **Domínio de Progresso Puro (`src/domain/courseProgress.ts`):** Centralizadas as funções `isCourseCompleted`, `calculateCourseProgress`, `calculateModuleSectionProgress`, `calculateTrackProgress` e `getCompletedCourses`. Corrigido o cálculo de barras de progresso (0% real quando pendente, sem piso `w-1/4`) e eliminada a exigência fixa de 4 módulos para cursos menores.
- **Persistência Centralizada (`src/infrastructure/storage.ts`):** Unificadas as chaves de `localStorage` (incluindo `skillhub_sections_*`, `skillhub_timer_*`, sessão e tema) com guarda `typeof window !== 'undefined'` e tratamento de erro.

### 5.2 Pendências para Próximas Etapas (Sem Refatoração Ampla Ainda)
1. **Fatiamento do `AppContext.tsx`:** Extrair casos de uso de vagas, candidaturas, guardrails e modo demonstração para `src/application/`.
2. **Extração de regras de componentes grandes:** Mover cálculos trabalhistas de `HoleriteSimulator.tsx` e lógica ATS/triagem de `RecruiterDashboard.tsx` para `src/domain/`.
3. **Unificação da Navegação (SPA `/` vs. App Router):** Eliminar gradualmente a alternância por `currentView` em `src/app/page.tsx`, consolidando rotas reais do Next.js.
4. **Limpeza da Subpasta Espelho `SkillHub/` e Código Morto:** Remover a cópia aninhada `SkillHub/` (mantida fora do Git via `.gitignore`) e componentes órfãos (`CourseCatalog.tsx`, `JobsPage.tsx`, `GuardrailsAndDERSecurity.tsx`).
5. **Otimização do Bundle de Dados:** Avaliar lazy loading ou separação do catálogo `src/data/coursesData.ts` (~488 KB) para reduzir o First Load JS client-side.

---

## 6. Diretriz Recomendada para Evolução Futura (DDD-Lite)

Quando houver decisão de refatorar, recomenda-se organizar `src/` incrementalmente em:
- `src/domain/`: Regras puras (progresso de curso/trilha, aprovação de quiz, cálculo de holerite, validação de vagas/guardrails, código de certificado).
- `src/application/`: Casos de uso e serviços de aplicação desacoplados do React.
- `src/infrastructure/`: Repositórios (`localStorage` adapters / API / Prisma) e serviços externos (QR Code).
- `src/presentation/` (ou `app/` + `components/`): Componentes enxutos focados apenas em renderização e interação.
