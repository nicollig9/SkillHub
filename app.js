/**
 * ==========================================================================
 * SKILLHUB - JAVASCRIPT VANILLA MODERNO (SPA & SISTEMA INTEGRADO + SUPABASE)
 * Referências: Fundação Bradesco (EV) & Supabase (@supabase/supabase-js@2 ESM)
 * ==========================================================================
 */

import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

// Nota: Project URL real verificada no .env do projeto (anvyqzfiivuvzayqviqk).
const SUPABASE_URL = 'https://anvyqzfiivuvzayqviqk.supabase.co';
const SUPABASE_ANON_KEY =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFudnlxemZpaXZ1dnpheXF2aXFrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTEyMTI2NDksImV4cCI6MjEwNjc4ODY0OX0.ui1g__cHyTkPK-ueS-OGdkdUBZq4l8kI5kiRZkAFV0s';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatSupabaseError(err, fallback = 'Erro ao comunicar com o Supabase.') {
  if (!err) return fallback;
  const code = err.code || '';
  const msg = err.message || err.error_description || fallback;
  const lower = msg.toLowerCase();

  if (code === '42501' || lower.includes('row-level security') || lower.includes('permission denied')) {
    return `Acesso bloqueado por política RLS (${msg}). Verifique as políticas RLS para anon/authenticated no Supabase.`;
  }
  if (code === '23505' || lower.includes('already registered') || lower.includes('duplicate key')) {
    if (lower.includes('cpf')) return 'Este CPF já está cadastrado na tabela alunos.';
    if (lower.includes('protocolo')) return 'Protocolo duplicado gerado. Tente enviar novamente.';
    return 'Este e-mail já está cadastrado.';
  }
  if (code === '23502' || lower.includes('null value in column')) {
    return `Campo obrigatório (NOT NULL) ausente: ${msg}`;
  }
  if (lower.includes('invalid login credentials')) {
    return 'E-mail ou senha inválidos.';
  }
  if (lower.includes('email not confirmed')) {
    return 'Confirme seu e-mail na caixa de entrada antes de entrar.';
  }
  return msg;
}

// --- 1. CATÁLOGO DE CURSOS (ÁREA: DESENVOLVIMENTO PESSOAL E PROFISSIONAL - FUNDAÇÃO BRADESCO) ---
const COURSES_DATA = [
  // Trilha 1: Entrada no Mercado & Primeiro Emprego
  {
    id: 'c1',
    track: 'trilha-1',
    trackName: '1. Entrada no Mercado & Primeiro Emprego',
    title: 'Direitos do Aprendiz e Legislação Trabalhista (Lei 10.097/00)',
    description: 'Compreenda o contrato especial de aprendizagem, jornada escolar compatível, direitos a férias, FGTS, registro em carteira e deveres do aprendiz.',
    duration: '10 horas',
    level: 'Iniciante',
    format: 'EAD Interativo (Escola Virtual)',
    badgeName: 'Legislação do Aprendiz',
    badgeIcon: 'fa-scale-balanced',
    accentColor: 'cyan',
    syllabus: [
      'Módulo 1: O marco legal da Lei da Aprendizagem e seus objetivos sociais',
      'Módulo 2: Direitos fundamentais: salário-hora, repouso semanal, FGTS e férias',
      'Módulo 3: Conciliação obrigatória entre turno escolar e jornada de trabalho',
      'Módulo 4: Deveres, assiduidade, pontualidade e rescisão de contrato'
    ],
    prerequisites: 'Ensino Fundamental em andamento ou concluído.',
    instructor: 'Dra. Vanessa Meireles (Advogada Trabalhista e Educadora Social)',
    quiz: [
      {
        question: 'Qual a principal característica do contrato de trabalho do Jovem Aprendiz?',
        options: [
          'É um contrato por prazo indeterminado sem vínculo com a escola.',
          'É um contrato especial de trabalho ajustado por escrito e por prazo determinado, vinculado à formação profissional.',
          'É um trabalho voluntário sem remuneração.',
          'É uma contratação exclusiva para maiores de 21 anos.'
        ],
        correct: 1
      },
      {
        question: 'O que acontece se o jovem abandonar a escola regular durante o programa de aprendizagem?',
        options: [
          'Ele ganha aumento de salário.',
          'Não há impacto no contrato de trabalho.',
          'O contrato pode ser rescindido antecipadamente, pois a frequência escolar é requisito obrigatório.',
          'A empresa é multada pelo Ministério do Trabalho.'
        ],
        correct: 2
      },
      {
        question: 'Qual a alíquota de depósito do FGTS para o Jovem Aprendiz?',
        options: [
          '2% da remuneração mensal (diferenciada para aprendizes).',
          '8% da remuneração mensal.',
          '0% (não há depósito de FGTS).',
          '10% da remuneração mensal.'
        ],
        correct: 0
      }
    ]
  },
  {
    id: 'c2',
    track: 'trilha-1',
    trackName: '1. Entrada no Mercado & Primeiro Emprego',
    title: 'Elaboração de Currículo e Cadastro em Plataformas de Vagas',
    description: 'Passo a passo para estruturar um currículo sem experiência formal, destacar projetos escolares e cadastrar-se no CIEE, IEL e plataformas digitais.',
    duration: '8 horas',
    level: 'Iniciante',
    format: 'Oficina Prática',
    badgeName: 'Currículo Campeão',
    badgeIcon: 'fa-file-invoice',
    accentColor: 'cyan',
    syllabus: [
      'Módulo 1: Estrutura recomendada pela Fundação Bradesco para currículos de jovens',
      'Módulo 2: Como valorizar trabalhos em grupo, cursos livres e voluntariado',
      'Módulo 3: Cadastro correto em agentes de integração (CIEE/IEL/Agências)',
      'Módulo 4: Cuidados com a LGPD e privacidade ao enviar dados para recrutadores'
    ],
    prerequisites: 'Nenhum pré-requisito.',
    instructor: 'Prof. Carlos Menezes (Consultor de Carreira da Juventude)',
    quiz: [
      {
        question: 'Quem nunca trabalhou formalmente deve destacar o que no currículo?',
        options: [
          'Inventar experiências anteriores para preencher espaço.',
          'Formação escolar, cursos livres, projetos acadêmicos, voluntariado e habilidades comportamentais.',
          'Deixar o currículo em branco na parte de habilidades.',
          'Colocar dados confidenciais como número de conta bancária.'
        ],
        correct: 1
      },
      {
        question: 'Por que é importante manter o perfil atualizado em plataformas de integração (como CIEE e SkillHub)?',
        options: [
          'Para garantir que os filtros de recrutadores encontrem seu perfil de acordo com seu bairro e horário escolar.',
          'Apenas para gerar pontos em redes sociais.',
          'Porque o cadastro expira a cada 24 horas.',
          'Não é importante, os recrutadores ligam sem olhar o cadastro.'
        ],
        correct: 0
      }
    ]
  },

  // Trilha 2: Desenvolvimento Pessoal & Atitude Profissional
  {
    id: 'c3',
    track: 'trilha-2',
    trackName: '2. Desenvolvimento Pessoal & Atitude Profissional',
    title: 'Postura Corporativa, Ética e Imagem Pessoal',
    description: 'Aprenda conduta ética, linguagem corporal assertiva, pontualidade, vestimenta adequada e relacionamento com gestores e pares.',
    duration: '12 horas',
    level: 'Fundamental',
    format: 'EAD com Casos Práticos',
    badgeName: 'Postura Profissional',
    badgeIcon: 'fa-user-tie',
    accentColor: 'accent-light',
      videoUrl: 'https://youtu.be/VcFK4u1IOZQ?si=hhiqf7NL7QwLWP_X',
      youtubeId: 'VcFK4u1IOZQ',
    syllabus: [
      'Módulo 1: A importância da primeira impressão e comunicação não-verbal',
      'Módulo 2: Ética profissional e sigilo de informações corporativas',
      'Módulo 3: Pontualidade, assiduidade e uso responsável de smartphones no trabalho',
      'Módulo 4: Relacionamento interpessoal e hierarquia construtiva'
    ],
    prerequisites: 'Nenhum pré-requisito.',
    instructor: 'Renata Castro (Psicóloga e Especialista em RH)',
    quiz: [
      {
        question: 'Qual a postura esperada em relação ao uso de celular pessoal durante o expediente?',
        options: [
          'Usar livremente para redes sociais durante reuniões.',
          'Manter em modo silencioso e utilizar prioritariamente durante os intervalos, focando nas tarefas.',
          'Deixar tocando no volume máximo.',
          'Nunca levar celular para o local de trabalho.'
        ],
        correct: 1
      },
      {
        question: 'O que significa agir com ética e sigilo profissional?',
        options: [
          'Compartilhar dados internos da empresa com amigos na escola.',
          'Preservar informações sigilosas de clientes, colegas e processos internos da organização.',
          'Falar mal de colegas na internet.',
          'Ocultar erros graves sem avisar o gestor.'
        ],
        correct: 1
      }
    ]
  },
  {
    id: 'c4',
    track: 'trilha-2',
    trackName: '2. Desenvolvimento Pessoal & Atitude Profissional',
    title: 'Gestão do Tempo, Organização e Resiliência',
    description: 'Técnicas de priorização de tarefas, matriz de Eisenhower adaptada, administração da rotina estudo-trabalho e inteligência emocional.',
    duration: '10 horas',
    level: 'Intermediário',
    format: 'EAD Gamificado',
    badgeName: 'Gestão & Resiliência',
    badgeIcon: 'fa-brain',
    accentColor: 'accent-light',
      videoUrl: 'https://youtu.be/VcFK4u1IOZQ?si=hhiqf7NL7QwLWP_X',
      youtubeId: 'VcFK4u1IOZQ',
    syllabus: [
      'Módulo 1: Organização pessoal e conciliação de horários (escola + trabalho)',
      'Módulo 2: Matriz de prioridades (O que é urgente vs. O que é importante)',
      'Módulo 3: Como lidar com prazos e evitar a procrastinação',
      'Módulo 4: Resiliência e recepção de feedbacks construtivos'
    ],
    prerequisites: 'Nenhum.',
    instructor: 'Lucas Albuquerque (Mentor de Produtividade Jovem)',
    quiz: [
      {
        question: 'Ao receber um feedback corretivo do seu supervisor, qual a melhor atitude?',
        options: [
          'Ficar ofendido e discutir imediatamente.',
          'Ouvir com atenção, anotar os pontos de melhoria, tirar dúvidas e aplicar as orientações.',
          'Ignorar o feedback e continuar fazendo igual.',
          'Faltar no dia seguinte.'
        ],
        correct: 1
      }
    ]
  },

  // Trilha 3: Atendimento & Relacionamento
  {
    id: 'c5',
    track: 'trilha-3',
    trackName: '3. Atendimento & Relacionamento',
    title: 'Excelência no Atendimento ao Público e SAC',
    description: 'Técnicas de acolhimento, escuta ativa, cordialidade no balcão e telefone, resolução rápida de dúvidas e empatia.',
    duration: '15 horas',
    level: 'Iniciante',
    format: 'EAD com Simulações Reais',
    badgeName: 'Atendimento Nota 10',
    badgeIcon: 'fa-headset',
    accentColor: 'cyan',
    syllabus: [
      'Módulo 1: O papel do jovem no encantamento e recepção do cliente',
      'Módulo 2: Escuta ativa e comunicação clara sem gírias inadequadas',
      'Módulo 3: Como lidar com pessoas nervosas mantendo a calma e a simpatia',
      'Módulo 4: Roteiros de atendimento telefônico e recepção presencial'
    ],
    prerequisites: 'Nenhum pré-requisito.',
    instructor: 'Juliana Paes (Gerente de Customer Experience)',
    quiz: [
      {
        question: 'O que caracteriza a "Escuta Ativa" no atendimento ao cliente?',
        options: [
          'Interromper o cliente no meio da frase para responder rápido.',
          'Ouvir atentamente sem distrações, demonstrar interesse genuíno e confirmar o entendimento da necessidade.',
          'Ficar em silêncio pensando em outros assuntos.',
          'Dizer que a culpa é do cliente.'
        ],
        correct: 1
      }
    ]
  },
  {
    id: 'c6',
    track: 'trilha-3',
    trackName: '3. Atendimento & Relacionamento',
    title: 'Comunicação Não-Violenta e Etiqueta Digital',
    description: 'Boas práticas no WhatsApp corporativo, e-mails de suporte, prevenção de mal-entendidos e tratamento humanizado.',
    duration: '8 horas',
    level: 'Iniciante',
    format: 'Prático com Modelos de Mensagens',
    badgeName: 'Etiqueta Digital & CNV',
    badgeIcon: 'fa-comments',
    accentColor: 'cyan',
    syllabus: [
      'Módulo 1: Os 4 componentes da Comunicação Não-Violenta (CNV)',
      'Módulo 2: Boas práticas na escrita de mensagens corporativas instantâneas',
      'Módulo 3: Normas de cordialidade e formatação profissional',
      'Módulo 4: Cuidados para não vazar dados de clientes em canais abertos'
    ],
    prerequisites: 'Nenhum.',
    instructor: 'Felipe Dantas (Consultor de Comunicação Corporativa)',
    quiz: [
      {
        question: 'Qual é um exemplo de boa prática na comunicação via WhatsApp Comercial?',
        options: [
          'Escrever com abreviações excessivas e sem saudação.',
          'Cumprimentar educadamente, identificar-se, escrever em parágrafos claros e revisar antes de enviar.',
          'Enviar áudios de 10 minutos sem aviso prévio.',
          'Compartilhar dados bancários de clientes em grupos públicos.'
        ],
        correct: 1
      }
    ]
  },

  // Trilha 4: Ferramentas de Escritório
  {
    id: 'c7',
    track: 'trilha-4',
    trackName: '4. Ferramentas de Escritório',
    title: 'Excel e Planilhas Essenciais para Escritório',
    description: 'Operações matemáticas básicas, fórmulas (SOMA, MÉDIA, PROCV, SE), filtros, formatação de tabelas e elaboração de relatórios.',
    duration: '20 horas',
    level: 'Fundamental',
    format: 'Exercícios Práticos em Planilha',
    badgeName: 'Excel Básico a Prático',
    badgeIcon: 'fa-table',
    accentColor: 'amber',
    syllabus: [
      'Módulo 1: Navegação na interface, atalhos úteis e formatação de células',
      'Módulo 2: Operações aritméticas e fórmulas essenciais de cálculo',
      'Módulo 3: Classificação de dados, filtros rápidos e congelamento de painéis',
      'Módulo 4: Criação de gráficos simples para acompanhamento de tarefas'
    ],
    prerequisites: 'Noções básicas de informática.',
    instructor: 'Prof. Thiago Rocha (Especialista em Produtividade)',
    quiz: [
      {
        question: 'No Excel, como se inicia qualquer fórmula ou cálculo?',
        options: [
          'Com a tecla de espaço.',
          'Com o sinal de igual (=).',
          'Com o sinal de porcentagem (%).',
          'Escrevendo em maiúsculo.'
        ],
        correct: 1
      },
      {
        question: 'Para que serve o recurso de "Filtro" no Excel?',
        options: [
          'Para apagar todos os dados da tabela.',
          'Para exibir apenas as linhas que atendem a um critério específico sem excluir os outros dados.',
          'Para mudar a cor do texto automaticamente.',
          'Para formatar o computador.'
        ],
        correct: 1
      }
    ]
  },
  {
    id: 'c8',
    track: 'trilha-4',
    trackName: '4. Ferramentas de Escritório',
    title: 'Google Workspace, Documentos e Redação de E-mails',
    description: 'Criação de documentos formais no Google Docs, armazenamento em nuvem no Drive e regras de redação de memorandos e comunicados.',
    duration: '10 horas',
    level: 'Iniciante',
    format: 'EAD Prático',
    badgeName: 'Google Workspace & E-mail',
    badgeIcon: 'fa-envelope-open-text',
    accentColor: 'amber',
    syllabus: [
      'Módulo 1: Organização de pastas e permissões de acesso no Google Drive',
      'Módulo 2: Edição e formatação de textos formais no Google Docs',
      'Módulo 3: Estrutura padrão de e-mail corporativo: Assunto, Saudação, Corpo e Assinatura',
      'Módulo 4: Protocolos de anexo seguro e prevenção contra phishing'
    ],
    prerequisites: 'Nenhum pré-requisito.',
    instructor: 'Camila Guimarães (Especialista em Processos e Documentação)',
    quiz: [
      {
        question: 'Qual é a estrutura correta de um e-mail profissional formal?',
        options: [
          'Sem assunto, texto corrido sem pontuação e sem despedida.',
          'Assunto claro e objetivo, saudação formal, mensagem concisa e assinatura com nome e setor.',
          'Apenas emojis e links sem explicação.',
          'Escrever tudo em caixa alta (CAPS LOCK).'
        ],
        correct: 1
      }
    ]
  },

  // Trilha 5: Educação Financeira
  {
    id: 'c9',
    track: 'trilha-5',
    trackName: '5. Educação Financeira',
    title: 'Gestão da Primeira Renda, Holerite e Poupança',
    description: 'Entenda como ler o demonstrativo de pagamento (holerite), organizar o orçamento pessoal (50-30-20), criar reserva de emergência e evitar dívidas.',
    duration: '8 horas',
    level: 'Iniciante',
    format: 'Vídeo-aulas + Simulador de Orçamento',
    badgeName: 'Finanças do Aprendiz',
    badgeIcon: 'fa-wallet',
    accentColor: 'accent-light',
      videoUrl: 'https://youtu.be/VcFK4u1IOZQ?si=hhiqf7NL7QwLWP_X',
      youtubeId: 'VcFK4u1IOZQ',
    syllabus: [
      'Módulo 1: Compreendendo o holerite: salário bruto vs. salário líquido e descontos legais',
      'Módulo 2: A regra do 50-30-20 adaptada para jovens que ajudam em casa',
      'Módulo 3: Como fugir de juros abusivos de cartão de crédito e empréstimos',
      'Módulo 4: Primeiros passos em poupança e investimentos de baixo risco (Tesouro Selic/CDB)'
    ],
    prerequisites: 'Nenhum pré-requisito.',
    instructor: 'Eduardo Martins (Educador Financeiro para Jovens)',
    quiz: [
      {
        question: 'O que representa o "Salário Líquido" em um demonstrativo de pagamento?',
        options: [
          'O valor total antes de qualquer desconto obrigatório.',
          'O valor efetivamente depositado na conta do trabalhador após os descontos legais (como VT e INSS).',
          'O valor reservado para o FGTS.',
          'O total de horas extras acumuladas.'
        ],
        correct: 1
      }
    ]
  },
  {
    id: 'c10',
    track: 'trilha-2',
    trackName: '2. Soft Skills & Comunicação Corporativa',
    title: 'Comunicação Não-Violenta (CNV) e Empatia no Trabalho',
    description: 'Aprenda os 4 pilares da CNV (Observação, Sentimento, Necessidade e Pedido) para se relacionar com tranquilidade e evitar conflitos no primeiro emprego.',
    duration: '8 horas',
    level: 'Iniciante',
    format: 'EAD Interativo',
    badgeName: 'CNV & Empatia',
    badgeIcon: 'fa-handshake',
    accentColor: 'accent-pink',
      videoUrl: 'https://youtu.be/PAVaaGa_gug?si=JYdOWSYOz0oJj5TH',
      youtubeId: 'PAVaaGa_gug',
    syllabus: [
      'Módulo 1: O que é CNV e como separar fatos de julgamentos',
      'Módulo 2: Identificando necessidades não atendidas em situações de conflito',
      'Módulo 3: Formulando pedidos claros e construtivos para colegas e chefia',
      'Módulo 4: Prática de escuta empática e feedbacks respeitosos'
    ],
    prerequisites: 'Nenhum.',
    instructor: 'Renata Lins (Psicóloga e Mediadora de Conflitos)',
    quiz: [
      {
        question: 'Qual é a primeira etapa da Comunicação Não-Violenta?',
        options: [
          'Fazer uma crítica imediata.',
          'Observar fatos concretos sem julgamento ou acusação prévia.',
          'Exigir que a outra pessoa se desculpe.',
          'Guardar o ressentimento para si.'
        ],
        correct: 1
      }
    ]
  },
  {
    id: 'c11',
    track: 'trilha-3',
    trackName: '3. Tecnologia & Informática',
    title: 'Excel do Zero: Fórmulas Básicas e Primeiras Planilhas',
    description: 'Navegação em células, formatação de dados em tabelas, operações matemáticas essenciais e funções fundamentais como =SOMA() e =MÉDIA().',
    duration: '10 horas',
    level: 'Iniciante',
    format: 'Laboratório Prático',
    badgeName: 'Excel Fundamentos',
    videoUrl: 'https://youtu.be/9QbIuIZMVUw?si=WLZ2FTGusBMd0mU2',
    youtubeId: '9QbIuIZMVUw',
    badgeIcon: 'fa-table-cells',
    accentColor: 'cyan',
    syllabus: [
      'Módulo 1: Anatomia de uma planilha: linhas, colunas e células',
      'Módulo 2: Inserção de dados numéricos, texto e formato monetário (R$)',
      'Módulo 3: O segredo do sinal de igual (=) e fórmulas fundamentais',
      'Módulo 4: Criação de gráficos simples para apresentação de relatórios'
    ],
    prerequisites: 'Nenhum.',
    instructor: 'Lucas Andrade (Analista de Sistemas)',
    quiz: [
      {
        question: 'No Excel, com qual caractere obrigatório deve iniciar qualquer fórmula de cálculo?',
        options: [
          'Arroba (@)',
          'Sinal de Igual (=)',
          'Ponto e vírgula (;)',
          'Jogo da velha (#)'
        ],
        correct: 1
      }
    ]
  },
  {
    id: 'curso-comunicacao-escrita-corporativa',
    track: 'trilha-2',
    trackName: '2. Soft Skills & Comunicação Corporativa',
    title: 'Comunicação Escrita, E-mails e Redação Corporativa',
    description: 'Domine a arte de redigir mensagens corporativas claras, estruturar e-mails que geram respostas rápidas, elaborar relatórios e utilizar ferramentas digitais com assertividade.',
    duration: '12 horas',
    level: 'Iniciante',
    format: 'EAD 100% Gratuito',
    badgeName: 'Especialista em Comunicação Corporativa',
    videoUrl: 'https://youtu.be/Lt4zabLCJ9I?si=NpcDLAKgOkQYGDF9',
    youtubeId: 'Lt4zabLCJ9I',
    badgeIcon: 'fa-envelope',
    accentColor: 'accent-pink',
    syllabus: [
      'Módulo 1: Fundamentos da Comunicação Escrita & E-mails Profissionais',
      'Módulo 2: Técnicas de Redação Empresarial e Documentos Formais',
      'Módulo 3: Ferramentas Digitais, Produtividade e Copiloto de IA',
      'Módulo 4: Comunicação Escrita em Situações Críticas e Canais Instantâneos'
    ],
    prerequisites: 'Nenhum pré-requisito.',
    instructor: 'Especialista em Comunicação Corporativa',
    quiz: [
      {
        question: 'Qual é o objetivo principal da técnica da Pirâmide Invertida na redação corporativa?',
        options: [
          'Deixar a conclusão sempre para o último parágrafo.',
          'Apresentar a informação mais importante logo no início do texto.',
          'Escrever textos longos e com muitos detalhes.',
          'Omitir os prazos e responsáveis.'
        ],
        correct: 1
      }
    ]
  },
  {
    id: 'curso-informatica-seguranca',
    track: 'trilha-3',
    trackName: '3. Tecnologia & Informática',
    title: 'Informática Básica, Nuvem e Segurança da Informação',
    description: 'Sistemas operacionais, atalhos de produtividade, Google Workspace, OneDrive e defesa contra ameaças cibernéticas.',
    duration: '12 horas',
    level: 'Iniciante',
    format: 'EAD 100% Gratuito',
    badgeName: 'Segurança Digital & Nuvem',
    videoUrl: 'https://youtu.be/X2wgk02Bqt0?si=vwlWKuVB6909U_dG',
    youtubeId: 'X2wgk02Bqt0',
    badgeIcon: 'fa-shield-halved',
    accentColor: 'cyan',
    syllabus: [
      'Módulo 1: Fundamentos de Informática e Sistemas Operacionais',
      'Módulo 2: Navegação na Web e Serviços de Produtividade em Nuvem',
      'Módulo 3: Segurança da Informação e Proteção de Dados',
      'Módulo 4: Rotinas de Proteção e Lei Geral de Proteção de Dados (LGPD)'
    ],
    prerequisites: 'Nenhum pré-requisito.',
    instructor: 'Especialista em TI e Cibersegurança',
    quiz: [
      {
        question: 'Um profissional recebeu um e-mail parecendo ser do seu banco, informando sobre o bloqueio da conta e solicitando que ele clique em um link para digitar sua senha e reativar o acesso. Trata-se de uma tentativa de golpe conhecida como:',
        options: [
          'Phishing.',
          'Defragmentação de disco.',
          'Backup em nuvem.',
          'Atualização de firmware.'
        ],
        correct: 0
      },
      {
        question: 'Para reforçar a segurança de uma conta corporativa de e-mail contra acessos não autorizados, qual das opções representa a prática recomendada de proteção adicional?',
        options: [
          'Utilizar a mesma senha simples em todos os sites da internet.',
          'Anotar a senha em um bloco de notas colado no monitor do computador.',
          'Habilitar a Autenticação em Duas Etapas (2FA) utilizando um aplicativo autenticador.',
          'Compartilhar a senha com todos os colegas de equipe para facilitar o trabalho.'
        ],
        correct: 2
      },
      {
        question: 'Na rotina de trabalho em equipe utilizando serviços de armazenamento em nuvem (como Google Drive ou OneDrive), qual é a vantagem de definir uma permissão como \"Apenas Leitura\" ao compartilhar um arquivo com um parceiro externo?',
        options: [
          'Permitir que a pessoa apague permanentemente o arquivo original.',
          'Garantir que o destinatário consiga visualizar o documento sem a possibilidade de alterar seu conteúdo original.',
          'Fazer com que o arquivo seja impresso automaticamente na impressora do destinatário.',
          'Bloquear completamente o acesso da pessoa ao link compartilhado.'
        ],
        correct: 1
      },
      {
        question: 'Qual atalho universal de teclado nos sistemas operacionais é utilizado para alternar rapidamente entre as janelas e programas abertos na tela?',
        options: [
          'Ctrl + P',
          'Alt + Tab',
          'Ctrl + S',
          'Windows + L'
        ],
        correct: 1
      },
      {
        question: 'A estratégia de proteção de dados conhecida como \"Regra 3-2-1 de Backup\" recomenda qual das seguintes estruturas para garantir que informações críticas não sejam perdidas?',
        options: [
          'Guardar 3 cópias dos dados, em 2 mídias diferentes, com 1 cópia armazenada em um local externo (como a nuvem).',
          'Fazer backup a cada 3 dias, durante 2 meses, usando 1 pendrive usado.',
          'Salvar 3 arquivos na mesma pasta, em 2 computadores iguais, sem senha.',
          'Enviar 3 e-mails para você mesmo com 2 anexos em 1 dia.'
        ],
        correct: 0
      },
      {
        question: 'Um tipo nocivo de software malicioso que criptografa (bloqueia) os arquivos de um computador e exige o pagamento de um \"resgate\" financeiro para liberar o acesso aos dados é chamado de:',
        options: [
          'Antivírus.',
          'Ransomware.',
          'Sistema Operacional.',
          'Processador.'
        ],
        correct: 1
      },
      {
        question: 'Para encontrar no Google exatamente um arquivo em formato PDF contendo um manual de instruções, sem exibir páginas com textos genéricos, qual expressão de busca utiliza o operador correto?',
        options: [
          'manual de instrucoes filetype:pdf',
          'manual + instrucoes + site',
          'buscar manual formato texto',
          'pdf.manual.com'
        ],
        correct: 0
      }
    ]
  },
  {
    id: 'c12',
    track: 'trilha-3',
    trackName: '3. Tecnologia & Informática',
    title: 'LGPD, Privacidade e Proteção de Dados de Menores',
    description: 'Compreenda os fundamentos da Lei Geral de Proteção de Dados (Lei nº 13.709/18), a proteção reforçada para adolescentes e boas práticas com senhas e sigilo corporativo.',
    duration: '14 horas',
    level: 'Avançado',
    format: 'EAD Avançado',
    badgeName: 'Especialista em LGPD & Dados',
    badgeIcon: 'fa-shield-halved',
    accentColor: 'accent-purple',
    syllabus: [
      'Módulo 1: O que são Dados Pessoais e Dados Pessoais Sensíveis segundo a lei',
      'Módulo 2: Consentimento de pais/responsáveis para menores de 18 anos',
      'Módulo 3: Cuidados no manuseio de listas de clientes e prevenção de vazamentos',
      'Módulo 4: Boas práticas de cibersegurança e autenticação em dois fatores'
    ],
    prerequisites: 'Noções de informática.',
    instructor: 'Dra. Gabriela Vasconcelos (Especialista em Direito Digital)',
    quiz: [
      {
        question: 'O que o colaborador deve fazer ao receber mensagens solicitando senhas de acesso aos sistemas da empresa?',
        options: [
          'Enviar a senha imediatamente.',
          'Nunca compartilhar senhas corporativas e alertar o time de segurança/TI.',
          'Compartilhar nos grupos de WhatsApp dos colegas.',
          'Salvar a senha em um post-it colado no monitor.'
        ],
        correct: 1
      }
    ]
  },
  {
    id: 'c13',
    track: 'trilha-3',
    trackName: '3. Tecnologia & Informática',
    title: 'Inteligência Artificial Aplicada ao Trabalho de Escritório',
    description: 'Como utilizar prompts estruturados para otimizar resumos, organizar ideias e redigir rascunhos, mantendo a ética e a privacidade de dados corporativos.',
    duration: '12 horas',
    level: 'Avançado',
    format: 'Oficina Interativa',
    badgeName: 'Inovador em IA & Produtividade',
    badgeIcon: 'fa-microchip',
    accentColor: 'cyan',
    syllabus: [
      'Módulo 1: Princípios da IA Generativa e estrutura de prompts eficientes',
      'Módulo 2: Resumo e síntese de documentos longos e atas de reunião',
      'Módulo 3: Cuidados éticos: nunca inserir dados confidenciais em IAs públicas',
      'Módulo 4: Verificação crítica de fontes para evitar alucinações de IA'
    ],
    prerequisites: 'Navegação na web.',
    instructor: 'Prof. Thiago Duarte (Especialista em IA e Transformação Digital)',
    quiz: [
      {
        question: 'Qual é a regra de ouro ao utilizar ferramentas públicas de Inteligência Artificial no trabalho?',
        options: [
          'Copiar e colar dados bancários e senhas de clientes no prompt.',
          'Nunca inserir informações confidenciais ou segredos comerciais da empresa em ferramentas abertas.',
          'Acreditar 100% nas respostas da IA sem qualquer checagem.',
          'Deixar a IA responder e-mails de clientes sem revisão humana.'
        ],
        correct: 1
      }
    ]
  },
  {
    id: 'c14',
    track: 'trilha-4',
    trackName: '4. Ferramentas de Escritório',
    title: 'Rotinas de Suporte ao RH e Departamento Pessoal',
    description: 'Fluxos de triagem de currículos, conferência de documentação admissional, controle de ponto e benefícios obrigatórios da CLT.',
    duration: '12 horas',
    level: 'Intermediário',
    format: 'EAD Prático',
    badgeName: 'Apoio a RH & DP',
    badgeIcon: 'fa-id-card-clip',
    accentColor: 'amber',
    syllabus: [
      'Módulo 1: Documentos necessários para admissão de estagiários e aprendizes',
      'Módulo 2: Apuração básica de cartão de ponto e controle de atestados',
      'Módulo 3: Benefícios obrigatórios: Vale Transporte e Seguro contra Acidentes',
      'Módulo 4: Organização de prontuários com sigilo conforme a LGPD'
    ],
    prerequisites: 'Nenhum.',
    instructor: 'Mariana Peixoto (Consultora de RH)',
    quiz: [
      {
        question: 'Qual benefício é legalmente obrigatório tanto para o Jovem Aprendiz quanto para o Estagiário não-obrigatório?',
        options: [
          'Carro corporativo com motorista.',
          'Auxílio Transporte (Vale Transporte).',
          'Viagem internacional anual.',
          'Participação nos lucros sem limite.'
        ],
        correct: 1
      }
    ]
  },
  {
    id: 'c15',
    track: 'trilha-5',
    trackName: '5. Educação Financeira',
    title: 'Matemática Financeira e Planejamento do Orçamento Pessoal',
    description: 'Cálculo de juros simples vs compostos, método dos potes 50-30-20, inflação e primeiros passos para a independência financeira.',
    duration: '10 horas',
    level: 'Intermediário',
    format: 'Simulador Prático',
    badgeName: 'Mestre do Orçamento',
    badgeIcon: 'fa-piggy-bank',
    accentColor: 'accent-light',
      videoUrl: 'https://youtu.be/VcFK4u1IOZQ?si=hhiqf7NL7QwLWP_X',
      youtubeId: 'VcFK4u1IOZQ',
    syllabus: [
      'Módulo 1: O impacto dos juros compostos nas dívidas e nos investimentos',
      'Módulo 2: Divisão salarial em gastos essenciais (50%), lazer (30%) e futuro (20%)',
      'Módulo 3: Criação da Reserva de Emergência para imprevistos',
      'Módulo 4: Noções de inflação (IPCA) e rentabilidade líquida'
    ],
    prerequisites: 'Nenhum.',
    instructor: 'Eduardo Martins (Educador Financeiro)',
    quiz: [
      {
        question: 'Segundo o método 50-30-20, qual percentual da renda deve ser guardado para o futuro e reserva de emergência?',
        options: [
          '0% (gastar tudo imediatamente)',
          '20% da renda líquida',
          '80% da renda líquida',
          '100% da renda líquida'
        ],
        correct: 1
      }
    ]
  },
  {
    id: 'c16',
    track: 'trilha-2',
    trackName: '2. Soft Skills & Comunicação Corporativa',
    title: 'Saúde Mental, Ansiedade e Foco no Trabalho',
    description: 'Técnicas de respiração diafragmática, gerenciamento da ansiedade no primeiro emprego, comunicação de limites e equilíbrio entre escola e rotina profissional.',
    duration: '8 horas',
    level: 'Iniciante',
    format: 'Acolhimento & Guias Práticos',
    badgeName: 'Inteligência Emocional',
    badgeIcon: 'fa-heart-pulse',
    accentColor: 'accent-pink',
      videoUrl: 'https://youtu.be/PAVaaGa_gug?si=JYdOWSYOz0oJj5TH',
      youtubeId: 'PAVaaGa_gug',
    syllabus: [
      'Módulo 1: Reconhecendo sinais de estresse e sobrecarga no dia a dia',
      'Módulo 2: Técnicas práticas de respiração e foco (Box Breathing e Pomodoro)',
      'Módulo 3: Como conversar com o gestor sobre dificuldades de conciliação escolar',
      'Módulo 4: Canais de acolhimento e rede de apoio psicossocial'
    ],
    prerequisites: 'Nenhum.',
    instructor: 'Dra. Beatriz Fontana (Psicóloga Organizacional)',
    quiz: [
      {
        question: 'O que o jovem deve fazer se perceber que suas tarefas de trabalho estão prejudicando suas notas escolares?',
        options: [
          'Abandonar a escola sem avisar ninguém.',
          'Conversar com o supervisor da empresa e com a coordenação pedagógica para readequar horários e prioridades.',
          'Faltar ao trabalho todos os dias.',
          'Não falar com ninguém e sofrer em silêncio.'
        ],
        correct: 1
      }
    ]
  }
];

