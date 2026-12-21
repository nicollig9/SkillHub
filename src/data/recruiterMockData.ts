// Tipos para o Kanban ATS de Candidaturas (4 Etapas)
export type KanbanStage = 'TRIAGEM' | 'ENTREVISTA' | 'TESTE_GESTOR' | 'CONTRATADO';

export interface KanbanCandidate {
  id: string;
  nomeMascarado: string;
  nomeCompleto?: string;
  idade: number;
  bairro: string;
  cidade?: string;
  escolaridade: string;
  rotaOnibus: string;
  compatibilidade: number;
  vagaTitulo: string;
  status: KanbanStage;
  badgesPrincipais: string[];
  anotacoes?: string;
  dataEntrevista?: string;
  horarioEntrevista?: string;
  reprovado?: boolean;
}

// Candidatos Mockados da Busca Ativa (LGPD)
export interface ActiveSearchCandidate {
  id: string;
  nomeMascarado: string;
  nomeCompleto: string;
  iniciais: string;
  idade: number;
  bairro: string;
  cidade: string;
  regiao: string;
  modalidade: 'Jovem Aprendiz' | 'Estagiário' | 'Ambos';
  escolaridade: string;
  turnoEscola: string;
  disponibilidade: string;
  rotaOnibus: string;
  tempoDeslocamento: string;
  scoreMatch: number;
  assiduidade: number;
  bio: string;
  badges: { title: string; score: number; code: string }[];
  conviteEnviado: boolean;
}

