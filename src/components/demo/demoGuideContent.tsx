import React from 'react';
import {
  Award,
  BookOpen,
  Briefcase,
  Building2,
  Calculator,
  CheckCircle2,
  Compass,
  FileCheck2,
  FileText,
  GraduationCap,
  Layers,
  MapPin,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { AppView } from '@/context/AppContext';
import { UserRole } from '@/types';

export interface FeatureGuideContent {
  title: string;
  badge: string;
  icon: React.ReactNode;
  summary: string;
  howItWorks: string[];
  whatToTest: string[];
  legalRule: string;
}

export interface RouteGuideInfo {
  tag: string;
  title: string;
  icon: React.ReactNode;
  accentBorder: string;
  accentBg: string;
  description: string;
  whatToTest: string[];
  badges: string[];
}

export function getFeatureGuideContent(
  role: UserRole | null | undefined,
  currentView: AppView
): FeatureGuideContent {
  if (role === 'RECRUTADOR') {
    return {
      title: 'Painel da Empresa & Gestão de Contratação Segura',
      badge: 'Ambiente Corporativo',
      icon: <Building2 className="w-5 h-5 text-amber-400" />,
      summary:
        'Ambiente onde as empresas de Curitiba e RMC publicam oportunidades com validação jurídica automática e encontram jovens capacitados por bairro.',
      howItWorks: [
        'Exibe as vagas abertas da empresa, status de homologação de CNPJ e contagem de candidatos inscritos.',
        'Permite abrir novas vagas com verificação em tempo real de termos discriminatórios pelo Guardrail de IA.',
        'Filtra e ranqueia candidatos com base na proximidade do bairro da vaga e nos badges de capacitação obtidos na plataforma.',
      ],
      whatToTest: [
        'Clique em "Cadastrar Nova Vaga" e teste termos como "boa aparência" ou "somente solteiros" para ver o filtro antiassédio bloquear a publicação.',
        'Veja os candidatos já inscritos na vaga de Aprendiz Administrativo e o cálculo de distância em km até o local de trabalho.',
      ],
      legalRule:
        'Cumprimento estrito do Art. 429 da CLT (Cota de Aprendizagem 5% a 15%), proibição total de cobrança de taxas dos candidatos e proteção de dados de menores conforme a LGPD.',
    };
  }

  switch (currentView) {
    case 'DASHBOARD':
    case 'INICIO':
    case 'LOGIN':
      return {
        title: 'Painel Geral do Aluno (Dashboard)',
        badge: 'Visão Geral & Boas-Vindas',
        icon: <GraduationCap className="w-5 h-5 text-purple-300" />,
        summary:
          'Centro de comando do candidato. Reúne em um só lugar métricas de estudo, atalhos para retomar aulas, cursos recomendados e vagas abertas em Curitiba.',
        howItWorks: [
          'Apresenta o perfil ativo (Jovem Aprendiz, Estágio ou 1º Emprego) com status de regularidade e bairro de residência.',
          'Informa o total de horas de capacitação concluídas, badges conquistados e taxa de aproveitamento nos testes.',
          'Sugere cursos de nivelamento prioritários e vagas próximas para envio de candidatura com 1 clique.',
        ],
        whatToTest: [
          'Clique no botão "Continuar Curso" para abrir o visualizador de lições interativo.',
          'Abra o menu lateral (ícone de menu no topo esquerdo) para explorar o Simulador de Holerite ou o Mapa de Vagas.',
          'Veja os cards de status que mudam dinamicamente conforme você estuda.',
        ],
        legalRule:
          'Personalização imediata conforme a faixa etária e situação escolar. Garante que jovens menores de idade só tenham acesso a oportunidades compatíveis com a legislação de proteção escolar.',
      };

    case 'CURSOS':
    case 'CURSOS_DISPONIVEIS':
      return {
        title: 'Catálogo de Cursos de Capacitação',
        badge: 'Formação Profissional',
        icon: <Award className="w-5 h-5 text-purple-300" />,
        summary:
          'Vitrine de cursos gratuitos desenvolvidos para preparar o jovem com as habilidades práticas mais exigidas pelas empresas contratantes.',
        howItWorks: [
          'Cursos segmentados em tópicos práticos: Atendimento ao Cliente, Postura Corporativa, Informática Básica, Legislação Trabalhista e Comunicação Não-Violenta.',
          'Cada curso é composto por módulos didáticos objetivos com estimativa de tempo e barra de progresso individual.',
          'A conclusão dos módulos libera a avaliação final (Quiz) que emite o Badge Digital com código verificador.',
        ],
        whatToTest: [
          'Clique em "Acessar Curso" em qualquer um dos cards disponíveis.',
          'Veja os detalhes da ementa e a competência profissional que será desenvolvida.',
        ],
        legalRule:
          'Formação teórica metodologicamente alinhada às diretrizes do Ministério do Trabalho e Emprego para Programas de Aprendizagem Profissional.',
      };

    case 'MEUS_CURSOS':
      return {
        title: 'Meus Cursos em Andamento & Histórico',
        badge: 'Área do Aluno',
        icon: <GraduationCap className="w-5 h-5 text-purple-300" />,
        summary:
          'Acompanhamento do progresso das aulas que você já iniciou, com porcentagem concluída e status de certificação.',
        howItWorks: [
          'Salva onde você parou em cada lição para que você continue seus estudos a qualquer momento sem perder tempo.',
          'Destaca cursos concluídos com badge emitido e cursos que ainda necessitam de finalização do quiz.',
        ],
        whatToTest: [
          'Clique em "Continuar Aula" para retomar o estudo diretamente no módulo pendente.',
        ],
        legalRule:
          'Comprovação de frequência e carga horária para cumprimento de exigência teórica do contrato de aprendizagem.',
      };

    case 'TRILHAS':
    case 'TRILHAS_DISPONIVEIS':
    case 'MINHAS_TRILHAS':
      return {
        title: 'Trilhas de Aprendizagem de Carreira',
        badge: 'Jornada Profissional',
        icon: <Briefcase className="w-5 h-5 text-purple-300" />,
        summary:
          'Caminhos sequenciais de aprendizado que capacitam o candidato para ocupações específicas no mercado de trabalho.',
        howItWorks: [
          'Agrupa cursos complementares que cobrem competências técnicas (Hard Skills) e comportamentais (Soft Skills).',
          'Exemplos de trilhas: Assistente Administrativo, Vendas & Atendimento ao Cliente e Auxiliar de Logística.',
          'Ao completar todos os cursos de uma trilha, o candidato recebe recomendação prioritária em vagas daquela área.',
        ],
        whatToTest: [
          'Explore os módulos de cada trilha e visualize quais competências são desenvolvidas.',
        ],
        legalRule:
          'Alinhamento com a CBO (Classificação Brasileira de Ocupações) para garantir aprendizado válido perante convenções coletivas.',
      };

    case 'MINHAS_AVALIACOES':
      return {
        title: 'Histórico de Avaliações & Quizzes Realizados',
        badge: 'Desempenho Acadêmico',
        icon: <CheckCircle2 className="w-5 h-5 text-purple-300" />,
        summary:
          'Registro transparente de notas, porcentagens de acerto e aprovações em todas as avaliações teóricas.',
        howItWorks: [
          'Exibe a data de cada tentativa, pontuação alcançada e se você atingiu a nota mínima exigida de 70%.',
          'Permite refazer os testes caso você queira melhorar sua nota ou revisar os conteúdos errados.',
        ],
        whatToTest: [
          'Complete um curso e faça o quiz para ver sua nota registrada nesta tela com o badge correspondente liberado.',
        ],
        legalRule:
          'Critério objetivo de corte pedagógico (mínimo de 70%) para atestar a qualificação real do jovem perante os recrutadores.',
      };

    case 'CURSO_DETALHE':
      return {
        title: 'Visualizador de Lições & Avaliação Final (Quiz)',
        badge: 'Sala de Aula Virtual',
        icon: <FileText className="w-5 h-5 text-purple-300" />,
        summary:
          'Ambiente interativo de estudo com leitura dos módulos, acompanhamento de progresso e realização do exame final.',
        howItWorks: [
          'Apresenta o conteúdo da aula dividido em módulos com texto explicativo e dicas de etiqueta corporativa.',
          'O botão "Concluir Módulo" salva o progresso e destrava a próxima aula.',
          'Ao completar todos os módulos, o Quiz Final é liberado com perguntas de múltipla escolha e pontuação instantânea.',
        ],
        whatToTest: [
          'Clique em "Concluir Módulo" para avançar na barra de progresso.',
          'Responda ao Quiz Final e obtenha 70% de acertos para gerar seu Badge autenticado na hora!',
        ],
        legalRule:
          'Garantia de aproveitamento educacional com feedback imediato e emissão de certificado digital verificável.',
      };

    case 'MAPA_PROXIMIDADE':
      return {
        title: 'Mapa de Oportunidades por Proximidade (Curitiba)',
        badge: 'Geolocalização & Vagas',
        icon: <MapPin className="w-5 h-5 text-emerald-400" />,
        summary:
          'Ferramenta pioneira de mapeamento geográfico que calcula a distância real entre a casa do jovem e a sede da empresa em 75 bairros de Curitiba.',
        howItWorks: [
          'Mapeia vagas em tempo real nos bairros de Curitiba (Boqueirão, CIC, Batel, Portão, Centro, Pinheirinho, etc.).',
          'Calcula a distância estimada em quilômetros em relação ao endereço do aluno, priorizando opções mais próximas.',
          'Permite filtrar por tipo de vaga (Jovem Aprendiz, Estágio ou Efetivo) e por bairro de interesse.',
        ],
        whatToTest: [
          'Altere o filtro de bairro no seletor para ver a reordenação das vagas por proximidade em km.',
          'Clique no botão "Candidatar-se" em qualquer vaga para simular a inscrição imediata com currículo protegido.',
        ],
        legalRule:
          'Redução de tempo e custo de deslocamento para o jovem, e conformidade com limites da Lei 10.097/00 (máximo 6h diárias sem horas extras para menores).',
      };

    case 'HOLERITE':
      return {
        title: 'Simulador Realista de Holerite & Salário Líquido',
        badge: 'Educação Financeira',
        icon: <Calculator className="w-5 h-5 text-amber-400" />,
        summary:
          'Simulador oficial que ensina o jovem a calcular seu salário líquido e entender todos os descontos legais do contracheque sem surpresas.',
        howItWorks: [
          'Aplica a tabela progressiva oficial de INSS 2026 sobre os rendimentos brutos.',
          'Calcula o desconto legal de Vale Transporte (máximo de 6% do salário base, conforme a Lei nº 7.418/85).',
          'Informa a contribuição de FGTS paga pela empresa (alíquota especial reduzida de 2% para Jovem Aprendiz).',
          'Gera o contracheque completo visual com demonstrativo de proventos, descontos e total líquido depositado.',
        ],
        whatToTest: [
          'Modifique o salário base ou ative opções de Vale Transporte e Vale Refeição para ver os cálculos em tempo real.',
          'Passe o mouse ou toque nos itens de desconto para ler o que cada rubrica significa de acordo com a CLT.',
        ],
        legalRule:
          'Educação financeira obrigatória e transparência total com a Consolidação das Leis do Trabalho (CLT) e Lei do Jovem Aprendiz.',
      };

    case 'BADGES_PERFIL':
      return {
        title: 'Carteira Digital de Badges & Credenciais Verificáveis',
        badge: 'Reconhecimento Profissional',
        icon: <Award className="w-5 h-5 text-amber-400" />,
        summary:
          'Espaço onde ficam guardadas as microcertificações digitais emitidas após a aprovação nos cursos da plataforma.',
        howItWorks: [
          'Cada badge conquistado recebe uma chave de autenticação criptográfica (ex: SKILL-PR-2026-XXXX).',
          'O selo pode ser verificado por recrutadores e anexado ao currículo em formato de link ou QR Code.',
          'Comprova habilidades práticas mesmo que o jovem ainda não tenha experiência formal em carteira de trabalho.',
        ],
        whatToTest: [
          'Veja os selos disponíveis e os já conquistados com nota e data de conclusão.',
          'Copie o código verificador para simular a validação por um departamento de Recursos Humanos.',
        ],
        legalRule:
          'Padrão aberto de microcredenciais educacionais que valoriza a formação técnica continuada e facilita a empregabilidade jovem.',
      };

    default:
      return {
        title: 'Navegação no Modo Demonstração',
        badge: 'Tour Ativo',
        icon: <Sparkles className="w-5 h-5 text-amber-400" />,
        summary: 'Você está navegando pelo SkillHub no Modo Demonstração interativo.',
        howItWorks: [
          'Explore as diferentes seções pelo menu lateral ou pelos atalhos da interface.',
          'Todos os formulários, simuladores e quizzes podem ser testados livremente.',
        ],
        whatToTest: [
          'Experimente abrir o simulador de holerite ou consultar as vagas no mapa de Curitiba.',
        ],
        legalRule: 'Ambiente sandbox protegido sem coleta de dados pessoais sensíveis.',
      };
  }
}

export function getRouteGuideContent(
  pathname: string | null,
  role: UserRole | null | undefined
): RouteGuideInfo {
  const isCompany = role === 'RECRUTADOR' || pathname?.includes('/dashboard/empresa');

  if (pathname === '/dashboard' || pathname === '/dashboard/candidato' || pathname === '/') {
    if (isCompany) {
      return {
        tag: 'Ambiente Corporativo RH',
        title: 'Painel da Empresa & Gestão de Vagas na RMC',
        icon: <Building2 className="w-5 h-5 text-amber-400" />,
        accentBorder: 'border-amber-500/30',
        accentBg: 'from-amber-950/40 to-slate-900/60',
        description:
          'Ambiente de recrutamento do SkillHub onde as empresas de Curitiba publicam oportunidades de aprendizagem e estágio com validação jurídica automática (Lei 10.097/00 e Lei 11.788/08) e contratam jovens capacitados por proximidade de transporte.',
        whatToTest: [
          'Veja o pipeline ATS com candidatos reais da RMC ranqueados por proximidade e compatibilidade de badges.',
          'Teste publicar uma nova vaga e observe a ação dos filtros de integridade contra cobrança de taxas a jovens.',
          'Analise a triagem de candidatos por linha de ônibus e bairro de residência.',
        ],
        badges: ['Compliance Lei 10.097', 'LGPD de Menores', 'Triagem por Proximidade'],
      };
    }

    return {
      tag: 'Visão Geral do Aluno',
      title: 'Painel do Estudante & Métricas de Evolução',
      icon: <GraduationCap className="w-5 h-5 text-purple-400" />,
      accentBorder: 'border-purple-500/30',
      accentBg: 'from-purple-950/50 to-slate-900/60',
      description:
        'Centro de comando do jovem aprendiz. Reúne em tempo real o total de horas certificadas, selos conquistados, cursos em andamento e status das candidaturas enviadas para empresas parceiras de Curitiba e RMC.',
      whatToTest: [
        'Confira os 4 cursos estratégicos já 100% concluídos no perfil modelo do Lucas Andrade e o curso em andamento (IA & Produtividade a 50%).',
        'Observe as 2 candidaturas ativas (Bosch CIC e Condor Boqueirão) com status de análise e entrevista.',
        'Clique em "Continuar Curso" ou navegue pelo menu superior para testar as outras telas.',
      ],
      badges: ['4 Cursos Concluídos', '48h Certificadas', '2 Candidaturas Ativas'],
    };
  }

  if (pathname === '/dashboard/empresa') {
    return {
      tag: 'Painel Recrutador',
      title: 'Portal de Gestão de Talentos Corporativo',
      icon: <Building2 className="w-5 h-5 text-amber-400" />,
      accentBorder: 'border-amber-500/30',
      accentBg: 'from-amber-950/40 to-slate-900/60',
      description:
        'Painel de contratação corporativa para empresas parceiras de Curitiba anunciarem vagas protegidas e selecionarem jovens qualificados pelo SkillHub.',
      whatToTest: [
        'Acompanhe o funil de candidatos inscritos nas vagas da Renault e Bosch.',
        'Consulte os badges e certificados emitidos para os jovens antes de agendar entrevistas.',
      ],
      badges: ['ATS de Triagem', 'Empresas Curitiba & RMC', 'Gestão de Cota'],
    };
  }

  if (pathname === '/cursos') {
    return {
      tag: 'Capacitação Profissional',
      title: 'Catálogo de Cursos Práticos (33 Cursos Únicos)',
      icon: <BookOpen className="w-5 h-5 text-purple-400" />,
      accentBorder: 'border-purple-500/30',
      accentBg: 'from-purple-950/50 to-slate-900/60',
      description:
        'Catálogo completo com 33 cursos práticos elaborados para suprir as principais carências de qualificação de jovens em Curitiba & RMC. Abrange Excel Avançado, Power BI, IA para Escritório, LGPD, Finanças e Postura Profissional.',
      whatToTest: [
        'Filtre por nível (Iniciante, Intermediário e Avançado) e confirme a contagem dinâmica de 33 cursos.',
        'Clique em "Excel Avançado" ou "Power BI" para abrir a sala de aula e testar a visualização do Certificado Oficial.',
        'Abra o curso "Inteligência Artificial e Automação" para ver o progresso de 50% em andamento.',
      ],
      badges: ['33 Cursos Práticos', 'Microcertificações', 'Foco RMC'],
    };
  }

  if (pathname?.startsWith('/cursos/')) {
    return {
      tag: 'Sala de Aula & Certificação',
      title: 'Ambiente Imersivo de Estudo & Emissão de Certificado',
      icon: <Sparkles className="w-5 h-5 text-amber-400" />,
      accentBorder: 'border-amber-500/30',
      accentBg: 'from-amber-950/40 to-slate-900/60',
      description:
        'Ambiente de aula com ementa modular, vídeo-player lado a lado, temporizador de estudo e teste final de fixação (Quiz) protegido pelo Guardrail de aprovação mínima de 70%.',
      whatToTest: [
        'Se o curso estiver concluído, clique no botão dourado "Ver Certificado Oficial" para testar o diploma interativo Frente & Verso.',
        'Teste o botão "Ver Verso" para inspecionar a ementa oficial e competências, e teste o QR Code e o botão de adicionar ao LinkedIn.',
        'Navegue entre as abas de Módulos e faça o Quiz de avaliação para verificar a nota e emissão de badge.',
      ],
      badges: ['Certificado Frente & Verso', 'QR Code de Autenticidade', 'Botão LinkedIn'],
    };
  }

  if (pathname === '/trilhas' || pathname === '/minhas-trilhas') {
    return {
      tag: 'Trilhas de Carreira',
      title: 'Trilhas Estruturadas de Formação da RMC (8 Trilhas)',
      icon: <Layers className="w-5 h-5 text-emerald-400" />,
      accentBorder: 'border-emerald-500/30',
      accentBg: 'from-emerald-950/40 to-slate-900/60',
      description:
        '8 trilhas que combinam cursos complementares em roteiros de aprendizagem sequenciais. Cada trilha finalizada emite um badge de honra e posiciona o aluno como especialista perante os recrutadores.',
      whatToTest: [
        'Observe as 8 trilhas disponíveis com cálculo automático de horas totais e cursos necessários.',
        'Veja o progresso proporcional calculado a partir dos cursos já concluídos pelo candidato modelo.',
        'Clique em uma trilha para inspecionar a sequência pedagógica passo a passo.',
      ],
      badges: ['8 Trilhas Oficiais', 'Badges de Especialista', 'Progressão de Nível'],
    };
  }

  if (pathname === '/vagas') {
    return {
      tag: 'Empregabilidade & Proximidade',
      title: 'Mural de Oportunidades & Mapa de Proximidade da RMC',
      icon: <Briefcase className="w-5 h-5 text-blue-400" />,
      accentBorder: 'border-blue-500/30',
      accentBg: 'from-blue-950/40 to-slate-900/60',
      description:
        'Motor de conexão com vagas de Jovem Aprendiz e Estagiário em Curitiba e Região Metropolitana. Calcula a compatibilidade entre as qualificações do candidato e as exigências da vaga, priorizando proximidade por linhas de ônibus.',
      whatToTest: [
        'Filtre as vagas por bairros de Curitiba (ex: CIC, Boqueirão, Centro) ou por modalidade de contratação.',
        'Observe a indicação de compatibilidade (Match) em badges verdes correspondentes aos certificados do Lucas.',
        'Clique em "Candidatar-se" em uma vaga aberta para testar o envio com emissão instantânea de protocolo LGPD.',
      ],
      badges: ['Match de Badges', 'Rotas de Ônibus', 'Protocolo LGPD'],
    };
  }

  if (pathname === '/perfil') {
    return {
      tag: 'Passaporte Profissional',
      title: 'Passaporte de Competências & Portfólio Público',
      icon: <FileCheck2 className="w-5 h-5 text-amber-400" />,
      accentBorder: 'border-amber-500/30',
      accentBg: 'from-amber-950/40 to-slate-900/60',
      description:
        'Portfólio público compartilhável do estudante. Reúne todos os certificados emitidos com códigos de autenticidade determinísticos SH-2026-[HASH], matriz de competências da RMC e gerador de resumo para currículo e LinkedIn.',
      whatToTest: [
        'Clique em "Validar Credencial" em qualquer curso concluído para abrir a rota pública /validar/[codigo].',
        'Clique em "Copiar para Currículo" para copiar a linha formatada para CV.',
        'Experimente o botão "Copiar Resumo Profissional" (Sobre Mim) pronto para o perfil do LinkedIn.',
        'Edite o nome ou cidade no cabeçalho para ver a atualização em tempo real.',
      ],
      badges: ['Códigos SH-2026-[HASH]', 'Matriz de Skills', 'Resumo 1-Clique'],
    };
  }

  if (pathname === '/holerite' || pathname === '/salario') {
    return {
      tag: 'Simulador Financeiro',
      title: 'Simulador de Holerite & Planejamento do Primeiro Salário',
      icon: <Calculator className="w-5 h-5 text-emerald-400" />,
      accentBorder: 'border-emerald-500/30',
      accentBg: 'from-emerald-950/40 to-slate-900/60',
      description:
        'Simulador educativo em conformidade com as Leis 10.097/00 e 11.788/08. Demonstra os cálculos exatos de salário bruto, descontos legais (INSS, VT) e salário líquido para jornadas de 20h, 30h e 40h semanais em Curitiba.',
      whatToTest: [
        'Alterne entre as opções de jornada (20h, 30h e 40h) e veja a alteração instantânea do holerite detalhado.',
        'Consulte a divisão de orçamento recomendada (Regra 50-30-20) e o mapa mental de equilíbrio financeiro.',
        'Analise a explicação jurídica dos descontos legais permitidos por lei.',
      ],
      badges: ['Cálculo CLT & Estágio', 'Regra 50-30-20', 'Mapa Mental'],
    };
  }

  if (pathname === '/curriculo') {
    return {
      tag: 'Ferramenta de Empregabilidade',
      title: 'Gerador de Currículo Otimizado para ATS',
      icon: <FileCheck2 className="w-5 h-5 text-purple-400" />,
      accentBorder: 'border-purple-500/30',
      accentBg: 'from-purple-950/50 to-slate-900/60',
      description:
        'Gerador de currículo inteligente que incorpora automaticamente as qualificações, carga horária e códigos de validação do SkillHub, formatado para sistemas de triagem de RH (ATS).',
      whatToTest: [
        'Veja os cursos certificados importados automaticamente no bloco de formação.',
        'Personalize dados de contato e visualize a prévia formatada para impressão limpa.',
      ],
      badges: ['Compatível com ATS', 'Certificações Integradas', 'Layout A4'],
    };
  }

  if (pathname?.startsWith('/validar')) {
    return {
      tag: 'Autenticidade & Verificação',
      title: 'Página Pública de Validação de Credenciais',
      icon: <ShieldCheck className="w-5 h-5 text-emerald-400" />,
      accentBorder: 'border-emerald-500/30',
      accentBg: 'from-emerald-950/40 to-slate-900/60',
      description:
        'Página pública aberta a qualquer empresa, recrutador ou instituição para validação instantânea de diplomas emitidos pelo SkillHub usando o código determinístico SH-2026-[HASH].',
      whatToTest: [
        'Observe o selo oficial de autenticidade emitido para a credencial consultada.',
        'Confira a checagem da ementa do curso, competências adquiridas e dados do aluno.',
        'Digite outro código ou teste um hash aleatório para verificar a resposta de credencial inválida.',
      ],
      badges: ['Validação Instantânea', 'Código SH-2026', 'Selo Oficial RMC'],
    };
  }

  if (pathname === '/sobre') {
    return {
      tag: 'Institucional & Missão',
      title: 'Sobre a Plataforma SkillHub (Curitiba & RMC)',
      icon: <Compass className="w-5 h-5 text-amber-400" />,
      accentBorder: 'border-amber-500/30',
      accentBg: 'from-amber-950/40 to-slate-900/60',
      description:
        'Informações sobre a missão social do SkillHub, integração com os ecossistemas industriais de Curitiba e conformidade com o Estatuto da Juventude e a Lei da Aprendizagem.',
      whatToTest: [
        'Conheça os pilares de impacto social, gamificação com propósito e segurança jurídica.',
        'Consulte as diretrizes regionais de atendimento à RMC.',
      ],
      badges: ['Impacto Social Curitiba', 'Lei 10.097', 'LGPD de Menores'],
    };
  }

  return {
    tag: 'Visita Guiada do Modo Demonstração',
    title: 'Ambiente de Avaliação da Plataforma SkillHub',
    icon: <Compass className="w-5 h-5 text-amber-400" />,
    accentBorder: 'border-purple-500/30',
    accentBg: 'from-purple-950/50 to-slate-900/60',
    description:
      'Você está navegando no SkillHub em Modo Demonstração com dados realistas de Curitiba & RMC. Explore os cursos, trilhas, vagas e ferramentas financeiras disponíveis.',
    whatToTest: [
      'Utilize a barra de navegação no topo para alternar entre Cursos, Trilhas, Vagas, Perfil e Holerite.',
      'Ao finalizar a avaliação, clique em "Sair da Demonstração" no banner superior para retornar ao login.',
    ],
    badges: ['Navegação Guiada', 'Modo Demonstração', 'Curitiba & RMC'],
  };
}