// --- 2. VAGAS REGIONALIZADAS EM CURITIBA (ESTILO INDEED / INFOJOBS / JOBRAPIDO) ---
const JOBS_DATA = [
  {
    id: 'v1',
    title: 'Jovem Aprendiz - Apoio Administrativo e Logística',
    company: 'Logística & Distribuição Paraná S.A.',
    companyAbout: 'Líder no segmento de armazenagem e transporte no Sul do Brasil, com programa contínuo de mentoria para aprendizes e alto índice de efetivação após 18 meses.',
    neighborhood: 'CIC',
    region: 'Zona Oeste / Industrial',
    modality: 'jovem-aprendiz',
    modalityLabel: 'Jovem Aprendiz (Lei 10.097/00)',
    workload: '20h semanais • Turno Manhã (08h às 12h)',
    stipend: 'R$ 890,00 + Vale Transporte + Vale Refeição (R$ 28/dia) + Seguro de Vida',
    requiredBadges: ['Legislação do Aprendiz', 'Excel Básico a Prático'],
    dailyDuties: [
      'Lançamento e conferência de notas fiscais de entrada e saída no sistema integrado.',
      'Organização e digitalização de relatórios de expedição de mercadorias.',
      'Apoio no controle de planilhas de estoque e inventários rotativos.',
      'Envio de e-mails formais para confirmação de entregas com fornecedores.'
    ],
    lgpdNotice: 'Candidatura segura: seu endereço residencial não é compartilhado até a convocação formal para a entrevista presencial.'
  },
  {
    id: 'v2',
    title: 'Estágio em Atendimento ao Cliente e Recepção',
    company: 'Clínica Integrada de Especialidades Médicas',
    companyAbout: 'Ambiente acolhedor focado no bem-estar humano, oferecendo plano de capacitação em relacionamento e ferramentas digitais para estudantes de Ensino Médio.',
    neighborhood: 'Batel',
    region: 'Região Central / Sul',
    modality: 'estagio',
    modalityLabel: 'Estágio Ensino Médio (Lei 11.788/08)',
    workload: '30h semanais • Turno Tarde (13h às 19h)',
    stipend: 'R$ 1.250,00 + Vale Transporte + Recesso Remunerado + Bonificação Semestral',
    requiredBadges: ['Atendimento Nota 10', 'Etiqueta Digital & CNV'],
    dailyDuties: [
      'Recepção cordial de pacientes e confirmação de cadastros em sistema.',
      'Atendimento e triagem de dúvidas via WhatsApp Comercial e telefone.',
      'Agendamento de consultas e emissão de guias de atendimento.',
      'Organização do fluxo da sala de espera com foco em acolhimento e escuta ativa.'
    ],
    lgpdNotice: 'Candidatura segura: perfil exibido anonimizado por badges de capacitação.'
  },
  {
    id: 'v3',
    title: 'Jovem Aprendiz - Atendimento e Operações Comerciais',
    company: 'Varejo & Moda Brasil Curitiba',
    companyAbout: 'Rede nacional de lojas com cultura de estímulo ao primeiro emprego, oferecendo treinamentos semanais e plano de carreira estruturado para jovens talentos.',
    neighborhood: 'Boqueirão',
    region: 'Zona Sudeste',
    modality: 'jovem-aprendiz',
    modalityLabel: 'Jovem Aprendiz (Lei 10.097/00)',
    workload: '20h semanais • Turno Tarde (14h às 18h)',
    stipend: 'R$ 850,00 + Vale Transporte + 20% Desconto em Compras + Assistência Odontológica',
    requiredBadges: ['Atendimento Nota 10', 'Postura Profissional'],
    dailyDuties: [
      'Apoio no atendimento aos clientes com postura cordial e empática.',
      'Organização de mostruários e suporte na conferência de etiquetas de preço.',
      'Auxílio no empacotamento e suporte básico na frente de caixa.',
      'Participação ativa nos encontros teóricos de formação profissional.'
    ],
    lgpdNotice: 'Proteção LGPD ativa: dados de contato liberados apenas após triagem positiva de badges.'
  },
  {
    id: 'v4',
    title: 'Auxiliar de Escritório - Jovem Aprendiz',
    company: 'Indústria Metalúrgica do Sul Ltda.',
    companyAbout: 'Empresa com 35 anos de atuação no parque fabril de Curitiba, comprometida com a inclusão de jovens da região sul em setores de tecnologia e administração.',
    neighborhood: 'Tatuquara',
    region: 'Zona Sul',
    modality: 'jovem-aprendiz',
    modalityLabel: 'Jovem Aprendiz (Lei 10.097/00)',
    workload: '20h semanais • Turno Manhã (08h às 12h)',
    stipend: 'R$ 920,00 + Refeição Completa no Local + Vale Transporte + Cesta Básica',
    requiredBadges: ['Excel Básico a Prático', 'Google Workspace & E-mail'],
    dailyDuties: [
      'Preenchimento de relatórios diários de produção e controle de presença em planilhas.',
      'Digitalização de prontuários de equipamentos e arquivamento eletrônico no Google Drive.',
      'Redação e envio de comunicados internos por correio eletrônico.',
      'Apoio aos analistas de compras em cotações simples.'
    ],
    lgpdNotice: 'Vaga próxima da sua região para reduzir o tempo de transporte urbano.'
  },
  {
    id: 'v5',
    title: 'Estágio Ensino Médio - Apoio Operacional e Documental',
    company: 'Cartório & Serviços Documentais Curitiba',
    companyAbout: 'Instituição centenária de serviços notariais, prezando pelo rigor ético, pontualidade e excelência na gestão documental.',
    neighborhood: 'Centro',
    region: 'Região Central',
    modality: 'estagio',
    modalityLabel: 'Estágio Ensino Médio (Lei 11.788/08)',
    workload: '25h semanais • Turno Manhã (08h às 13h)',
    stipend: 'R$ 1.100,00 + Vale Transporte + Vale Refeição (R$ 24/dia) + Seguro',
    requiredBadges: ['Currículo Campeão', 'Google Workspace & E-mail', 'Postura Profissional'],
    dailyDuties: [
      'Classificação, triagem e conferência de documentos físicos e digitais.',
      'Atendimento inicial ao público no balcão para direcionamento de senhas.',
      'Auxílio no preenchimento de formulários eletrônicos de protocolo.',
      'Manutenção organizada dos arquivos setoriais.'
    ],
    lgpdNotice: 'Total respeito à LGPD para menores de 18 anos.'
  },
  {
    id: 'v6',
    title: 'Jovem Aprendiz - Suporte Digital e Atendimento Omnichannel',
    company: 'Hub Tecnologia & E-commerce Curitiba',
    companyAbout: 'Startup inovadora do ecossistema do Vale do Pinhão, com ambiente descontraído e foco no desenvolvimento de habilidades digitais para jovens.',
    neighborhood: 'Portão',
    region: 'Zona Sudoeste',
    modality: 'jovem-aprendiz',
    modalityLabel: 'Jovem Aprendiz (Lei 10.097/00)',
    workload: '20h semanais • Modelo Híbrido (3 dias presencial / 2 dias home office)',
    stipend: 'R$ 980,00 + Ajuda de Custo Home Office + VT + Plano de Desenvolvimento',
    requiredBadges: ['Etiqueta Digital & CNV', 'Atendimento Nota 10'],
    dailyDuties: [
      'Atendimento a chamados de dúvidas de clientes no chat da loja virtual e WhatsApp.',
      'Acompanhamento do status de pedidos e atualização no sistema de CRM.',
      'Interação com clientes nas redes sociais respeitando o guia de tom de voz da marca.',
      'Elaboração de pequenos relatórios semanais de satisfação do usuário.'
    ],
    lgpdNotice: 'Privacidade garantida conforme diretrizes da ANPD.'
  }
];