// 10 Perfis Realistas de Jovens de Curitiba & RMC
export const REALISTIC_CANDIDATES_RMC: ActiveSearchCandidate[] = [
  {
    id: 'cand-01',
    nomeMascarado: 'Lucas S. O.',
    nomeCompleto: 'Lucas Silva Oliveira',
    iniciais: 'LO',
    idade: 17,
    bairro: 'CIC',
    cidade: 'Curitiba',
    regiao: 'Curitiba Sul',
    modalidade: 'Jovem Aprendiz',
    escolaridade: 'Ensino Médio (2º Ano — Colégio CEP)',
    turnoEscola: 'Noite',
    disponibilidade: 'Manhã ou Tarde (Imediata)',
    rotaOnibus: 'Expresso Pinheirinho/CIC e Linha 040 Interbairros II',
    tempoDeslocamento: '15 min via Terminal CIC',
    scoreMatch: 97,
    assiduidade: 99.2,
    bio: 'Jovem pontual, com facilidade para aprender rotinas administrativas e planilhas de estoque. Completou 4 trilhas na SkillHub com notas superiores a 85%.',
    badges: [
      { title: 'Excel & Ferramentas Digitais', score: 96, code: 'SKH-EXC-9642' },
      { title: 'Atendimento ao Cliente & Experiência', score: 94, code: 'SKH-ATD-8821' },
      { title: 'Comunicação Corporativa & Assertividade', score: 91, code: 'SKH-COM-7743' },
      { title: 'Gestão do Tempo & Foco', score: 88, code: 'SKH-TMP-6629' }
    ],
    conviteEnviado: false
  },
  {
    id: 'cand-02',
    nomeMascarado: 'Beatriz M. R.',
    nomeCompleto: 'Beatriz Mendes Rocha',
    iniciais: 'BR',
    idade: 18,
    bairro: 'Portão',
    cidade: 'Curitiba',
    regiao: 'Curitiba Central/Sul',
    modalidade: 'Estagiário',
    escolaridade: 'Técnico em Administração (IFPR Curitiba)',
    turnoEscola: 'Manhã',
    disponibilidade: 'Tarde (13:00 às 19:00)',
    rotaOnibus: 'Ligeirão Portão/Tamandaré e Ligeirinho Santa Cândida',
    tempoDeslocamento: '12 min direto',
    scoreMatch: 98,
    assiduidade: 98.6,
    bio: 'Estudante de administração com foco em RH, recrutamento e rotinas de departamento pessoal. Excelente redação corporativa e organização de arquivos.',
    badges: [
      { title: 'Rotinas Administrativas & Documentação', score: 98, code: 'SKH-ADM-9921' },
      { title: 'Excel & Ferramentas Digitais', score: 95, code: 'SKH-EXC-9512' },
      { title: 'Ética Profissional & Responsabilidade', score: 92, code: 'SKH-ETC-9204' }
    ],
    conviteEnviado: false
  },
  {
    id: 'cand-03',
    nomeMascarado: 'Matheus K. P.',
    nomeCompleto: 'Matheus Kauan Pereira',
    iniciais: 'MP',
    idade: 17,
    bairro: 'Pinheirinho',
    cidade: 'Curitiba',
    regiao: 'Curitiba Sul',
    modalidade: 'Jovem Aprendiz',
    escolaridade: 'Ensino Médio (3º Ano)',
    turnoEscola: 'Manhã',
    disponibilidade: 'Tarde (13:30 às 17:30)',
    rotaOnibus: 'Ligeirão Pinheirinho / Carlos Gomes e Linha Verde Sul',
    tempoDeslocamento: '18 min via Terminal Pinheirinho',
    scoreMatch: 93,
    assiduidade: 97.9,
    bio: 'Interesse prático em logística, almoxarifado, expedição e conferência de materiais. Conhecimento em metodologia 5S e segurança do trabalho.',
    badges: [
      { title: 'Logística Básica & Estoque', score: 94, code: 'SKH-LOG-9411' },
      { title: 'Segurança no Trabalho & 5S', score: 91, code: 'SKH-SEG-9132' },
      { title: 'Excel & Ferramentas Digitais', score: 86, code: 'SKH-EXC-8640' }
    ],
    conviteEnviado: false
  },
  {
    id: 'cand-04',
    nomeMascarado: 'Camila V. S.',
    nomeCompleto: 'Camila Vitória Santos',
    iniciais: 'CS',
    idade: 19,
    bairro: 'Colombo',
    cidade: 'Colombo (RMC)',
    regiao: 'RMC Norte',
    modalidade: 'Estagiário',
    escolaridade: 'Superior em Marketing / Publicidade (2º Período)',
    turnoEscola: 'Noite',
    disponibilidade: 'Manhã ou Tarde',
    rotaOnibus: 'Ligeirinho Colombo/CIC e Maracanã/Guadalupe (Comec)',
    tempoDeslocamento: '25 min via integração Comec',
    scoreMatch: 95,
    assiduidade: 96.8,
    bio: 'Proativa, comunicativa, com experiência em redação para mídias sociais, suporte ao cliente via WhatsApp e atendimento humanizado.',
    badges: [
      { title: 'Comunicação Corporativa & Assertividade', score: 96, code: 'SKH-COM-9610' },
      { title: 'Atendimento ao Cliente & Experiência', score: 93, code: 'SKH-ATD-9325' },
      { title: 'Gestão do Tempo & Foco', score: 90, code: 'SKH-TMP-9018' }
    ],
    conviteEnviado: false
  },
  {
    id: 'cand-05',
    nomeMascarado: 'Gabriel T. L.',
    nomeCompleto: 'Gabriel Torres Lima',
    iniciais: 'GL',
    idade: 18,
    bairro: 'Araucária',
    cidade: 'Araucária (RMC)',
    regiao: 'RMC Sul',
    modalidade: 'Jovem Aprendiz',
    escolaridade: 'Ensino Médio Completo',
    turnoEscola: 'Concluído',
    disponibilidade: 'Integral / Flexível',
    rotaOnibus: 'Linha Direta Araucária / Curitiba e Terminal Central',
    tempoDeslocamento: '20 min até CIC / SJP',
    scoreMatch: 94,
    assiduidade: 100,
    bio: 'Dedicado à indústria e operações. Concluiu curso preparatório na área metalmecânica e logística. Disponibilidade total para horários diurnos.',
    badges: [
      { title: 'Segurança no Trabalho & 5S', score: 95, code: 'SKH-SEG-9520' },
      { title: 'Logística Básica & Estoque', score: 92, code: 'SKH-LOG-9280' },
      { title: 'Ética Profissional & Responsabilidade', score: 89, code: 'SKH-ETC-8910' }
    ],
    conviteEnviado: false
  },
  {
    id: 'cand-06',
    nomeMascarado: 'Juliana F. B.',
    nomeCompleto: 'Juliana Fernandes Barbosa',
    iniciais: 'JB',
    idade: 17,
    bairro: 'Boqueirão',
    cidade: 'Curitiba',
    regiao: 'Curitiba Leste',
    modalidade: 'Jovem Aprendiz',
    escolaridade: 'Ensino Médio (2º Ano)',
    turnoEscola: 'Manhã',
    disponibilidade: 'Tarde (13:00 às 17:00)',
    rotaOnibus: 'Expresso Boqueirão / Rui Barbosa e Linha 502 Circular Sul',
    tempoDeslocamento: '16 min via Terminal Boqueirão',
    scoreMatch: 96,
    assiduidade: 99.4,
    bio: 'Habilidade comprovada em atendimento ao público, conferência de relatórios e recepção. Organizada, comunicativa e pontual.',
    badges: [
      { title: 'Atendimento ao Cliente & Experiência', score: 97, code: 'SKH-ATD-9730' },
      { title: 'Comunicação Corporativa & Assertividade', score: 94, code: 'SKH-COM-9402' },
      { title: 'Excel & Ferramentas Digitais', score: 89, code: 'SKH-EXC-8921' }
    ],
    conviteEnviado: false
  },
  {
    id: 'cand-07',
    nomeMascarado: 'Enzo R. S.',
    nomeCompleto: 'Enzo Rafael Siqueira',
    iniciais: 'ES',
    idade: 16,
    bairro: 'Fazenda Rio Grande',
    cidade: 'Fazenda Rio Grande (RMC)',
    regiao: 'RMC Sul',
    modalidade: 'Jovem Aprendiz',
    escolaridade: 'Ensino Médio (1º Ano)',
    turnoEscola: 'Manhã',
    disponibilidade: 'Tarde (13:30 às 17:30)',
    rotaOnibus: 'Ligeirinho Fazenda Rio Grande / Pinheirinho',
    tempoDeslocamento: '22 min via Linha Direta',
    scoreMatch: 91,
    assiduidade: 96.5,
    bio: 'Buscando primeira oportunidade profissional pelo programa Jovem Aprendiz. Muita vontade de aprender rotinas de escritório e informática.',
    badges: [
      { title: 'Excel & Ferramentas Digitais', score: 92, code: 'SKH-EXC-9201' },
      { title: 'Gestão do Tempo & Foco', score: 88, code: 'SKH-TMP-8850' },
      { title: 'Ética Profissional & Responsabilidade', score: 86, code: 'SKH-ETC-8630' }
    ],
    conviteEnviado: false
  },
  {
    id: 'cand-08',
    nomeMascarado: 'Larissa P. N.',
    nomeCompleto: 'Larissa Prado Nogueira',
    iniciais: 'LN',
    idade: 18,
    bairro: 'São José dos Pinhais',
    cidade: 'São José dos Pinhais (RMC)',
    regiao: 'RMC Leste / Aeroporto',
    modalidade: 'Ambos',
    escolaridade: 'Técnico em Logística Integrada (SENAI SJP)',
    turnoEscola: 'Noite',
    disponibilidade: 'Manhã ou Tarde',
    rotaOnibus: 'Ligeirinho Aeroporto / Curitiba e Linha São José / Boqueirão',
    tempoDeslocamento: '10 min até o Polo Automotivo',
    scoreMatch: 99,
    assiduidade: 99.8,
    bio: 'Especialista jovem em cadeia de suprimentos e organização de inventários. Moradora de SJP próxima ao Complexo Ayrton Senna e Parque da Fonte.',
    badges: [
      { title: 'Logística Básica & Estoque', score: 99, code: 'SKH-LOG-9910' },
      { title: 'Excel & Ferramentas Digitais', score: 96, code: 'SKH-EXC-9640' },
      { title: 'Rotinas Administrativas & Documentação', score: 95, code: 'SKH-ADM-9530' }
    ],
    conviteEnviado: false
  },
  {
    id: 'cand-09',
    nomeMascarado: 'Felipe A. R.',
    nomeCompleto: 'Felipe Augusto Ramos',
    iniciais: 'FR',
    idade: 19,
    bairro: 'Cajuru',
    cidade: 'Curitiba',
    regiao: 'Curitiba Leste',
    modalidade: 'Estagiário',
    escolaridade: 'Superior em Ciência da Computação (UFPR - 1º Ano)',
    turnoEscola: 'Tarde',
    disponibilidade: 'Manhã (08:00 às 12:00)',
    rotaOnibus: 'Expresso Centenário / Campo Comprido e Interbairros III',
    tempoDeslocamento: '18 min via Terminal Capão da Imbuia',
    scoreMatch: 94,
    assiduidade: 98.1,
    bio: 'Foco em suporte a sistemas internos, TI corporativa, automação em Excel/VBA e organização de chamados de atendimento técnico.',
    badges: [
      { title: 'Excel & Ferramentas Digitais', score: 98, code: 'SKH-EXC-9801' },
      { title: 'Comunicação Corporativa & Assertividade', score: 90, code: 'SKH-COM-9015' },
      { title: 'Ética Profissional & Responsabilidade', score: 91, code: 'SKH-ETC-9120' }
    ],
    conviteEnviado: false
  },
  {
    id: 'cand-10',
    nomeMascarado: 'Yasmin C. B.',
    nomeCompleto: 'Yasmin Caroline Becker',
    iniciais: 'YB',
    idade: 17,
    bairro: 'Pinhais',
    cidade: 'Pinhais (RMC)',
    regiao: 'RMC Leste',
    modalidade: 'Jovem Aprendiz',
    escolaridade: 'Ensino Médio (3º Ano)',
    turnoEscola: 'Manhã',
    disponibilidade: 'Tarde (13:00 às 17:00)',
    rotaOnibus: 'Ligeirinho Pinhais / Campo Comprido e Linha Direta Comec',
    tempoDeslocamento: '14 min via Terminal Pinhais',
    scoreMatch: 95,
    assiduidade: 99.1,
    bio: 'Excelente relacionamento interpessoal, dicção clara e entusiasmo para atuar em recepção, teleatendimento ou apoio à equipe de vendas.',
    badges: [
      { title: 'Atendimento ao Cliente & Experiência', score: 96, code: 'SKH-ATD-9615' },
      { title: 'Comunicação Corporativa & Assertividade', score: 93, code: 'SKH-COM-9340' },
      { title: 'Rotinas Administrativas & Documentação', score: 89, code: 'SKH-ADM-8910' }
    ],
    conviteEnviado: false
  }
];

