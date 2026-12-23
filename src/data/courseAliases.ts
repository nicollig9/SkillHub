export const COURSE_ALIASES: Record<string, string> = {
  // Inteligência de Negócios
  'inteligencia-negocios-indicadores': 'curso-inteligencia-negocios-indicadores',
  'curso-inteligencia-negocios': 'curso-inteligencia-negocios-indicadores',
  'inteligencia-negocios': 'curso-inteligencia-negocios-indicadores',

  // Transformação Digital
  'transformacao-digital-inovacao': 'curso-transformacao-digital-inovacao',
  'curso-transformacao-digital': 'curso-transformacao-digital-inovacao',
  'transformacao-digital': 'curso-transformacao-digital-inovacao',

  // Gestão Estratégica de Projetos
  'gestao-estrategica-projetos': 'curso-gestao-estrategica-projetos',
  'curso-gestao-projetos': 'curso-gestao-estrategica-projetos',
  'gestao-projetos': 'curso-gestao-estrategica-projetos',

  // Análise de Dados e Power BI
  'analise-dados-power-bi': 'curso-analise-dados-power-bi',
  'curso-power-bi': 'curso-analise-dados-power-bi',
  'power-bi': 'curso-analise-dados-power-bi',

  // Atendimento ao Cliente
  'atendimento-relacionamento-cliente': 'curso-atendimento-relacionamento-cliente',
  'curso-atendimento-cliente': 'curso-atendimento-relacionamento-cliente',
  'atendimento-cliente': 'curso-atendimento-relacionamento-cliente',

  // Excel Avançado
  'curso-excel-avancado-analise-dados': 'excel-avancado',
  'excel-avancado-analise-dados': 'excel-avancado',
  'curso-excel-avancado': 'excel-avancado',

  // Informática Básica
  'informatica-basica': 'curso-informatica-seguranca',
  'informatica-basica-nuvem-seguranca': 'curso-informatica-seguranca',
  'informatica': 'curso-informatica-seguranca',

  // Equilíbrio Emocional / Saúde Mental
  'equilibrio-emocional': 'curso-saude-mental-trabalho',
  'curso-equilibrio-emocional': 'curso-saude-mental-trabalho',
  'c16': 'curso-saude-mental-trabalho',

  // Orçamento
  'orcamento-primeiro-salarial': 'orcamento-primeiro-salario',
  'curso-orcamento-primeiro-salario': 'orcamento-primeiro-salario',

  // Outros aliases históricos
  'ia-produtividade': 'curso-ia-produtividade',
  'curso-inteligencia-artificial-automacao': 'curso-ia-produtividade',
  'soft-skills-comunicacao-interpessoal': 'curso-soft-skills-comunicacao-interpessoal',
  'curso-soft-skills': 'curso-soft-skills-comunicacao-interpessoal',
  'rotinas-administrativas': 'curso-rotinas-administrativas',
  'rotinas-processos-escritorio': 'curso-rotinas-administrativas',
  'curso-rotinas-processos': 'curso-rotinas-administrativas',
  'gestao-tempo-produtividade': 'curso-gestao-tempo-produtividade-iniciante',
  'curso-gestao-tempo-produtividade': 'curso-gestao-tempo-produtividade-iniciante',
  'inteligencia-emocional': 'curso-inteligencia-emocional-trabalho',
  'curso-inteligencia-emocional': 'curso-inteligencia-emocional-trabalho',
  'curso-comunicacao-corporativa': 'curso-comunicacao-escrita-corporativa',
  'curso-comunicacao-escrita': 'curso-comunicacao-escrita-corporativa',
  'comunicacao-escrita': 'curso-comunicacao-escrita-corporativa',
};

export const resolveCourseAlias = (id: string): string => {
  return COURSE_ALIASES[id] || id;
};