// --- 3. SIMULADOR DE ENTREVISTAS (TÉCNICA STAR) ---
const INTERVIEW_QUESTIONS = [
  {
    id: 1,
    theme: 'Apresentação Pessoal & Motivação',
    question: 'Conte-me um pouco sobre você: quem é você fora dos estudos e o que te motivou a buscar essa oportunidade?',
    starTip: 'SITUAÇÃO & AÇÃO: Apresente sua rotina escolar, seus interesses pessoais e conecte seu desejo de aprender com a vaga.',
    goodKeywords: ['aprender', 'escola', 'dedicação', 'oportunidade', 'desenvolver', 'responsabilidade', 'crescer', 'estudos'],
    sampleResponse: 'Atualmente curso o ensino médio, gosto muito de aprender coisas novas e busco minha primeira oportunidade para aplicar minha vontade de aprender e construir minha independência profissional.'
  },
  {
    id: 2,
    theme: 'Desafios & Resolução de Problemas',
    question: 'Conte sobre um momento na escola ou na vida em que algo não saiu como planejado. Como você lidou com isso?',
    starTip: 'TÉCNICA STAR (Situação, Tarefa, Ação, Resultado): Explique qual era o problema, o que você fez para resolver com calma e o que aprendeu com a experiência.',
    goodKeywords: ['situação', 'tarefa', 'resolvi', 'ajuda', 'aprendi', 'calma', 'organização', 'consegui', 'resultado'],
    sampleResponse: 'Em um trabalho em grupo escolar, um integrante não pôde comparecer. Em vez de entrar em pânico, reorganizei as tarefas com o time, apresentamos no prazo e tiramos nota máxima.'
  },
  {
    id: 3,
    theme: 'Trabalho em Equipe e Convivência',
    question: 'Como você reage quando discorda da opinião de um colega em um trabalho em grupo ou projeto?',
    starTip: 'FOCO EM ESCUTA ATIVA: Demonstre respeito pela opinião alheia, busque conversar em particular e focar no objetivo do projeto.',
    goodKeywords: ['ouvir', 'respeito', 'conversar', 'equipe', 'objetivo', 'empatia', 'consenso', 'feedback'],
    sampleResponse: 'Procuro ouvir o ponto de vista do colega com empatia e explicar meu raciocínio com calma. Se necessário, buscamos uma solução que una as melhores ideias de ambos para o bem da equipe.'
  }
];

const MENTORS_DATA = [
  {
    name: 'Patrícia Nogueira',
    role: 'Gerente de Gente & Gestão (12 anos em RH)',
    focus: 'Simulação de Entrevistas & Feedback de Currículo',
    slots: ['Quinta-feira às 15:00', 'Sexta-feira às 10:30', 'Segunda-feira às 14:00'],
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80'
  },
  {
    name: 'Rodrigo Brandão',
    role: 'Coordenador de Desenvolvimento Humano e Voluntário',
    focus: 'Planejamento de Carreira & Autoconfiança para Jovens',
    slots: ['Terça-feira às 16:00', 'Quarta-feira às 11:00', 'Sábado às 09:30'],
    avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=150&q=80'
  }
];

const CURITIBA_NEIGHBORHOOD_COORDS = {
  CIC: [-25.5036, -49.3338],
  Boqueirão: [-25.5039, -49.2372],
  Centro: [-25.4284, -49.2733],
  Portão: [-25.4748, -49.2934],
  Tatuquara: [-25.5681, -49.3392],
  Batel: [-25.4431, -49.2842],
  Pinheirinho: [-25.5218, -49.2941],
  'Santa Felicidade': [-25.4005, -49.3323],
  Araucária: [-25.5921, -49.4102],
  'São José dos Pinhais': [-25.5347, -49.2064],
  Pinhais: [-25.4429, -49.1919],
  Colombo: [-25.2917, -49.2242]
};

// --- 4. GERENCIAMENTO DE ESTADO (LOCALSTORAGE) ---
const STATE_KEYS = {
  ENROLLED: 'skillhub_enrolled_courses',
  BADGES: 'skillhub_unlocked_badges',
  PRIVACY: 'skillhub_privacy_settings',
  PROFILE: 'skillhub_user_profile',
  APPLICATIONS: 'skillhub_job_applications'
};

class SkillHubApp {
  constructor() {
    this.enrolledCourses = JSON.parse(localStorage.getItem(STATE_KEYS.ENROLLED)) || {
      'c1': { progress: 100, completed: true, examScore: 100, enrolledAt: '2026-08-15' },
      'c7': { progress: 65, completed: false, examScore: null, enrolledAt: '2026-08-20' }
    };
    
    this.unlockedBadges = JSON.parse(localStorage.getItem(STATE_KEYS.BADGES)) || ['Legislação do Aprendiz'];
    
    this.applications = JSON.parse(localStorage.getItem(STATE_KEYS.APPLICATIONS)) || [];

    this.privacySettings = JSON.parse(localStorage.getItem(STATE_KEYS.PRIVACY)) || {
      publicToRecruiters: true,
      anonymousMode: true,
      neighborhoodOnly: true
    };

    // Perfil local complementar (mantido para dados escolares/LGPD locais + sincronizado com Supabase public.alunos)
    this.userProfile = JSON.parse(localStorage.getItem(STATE_KEYS.PROFILE)) || {
      name: 'Visitante SkillHub',
      cpf: '',
      birthDate: '',
      age: 17,
      email: '',
      phone: '',
      city: 'Curitiba',
      neighborhood: 'Boqueirão',
      schoolName: 'Colégio Estadual Victor do Amaral',
      schoolType: 'Pública Estadual',
      education: 'Ensino Médio (2º Ano)',
      schoolShift: 'Manhã',
      isMinor: true,
      parentConsentSigned: true,
      bio: 'Estudante em busca da primeira oportunidade profissional como Jovem Aprendiz ou Estagiário.',
      isComplete: true
    };

    // Estado da integração com Supabase
    this.session = null;
    this.currentUser = null;
    this.supabaseAluno = null;
    this.alunoState = { loading: false, error: null };

    this.supabaseVagas = [];
    this.vagasState = { loading: true, error: null, source: 'loading' };

    this.supabaseEmpresas = [];
    this.empresasState = { loading: true, error: null };

    this.supabaseCandidaturas = [];
    this.candidaturasState = { loading: true, error: null };

    this.currentTrackFilter = 'all';
    this.currentSimulatorIndex = 0;
    this.selectedNeighborhood = 'all';
    this.selectedModality = 'all';

    this.leafletMap = null;
    this.leafletMarkersLayer = null;
    this.mapLoadState = 'loading';

    this.init();
  }

  init() {
    this.initTheme();
    this.setupNavigation();
    this.setupEventListeners();
    this.renderCoursesCatalog();
    this.renderDashboard();
    this.renderJobsMap();
    this.renderCompaniesList();
    this.renderApplicationsList();
    this.renderSimulator();
    this.renderMentors();
    this.calculateSalary();
    this.updateTopProgressBar();
    this.startBreathingAnimation();

    window.addEventListener('hashchange', () => this.handleRoute());
    this.handleRoute();

    this.setupSupabaseAuthListener();
    this.bootstrapSupabase();
  }

  // --- INTEGRAÇÃO SUPABASE: AUTH & CARREGAMENTO INICIAL ---
  setupSupabaseAuthListener() {
    supabase.auth.onAuthStateChange(async (_event, session) => {
      this.session = session;
      this.currentUser = session?.user || null;

      if (this.currentUser) {
        await Promise.allSettled([
          this.loadSupabaseStudentProfile(),
          this.loadSupabaseApplications()
        ]);
      } else {
        this.supabaseAluno = null;
        this.alunoState = { loading: false, error: null };
        this.renderDashboard();
        await this.loadSupabaseApplications();
      }
    });
  }

  async bootstrapSupabase() {
    try {
      const { data: sessionData, error: sessionErr } = await supabase.auth.getSession();
      if (sessionErr) {
        console.warn('Erro ao verificar sessão Supabase:', sessionErr);
      }
      this.session = sessionData?.session || null;
      this.currentUser = this.session?.user || null;
    } catch (err) {
      console.error('Falha ao obter sessão do Supabase:', err);
    }

    await Promise.allSettled([
      this.loadSupabaseStudentProfile(),
      this.loadSupabaseJobs(),
      this.loadSupabaseCompanies(),
      this.loadSupabaseApplications()
    ]);
  }

  openAuthModal(defaultTab = 'login') {
    const modal = document.getElementById('authModal');
    if (!modal) return;
    this.switchAuthTab(defaultTab);
    this.setAuthFeedback('');
    modal.classList.add('active');
  }

  switchAuthTab(tab) {
    const loginForm = document.getElementById('authLoginForm');
    const regForm = document.getElementById('authRegisterForm');
    const tabLogin = document.getElementById('authTabLogin');
    const tabReg = document.getElementById('authTabRegister');

    if (tab === 'register') {
      if (loginForm) loginForm.style.display = 'none';
      if (regForm) regForm.style.display = 'block';
      tabLogin?.classList.remove('active');
      tabReg?.classList.add('active');
    } else {
      if (loginForm) loginForm.style.display = 'block';
      if (regForm) regForm.style.display = 'none';
      tabLogin?.classList.add('active');
      tabReg?.classList.remove('active');
    }
    this.setAuthFeedback('');
  }

  setAuthFeedback(message, type = 'info') {
    const box = document.getElementById('authFeedbackBanner');
    if (!box) return;
    if (!message) {
      box.style.display = 'none';
      box.textContent = '';
      box.className = 'auth-feedback';
      return;
    }
    box.style.display = 'block';
    box.className = `auth-feedback ${type}`;
    box.textContent = message;
  }

  async handleAuthLogin(event) {
    event.preventDefault();
    const email = document.getElementById('loginEmail')?.value.trim().toLowerCase() || '';
    const password = document.getElementById('loginPassword')?.value || '';
    const submitBtn = document.getElementById('authLoginSubmitBtn');

    if (!email || !password) {
      this.setAuthFeedback('Preencha e-mail e senha para entrar.', 'error');
      return;
    }

    const originalHtml = submitBtn?.innerHTML;
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Autenticando...';
    }
    this.setAuthFeedback('');