// Empresas de Referência Reais de Curitiba & RMC para Preset
export interface CompanyPreset {
  cnpj: string;
  razaoSocial: string;
  nomeFantasia: string;
  bairro: string;
  cidade: string;
  porte: 'Startup' | 'Pequena Empresa' | 'Média Empresa' | 'Grande Empresa';
  ramo: string;
  responsavelRH: string;
  emailCorporativo: string;
  cotaAprendizagem: string;
  cotaPCD: string;
  logoUrl?: string;
  siteUrl?: string;
}

export const REAL_COMPANIES_RMC: CompanyPreset[] = [
  {
    cnpj: '00.913.443/0001-73',
    razaoSocial: 'Renault do Brasil S.A.',
    nomeFantasia: 'Renault do Brasil — Complexo Ayrton Senna',
    bairro: 'Complexo Industrial Ayrton Senna',
    cidade: 'São José dos Pinhais (RMC)',
    porte: 'Grande Empresa',
    ramo: 'Indústria Automobilística, Logística & Inovação',
    responsavelRH: 'Juliana Silveira — Gerente de Atração & Diversidade',
    emailCorporativo: 'rh.talentos@renault.com.br',
    cotaAprendizagem: 'Conforme Lei 10.097/00 (7.4% do quadro preenchido)',
    cotaPCD: 'Conforme Lei 8.213/91 (5.2% do quadro)',
    siteUrl: 'https://www.renault.com.br'
  },
  {
    cnpj: '11.137.051/0001-86',
    razaoSocial: 'Grupo Boticário Negócios S.A.',
    nomeFantasia: 'Grupo Boticário',
    bairro: 'Parque da Fonte',
    cidade: 'São José dos Pinhais (RMC)',
    porte: 'Grande Empresa',
    ramo: 'Cosméticos, Beleza, Varejo & E-commerce',
    responsavelRH: 'Mariana Duarte — Coordenadora de Talentos Jovens',
    emailCorporativo: 'gente.cultura@grupoboticario.com.br',
    cotaAprendizagem: 'Conforme Lei 10.097/00 (8.1% do quadro preenchido)',
    cotaPCD: 'Conforme Lei 8.213/91 (5.5% do quadro)',
    siteUrl: 'https://www.grupoboticario.com.br'
  },
  {
    cnpj: '76.487.032/0001-25',
    razaoSocial: 'Electrolux do Brasil S.A.',
    nomeFantasia: 'Electrolux Group Brasil',
    bairro: 'Guaíra',
    cidade: 'Curitiba',
    porte: 'Grande Empresa',
    ramo: 'Eletrodomésticos, Manufatura & Sustentabilidade',
    responsavelRH: 'Carlos Eduardo Lima — BP de Recursos Humanos',
    emailCorporativo: 'talentos.pr@electrolux.com',
    cotaAprendizagem: 'Conforme Lei 10.097/00 (6.8% do quadro preenchido)',
    cotaPCD: 'Conforme Lei 8.213/91 (5.1% do quadro)',
    siteUrl: 'https://www.electrolux.com.br'
  },
  {
    cnpj: '02.438.455/0001-76',
    razaoSocial: 'Positivo Tecnologia S.A.',
    nomeFantasia: 'Positivo Tecnologia',
    bairro: 'CIC',
    cidade: 'Curitiba',
    porte: 'Grande Empresa',
    ramo: 'Tecnologia da Informação, Hardware & EdTech',
    responsavelRH: 'Renata Zanin — Especialista em D&I e Início de Carreira',
    emailCorporativo: 'oportunidades@positivo.com.br',
    cotaAprendizagem: 'Conforme Lei 10.097/00 (7.0% do quadro preenchido)',
    cotaPCD: 'Conforme Lei 8.213/91 (5.3% do quadro)',
    siteUrl: 'https://www.positivotec.com.br'
  },
  {
    cnpj: '10.490.181/0001-35',
    razaoSocial: 'MadeiraMadeira Comércio S.A.',
    nomeFantasia: 'MadeiraMadeira Tech',
    bairro: 'Batel',
    cidade: 'Curitiba',
    porte: 'Grande Empresa',
    ramo: 'E-commerce, Logtech & Casa',
    responsavelRH: 'Vinicius Alcantara — Tech Recruiter & Estágio',
    emailCorporativo: 'carreiras@madeiramadeira.com.br',
    cotaAprendizagem: 'Conforme Lei 10.097/00 (6.2% do quadro preenchido)',
    cotaPCD: 'Conforme Lei 8.213/91 (5.0% do quadro)',
    siteUrl: 'https://www.madeiramadeira.com.br'
  }
];