    try {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;

      this.session = data.session;
      this.currentUser = data.user;
      await this.loadSupabaseStudentProfile();
      await this.loadSupabaseApplications();

      this.closeModals();
      this.showToast('Login realizado com sucesso via Supabase Auth!', 'success');
    } catch (err) {
      this.setAuthFeedback(formatSupabaseError(err, 'Não foi possível entrar.'), 'error');
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalHtml;
      }
    }
  }

  async handleAuthRegister(event) {
    event.preventDefault();
    const nome = document.getElementById('regNome')?.value.trim() || '';
    const email = document.getElementById('regEmail')?.value.trim().toLowerCase() || '';
    const rawCpf = document.getElementById('regCpf')?.value.trim() || '';
    const cpf = rawCpf.replace(/\D/g, '');
    const telefone = document.getElementById('regTelefone')?.value.trim() || '';
    // Mantém a senha exatamente como digitada (sem regex, trim ou remoção de caracteres especiais como @, #, !, $)
    const password = document.getElementById('regPassword')?.value ?? '';
    const submitBtn = document.getElementById('authRegisterSubmitBtn');

    // Validação das colunas NOT NULL de public.alunos (nome, email), CPF (11 dígitos se informado) e tamanho mínimo da senha
    if (!nome || !email) {
      this.setAuthFeedback('Nome completo e e-mail são campos obrigatórios (NOT NULL).', 'error');
      return;
    }
    if (cpf && cpf.length !== 11) {
      this.setAuthFeedback('O CPF deve conter exatamente 11 dígitos numéricos.', 'error');
      return;
    }
    if (password.length < 6) {
      this.setAuthFeedback('A senha deve ter pelo menos 6 caracteres.', 'error');
      return;
    }

    const originalHtml = submitBtn?.innerHTML;
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Cadastrando aluno...';
    }
    this.setAuthFeedback('');

    try {
      // A palavra-passe é gerida exclusivamente pelo supabase.auth (hash seguro no servidor),
      // evitando guardar senha em texto aberto na coluna alunos.senha_hash.
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            tipo: 'aluno',
            nome,
            cpf: cpf || null,
            telefone: telefone || null
          }
        }
      });

      if (error) throw error;

      if (data.user && Array.isArray(data.user.identities) && data.user.identities.length === 0) {
        this.setAuthFeedback('Este e-mail já está cadastrado. Faça login na aba "Entrar".', 'error');
        return;
      }

      if (data.session && data.user) {
        this.session = data.session;
        this.currentUser = data.user;

        // Garante registro na tabela public.alunos sem gravar senha_hash em texto simples
        await this.upsertAlunoRecord({
          auth_user_id: data.user.id,
          nome,
          email,
          cpf: cpf || null,
          telefone: telefone || null
        });

        await this.loadSupabaseStudentProfile();
        this.closeModals();
        this.showToast(`Bem-vindo(a), ${nome}! Cadastro salvo no Supabase.`, 'success');
      } else {
        this.setAuthFeedback(
          'Cadastro criado no Supabase Auth! Verifique seu e-mail para confirmar a conta e depois faça login.',
          'success'
        );
        this.showToast('Cadastro criado! Confirme seu e-mail para ativar a sessão.', 'info');
      }
    } catch (err) {
      this.setAuthFeedback(formatSupabaseError(err, 'Erro ao cadastrar aluno.'), 'error');
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalHtml;
      }
    }
  }

  async handleLogout() {
    try {
      const { error } = await supabase.auth.signOut();
      if (error) throw error;
      this.session = null;
      this.currentUser = null;
      this.supabaseAluno = null;
      this.renderDashboard();
      await this.loadSupabaseApplications();
      this.showToast('Sessão encerrada com segurança.', 'info');
    } catch (err) {
      this.showToast(formatSupabaseError(err, 'Erro ao sair da conta.'), 'warning');
    }
  }

  togglePasswordVisibility(inputId, btnElem) {
    const input = document.getElementById(inputId);
    if (!input) return;
    const isPassword = input.type === 'password';
    input.type = isPassword ? 'text' : 'password';

    if (btnElem) {
      btnElem.setAttribute('aria-label', isPassword ? 'Ocultar palavra-passe' : 'Mostrar palavra-passe');
      btnElem.setAttribute('aria-pressed', isPassword ? 'true' : 'false');
      const icon = btnElem.querySelector('i');
      if (icon) {
        icon.className = isPassword ? 'fa-regular fa-eye-slash' : 'fa-regular fa-eye';
      }
    }
  }

  setChangePasswordFeedback(message, type = 'info') {
    const box = document.getElementById('changePasswordFeedback');
    if (!box) return;
    if (!message) {
      box.style.display = 'none';
      box.textContent = '';
      box.className = 'auth-feedback';
      return;
    }
    box.style.display = 'block';
    box.className = `auth-feedback ${type}`;
    box.textContent = message;
  }

  openChangePasswordModal() {
    if (!this.currentUser) {
      this.showToast('Faça login com sua conta para alterar a palavra-passe.', 'warning');
      this.openAuthModal('login');
      return;
    }
    const modal = document.getElementById('changePasswordModal');
    const newInput = document.getElementById('newPassword');
    const confirmInput = document.getElementById('confirmNewPassword');
    if (newInput) newInput.value = '';
    if (confirmInput) confirmInput.value = '';
    this.setChangePasswordFeedback('');
    modal?.classList.add('active');
  }

  async handleChangePassword(event) {
    event.preventDefault();
    const newPassword = document.getElementById('newPassword')?.value ?? '';
    const confirmNewPassword = document.getElementById('confirmNewPassword')?.value ?? '';
    const submitBtn = document.getElementById('changePasswordSubmitBtn');

    if (newPassword.length < 6) {
      this.setChangePasswordFeedback('A nova palavra-passe deve ter pelo menos 6 caracteres.', 'error');
      return;
    }
    if (newPassword !== confirmNewPassword) {
      this.setChangePasswordFeedback('A confirmação não coincide com a nova palavra-passe.', 'error');
      return;
    }

    const originalHtml = submitBtn?.innerHTML;
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Atualizando...';
    }
    this.setChangePasswordFeedback('');

    try {
      const { data: userData, error: userErr } = await supabase.auth.getUser();
      if (userErr || !userData?.user) {
        throw new Error('Sessão expirada ou não autenticada. Entre novamente para alterar sua palavra-passe.');
      }

      // Atualiza exclusivamente no Supabase Auth; public.alunos.senha_hash não é alterada
      const { error } = await supabase.auth.updateUser({ password: newPassword });
      if (error) throw error;

      this.setChangePasswordFeedback(
        'Palavra-passe atualizada com sucesso no Supabase Auth! Já pode entrar com a nova senha.',
        'success'
      );
      const newInput = document.getElementById('newPassword');
      const confirmInput = document.getElementById('confirmNewPassword');
      if (newInput) newInput.value = '';
      if (confirmInput) confirmInput.value = '';
      this.showToast('Palavra-passe atualizada com sucesso!', 'success');
    } catch (err) {
      this.setChangePasswordFeedback(
        formatSupabaseError(err, 'Não foi possível atualizar a palavra-passe.'),
        'error'
      );
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalHtml;
      }
    }
  }

  async upsertAlunoRecord({ auth_user_id, nome, email, cpf, telefone }) {
    const cleanCpf = cpf ? String(cpf).replace(/\D/g, '') : '';
    if (cleanCpf && cleanCpf.length !== 11) {
      throw new Error('O CPF deve conter exatamente 11 dígitos numéricos.');
    }

    // Nunca enviar senha_hash em texto simples pelo frontend (o trigger no Supabase sincroniza com auth.users.encrypted_password)
    const payload = {
      auth_user_id,
      nome: nome.trim(),
      email: email.trim().toLowerCase(),
      cpf: cleanCpf || null,
      telefone: telefone ? telefone.trim() : null
    };

    const { data: existing, error: fetchErr } = await supabase
      .from('alunos')
      .select('id_aluno')
      .eq('auth_user_id', auth_user_id)
      .maybeSingle();

    if (fetchErr) throw fetchErr;

    if (existing?.id_aluno) {
      const { data: updated, error: updErr } = await supabase
        .from('alunos')
        .update({
          nome: payload.nome,
          email: payload.email,
          cpf: payload.cpf,
          telefone: payload.telefone
        })
        .eq('id_aluno', existing.id_aluno)
        .select('id_aluno, nome, email, cpf, telefone, data_nascimento, tempo_estudo_minutos, auth_user_id')
        .single();
      if (updErr) throw updErr;
      return updated;
    }

    const { data: inserted, error: insErr } = await supabase
      .from('alunos')
      .insert([payload])
      .select('id_aluno, nome, email, cpf, telefone, data_nascimento, tempo_estudo_minutos, auth_user_id')
      .single();

    if (insErr) throw insErr;
    return inserted;
  }

  async loadSupabaseStudentProfile() {
    if (!this.currentUser) {
      this.supabaseAluno = null;
      this.alunoState = { loading: false, error: null };
      this.renderDashboard();
      return;
    }

    this.alunoState = { loading: true, error: null };
    this.renderDashboard();

    try {
      const { data, error } = await supabase
        .from('alunos')
        .select('id_aluno, nome, email, cpf, telefone, data_nascimento, tempo_estudo_minutos, auth_user_id')
        .eq('auth_user_id', this.currentUser.id)
        .maybeSingle();

      if (error) throw error;

      this.supabaseAluno = data || null;
      this.alunoState = { loading: false, error: null };

      if (data) {
        this.userProfile.name = data.nome || this.userProfile.name;
        this.userProfile.email = data.email || this.userProfile.email;
        this.userProfile.cpf = data.cpf || this.userProfile.cpf;
        this.userProfile.phone = data.telefone || this.userProfile.phone;
        if (data.data_nascimento) this.userProfile.birthDate = data.data_nascimento;
        this.userProfile.isComplete = Boolean(data.nome && data.email);
        this.saveState();
      } else {
        const meta = this.currentUser.user_metadata || {};
        this.userProfile.name = meta.nome || this.currentUser.email?.split('@')[0] || this.userProfile.name;
        this.userProfile.email = this.currentUser.email || this.userProfile.email;
      }
    } catch (err) {
      this.alunoState = {
        loading: false,
        error: formatSupabaseError(err, 'Erro ao ler dados da tabela public.alunos.')
      };
    }

    this.renderDashboard();
  }

  async syncCurrentAlunoProfile() {
    if (!this.currentUser) {
      this.openAuthModal('login');
      return;
    }
    const meta = this.currentUser.user_metadata || {};
    const nome = (this.userProfile.name && this.userProfile.name !== 'Visitante SkillHub')
      ? this.userProfile.name
      : (meta.nome || this.currentUser.email?.split('@')[0] || 'Aluno SkillHub');
    const email = this.currentUser.email || this.userProfile.email;

    if (!nome || !email) {
      this.showToast('Nome e e-mail são obrigatórios para criar o perfil em alunos.', 'warning');
      return;
    }

    this.alunoState = { loading: true, error: null };
    this.renderDashboard();

    try {
      this.supabaseAluno = await this.upsertAlunoRecord({
        auth_user_id: this.currentUser.id,
        nome,
        email,
        cpf: this.userProfile.cpf || meta.cpf || null,
        telefone: this.userProfile.phone || meta.telefone || null
      });
      this.alunoState = { loading: false, error: null };
      this.showToast('Cadastro sincronizado com public.alunos no Supabase!', 'success');
    } catch (err) {
      this.alunoState = { loading: false, error: formatSupabaseError(err) };
      this.showToast(this.alunoState.error, 'warning');
    }
    this.renderDashboard();
  }

  async loadSupabaseJobs() {
    this.vagasState = { loading: true, error: null, source: 'loading' };
    this.renderJobsMap();

    try {
      const { data, error } = await supabase
        .from('vagas')
        .select(`
          id_vaga,
          id_empresa,
          titulo,
          descricao,
          status,
          bairro_vaga,
          data_criacao,
          empresas (
            id_empresa,
            razao_social,
            validado_cnpj
          ),
          vagas_badges_requeridas (
            id_badge,
            badges (
              id_badge,
              titulo
            )
          )
        `)
        .eq('status', 'ATIVA')
        .order('data_criacao', { ascending: false });

      if (error) throw error;

      const mapped = (data || []).map((row) => {
        const badgesList = (row.vagas_badges_requeridas || [])
          .map((item) => item.badges?.titulo)
          .filter(Boolean);
        const tituloLower = (row.titulo || '').toLowerCase();
        const isEstagio = tituloLower.includes('estág') || tituloLower.includes('estag');

        return {
          id: String(row.id_vaga),
          dbId: Number(row.id_vaga),
          isSupabase: true,
          title: row.titulo,
          company: row.empresas?.razao_social || 'Empresa Parceira SkillHub',
          validadoCnpj: Boolean(row.empresas?.validado_cnpj),
          companyAbout: row.empresas?.validado_cnpj
            ? 'Empresa parceira com CNPJ validado na plataforma SkillHub.'
            : 'Empresa cadastrada na plataforma SkillHub Curitiba & RMC.',
          neighborhood: row.bairro_vaga || 'Curitiba',
          region: 'Curitiba & RMC',
          modality: isEstagio ? 'estagio' : 'jovem-aprendiz',
          modalityLabel: isEstagio ? 'Estágio (Lei 11.788/08)' : 'Jovem Aprendiz (Lei 10.097/00)',
          workload: 'Jornada compatível com o turno escolar',
          stipend: 'Conforme edital da empresa parceira',
          requiredBadges: badgesList.length > 0 ? badgesList : ['Legislação do Aprendiz'],
          dailyDuties: [row.descricao || 'Atividades de apoio profissional e aprendizado prático.'],
          lgpdNotice: 'Candidatura segura: seus dados seguem as diretrizes da LGPD (Lei nº 13.709/2018).'
        };
      });

      this.supabaseVagas = mapped;
      this.vagasState = {
        loading: false,
        error: null,
        source: mapped.length > 0 ? 'supabase' : 'empty'
      };
      this.syncNeighborhoodFilterOptions();
    } catch (err) {
      this.supabaseVagas = [];
      this.vagasState = {
        loading: false,
        error: formatSupabaseError(err, 'Erro ao consultar vagas no Supabase.'),
        source: 'error'
      };
    }

    this.renderJobsMap();
  }

  syncNeighborhoodFilterOptions() {
    const selectElem = document.getElementById('jobNeighborhoodSelect');
    if (!selectElem) return;
    const baseBairros = ['CIC', 'Boqueirão', 'Centro', 'Portão', 'Tatuquara', 'Batel'];
    const dynamicBairros = this.supabaseVagas.map(v => v.neighborhood).filter(Boolean);
    const allBairros = Array.from(new Set([...baseBairros, ...dynamicBairros]));
    const current = selectElem.value || 'all';

    selectElem.innerHTML = `
      <option value="all">Todos os Bairros de Curitiba</option>
      ${allBairros.map(b => `<option value="${escapeHtml(b)}">${escapeHtml(b)}</option>`).join('')}
    `;
    selectElem.value = allBairros.includes(current) || current === 'all' ? current : 'all';
  }

  async loadSupabaseCompanies() {
    this.empresasState = { loading: true, error: null };
    this.renderCompaniesList();

    try {
      const { data, error } = await supabase
        .from('empresas')
        .select('id_empresa, razao_social, cnpj, validado_cnpj')
        .order('validado_cnpj', { ascending: false })
        .order('razao_social', { ascending: true })
        .limit(24);

      if (error) throw error;

      this.supabaseEmpresas = data || [];
      this.empresasState = { loading: false, error: null };
    } catch (err) {
      this.supabaseEmpresas = [];
      this.empresasState = {
        loading: false,
        error: formatSupabaseError(err, 'Erro ao carregar empresas parceiras do Supabase.')
      };
    }

    this.renderCompaniesList();
  }

  async loadSupabaseApplications() {
    this.candidaturasState = { loading: true, error: null };
    this.renderApplicationsList();

    try {
      const { data: userData, error: userErr } = await supabase.auth.getUser();
      if (userErr || !userData?.user) {
        this.supabaseCandidaturas = [];
        this.candidaturasState = { loading: false, error: null };
        this.renderApplicationsList();
        this.renderJobsMap();
        return;
      }

      const { data, error } = await supabase
        .from('candidaturas')
        .select('id, user_id, vaga_id, vaga_titulo, empresa_nome, protocolo, curriculo_tipo, carta_apresentacao, status, created_at')
        .eq('user_id', userData.user.id)
        .order('created_at', { ascending: false })
        .limit(25);

      if (error) throw error;

      this.supabaseCandidaturas = data || [];
      this.candidaturasState = { loading: false, error: null };
    } catch (err) {
      this.supabaseCandidaturas = [];
      this.candidaturasState = {
        loading: false,
        error: formatSupabaseError(err, 'Erro ao carregar candidaturas do Supabase.')
      };
    }

    this.renderApplicationsList();
    this.renderJobsMap();
  }

  // --- CONTROLE DE TEMA CLARO E ESCURO ---
  initTheme() {
    const savedTheme = localStorage.getItem('skillhub_theme') || 'dark';
    document.documentElement.setAttribute('data-theme', savedTheme);
    document.documentElement.classList.toggle('dark', savedTheme === 'dark');
    document.documentElement.classList.toggle('light', savedTheme === 'light');
    if (document.body) {
      document.body.setAttribute('data-theme', savedTheme);
    }
    this.updateThemeButton(savedTheme);
  }

  toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme') || 'dark';
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    document.documentElement.classList.toggle('dark', next === 'dark');
    document.documentElement.classList.toggle('light', next === 'light');
    if (document.body) {
      document.body.setAttribute('data-theme', next);
    }
    localStorage.setItem('skillhub_theme', next);
    this.updateThemeButton(next);
    this.showToast(`Modo ${next === 'dark' ? 'Escuro' : 'Claro'} ativado!`, 'info');
  }

  updateThemeButton(theme) {
    const btn = document.getElementById('themeToggleBtn');
    if (btn) {
      if (theme === 'light') {
        btn.innerHTML = '<i class="fa-solid fa-moon" style="color: #6D28D9;"></i> <span>Tema Escuro</span>';
        btn.setAttribute('title', 'Mudar para Tema Escuro');
      } else {
        btn.innerHTML = '<i class="fa-solid fa-sun" style="color: #F59E0B;"></i> <span>Tema Claro</span>';
        btn.setAttribute('title', 'Mudar para Tema Claro');
      }
    }
  }

  // --- NAVEGAÇÃO SPA ---
  setupNavigation() {
    const navLinks = document.querySelectorAll('.nav-link, .spa-nav-trigger');
    navLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        const target = link.getAttribute('href');
        if (target && target.startsWith('#')) {
          e.preventDefault();
          window.location.hash = target;
          
          const mobileNav = document.getElementById('mainNav');
          if (mobileNav) mobileNav.classList.remove('open');
        }
      });
    });

    const mobileBtn = document.getElementById('mobileMenuBtn');
    if (mobileBtn) {
      mobileBtn.addEventListener('click', () => {
        const nav = document.getElementById('mainNav');
        nav.classList.toggle('open');
      });
    }
  }

  handleRoute() {
    let hash = window.location.hash || '#home';
    let targetId = hash.substring(1);
    
    // Suporte tanto a #trilhas quanto #cursos
    if (targetId === 'trilhas') {
      targetId = 'cursos';
    }
    
    const pages = document.querySelectorAll('.page-view');
    let pageFound = false;

    pages.forEach(page => {
      if (page.id === targetId) {
        page.classList.add('active');
        pageFound = true;
      } else {
        page.classList.remove('active');
      }
    });

    if (!pageFound) {
      const homePage = document.getElementById('home');
      if (homePage) homePage.classList.add('active');
    }

    document.querySelectorAll('.nav-link').forEach(link => {
      const href = link.getAttribute('href');
      if (href === hash || (targetId === 'cursos' && (href === '#cursos' || href === '#trilhas'))) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });

    if (targetId === 'vagas') {
      setTimeout(() => {
        this.renderJobsMap();
        if (this.leafletMap) {
          try {
            this.leafletMap.invalidateSize();
          } catch {}
        }
      }, 60);
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // --- BARRA DE PROGRESSO DO TOPO ---
  updateTopProgressBar() {
    const totalBadgesPossible = COURSES_DATA.length;
    const earnedCount = this.unlockedBadges.length;
    const percent = Math.min(100, Math.round((earnedCount / totalBadgesPossible) * 100));

    const fillElem = document.getElementById('topProgressFill');
    const textElem = document.getElementById('topProgressText');

    if (fillElem) fillElem.style.width = `${percent}%`;
    if (textElem) textElem.innerHTML = `<strong>${earnedCount} de ${totalBadgesPossible}</strong> Badges conquistadas (${percent}%)`;
  }

  // --- CATÁLOGO DE CURSOS (FUNDAÇÃO BRADESCO) ---
  renderCoursesCatalog() {
    const container = document.getElementById('coursesGrid');
    if (!container) return;

    const searchTerm = (document.getElementById('courseSearchInput')?.value || '').toLowerCase();
    const durationFilter = document.getElementById('filterDuration')?.value || 'all';
    const levelFilter = document.getElementById('filterLevel')?.value || 'all';

    const filtered = COURSES_DATA.filter(course => {
      const matchesTrack = this.currentTrackFilter === 'all' || course.track === this.currentTrackFilter;
      const matchesSearch = course.title.toLowerCase().includes(searchTerm) || 
                            course.description.toLowerCase().includes(searchTerm) ||
                            course.badgeName.toLowerCase().includes(searchTerm);
      
      let matchesDuration = true;
      const hours = parseInt(course.duration);
      if (durationFilter === 'short') matchesDuration = hours <= 10;
      if (durationFilter === 'medium') matchesDuration = hours > 10 && hours <= 15;
      if (durationFilter === 'long') matchesDuration = hours > 15;

      let matchesLevel = true;
      if (levelFilter !== 'all') {
        matchesLevel = course.level.toLowerCase() === levelFilter.toLowerCase();
      }

      return matchesTrack && matchesSearch && matchesDuration && matchesLevel;
    });

    // Ordenação: cursos mais fáceis (Iniciante) antes dos cursos complexos (Avançado)
    const levelWeight = { 'Iniciante': 1, 'Intermediário': 2, 'Avançado': 3 };
    filtered.sort((a, b) => {
      const weightA = levelWeight[a.level || 'Iniciante'] || 99;
      const weightB = levelWeight[b.level || 'Iniciante'] || 99;
      return weightA - weightB;
    });

    if (filtered.length === 0) {
      container.innerHTML = `
        <div style="grid-column: 1/-1; text-align: center; padding: 3rem; background: var(--card-bg); color: var(--text-main); border-radius: 12px; border: 1px dashed var(--card-border);">
          <i class="fa-solid fa-search" style="font-size: 2.5rem; color: var(--purple-primary); margin-bottom: 1rem;"></i>
          <h4 style="color: var(--text-main); margin-bottom: 0.5rem;">Nenhum curso encontrado com esses filtros</h4>
          <p style="color: var(--text-muted); font-size: 0.9rem;">Tente buscar por outro termo ou limpar os filtros de duração/nível.</p>
        </div>
      `;
      return;
    }

    container.innerHTML = filtered.map(course => {
      const isEnrolled = !!this.enrolledCourses[course.id];
      const isCompleted = isEnrolled && this.enrolledCourses[course.id].completed;
      const progress = isEnrolled ? this.enrolledCourses[course.id].progress : 0;

      let actionButtonHtml = '';
      if (isCompleted) {
        actionButtonHtml = `
          <div class="enrolled-badge" style="width: 100%;">
            <i class="fa-solid fa-circle-check"></i> Certificado Ativo (${course.badgeName})
          </div>
        `;
      } else if (isEnrolled && progress >= 100) {
        actionButtonHtml = `
          <button class="btn btn-coral btn-sm" onclick="app.openCourseExam('${course.id}')" style="width: 100%;">
            <i class="fa-solid fa-clipboard-check"></i> Fazer Avaliação Final (Média 70%)
          </button>
        `;
      } else if (isEnrolled) {
        actionButtonHtml = `
          <button class="btn btn-deep-cyan btn-sm" onclick="app.continueCourse('${course.id}')" style="width: 100%;">
            <i class="fa-solid fa-play"></i> Continuar Aulas (${progress}%)
          </button>
        `;
      } else {
        actionButtonHtml = `
          <button class="btn btn-primary btn-sm" onclick="app.enrollCourse('${course.id}')" style="width: 100%;">
            <i class="fa-solid fa-plus"></i> Matricular-se Grátis
          </button>
        `;
      }

      return `
        <div class="course-card" data-id="${course.id}">
          <div class="course-card-header">
            <div class="course-badge-icon" style="background: var(--soft-teal); color: var(--primary-cyan);">
              <i class="fa-solid ${course.badgeIcon}"></i>
            </div>
            <span class="badge-tag ${course.accentColor}">${course.level}</span>
          </div>
          <div class="course-card-body">
            <span class="course-category-tag">${course.trackName}</span>
            <h3 class="course-title">${course.title}</h3>
            <p class="course-desc">${course.description}</p>
            <div class="course-meta">
              <span class="course-meta-item"><i class="fa-regular fa-clock"></i> ${course.duration}</span>
              <span class="course-meta-item"><i class="fa-solid fa-graduation-cap"></i> ${course.format}</span>
            </div>
            <div class="course-actions">
              ${actionButtonHtml}
              <button class="btn btn-outline btn-sm" onclick="app.openCourseDetails('${course.id}')" title="Ver Ementa Fundação Bradesco">
                <i class="fa-regular fa-file-lines"></i> Ementa
              </button>
            </div>
          </div>
        </div>
      `;
    }).join('');
  }

  // --- INSCRIÇÃO & PROGRESSO DE CURSO ---
  enrollCourse(courseId) {
    const course = COURSES_DATA.find(c => c.id === courseId);
    if (!course) return;

    this.enrolledCourses[courseId] = {
      progress: 0,
      completed: false,
      examScore: null,
      enrolledAt: new Date().toISOString().split('T')[0]
    };

    this.saveState();
    this.renderCoursesCatalog();
    this.renderDashboard();
    this.showToast(`Matrícula confirmada no curso "${course.title}"! Bons estudos.`, 'success');
  }

  continueCourse(courseId) {
    const course = COURSES_DATA.find(c => c.id === courseId);
    if (!course) return;

    let current = this.enrolledCourses[courseId].progress;
    current += 35;

    if (current >= 100) {
      current = 100;
      this.enrolledCourses[courseId].progress = 100;
      this.showToast(`Aulas concluídas em "${course.title}"! Agora realize a Avaliação Final para emitir a Badge.`, 'info');
    } else {
      this.enrolledCourses[courseId].progress = current;
      this.showToast(`Progresso atualizado em "${course.title}": ${current}% concluído!`, 'info');
    }

    this.saveState();
    this.renderCoursesCatalog();
    this.renderDashboard();
    this.updateTopProgressBar();
  }

  // --- AVALIAÇÃO FINAL (QUIZ 70% ESTILO FUNDAÇÃO BRADESCO - SÓ APÓS 100% DOS MÓDULOS) ---
  openCourseExam(courseId) {
    const course = COURSES_DATA.find(c => c.id === courseId);
    if (!course || !course.quiz) return;

    const enrolled = this.enrolledCourses[courseId];
    if (!enrolled || enrolled.progress < 100) {
      this.showToast(`🔒 Avaliação Bloqueada: Conclua todas as aulas do curso "${course.title}" para liberar o teste e emitir sua Badge!`, 'warning');
      return;
    }

    const modal = document.getElementById('quizModal');
    const title = document.getElementById('quizModalTitle');
    const body = document.getElementById('quizModalBody');

    if (!modal || !body) return;

    title.textContent = `Avaliação Final: ${course.title}`;
    
    body.innerHTML = `
      <div style="background: var(--soft-teal); border: 1px solid rgba(0,168,150,0.3); padding: 1rem; border-radius: 8px; margin-bottom: 1.5rem; font-size: 0.88rem; color: #064E3B;">
        <i class="fa-solid fa-graduation-cap"></i> <strong>Critério Fundação Bradesco:</strong> Para conquistar a Badge "${course.badgeName}" e o Certificado Oficial, você precisa atingir aproveitamento mínimo de <strong>70%</strong>.
      </div>

      <form id="courseExamForm">
        ${course.quiz.map((q, qIndex) => `
          <div style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid var(--border-color);">
            <h4 style="font-size: 1rem; color: var(--deep-cyan); margin-bottom: 0.75rem;">
              Questão ${qIndex + 1}: ${q.question}
            </h4>
            ${q.options.map((opt, optIndex) => `
              <label class="quiz-option-label">
                <input type="radio" name="question_${qIndex}" value="${optIndex}" required />
                <span style="font-size: 0.88rem; color: var(--text-primary);">${opt}</span>
              </label>
            `).join('')}
          </div>
        `).join('')}
      </form>
    `;

    const submitBtn = document.getElementById('quizSubmitBtn');
    if (submitBtn) {
      submitBtn.onclick = () => this.submitCourseExam(courseId);
    }

    modal.classList.add('active');
  }

  submitCourseExam(courseId) {
    const course = COURSES_DATA.find(c => c.id === courseId);
    if (!course || !course.quiz) return;

    const form = document.getElementById('courseExamForm');
    if (!form) return;

    let correctCount = 0;
    const totalQuestions = course.quiz.length;

    for (let i = 0; i < totalQuestions; i++) {
      const selected = form.querySelector(`input[name="question_${i}"]:checked`);
      if (!selected) {
        this.showToast('Por favor, responda a todas as questões antes de finalizar.', 'warning');
        return;
      }
      if (parseInt(selected.value) === course.quiz[i].correct) {
        correctCount++;
      }
    }

    const scorePercentage = Math.round((correctCount / totalQuestions) * 100);

    if (scorePercentage >= 70) {
      this.enrolledCourses[courseId].completed = true;
      this.enrolledCourses[courseId].progress = 100;
      this.enrolledCourses[courseId].examScore = scorePercentage;

      if (!this.unlockedBadges.includes(course.badgeName)) {
        this.unlockedBadges.push(course.badgeName);
      }

      this.saveState();
      this.closeModals();
      this.renderCoursesCatalog();
      this.renderDashboard();
      this.renderJobsMap();
      this.updateTopProgressBar();

      this.showToast(`🎉 APROVADO! Aproveitamento de ${scorePercentage}%. A Badge "${course.badgeName}" foi adicionada ao seu perfil!`, 'success');
      this.previewCertificate(course.badgeName);
    } else {
      this.showToast(`Nota: ${scorePercentage}%. Você precisa de no mínimo 70% para ser aprovado. Revise as aulas e tente novamente!`, 'warning');
    }
  }

  // --- PAINEL DO ALUNO & INTEGRAÇÃO COM public.alunos ---
  updateHeaderUserState() {
    const headerAvatar = document.getElementById('headerUserAvatar');
    const headerName = document.getElementById('headerUserName');
    const headerRole = document.getElementById('headerUserRole');
    const authHeaderBtn = document.getElementById('authHeaderBtn');

    const activeName = this.supabaseAluno?.nome || this.currentUser?.user_metadata?.nome || this.userProfile.name || 'Visitante';
    const initials = activeName
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map(part => part[0].toUpperCase())
      .join('') || 'SH';

    if (headerAvatar) headerAvatar.textContent = initials;
    if (headerName) headerName.textContent = this.currentUser ? activeName : 'Visitante';
    if (headerRole) {
      headerRole.textContent = this.currentUser
        ? (this.supabaseAluno ? `Aluno #${this.supabaseAluno.id_aluno} • Conectado` : 'Sessão Supabase ativa')
        : 'Faça login ou cadastre-se';
    }

    if (authHeaderBtn) {
      if (this.currentUser) {
        authHeaderBtn.innerHTML = '<i class="fa-solid fa-right-from-bracket"></i> <span>Sair</span>';
        authHeaderBtn.setAttribute('title', 'Encerrar sessão do Supabase Auth');
        authHeaderBtn.onclick = () => this.handleLogout();
      } else {
        authHeaderBtn.innerHTML = '<i class="fa-solid fa-right-to-bracket"></i> <span>Entrar / Cadastrar</span>';
        authHeaderBtn.setAttribute('title', 'Entrar ou Cadastrar Aluno');
        authHeaderBtn.onclick = () => this.openAuthModal('login');
      }
    }
  }

  renderDashboard() {
    this.updateHeaderUserState();

    const enrolledListElem = document.getElementById('enrolledCoursesGrid');
    const badgesGridElem = document.getElementById('unlockedBadgesGrid');
    const totalEnrolledCount = Object.keys(this.enrolledCourses).length;

    const dashEnrolledStat = document.getElementById('dashEnrolledCount');
    const dashBadgesStat = document.getElementById('dashBadgesCount');
    if (dashEnrolledStat) dashEnrolledStat.textContent = totalEnrolledCount;
    if (dashBadgesStat) dashBadgesStat.textContent = this.unlockedBadges.length;

    const activeName = this.supabaseAluno?.nome || this.currentUser?.user_metadata?.nome || this.userProfile.name || 'Visitante SkillHub';
    const initials = activeName
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map(part => part[0].toUpperCase())
      .join('') || 'SH';

    const dashAvatar = document.getElementById('dashAvatar');
    const dashName = document.getElementById('dashStudentName');
    const dashMeta = document.getElementById('dashStudentMeta');
    const dashAuthBtn = document.getElementById('dashAuthActionBtn');

    if (dashAvatar) dashAvatar.textContent = initials;
    if (dashName) dashName.textContent = activeName;
    if (dashMeta) {
      dashMeta.innerHTML = this.currentUser
        ? `<i class="fa-solid fa-circle-check" style="color: var(--accent-green);"></i> Autenticado como <strong>${escapeHtml(this.currentUser.email)}</strong> • ${escapeHtml(this.userProfile.neighborhood || 'Curitiba')}/PR`
        : '<i class="fa-solid fa-database"></i> Conecte-se para sincronizar seu cadastro com o Supabase';
    }
    if (dashAuthBtn) {
      if (this.currentUser) {
        dashAuthBtn.className = 'btn btn-outline btn-sm';
        dashAuthBtn.innerHTML = '<i class="fa-solid fa-right-from-bracket"></i> Sair da Conta';
        dashAuthBtn.onclick = () => this.handleLogout();
      } else {
        dashAuthBtn.className = 'btn btn-primary btn-sm';
        dashAuthBtn.innerHTML = '<i class="fa-solid fa-right-to-bracket"></i> Entrar / Cadastrar';
        dashAuthBtn.onclick = () => this.openAuthModal('login');
      }
    }

    // Card de Dados Reais do Aluno em public.alunos
    const supabaseAlunoCard = document.getElementById('supabaseAlunoCard');
    if (supabaseAlunoCard) {
      if (this.alunoState.loading) {
        supabaseAlunoCard.innerHTML = `
          <div style="display: flex; align-items: center; gap: 0.75rem; color: var(--text-muted);">
            <i class="fa-solid fa-spinner fa-spin"></i>
            <span>Carregando dados da tabela <code>public.alunos</code>...</span>
          </div>
        `;
      } else if (this.alunoState.error) {
        supabaseAlunoCard.innerHTML = `
          <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 1rem;">
            <div>
              <strong style="color: var(--accent-coral);"><i class="fa-solid fa-triangle-exclamation"></i> Erro ao consultar <code>public.alunos</code></strong>
              <p style="font-size: 0.85rem; color: var(--text-muted); margin-top: 0.25rem;">${escapeHtml(this.alunoState.error)}</p>
            </div>
            <button class="btn btn-outline btn-sm" onclick="app.loadSupabaseStudentProfile()">
              <i class="fa-solid fa-rotate"></i> Tentar Novamente
            </button>
          </div>
        `;
      } else if (this.currentUser && this.supabaseAluno) {
        const a = this.supabaseAluno;
        supabaseAlunoCard.innerHTML = `
          <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 0.75rem; margin-bottom: 0.75rem;">
            <span class="badge-tag cyan"><i class="fa-solid fa-database"></i> Sincronizado com public.alunos (ID #${escapeHtml(a.id_aluno)})</span>
            <span style="font-size: 0.78rem; color: var(--text-muted);"><i class="fa-solid fa-lock"></i> Senha protegida no Supabase Auth (<code>senha_hash</code> sem texto aberto)</span>
          </div>
          <div class="supabase-aluno-grid">
            <div class="supabase-field-box"><small>Nome (NOT NULL)</small><strong>${escapeHtml(a.nome)}</strong></div>
            <div class="supabase-field-box"><small>E-mail (NOT NULL)</small><strong>${escapeHtml(a.email)}</strong></div>
            <div class="supabase-field-box"><small>CPF</small><strong>${escapeHtml(a.cpf || 'Não informado')}</strong></div>
            <div class="supabase-field-box"><small>Telefone</small><strong>${escapeHtml(a.telefone || 'Não informado')}</strong></div>
          </div>
        `;
      } else if (this.currentUser && !this.supabaseAluno) {
        supabaseAlunoCard.innerHTML = `
          <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 1rem;">
            <div>
              <strong>Sessão ativa, mas sem linha vinculada em <code>public.alunos</code></strong>
              <p style="font-size: 0.85rem; color: var(--text-muted); margin-top: 0.25rem;">
                Clique ao lado para criar/sincronizar seu registro com os campos obrigatórios (<code>nome</code>, <code>email</code>, <code>auth_user_id</code>).
              </p>
            </div>
            <button class="btn btn-primary btn-sm" onclick="app.syncCurrentAlunoProfile()">
              <i class="fa-solid fa-cloud-arrow-up"></i> Sincronizar Aluno no Supabase
            </button>
          </div>
        `;
      } else {
        supabaseAlunoCard.innerHTML = `
          <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 1rem;">
            <div>
              <strong><i class="fa-solid fa-user-lock"></i> Autenticação necessária para ler/editar <code>public.alunos</code></strong>
              <p style="font-size: 0.85rem; color: var(--text-muted); margin-top: 0.25rem;">
                Por segurança (RLS <code>auth_user_id = auth.uid()</code>), cada aluno acessa apenas o próprio cadastro e senhas são geridas pelo <code>supabase.auth</code>.
              </p>
            </div>
            <div style="display: flex; gap: 0.5rem;">
              <button class="btn btn-outline btn-sm" onclick="app.openAuthModal('login')">Entrar</button>
              <button class="btn btn-primary btn-sm" onclick="app.openAuthModal('register')">Cadastrar Aluno</button>
            </div>
          </div>
        `;
      }
    }

    // Atualizar Card de Status Burocrático
    const statusBox = document.getElementById('bureaucracyStatusBox');
    if (statusBox) {
      if (this.userProfile.isComplete && this.userProfile.parentConsentSigned) {
        statusBox.innerHTML = `
          <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 1rem;">
            <div>
              <h4><i class="fa-solid fa-circle-check" style="color: var(--accent-green);"></i> Cadastro Escolar & LGPD Validado</h4>
              <p style="font-size: 0.85rem; color: var(--text-muted); margin-top: 0.25rem;">
                Escolaridade: ${escapeHtml(this.userProfile.education)} • Turno ${escapeHtml(this.userProfile.schoolShift)} • Bairro ${escapeHtml(this.userProfile.neighborhood)}
              </p>
            </div>
            <button class="btn btn-outline btn-sm" onclick="app.openEditProfileModal()">
              <i class="fa-solid fa-pen-to-square"></i> Atualizar Dados
            </button>
          </div>
        `;
      } else {
        statusBox.innerHTML = `
          <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 1rem;">
            <div>
              <h4 style="color: var(--accent-amber);"><i class="fa-solid fa-triangle-exclamation"></i> Pendência no Cadastro Obrigatório</h4>
              <p style="font-size: 0.85rem; color: var(--text-muted); margin-top: 0.25rem;">
                Preencha seu nome, e-mail, escolaridade e aceite o consentimento LGPD para liberar candidaturas a vagas.
              </p>
            </div>
            <button class="btn btn-coral btn-sm" onclick="app.openEditProfileModal()">
              <i class="fa-solid fa-id-card"></i> Completar Cadastro Agora
            </button>
          </div>
        `;
      }
    }

    // Renderizar Cursos em Andamento
    if (enrolledListElem) {
      const enrolledKeys = Object.keys(this.enrolledCourses);
      if (enrolledKeys.length === 0) {
        enrolledListElem.innerHTML = `
          <div class="empty-state-box">
            <p>Você ainda não está matriculado em nenhum curso.</p>
            <a href="#cursos" class="btn btn-primary btn-sm spa-nav-trigger" style="margin-top: 1rem;">
              Explorar Catálogo de Trilhas
            </a>
          </div>
        `;
      } else {
        enrolledListElem.innerHTML = enrolledKeys.map(courseId => {
          const course = COURSES_DATA.find(c => c.id === courseId);
          if (!course) return '';
          const info = this.enrolledCourses[courseId];

          return `
            <div class="my-course-card">
              <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 0.5rem;">
                <div>
                  <span class="course-category-tag">${course.trackName}</span>
                  <h4 style="font-size: 1rem; margin-top: 0.2rem;">${course.title}</h4>
                </div>
                <span class="badge-tag ${info.completed ? 'accent-light' : 'cyan'}">
                  ${info.completed ? '<i class="fa-solid fa-check"></i> Concluído (' + (info.examScore || 100) + '%)' : info.progress + '%'}
                </span>
              </div>

              <div class="progress-track">
                <div class="progress-fill" style="width: ${info.progress}%;"></div>
              </div>
              <div class="progress-label-row">
                <span>Progresso Teórico e Prático</span>
                <span>${info.progress}%</span>
              </div>

              <div>
                ${info.completed ? `
                  <button class="btn btn-outline btn-sm" onclick="app.previewCertificate('${escapeHtml(course.badgeName)}')">
                    <i class="fa-solid fa-award"></i> Ver Certificado Oficial
                  </button>
                ` : info.progress >= 100 ? `
                  <button class="btn btn-coral btn-sm" onclick="app.openCourseExam('${course.id}')">
                    <i class="fa-solid fa-clipboard-check"></i> Fazer Avaliação Final (Média 70%)
                  </button>
                ` : `
                  <button class="btn btn-primary btn-sm" onclick="app.continueCourse('${course.id}')">
                    <i class="fa-solid fa-play"></i> Assistir Próxima Aula (+35%)
                  </button>
                `}
              </div>
            </div>
          `;
        }).join('');
      }
    }

    // Galeria de Badges
    if (badgesGridElem) {
      badgesGridElem.innerHTML = COURSES_DATA.map(course => {
        const isUnlocked = this.unlockedBadges.includes(course.badgeName);
        return `
          <div class="badge-item-card ${isUnlocked ? 'unlocked' : ''}">
            <div class="badge-icon-circle">
              <i class="fa-solid ${course.badgeIcon}"></i>
            </div>
            <div class="badge-title-text">${course.badgeName}</div>
            <div class="badge-status-text">
              ${isUnlocked ? '<i class="fa-solid fa-circle-check"></i> Conquistada' : '<i class="fa-solid fa-lock"></i> Bloqueada'}
            </div>
          </div>
        `;
      }).join('');
    }

    const privacyToggle = document.getElementById('privacyRecruiterToggle');
    if (privacyToggle) {
      privacyToggle.checked = this.privacySettings.publicToRecruiters;
    }

    this.renderApplicationsList();
  }

  // --- MODAL DE EDIÇÃO DE CADASTRO DO ALUNO (SINCRONIZADO COM public.alunos) ---
  openEditProfileModal() {
    const modal = document.getElementById('profileModal');
    const body = document.getElementById('profileModalBody');
    if (!modal || !body) return;

    const currentName = this.supabaseAluno?.nome || this.userProfile.name || '';
    const currentEmail = this.supabaseAluno?.email || this.currentUser?.email || this.userProfile.email || '';
    const currentCpf = this.supabaseAluno?.cpf || this.userProfile.cpf || '';
    const currentPhone = this.supabaseAluno?.telefone || this.userProfile.phone || '';

    body.innerHTML = `
      <form id="bureaucracyProfileForm">
        <div class="form-grid-2">
          <div class="form-group">
            <label for="profName">Nome Completo do Aluno * <small>(NOT NULL)</small></label>
            <input type="text" id="profName" value="${escapeHtml(currentName)}" required />
          </div>
          <div class="form-group">
            <label for="profEmail">E-mail * <small>(NOT NULL)</small></label>
            <input type="email" id="profEmail" value="${escapeHtml(currentEmail)}" ${this.currentUser ? 'readonly' : ''} required />
          </div>
        </div>

        <div class="form-grid-2">
          <div class="form-group">
            <label for="profCpf">CPF</label>
            <input type="text" id="profCpf" value="${escapeHtml(currentCpf)}" placeholder="000.000.000-00" />
          </div>
          <div class="form-group">
            <label for="profPhone">Telefone / WhatsApp</label>
            <input type="text" id="profPhone" value="${escapeHtml(currentPhone)}" placeholder="(41) 99999-9999" />
          </div>
        </div>

        <div class="form-grid-2">
          <div class="form-group">
            <label for="profBirth">Data de Nascimento</label>
            <input type="date" id="profBirth" value="${escapeHtml(this.userProfile.birthDate || '')}" />
          </div>
          <div class="form-group">
            <label for="profNeighborhood">Bairro de Residência (Curitiba)</label>
            <select id="profNeighborhood">
              <option value="Boqueirão" ${this.userProfile.neighborhood === 'Boqueirão' ? 'selected' : ''}>Boqueirão</option>
              <option value="CIC" ${this.userProfile.neighborhood === 'CIC' ? 'selected' : ''}>CIC</option>
              <option value="Centro" ${this.userProfile.neighborhood === 'Centro' ? 'selected' : ''}>Centro</option>
              <option value="Batel" ${this.userProfile.neighborhood === 'Batel' ? 'selected' : ''}>Batel</option>
              <option value="Portão" ${this.userProfile.neighborhood === 'Portão' ? 'selected' : ''}>Portão</option>
              <option value="Tatuquara" ${this.userProfile.neighborhood === 'Tatuquara' ? 'selected' : ''}>Tatuquara</option>
            </select>
          </div>
        </div>

        <div class="form-grid-2">
          <div class="form-group">
            <label for="profSchool">Escola / Instituição de Ensino *</label>
            <input type="text" id="profSchool" value="${escapeHtml(this.userProfile.schoolName || '')}" required />
          </div>
          <div class="form-group">
            <label for="profShift">Turno das Aulas Regulares</label>
            <select id="profShift">
              <option value="Manhã" ${this.userProfile.schoolShift === 'Manhã' ? 'selected' : ''}>Manhã (Compatível c/ vagas à tarde)</option>
              <option value="Tarde" ${this.userProfile.schoolShift === 'Tarde' ? 'selected' : ''}>Tarde (Compatível c/ vagas de manhã)</option>
              <option value="Noite" ${this.userProfile.schoolShift === 'Noite' ? 'selected' : ''}>Noite (Horário flexível de dia)</option>
            </select>
          </div>
        </div>

        <div class="form-group">
          <label for="profBio">Objetivo Profissional</label>
          <textarea id="profBio" rows="3">${escapeHtml(this.userProfile.bio || '')}</textarea>
        </div>

        <div style="background: var(--purple-soft); border: 1px solid var(--purple-border); padding: 1rem; border-radius: 8px;">
          <label style="display: flex; align-items: flex-start; gap: 0.75rem; cursor: pointer; font-size: 0.85rem; color: var(--text-main);">
            <input type="checkbox" id="profConsent" ${this.userProfile.parentConsentSigned ? 'checked' : ''} style="margin-top: 0.2rem;" />
            <span><strong>Termo de Consentimento (LGPD):</strong> Declaro que os dados fornecidos são verdadeiros e autorizo sua utilização para intermediação gratuita de vagas e emissão de certificados.</span>
          </label>
        </div>
      </form>
    `;

    modal.classList.add('active');
  }

  async saveProfileData() {
    const name = document.getElementById('profName')?.value.trim() || '';
    const email = document.getElementById('profEmail')?.value.trim().toLowerCase() || '';
    const cpf = document.getElementById('profCpf')?.value.trim() || '';
    const phone = document.getElementById('profPhone')?.value.trim() || '';
    const birth = document.getElementById('profBirth')?.value || '';
    const neighborhood = document.getElementById('profNeighborhood')?.value || 'Boqueirão';
    const school = document.getElementById('profSchool')?.value.trim() || '';
    const shift = document.getElementById('profShift')?.value || 'Manhã';
    const bio = document.getElementById('profBio')?.value.trim() || '';
    const consent = document.getElementById('profConsent')?.checked;

    if (!name || !email || !school || !consent) {
      this.showToast('Preencha nome, e-mail, escola e aceite o termo de consentimento LGPD.', 'warning');
      return;
    }

    const saveBtn = document.getElementById('profileModalSaveBtn');
    const originalHtml = saveBtn?.innerHTML;
    if (saveBtn) {
      saveBtn.disabled = true;
      saveBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Salvando...';
    }

    try {
      if (this.currentUser) {
        const updatedAluno = await this.upsertAlunoRecord({
          auth_user_id: this.currentUser.id,
          nome: name,
          email,
          cpf: cpf || null,
          telefone: phone || null
        });
        this.supabaseAluno = updatedAluno;
      }

      this.userProfile.name = name;
      this.userProfile.email = email;
      this.userProfile.cpf = cpf;
      this.userProfile.phone = phone;
      this.userProfile.birthDate = birth;
      this.userProfile.neighborhood = neighborhood;
      this.userProfile.schoolName = school;
      this.userProfile.schoolShift = shift;
      this.userProfile.bio = bio;
      this.userProfile.parentConsentSigned = consent;
      this.userProfile.isComplete = true;

      this.saveState();
      this.closeModals();
      this.renderDashboard();
      this.showToast(
        this.currentUser
          ? 'Dados atualizados em public.alunos no Supabase!'
          : 'Dados salvos localmente! Entre com sua conta para sincronizar com o Supabase.',
        'success'
      );
    } catch (err) {
      this.showToast(formatSupabaseError(err, 'Erro ao atualizar aluno no Supabase.'), 'warning');
    } finally {
      if (saveBtn) {
        saveBtn.disabled = false;
        saveBtn.innerHTML = originalHtml;
      }
    }
  }

  // --- LISTAGEM DE VAGAS (SUPABASE public.vagas + FALLBACK DEMONSTRATIVO) ---
  getActiveJobsPool() {
    if (this.supabaseVagas.length > 0) {
      return this.supabaseVagas;
    }
    return JOBS_DATA;
  }

  renderJobsMap() {
    const jobsListElem = document.getElementById('jobsListContainer');
    const bannerElem = document.getElementById('jobsSupabaseBanner');
    const keywordVal = (document.getElementById('jobKeywordInput')?.value || '').toLowerCase();
    const neighborhoodVal = document.getElementById('jobNeighborhoodSelect')?.value || 'all';
    const modalityVal = document.getElementById('jobModalitySelect')?.value || 'all';

    if (bannerElem) {
      if (this.vagasState.loading) {
        bannerElem.className = 'supabase-status-banner';
        bannerElem.innerHTML = '<span><i class="fa-solid fa-spinner fa-spin"></i> Carregando vagas ativas de <code>public.vagas</code> no Supabase...</span>';
      } else if (this.vagasState.error) {
        bannerElem.className = 'supabase-status-banner error';
        bannerElem.innerHTML = `
          <span><i class="fa-solid fa-triangle-exclamation"></i> ${escapeHtml(this.vagasState.error)} (exibindo vagas locais de fallback)</span>
          <button class="btn btn-outline btn-sm" onclick="app.loadSupabaseJobs()"><i class="fa-solid fa-rotate"></i> Tentar novamente</button>
        `;
      } else if (this.vagasState.source === 'supabase') {
        bannerElem.className = 'supabase-status-banner success';
        bannerElem.innerHTML = `<span><i class="fa-solid fa-circle-check"></i> <strong>${this.supabaseVagas.length}</strong> vaga(s) ativa(s) carregada(s) diretamente do Supabase (<code>public.vagas</code> + <code>public.empresas</code>).</span>`;
      } else {
        bannerElem.className = 'supabase-status-banner warning';
        bannerElem.innerHTML = `<span><i class="fa-solid fa-circle-info"></i> Conectado ao Supabase! A tabela <code>public.vagas</code> tem 0 vagas ativas no momento — exibindo <strong>${JOBS_DATA.length}</strong> vagas de demonstração local.</span>`;
      }
    }

    if (!jobsListElem) return;

    if (this.vagasState.loading) {
      jobsListElem.innerHTML = `
        <div class="loading-state-box">
          <i class="fa-solid fa-spinner fa-spin" style="font-size: 2rem; color: var(--purple-primary); margin-bottom: 0.75rem;"></i>
          <h4>Carregando vagas do Supabase...</h4>
          <p style="font-size: 0.85rem; margin-top: 0.35rem;">Consultando <code>public.vagas</code>, <code>public.empresas</code> e requisitos de badges.</p>
        </div>
      `;
      return;
    }

    const sourceJobs = this.getActiveJobsPool();
    const filteredJobs = sourceJobs.filter(job => {
      const descText = (job.dailyDuties || []).join(' ').toLowerCase();
      const matchesKeyword = !keywordVal ||
        job.title.toLowerCase().includes(keywordVal) ||
        job.company.toLowerCase().includes(keywordVal) ||
        descText.includes(keywordVal);

      const matchesNeighborhood = (neighborhoodVal === 'all' && this.selectedNeighborhood === 'all') ||
        (neighborhoodVal !== 'all' && job.neighborhood.toLowerCase() === neighborhoodVal.toLowerCase()) ||
        (this.selectedNeighborhood !== 'all' && job.neighborhood.toLowerCase() === this.selectedNeighborhood.toLowerCase());

      const matchesModality = modalityVal === 'all' || job.modality === modalityVal;

      return matchesKeyword && matchesNeighborhood && matchesModality;
    });

    if (filteredJobs.length === 0) {
      this.renderCuritibaMap([]);
      jobsListElem.innerHTML = `
        <div class="empty-state-box">
          <i class="fa-solid fa-map-location-dot" style="font-size: 2.25rem; color: var(--purple-primary); margin-bottom: 0.75rem;"></i>
          <h4>Nenhuma vaga encontrada com esses filtros</h4>
          <p style="font-size: 0.88rem; margin-top: 0.35rem;">Tente ajustar as palavras-chave, selecionar outro bairro ou modalidade.</p>
        </div>
      `;
      return;
    }

    this.renderCuritibaMap(filteredJobs);

    const appliedSupabaseIds = new Set(this.supabaseCandidaturas.map(c => String(c.vaga_id)));

    jobsListElem.innerHTML = filteredJobs.map(job => {
      const userHasBadges = job.requiredBadges.filter(b => this.unlockedBadges.includes(b));
      const matchScore = job.requiredBadges.length > 0
        ? Math.round((userHasBadges.length / job.requiredBadges.length) * 100)
        : 100;
      const numericJobId = String(this.resolveNumericVagaId(job));
      const isAlreadyApplied = this.applications.includes(job.id) || appliedSupabaseIds.has(numericJobId);

      return `
        <div class="job-card" id="job-card-${escapeHtml(job.id)}">
          <div class="job-header-row">
            <div>
              <div style="display: flex; gap: 0.4rem; flex-wrap: wrap; margin-bottom: 0.35rem;">
                <span class="badge-tag cyan" style="font-size: 0.72rem;">${escapeHtml(job.modalityLabel)}</span>
                <span class="badge-tag ${job.isSupabase ? 'green' : 'amber'}" style="font-size: 0.7rem;">
                  ${job.isSupabase ? 'Supabase Real' : 'Demo Local'}
                </span>
              </div>
              <h3 class="job-title">${escapeHtml(job.title)}</h3>
              <p class="job-company">${escapeHtml(job.company)} • <strong>${escapeHtml(job.neighborhood)}</strong> (${escapeHtml(job.region)})</p>
            </div>
            <span class="badge-tag ${matchScore === 100 ? 'green' : 'amber'}">
              <i class="fa-solid fa-bolt"></i> ${matchScore}% Match
            </span>
          </div>

          <p style="font-size: 0.88rem; color: var(--text-muted); line-height: 1.5;">${escapeHtml(job.dailyDuties[0])}</p>

          <div style="display: flex; gap: 1rem; font-size: 0.8rem; color: var(--text-muted); flex-wrap: wrap; margin-top: 0.65rem;">
            <span><i class="fa-regular fa-clock"></i> ${escapeHtml(job.workload)}</span>
            <span><i class="fa-solid fa-money-bill-wave"></i> ${escapeHtml(job.stipend)}</span>
          </div>

          <div class="job-badges-req">
            <strong>Badges Exigidas:</strong>
            <div class="req-badges-list">
              ${job.requiredBadges.map(reqBadge => {
                const has = this.unlockedBadges.includes(reqBadge);
                return `
                  <span class="req-badge-tag ${has ? 'has-badge' : ''}">
                    <i class="fa-solid ${has ? 'fa-circle-check' : 'fa-circle'}"></i> ${escapeHtml(reqBadge)}
                  </span>
                `;
              }).join('')}
            </div>
          </div>

          <div class="job-actions-row">
            <button class="btn btn-outline btn-sm" onclick="app.openCompanyDetailsModal('${escapeHtml(job.id)}')" style="flex: 1;">
              <i class="fa-solid fa-building"></i> Detalhes
            </button>
            ${isAlreadyApplied ? `
              <button class="btn btn-outline btn-sm" disabled style="color: var(--accent-green); border-color: var(--accent-green); flex: 1;">
                <i class="fa-solid fa-circle-check"></i> Candidatura Enviada
              </button>
            ` : `
              <button class="btn btn-coral btn-sm" onclick="app.handleApplyProcess('${escapeHtml(job.id)}')" style="flex: 1;">
                <i class="fa-solid fa-paper-plane"></i> Candidatar-se
              </button>
            `}
          </div>
        </div>
      `;
    }).join('');
  }

  renderCompaniesList() {
    const container = document.getElementById('empresasListContainer');
    const countBadge = document.getElementById('empresasCountBadge');
    if (!container) return;

    if (this.empresasState.loading) {
      if (countBadge) countBadge.textContent = 'Carregando...';
      container.innerHTML = `
        <div class="loading-state-box">
          <i class="fa-solid fa-spinner fa-spin" style="color: var(--purple-primary); margin-right: 0.5rem;"></i>
          Carregando empresas de <code>public.empresas</code>...
        </div>
      `;
      return;
    }

    if (this.empresasState.error) {
      if (countBadge) countBadge.textContent = 'Erro RLS/Rede';
      container.innerHTML = `
        <div class="error-state-box">
          <p><i class="fa-solid fa-triangle-exclamation"></i> ${escapeHtml(this.empresasState.error)}</p>
          <button class="btn btn-outline btn-sm" style="margin-top: 0.75rem;" onclick="app.loadSupabaseCompanies()">
            <i class="fa-solid fa-rotate"></i> Tentar novamente
          </button>
        </div>
      `;
      return;
    }

    if (countBadge) countBadge.textContent = `${this.supabaseEmpresas.length} empresa(s)`;

    if (this.supabaseEmpresas.length === 0) {
      container.innerHTML = `
        <div class="empty-state-box">
          Nenhuma empresa visível em <code>public.empresas</code> pelas políticas RLS atuais.
        </div>
      `;
      return;
    }

    container.innerHTML = this.supabaseEmpresas.map(emp => `
      <div class="empresa-card">
        <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 0.5rem; margin-bottom: 0.5rem;">
          <h4 style="font-size: 0.98rem; color: var(--text-main);">${escapeHtml(emp.razao_social)}</h4>
          <span class="badge-tag ${emp.validado_cnpj ? 'green' : 'amber'}" style="font-size: 0.7rem;">
            ${emp.validado_cnpj ? '<i class="fa-solid fa-shield-check"></i> CNPJ Validado' : 'Em análise'}
          </span>
        </div>
        <p style="font-size: 0.8rem; color: var(--text-muted);">
          ID #${escapeHtml(emp.id_empresa)} ${emp.cnpj ? `• CNPJ: ${escapeHtml(emp.cnpj)}` : ''}
        </p>
      </div>
    `).join('');
  }

  renderApplicationsList() {
    const container = document.getElementById('applicationsListContainer');
    if (!container) return;

    if (this.candidaturasState.loading) {
      container.innerHTML = `
        <div class="loading-state-box">
          <i class="fa-solid fa-spinner fa-spin" style="color: var(--purple-primary); margin-right: 0.5rem;"></i>
          Carregando candidaturas de <code>public.candidaturas</code>...
        </div>
      `;
      return;
    }

    if (this.candidaturasState.error) {
      container.innerHTML = `
        <div class="error-state-box">
          <p><i class="fa-solid fa-triangle-exclamation"></i> ${escapeHtml(this.candidaturasState.error)}</p>
          <button class="btn btn-outline btn-sm" style="margin-top: 0.75rem;" onclick="app.loadSupabaseApplications()">
            <i class="fa-solid fa-rotate"></i> Tentar novamente
          </button>
        </div>
      `;
      return;
    }

    if (!this.currentUser) {
      container.innerHTML = `
        <div class="empty-state-box">
          <i class="fa-solid fa-user-lock" style="font-size: 1.75rem; color: var(--purple-primary); margin-bottom: 0.5rem;"></i>
          <h4>Autenticação necessária para listar suas candidaturas</h4>
          <p style="font-size: 0.85rem; margin-top: 0.25rem;">Por proteção RLS (<code>user_id = auth.uid()</code>), entre na sua conta para consultar e enviar candidaturas em <code>public.candidaturas</code>.</p>
          <button class="btn btn-primary btn-sm" style="margin-top: 0.85rem;" onclick="app.openAuthModal('login')">
            <i class="fa-solid fa-right-to-bracket"></i> Entrar na Conta
          </button>
        </div>
      `;
      return;
    }

    if (this.supabaseCandidaturas.length === 0) {
      container.innerHTML = `
        <div class="empty-state-box">
          <i class="fa-solid fa-paper-plane" style="font-size: 1.75rem; color: var(--purple-primary); margin-bottom: 0.5rem;"></i>
          <h4>Nenhuma candidatura registrada ainda</h4>
          <p style="font-size: 0.85rem; margin-top: 0.25rem;">Vá até o <a href="#vagas" class="spa-nav-trigger">Mapa de Vagas</a> e envie sua primeira candidatura para salvar em <code>public.candidaturas</code>.</p>
        </div>
      `;
      return;
    }

    container.innerHTML = this.supabaseCandidaturas.map(cand => `
      <div class="application-card">
        <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 0.5rem; margin-bottom: 0.5rem;">
          <span class="badge-tag purple" style="font-size: 0.72rem;">${escapeHtml(cand.protocolo)}</span>
          <span class="badge-tag cyan" style="font-size: 0.72rem;">${escapeHtml(cand.status || 'EM_ANALISE')}</span>
        </div>
        <h4 style="font-size: 1rem; color: var(--text-main); margin-bottom: 0.25rem;">${escapeHtml(cand.vaga_titulo)}</h4>
        <p style="font-size: 0.84rem; color: var(--text-muted); margin-bottom: 0.5rem;">
          <i class="fa-solid fa-building"></i> ${escapeHtml(cand.empresa_nome)}
        </p>
        <div style="font-size: 0.76rem; color: var(--text-dim);">
          Vaga ID #${escapeHtml(cand.vaga_id)} • ${escapeHtml(cand.curriculo_tipo || 'CURRICULO_SKILLHUB')} • ${cand.created_at ? new Date(cand.created_at).toLocaleDateString('pt-BR') : ''}
        </div>
      </div>
    `).join('');
  }

  async loadLeafletLibrary() {
    if (window.L) return window.L;
    if (this._leafletPromise) return this._leafletPromise;

    this._leafletPromise = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
      script.async = true;
      const timer = setTimeout(() => reject(new Error('Timeout ao carregar Leaflet')), 6000);
      script.onload = () => {
        clearTimeout(timer);
        if (window.L) resolve(window.L);
        else reject(new Error('Leaflet não inicializou window.L'));
      };
      script.onerror = () => {
        clearTimeout(timer);
        reject(new Error('Falha ao baixar Leaflet.js'));
      };
      document.head.appendChild(script);
    });

    return this._leafletPromise;
  }

  getNeighborhoodCoords(neighborhood) {
    const norm = (neighborhood || '').toLowerCase();
    const found = Object.keys(CURITIBA_NEIGHBORHOOD_COORDS).find(
      k => norm.includes(k.toLowerCase()) || k.toLowerCase().includes(norm)
    );
    return found ? CURITIBA_NEIGHBORHOOD_COORDS[found] : [-25.448, -49.276];
  }

  async renderCuritibaMap(filteredJobs = []) {
    const mapElem = document.getElementById('curitibaMap');
    const fallbackElem = document.getElementById('curitibaMapFallback');
    const statusText = document.getElementById('curitibaMapStatusText');
    if (!mapElem || !fallbackElem) return;

    const vagasSection = document.getElementById('vagas');
    const isVagasVisible = vagasSection && vagasSection.classList.contains('active');

    try {
      const L = await this.loadLeafletLibrary();
      this.mapLoadState = 'ready';

      if (!this.leafletMap) {
        this.leafletMap = L.map(mapElem, {
          center: [-25.475, -49.285],
          zoom: 11,
          scrollWheelZoom: false
        });
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
          attribution: '&copy; OpenStreetMap • SkillHub Curitiba',
          maxZoom: 18
        }).addTo(this.leafletMap);
        this.leafletMarkersLayer = L.layerGroup().addTo(this.leafletMap);
      }

      mapElem.style.display = 'block';
      fallbackElem.style.display = 'none';

      this.leafletMarkersLayer.clearLayers();

      const grouped = new Map();
      for (const job of filteredJobs) {
        const key = job.neighborhood || 'Curitiba';
        const list = grouped.get(key) || [];
        list.push(job);
        grouped.set(key, list);
      }

      const bounds = [];
      grouped.forEach((jobs, bairro) => {
        const coords = this.getNeighborhoodCoords(bairro);
        bounds.push(coords);
        const isSelected = this.selectedNeighborhood !== 'all' &&
          bairro.toLowerCase().includes(this.selectedNeighborhood.toLowerCase());

        const marker = L.circleMarker(coords, {
          radius: Math.min(18, 9 + jobs.length * 2),
          color: isSelected ? '#F59E0B' : '#8B5CF6',
          weight: 2.5,
          fillColor: isSelected ? '#FBBF24' : '#7C3AED',
          fillOpacity: 0.85
        });

        const first = jobs[0];
        marker.bindPopup(`
          <div style="font-family: sans-serif; min-width: 180px;">
            <strong style="color: #4C1D95;">${escapeHtml(bairro)}</strong> (${jobs.length} ${jobs.length === 1 ? 'vaga' : 'vagas'})<br>
            <span style="font-size: 12px; color: #334155;">${escapeHtml(first.title)}</span><br>
            <span style="font-size: 11px; color: #64748B;">${escapeHtml(first.company)}</span>
          </div>
        `);
        marker.on('click', () => {
          const next = this.selectedNeighborhood.toLowerCase() === bairro.toLowerCase() ? 'all' : bairro;
          this.selectNeighborhood(next);
        });
        marker.addTo(this.leafletMarkersLayer);
      });

      if (isVagasVisible) {
        setTimeout(() => {
          try {
            this.leafletMap.invalidateSize();
            if (bounds.length > 0) {
              this.leafletMap.fitBounds(bounds, { padding: [36, 36], maxZoom: 12 });
            }
          } catch {}
        }, 80);
      }

      if (statusText) {
        statusText.textContent = `${filteredJobs.length} oportunidade(s) geolocalizada(s) em Curitiba & RMC. Clique num marcador para filtrar.`;
      }
    } catch (err) {
      this.mapLoadState = 'fallback';
      mapElem.style.display = 'none';
      fallbackElem.style.display = 'block';
      if (statusText) {
        statusText.textContent = 'Mapa externo indisponível — a exibir radar local de bairros de Curitiba & RMC.';
      }

      const sourceJobs = this.getActiveJobsPool();
      fallbackElem.innerHTML = `
        <p style="font-size: 0.82rem; color: var(--accent-amber);">
          <i class="fa-solid fa-triangle-exclamation"></i> Modo Fallback Local: clique num bairro de Curitiba/RMC para filtrar as vagas.
        </p>
        <div class="curitiba-fallback-grid">
          ${Object.entries(CURITIBA_NEIGHBORHOOD_COORDS).map(([bairro, coords]) => {
            const count = sourceJobs.filter(j => j.neighborhood.toLowerCase().includes(bairro.toLowerCase())).length;
            const selected = this.selectedNeighborhood.toLowerCase() === bairro.toLowerCase();
            return `
              <button type="button" class="neighborhood-zone-card ${selected ? 'selected' : ''}" onclick="app.selectNeighborhood('${selected ? 'all' : escapeHtml(bairro)}')">
                <div style="display: flex; justify-content: space-between; align-items: center; gap: 0.4rem;">
                  <strong style="font-size: 0.88rem; color: var(--text-main);">${escapeHtml(bairro)}</strong>
                  <span class="badge-tag purple" style="font-size: 0.7rem;">${count}</span>
                </div>
                <small style="display: block; margin-top: 0.3rem; font-size: 0.72rem; color: var(--text-muted);">
                  ${coords[0].toFixed(3)}, ${coords[1].toFixed(3)}
                </small>
              </button>
            `;
          }).join('')}
        </div>
      `;
    }
  }

  selectNeighborhood(neighborhood) {
    this.selectedNeighborhood = neighborhood;
    const selectElem = document.getElementById('jobNeighborhoodSelect');
    if (selectElem) selectElem.value = neighborhood;

    document.querySelectorAll('.neighborhood-tag-btn').forEach(btn => {
      const zone = btn.getAttribute('data-zone') || 'all';
      btn.classList.toggle('active', zone.toLowerCase() === neighborhood.toLowerCase());
    });

    this.renderJobsMap();
  }

  resolveNumericVagaId(job) {
    if (typeof job.dbId === 'number' && Number.isInteger(job.dbId)) return job.dbId;
    const parsed = parseInt(String(job.id).replace(/\D/g, ''), 10);
    return Number.isInteger(parsed) && parsed > 0 ? parsed : 1;
  }

  // --- DETALHES COMPLETOS DA EMPRESA E VAGA ---
  openCompanyDetailsModal(jobId) {
    const job = this.getActiveJobsPool().find(j => String(j.id) === String(jobId));
    if (!job) return;

    const modal = document.getElementById('companyModal');
    const title = document.getElementById('companyModalTitle');
    const body = document.getElementById('companyModalBody');
    const actionBtn = document.getElementById('companyModalActionBtn');

    if (!modal || !body) return;

    const numericJobId = String(this.resolveNumericVagaId(job));
    const isAlreadyApplied = this.applications.includes(job.id) ||
      this.supabaseCandidaturas.some(c => String(c.vaga_id) === numericJobId);

    title.textContent = `${job.title} - ${job.company}`;

    body.innerHTML = `
      <div style="display: flex; gap: 0.5rem; margin-bottom: 1.25rem; flex-wrap: wrap;">
        <span class="badge-tag cyan">${escapeHtml(job.modalityLabel)}</span>
        <span class="badge-tag purple"><i class="fa-solid fa-location-dot"></i> ${escapeHtml(job.neighborhood)}, Curitiba</span>
      </div>

      <div style="margin-bottom: 1.25rem;">
        <h4 style="font-size: 1rem; margin-bottom: 0.4rem;">Sobre a Empresa</h4>
        <p style="font-size: 0.9rem; color: var(--text-muted); line-height: 1.6;">${escapeHtml(job.companyAbout)}</p>
      </div>

      <div style="margin-bottom: 1.25rem;">
        <h4 style="font-size: 1rem; margin-bottom: 0.4rem;">Atribuições</h4>
        <ul style="display: flex; flex-direction: column; gap: 0.4rem; font-size: 0.88rem; color: var(--text-main); list-style: none;">
          ${job.dailyDuties.map(d => `<li>• ${escapeHtml(d)}</li>`).join('')}
        </ul>
      </div>

      <div style="background: var(--card-surface); padding: 1rem; border-radius: 8px; border: 1px solid var(--card-border); margin-bottom: 1.25rem; font-size: 0.86rem;">
        <div><strong>Carga Horária:</strong> ${escapeHtml(job.workload)}</div>
        <div style="margin-top: 0.35rem;"><strong>Remuneração:</strong> ${escapeHtml(job.stipend)}</div>
      </div>

      <div style="margin-bottom: 1rem;">
        <h4 style="font-size: 1rem; margin-bottom: 0.5rem;">Badges Obrigatórias:</h4>
        <div class="req-badges-list">
          ${job.requiredBadges.map(reqBadge => {
            const has = this.unlockedBadges.includes(reqBadge);
            return `
              <span class="req-badge-tag ${has ? 'has-badge' : ''}">
                <i class="fa-solid ${has ? 'fa-circle-check' : 'fa-triangle-exclamation'}"></i> ${escapeHtml(reqBadge)}
                ${has ? ' (Concluído)' : ' (Pendente)'}
              </span>
            `;
          }).join('')}
        </div>
      </div>

      <div style="background: var(--purple-soft); border-left: 3px solid var(--purple-primary); padding: 0.75rem; border-radius: 4px; font-size: 0.8rem; color: var(--text-main);">
        <i class="fa-solid fa-shield-halved"></i> ${escapeHtml(job.lgpdNotice)}
      </div>
    `;

    if (actionBtn) {
      if (isAlreadyApplied) {
        actionBtn.className = 'btn btn-outline btn-sm';
        actionBtn.innerHTML = '<i class="fa-solid fa-check"></i> Candidatura Já Enviada';
        actionBtn.onclick = () => this.closeModals();
      } else {
        actionBtn.className = 'btn btn-coral btn-sm';
        actionBtn.innerHTML = '<i class="fa-solid fa-paper-plane"></i> Candidatar-se para esta Vaga';
        actionBtn.onclick = () => {
          this.closeModals();
          this.handleApplyProcess(job.id);
        };
      }
    }

    modal.classList.add('active');
  }

  // --- FLUXO DE CANDIDATURA COM ENVIO PARA public.candidaturas ---
  handleApplyProcess(jobId) {
    const job = this.getActiveJobsPool().find(j => String(j.id) === String(jobId));
    if (!job) return;

    if (!this.userProfile.isComplete || !this.userProfile.parentConsentSigned) {
      this.showPendingChecklistModal(job, 'cadastro');
      return;
    }

    const missingBadges = job.requiredBadges.filter(b => !this.unlockedBadges.includes(b));
    if (missingBadges.length > 0 && !job.isSupabase) {
      this.showPendingChecklistModal(job, 'badges', missingBadges);
      return;
    }

    this.openApplyModal(job);
  }

  openApplyModal(job) {
    const modal = document.getElementById('applyModal');
    const title = document.getElementById('applyModalTitle');
    const body = document.getElementById('applyModalBody');
    const confirmBtn = document.getElementById('applyModalConfirmBtn');
    if (!modal || !body || !confirmBtn) return;

    title.innerHTML = `<i class="fa-solid fa-paper-plane"></i> Candidatura: ${escapeHtml(job.title)}`;
    const applicantName = this.supabaseAluno?.nome || this.userProfile.name || 'Candidato SkillHub';

    body.innerHTML = `
      <div style="margin-bottom: 1rem; padding: 0.9rem; border-radius: var(--radius-md); background: var(--card-surface); border: 1px solid var(--card-border);">
        <div style="font-size: 0.85rem; color: var(--text-muted);">Empresa: <strong style="color: var(--text-main);">${escapeHtml(job.company)}</strong></div>
        <div style="font-size: 0.85rem; color: var(--text-muted); margin-top: 0.25rem;">Candidato: <strong style="color: var(--text-main);">${escapeHtml(applicantName)}</strong></div>
      </div>
      <div class="form-group">
        <label for="applyCurriculoTipo">Tipo de Currículo *</label>
        <select id="applyCurriculoTipo">
          <option value="CURRICULO_SKILLHUB">Currículo SkillHub com Badges</option>
          <option value="PDF_EXTERNO">Currículo PDF Externo</option>
        </select>
      </div>
      <div class="form-group">
        <label for="applyCoverLetter">Carta de Apresentação</label>
        <textarea id="applyCoverLetter" rows="4" placeholder="Conte brevemente por que você tem interesse nesta vaga...">Olá! Tenho interesse na oportunidade de ${escapeHtml(job.title)} na ${escapeHtml(job.company)} e estou pronto(a) para aprender e contribuir com a equipe.</textarea>
      </div>
      <p style="font-size: 0.78rem; color: var(--text-muted);">
        <i class="fa-solid fa-database"></i> A inscrição será gravada diretamente na tabela <code>public.candidaturas</code> do Supabase com protocolo único.
      </p>
    `;

    confirmBtn.disabled = false;
    confirmBtn.innerHTML = '<i class="fa-solid fa-check"></i> Confirmar Inscrição';
    confirmBtn.onclick = () => this.submitApplication(job);

    modal.classList.add('active');
  }

  async submitApplication(job) {
    const confirmBtn = document.getElementById('applyModalConfirmBtn');
    const curriculoTipo = document.getElementById('applyCurriculoTipo')?.value || 'CURRICULO_SKILLHUB';
    const cartaApresentacao = document.getElementById('applyCoverLetter')?.value.trim() || '';

    const vagaIdNum = this.resolveNumericVagaId(job);
    const vagaTitulo = (job.title || '').trim();
    const empresaNome = (job.company || '').trim();
    const protocolo = `CAND-${new Date().getFullYear()}-${Math.floor(100000 + Math.random() * 900000)}`;

    if (!vagaIdNum || !vagaTitulo || !empresaNome || !protocolo) {
      this.showToast('Campos obrigatórios (NOT NULL) da candidatura ausentes.', 'warning');
      return;
    }

    const originalHtml = confirmBtn?.innerHTML;
    if (confirmBtn) {
      confirmBtn.disabled = true;
      confirmBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Enviando ao Supabase...';
    }

    try {
      // Obtém o utilizador autenticado diretamente via supabase.auth.getUser() para nunca gravar user_id = NULL
      const { data: userData, error: userErr } = await supabase.auth.getUser();
      const authUser = userData?.user;
      if (userErr || !authUser) {
        this.closeModals();
        this.showToast('Faça login na sua conta para enviar a candidatura com user_id autenticado.', 'warning');
        this.openAuthModal('login');
        return;
      }

      this.currentUser = authUser;

      const payload = {
        user_id: authUser.id,
        vaga_id: vagaIdNum,
        vaga_titulo: vagaTitulo,
        empresa_nome: empresaNome,
        protocolo,
        curriculo_tipo: curriculoTipo,
        carta_apresentacao: cartaApresentacao || null,
        status: 'EM_ANALISE'
      };

      const { data, error } = await supabase
        .from('candidaturas')
        .insert([payload])
        .select('id, user_id, vaga_id, vaga_titulo, empresa_nome, protocolo, curriculo_tipo, carta_apresentacao, status, created_at')
        .single();

      if (error) throw error;

      if (!this.applications.includes(job.id)) {
        this.applications.push(job.id);
        this.saveState();
      }

      if (data) {
        this.supabaseCandidaturas = [data, ...this.supabaseCandidaturas];
      }

      this.closeModals();
      this.renderJobsMap();
      this.renderApplicationsList();
      this.showToast(`Candidatura enviada ao Supabase! Protocolo: ${protocolo}`, 'success');
    } catch (err) {
      this.showToast(formatSupabaseError(err, 'Não foi possível enviar a candidatura.'), 'warning');
    } finally {
      if (confirmBtn) {
        confirmBtn.disabled = false;
        confirmBtn.innerHTML = originalHtml;
      }
    }
  }

  showPendingChecklistModal(job, reason, missingBadges = []) {
    const modal = document.getElementById('checklistModal');
    const title = document.getElementById('checklistModalTitle');
    const body = document.getElementById('checklistModalBody');
    const actionBtn = document.getElementById('checklistModalActionBtn');

    if (!modal || !body) return;

    title.textContent = `Atenção: Pré-requisitos para ${job.title}`;

    if (reason === 'cadastro') {
      body.innerHTML = `
        <div style="text-align: center; margin-bottom: 1.5rem;">
          <div style="width: 60px; height: 60px; background: var(--accent-amber-soft); color: var(--accent-amber); border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 1.8rem; margin: 0 auto 1rem;">
            <i class="fa-solid fa-id-card-clip"></i>
          </div>
          <h4 style="font-size: 1.2rem;">Cadastro Formal Incompleto</h4>
          <p style="color: var(--text-muted); font-size: 0.9rem; margin-top: 0.35rem;">
            Informe seu nome, e-mail, escola e aceite o consentimento LGPD antes de se candidatar.
          </p>
        </div>
      `;
      actionBtn.innerHTML = '<i class="fa-solid fa-pen-to-square"></i> Completar Cadastro Agora';
      actionBtn.onclick = () => {
        this.closeModals();
        this.openEditProfileModal();
      };
    } else {
      body.innerHTML = `
        <div style="text-align: center; margin-bottom: 1.25rem;">
          <div style="width: 60px; height: 60px; background: var(--accent-coral-soft); color: var(--accent-coral); border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 1.8rem; margin: 0 auto 1rem;">
            <i class="fa-solid fa-graduation-cap"></i>
          </div>
          <h4 style="font-size: 1.2rem;">Badges Obrigatórias Pendentes</h4>
          <p style="color: var(--text-muted); font-size: 0.9rem; margin-top: 0.35rem;">
            A empresa <strong>${escapeHtml(job.company)}</strong> exige as seguintes certificações:
          </p>
        </div>

        <div style="background: var(--card-surface); padding: 1rem; border-radius: 8px; border: 1px solid var(--card-border);">
          <ul style="display: flex; flex-direction: column; gap: 0.5rem; font-size: 0.88rem; list-style: none;">
            ${missingBadges.map(b => `
              <li style="display: flex; align-items: center; gap: 0.5rem; color: var(--accent-amber);">
                <i class="fa-solid fa-circle-xmark"></i> <strong>${escapeHtml(b)}</strong>
              </li>
            `).join('')}
          </ul>
        </div>
      `;
      actionBtn.innerHTML = '<i class="fa-solid fa-layer-group"></i> Ir para o Catálogo de Cursos';
      actionBtn.onclick = () => {
        this.closeModals();
        window.location.hash = '#cursos';
      };
    }

    modal.classList.add('active');
  }

  // --- MODAL DE DETALHES DO CURSO ---
  openCourseDetails(courseId) {
    const course = COURSES_DATA.find(c => c.id === courseId);
    if (!course) return;

    const modal = document.getElementById('courseDetailsModal');
    const modalTitle = document.getElementById('courseDetailsModalTitle');
    const modalBody = document.getElementById('courseDetailsModalBody');
    const modalActionBtn = document.getElementById('courseDetailsActionBtn');

    if (!modal || !modalBody) return;

    modalTitle.textContent = course.title;
    const isEnrolled = !!this.enrolledCourses[course.id];
    const isCompleted = isEnrolled && this.enrolledCourses[course.id].completed;

    modalBody.innerHTML = `
      <div style="display: flex; gap: 0.5rem; margin-bottom: 1rem; flex-wrap: wrap;">
        <span class="badge-tag cyan">${course.trackName}</span>
        <span class="badge-tag purple">${course.duration}</span>
        <span class="badge-tag amber">${course.format}</span>
      </div>

      <p style="color: var(--text-main); margin-bottom: 1.5rem; line-height: 1.6;">${course.description}</p>

      <div style="background: var(--purple-soft); padding: 1rem 1.25rem; border-radius: 8px; margin-bottom: 1.5rem; border-left: 3px solid var(--purple-primary);">
        <strong style="display: block; margin-bottom: 0.25rem;">
          <i class="fa-solid fa-award" style="color: var(--accent-amber);"></i> Badge ao Concluir:
        </strong>
        <span style="font-size: 0.95rem; font-weight: 600;">${course.badgeName}</span>
      </div>

      <h4 style="margin-bottom: 0.75rem; font-size: 1.05rem;">Ementa Completa do Curso:</h4>
      <div class="syllabus-list">
        ${course.syllabus.map((item, idx) => `
          <div class="syllabus-item">
            <div class="syllabus-number">${idx + 1}</div>
            <div style="font-size: 0.9rem; font-weight: 500;">${item}</div>
          </div>
        `).join('')}
      </div>

      <div style="margin-top: 1.5rem; font-size: 0.88rem; color: var(--text-muted); border-top: 1px solid var(--card-border); padding-top: 1rem;">
        <p><strong>Corpo Docente / Especialista:</strong> ${course.instructor}</p>
        <p style="margin-top: 0.35rem;"><strong>Pré-requisitos:</strong> ${course.prerequisites}</p>
      </div>
    `;

    if (modalActionBtn) {
      if (isCompleted) {
        modalActionBtn.className = 'btn btn-outline';
        modalActionBtn.innerHTML = '<i class="fa-solid fa-check"></i> Certificado Emitido';
        modalActionBtn.onclick = () => this.closeModals();
      } else if (isEnrolled) {
        modalActionBtn.className = 'btn btn-primary';
        modalActionBtn.innerHTML = '<i class="fa-solid fa-play"></i> Continuar Estudos';
        modalActionBtn.onclick = () => {
          this.closeModals();
          this.continueCourse(course.id);
        };
      } else {
        modalActionBtn.className = 'btn btn-primary';
        modalActionBtn.innerHTML = '<i class="fa-solid fa-plus"></i> Matricular-se Gratuitamente';
        modalActionBtn.onclick = () => {
          this.enrollCourse(course.id);
          this.closeModals();
        };
      }
    }

    modal.classList.add('active');
  }

  // --- SIMULADOR DE ENTREVISTAS (STAR) ---
  renderSimulator() {
    const qData = INTERVIEW_QUESTIONS[this.currentSimulatorIndex];
    const card = document.getElementById('interviewSimulatorCard');
    if (!qData || !card) return;

    card.innerHTML = `
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem; flex-wrap: wrap; gap: 0.5rem;">
        <span id="simTheme" class="badge-tag purple">${escapeHtml(qData.theme)}</span>
        <span id="simCounter" style="font-size: 0.82rem; color: var(--text-muted); font-weight: 700;">
          Pergunta ${this.currentSimulatorIndex + 1} de ${INTERVIEW_QUESTIONS.length}
        </span>
      </div>
      <h3 id="simQuestionText" style="font-size: 1.2rem; margin-bottom: 0.85rem;">${escapeHtml(qData.question)}</h3>
      <div id="simStarTip" style="background: var(--purple-soft); border-left: 3px solid var(--purple-primary); padding: 0.85rem 1rem; border-radius: 6px; font-size: 0.86rem; margin-bottom: 1.25rem;">
        ${escapeHtml(qData.starTip)}
      </div>
      <div class="form-group">
        <label for="simAnswerInput">Sua Resposta (Método STAR):</label>
        <textarea id="simAnswerInput" rows="4" placeholder="Descreva a Situação, Tarefa, Ação que você tomou e o Resultado..."></textarea>
      </div>
      <div style="display: flex; gap: 0.75rem; flex-wrap: wrap;">
        <button class="btn btn-primary btn-sm" onclick="app.evaluateAnswer()">
          <i class="fa-solid fa-wand-magic-sparkles"></i> Analisar Resposta STAR
        </button>
        <button class="btn btn-outline btn-sm" onclick="app.nextQuestion()">
          <i class="fa-solid fa-forward"></i> Próxima Pergunta
        </button>
      </div>
      <div id="simFeedbackBox" style="margin-top: 1.25rem; display: none;">
        <div id="simFeedbackContent" style="padding: 1rem; border-radius: 8px; background: var(--card-surface); border: 1px solid var(--card-border);"></div>
      </div>
    `;
  }

  evaluateAnswer() {
    const answerInput = document.getElementById('simAnswerInput');
    const feedbackBox = document.getElementById('simFeedbackBox');
    const feedbackContent = document.getElementById('simFeedbackContent');
    const text = (answerInput?.value || '').trim();

    if (!text || text.length < 20) {
      this.showToast('Por favor, digite uma resposta mais completa para receber a análise STAR.', 'warning');
      return;
    }

    const qData = INTERVIEW_QUESTIONS[this.currentSimulatorIndex];
    const wordsFound = qData.goodKeywords.filter(kw => text.toLowerCase().includes(kw));
    const scorePercentage = Math.min(100, Math.round((wordsFound.length / 3) * 100));

    let starEvaluationHtml = '';
    if (scorePercentage >= 70) {
      starEvaluationHtml = `
        <div style="color: var(--accent-green); font-weight: 700; margin-bottom: 0.5rem;">
          <i class="fa-solid fa-circle-check"></i> Excelente Estrutura STAR! (${scorePercentage}% de aderência)
        </div>
        <p style="font-size: 0.9rem; line-height: 1.5; color: var(--text-main);">
          Você abordou com clareza o contexto e transmitiu atitude profissional.
          Exemplo de referência: <em>"${escapeHtml(qData.sampleResponse)}"</em>
        </p>
      `;
    } else {
      starEvaluationHtml = `
        <div style="color: var(--accent-amber); font-weight: 700; margin-bottom: 0.5rem;">
          <i class="fa-solid fa-lightbulb"></i> Boa tentativa! Dica para fortalecer sua resposta:
        </div>
        <p style="font-size: 0.9rem; line-height: 1.5; color: var(--text-muted);">
          Estruture melhor a <strong>Ação</strong> e o <strong>Resultado</strong>. Experimente incluir termos como <em>${escapeHtml(qData.goodKeywords.slice(0, 3).join(', '))}</em>.
        </p>
      `;
    }

    if (feedbackContent) feedbackContent.innerHTML = starEvaluationHtml;
    if (feedbackBox) feedbackBox.style.display = 'block';
  }

  nextQuestion() {
    if (this.currentSimulatorIndex < INTERVIEW_QUESTIONS.length - 1) {
      this.currentSimulatorIndex++;
      this.renderSimulator();
    } else {
      this.showToast('Você finalizou o simulador de perguntas!', 'info');
      this.currentSimulatorIndex = 0;
      this.renderSimulator();
    }
  }

  // --- CALCULADORA DE HOLERITE ---
  calculateSalary() {
    const tipo = document.getElementById('holeriteTipo')?.value || 'aprendiz';
    const bruto = Math.max(0, parseFloat(document.getElementById('holeriteSalarioBruto')?.value || '0') || 0);
    const usaVt = document.getElementById('holeriteUsaVT')?.value === 'sim';
    const display = document.getElementById('holeriteReceiptDisplay');
    if (!display) return;

    const fmt = (val) => val.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

    let inss = 0;
    let fgts = 0;
    let vt = usaVt && tipo !== 'estagio' ? bruto * 0.06 : 0;

    if (tipo === 'aprendiz') {
      inss = bruto * 0.075;
      fgts = bruto * 0.02;
    } else if (tipo === 'clt') {
      inss = bruto <= 1412 ? bruto * 0.075 : bruto * 0.09;
      fgts = bruto * 0.08;
    }

    const totalDescontos = inss + vt;
    const liquido = Math.max(0, bruto - totalDescontos);

    display.innerHTML = `
      <h3 style="margin-bottom: 1rem;"><i class="fa-solid fa-receipt"></i> Demonstrativo Mensal Estimado</h3>
      <div style="display: flex; flex-direction: column; gap: 0.75rem; font-size: 0.9rem;">
        <div style="display: flex; justify-content: space-between;">
          <span>Salário / Bolsa Bruta</span>
          <strong style="color: var(--accent-green);">${fmt(bruto)}</strong>
        </div>
        <div style="display: flex; justify-content: space-between;">
          <span>Desconto INSS</span>
          <strong style="color: var(--accent-coral);">- ${fmt(inss)}</strong>
        </div>
        <div style="display: flex; justify-content: space-between;">
          <span>Vale-Transporte (até 6%)</span>
          <strong style="color: var(--accent-coral);">- ${fmt(vt)}</strong>
        </div>
        <div style="display: flex; justify-content: space-between; padding-top: 0.75rem; border-top: 1px solid var(--card-border); font-size: 1.05rem;">
          <strong>Salário Líquido Estimado</strong>
          <strong style="color: var(--purple-primary);">${fmt(liquido)}</strong>
        </div>
        <div style="background: var(--purple-soft); padding: 0.75rem 1rem; border-radius: 8px; font-size: 0.82rem; margin-top: 0.5rem;">
          <i class="fa-solid fa-piggy-bank"></i> FGTS depositado pela empresa: <strong>${fmt(fgts)}</strong>
          ${tipo === 'estagio' ? '(Estágio é isento de FGTS e INSS pela Lei 11.788/08)' : ''}
        </div>
      </div>
    `;
  }

  // --- MENTORIA VOLUNTÁRIA ---
  renderMentors() {
    const listElem = document.getElementById('mentorsList');
    if (!listElem) return;

    listElem.innerHTML = MENTORS_DATA.map((m, idx) => `
      <div class="mentor-card">
        <img src="${m.avatar}" alt="${m.name}" class="mentor-photo" />
        <div class="mentor-details" style="flex: 1;">
          <h4>${m.name}</h4>
          <p class="mentor-role">${m.role}</p>
          <div class="mentor-tags">
            <span class="badge-tag accent-light" style="font-size: 0.72rem;">Mentoria Gratuita</span>
            <span class="badge-tag cyan" style="font-size: 0.72rem;">Online</span>
          </div>
          <div style="margin-top: 0.75rem;">
            <button class="btn btn-deep-cyan btn-sm" onclick="app.openMentorScheduleModal(${idx})">
              <i class="fa-regular fa-calendar-check"></i> Agendar Simulação
            </button>
          </div>
        </div>
      </div>
    `).join('');
  }

  openMentorScheduleModal(mentorIdx) {
    const mentor = MENTORS_DATA[mentorIdx];
    if (!mentor) return;

    const modal = document.getElementById('mentorModal');
    const title = document.getElementById('mentorModalTitle');
    const body = document.getElementById('mentorModalBody');

    if (!modal || !body) return;

    title.textContent = `Agendar Mentoria com ${mentor.name}`;
    body.innerHTML = `
      <p style="color: var(--text-primary); margin-bottom: 1.25rem;">
        Selecione um horário disponível para realizar sua simulação de entrevista individual (30 minutos via Google Meet):
      </p>

      <div style="display: flex; flex-direction: column; gap: 0.75rem; margin-bottom: 1.5rem;">
        ${mentor.slots.map(slot => `
          <label style="display: flex; align-items: center; gap: 0.75rem; background: var(--bg-neutral); padding: 0.85rem 1.25rem; border-radius: 8px; cursor: pointer; border: 1px solid var(--border-color);">
            <input type="radio" name="mentorSlot" value="${slot}" checked style="accent-color: var(--primary-cyan);" />
            <span style="font-weight: 600; color: var(--deep-cyan);">${slot}</span>
          </label>
        `).join('')}
      </div>

      <div style="background: var(--soft-teal); padding: 1rem; border-radius: 8px; font-size: 0.85rem; color: var(--text-secondary);">
        <i class="fa-solid fa-lock" style="color: var(--primary-cyan);"></i> 
        Seus dados de contato só serão utilizados para o envio do link da sala virtual pela equipe voluntária da SkillHub.
      </div>
    `;

    const confirmBtn = document.getElementById('mentorConfirmBtn');
    if (confirmBtn) {
      confirmBtn.onclick = () => {
        const selected = document.querySelector('input[name="mentorSlot"]:checked')?.value;
        this.closeModals();
        this.showToast(`🎉 Mentoria confirmada para ${selected}! O link da sala foi enviado para seu e-mail cadastrado.`, 'success');
      };
    }

    modal.classList.add('active');
  }

  // --- GERADOR DE CURRÍCULO AUTOMÁTICO ---
  openCvModal() {
    const modal = document.getElementById('cvModal');
    const sheet = document.getElementById('cvSheetContent');
    if (!modal || !sheet) return;

    const nome = escapeHtml(this.supabaseAluno?.nome || this.userProfile.name);
    const email = escapeHtml(this.supabaseAluno?.email || this.userProfile.email);
    const phone = escapeHtml(this.supabaseAluno?.telefone || this.userProfile.phone);

    sheet.innerHTML = `
      <div style="display: flex; justify-content: space-between; align-items: flex-start; flex-wrap: wrap; gap: 1rem; padding-bottom: 1rem; border-bottom: 1px solid var(--card-border); margin-bottom: 1.25rem;">
        <div>
          <h2 style="font-size: 1.45rem;">${nome}</h2>
          <p style="font-size: 0.9rem; color: var(--purple-primary); font-weight: 600;">Jovem Aprendiz / Estagiário(a) • ${escapeHtml(this.userProfile.neighborhood)}, ${escapeHtml(this.userProfile.city)} - PR</p>
          <p style="font-size: 0.85rem; color: var(--text-muted); margin-top: 0.2rem;">
            E-mail: ${email || 'Não informado'} • Telefone: ${phone || 'Não informado'}
          </p>
        </div>
        <div style="text-align: right; font-size: 0.85rem; color: var(--text-muted);">
          <p>Escolaridade: ${escapeHtml(this.userProfile.education)}</p>
          <p>Turno: ${escapeHtml(this.userProfile.schoolShift)}</p>
        </div>
      </div>

      <div style="margin-bottom: 1.25rem;">
        <h3 style="font-size: 1rem; margin-bottom: 0.35rem;">Objetivo Profissional</h3>
        <p style="font-size: 0.9rem; color: var(--text-muted); line-height: 1.5;">${escapeHtml(this.userProfile.bio)}</p>
      </div>

      <div style="margin-bottom: 1.25rem;">
        <h3 style="font-size: 1rem; margin-bottom: 0.35rem;">Formação Escolar</h3>
        <p style="font-size: 0.9rem;">
          <strong>${escapeHtml(this.userProfile.schoolName)}</strong> (${escapeHtml(this.userProfile.schoolType)})<br>
          ${escapeHtml(this.userProfile.education)} • Turno: ${escapeHtml(this.userProfile.schoolShift)}
        </p>
      </div>

      <div style="margin-bottom: 1.25rem;">
        <h3 style="font-size: 1rem; margin-bottom: 0.5rem;">Badges & Microcertificações Oficiais (SkillHub)</h3>
        <div style="display: flex; flex-direction: column; gap: 0.5rem;">
          ${this.unlockedBadges.map(badgeName => `
            <div style="display: flex; justify-content: space-between; align-items: center; padding: 0.5rem 0.75rem; background: var(--card-surface); border-radius: 6px; border: 1px solid var(--card-border);">
              <span style="font-weight: 700;">
                <i class="fa-solid fa-award" style="color: var(--purple-primary);"></i> ${escapeHtml(badgeName)}
              </span>
              <span style="color: var(--accent-green); font-weight: 600; font-size: 0.8rem;">Avaliação Concluída (>= 70%)</span>
            </div>
          `).join('')}
        </div>
      </div>

      <div style="margin-bottom: 1.25rem;">
        <h3 style="font-size: 1rem; margin-bottom: 0.4rem;">Cursos em Formação Contínua</h3>
        <ul style="font-size: 0.9rem; display: flex; flex-direction: column; gap: 0.4rem; list-style: none;">
          ${Object.keys(this.enrolledCourses).map(cid => {
            const c = COURSES_DATA.find(item => item.id === cid);
            if (!c) return '';
            const inf = this.enrolledCourses[cid];
            return `<li>• <strong>${escapeHtml(c.title)}</strong> (${escapeHtml(c.duration)}) - Status: ${inf.completed ? 'Aprovado' : inf.progress + '% em andamento'}</li>`;
          }).join('')}
        </ul>
      </div>

      <div style="background: var(--card-surface); border: 1px dashed var(--card-border); padding: 0.75rem; border-radius: 6px; font-size: 0.78rem; color: var(--text-muted); text-align: center;">
        Autenticidade verificada via SkillHub Curitiba • LGPD Art. 14
      </div>
    `;

    modal.classList.add('active');
  }

  printCv() {
    window.print();
  }

  // --- CERTIFICADO INDIVIDUAL DE BADGE ---
  previewCertificate(badgeName) {
    const modal = document.getElementById('certModal');
    const body = document.getElementById('certModalBody');
    if (!modal || !body) return;

    const nome = escapeHtml(this.supabaseAluno?.nome || this.userProfile.name);

    body.innerHTML = `
      <div style="text-align: center; padding: 2.25rem; background: linear-gradient(135deg, #2E1065, #4C1D95); color: white; border-radius: 12px; border: 2px solid var(--purple-primary);">
        <i class="fa-solid fa-award" style="font-size: 3.5rem; color: #F59E0B; margin-bottom: 1rem;"></i>
        <h2 style="font-size: 1.8rem; font-weight: 800; color: white; letter-spacing: -0.02em;">CERTIFICADO OFICIAL DE CONCLUSÃO</h2>
        <p style="color: #DDD6FE; font-size: 0.95rem; margin-top: 0.5rem;">A plataforma SkillHub certifica que</p>
        <h3 style="font-size: 1.6rem; color: white; margin: 1rem 0;">${nome}</h3>
        <p style="color: #E2E8F0; font-size: 0.95rem; max-width: 480px; margin: 0 auto;">
          completou satisfatoriamente a avaliação final com aproveitamento superior a 70%, conquistando a insígnia profissional:
        </p>
        <div style="display: inline-block; background: rgba(16, 185, 129, 0.2); border: 1px solid #10B981; padding: 0.6rem 1.5rem; border-radius: 30px; font-size: 1.1rem; font-weight: 800; color: #6EE7B7; margin-top: 1.25rem;">
          ${escapeHtml(badgeName)}
        </div>
        <p style="font-size: 0.78rem; color: #CBD5E1; margin-top: 1.75rem;">
          Código de Autenticidade: SKILL-${Math.random().toString(36).substring(2, 9).toUpperCase()} • Registro Curitiba - PR
        </p>
      </div>
    `;

    modal.classList.add('active');
  }

  // --- RESPIRAÇÃO GUIADA ---
  startBreathingAnimation() {
    const circleOuter = document.getElementById('breathingOuter');
    const circleText = document.getElementById('breathingText');
    if (!circleOuter || !circleText) return;

    let phase = 0;
    const phases = [
      { text: 'Inspire...', class: 'inhale', duration: 4000 },
      { text: 'Segure...', class: 'inhale', duration: 4000 },
      { text: 'Expire...', class: '', duration: 4000 },
      { text: 'Relaxe...', class: '', duration: 4000 }
    ];

    const cycle = () => {
      const current = phases[phase];
      circleText.textContent = current.text;
      
      if (current.class) {
        circleOuter.classList.add(current.class);
      } else {
        circleOuter.classList.remove('inhale');
      }

      phase = (phase + 1) % phases.length;
      setTimeout(cycle, current.duration);
    };

    cycle();
  }

  // --- MODAL DE LGPD ---
  openLgpdModal() {
    const modal = document.getElementById('lgpdModal');
    if (modal) modal.classList.add('active');
  }

  toggleRecruiterPrivacy(enabled) {
    this.privacySettings.publicToRecruiters = enabled;
    this.saveState();
    if (enabled) {
      this.showToast('Visibilidade ativada: seu perfil anônimo está disponível para empresas parceiras.', 'info');
    } else {
      this.showToast('Modo Privado: nenhuma empresa poderá visualizar suas badges no mapa de talentos.', 'warning');
    }
  }

  // --- NOTIFICAÇÕES TOAST & CONTROLE DE MODAL ---
  showToast(message, type = 'info') {
    const container = document.getElementById('toastContainer');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    
    let icon = 'fa-circle-info';
    if (type === 'success') icon = 'fa-circle-check';
    if (type === 'warning') icon = 'fa-triangle-exclamation';

    toast.innerHTML = `
      <i class="fa-solid ${icon}"></i>
      <span>${message}</span>
    `;

    container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(100%)';
      toast.style.transition = 'all 0.3s ease';
      setTimeout(() => toast.remove(), 300);
    }, 4500);
  }

  closeModals() {
    document.querySelectorAll('.modal-overlay').forEach(m => m.classList.remove('active'));
  }

  setupEventListeners() {
    document.querySelectorAll('.modal-overlay').forEach(modal => {
      modal.addEventListener('click', (e) => {
        if (e.target === modal || e.target.closest('.modal-close-btn')) {
          this.closeModals();
        }
      });
    });

    document.querySelectorAll('.track-tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.track-tab-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        this.currentTrackFilter = btn.getAttribute('data-track');
        this.renderCoursesCatalog();
      });
    });

    document.getElementById('courseSearchInput')?.addEventListener('input', () => this.renderCoursesCatalog());
    document.getElementById('filterDuration')?.addEventListener('change', () => this.renderCoursesCatalog());
    document.getElementById('filterLevel')?.addEventListener('change', () => this.renderCoursesCatalog());

    // Filtros múltiplos estilo Indeed / InfoJobs no Mapa
    document.getElementById('jobKeywordInput')?.addEventListener('input', () => this.renderJobsMap());
    document.getElementById('jobNeighborhoodSelect')?.addEventListener('change', (e) => {
      this.selectNeighborhood(e.target.value);
    });
    document.getElementById('jobModalitySelect')?.addEventListener('change', () => this.renderJobsMap());

    document.getElementById('privacyRecruiterToggle')?.addEventListener('change', (e) => {
      this.toggleRecruiterPrivacy(e.target.checked);
    });
  }

  saveState() {
    localStorage.setItem(STATE_KEYS.ENROLLED, JSON.stringify(this.enrolledCourses));
    localStorage.setItem(STATE_KEYS.BADGES, JSON.stringify(this.unlockedBadges));
    localStorage.setItem(STATE_KEYS.PRIVACY, JSON.stringify(this.privacySettings));
    localStorage.setItem(STATE_KEYS.PROFILE, JSON.stringify(this.userProfile));
    localStorage.setItem(STATE_KEYS.APPLICATIONS, JSON.stringify(this.applications));
  }
}

let app;
function initSkillHubApp() {
  if (!app) {
    app = new SkillHubApp();
    window.app = app;
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initSkillHubApp);
} else {
  initSkillHubApp();
}
