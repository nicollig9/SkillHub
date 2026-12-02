import { Course } from '@/types';

export interface CourseVideoCatalogInput {
  courses: Course[];
  fallbackCourses: {
    equilibrio: Course;
    excelAvancado: Course;
    powerBi: Course;
  };
}

export interface CourseVideoFlags {
  isHardSkills: boolean;
  isResolucaoCriativa: boolean;
  isTransformacaoDigital: boolean;
  isInteligenciaNegocios: boolean;
  isGestaoProjetos: boolean;
  isExcelAvancado: boolean;
  isPowerBi: boolean;
  isAtendimento: boolean;
  isConciliacaoEscola: boolean;
  isEtica: boolean;
  isNotebookLM: boolean;
  isIaProdutividade: boolean;
  isSoftSkills: boolean;
  isRotinas: boolean;
  isGestaoTempo: boolean;
  isOrcamento: boolean;
  isEquilibrio: boolean;
  isExcel: boolean;
  isInformatica: boolean;
  isComunicacao: boolean;
}

export interface ResolvedCourseVideoConfig {
  course: Course;
  flags: CourseVideoFlags;
  hasReadingTimer: boolean;
  currentYoutubeId: string;
  currentVideoUrl: string;
  currentVideoTitle: string;
  initialTimerSeconds: number;
}

export function resolveCourseAndVideoConfig(
  activeCourseId: string,
  catalog: CourseVideoCatalogInput
): ResolvedCourseVideoConfig {
  const {
    courses: COURSES,
    fallbackCourses: {
      equilibrio: CURSO_EQUILIBRIO_EMOCIONAL,
      excelAvancado: CURSO_EXCEL_AVANCADO_ANALISE_DADOS,
      powerBi: CURSO_ANALISE_DADOS_POWER_BI,
    },
  } = catalog;
  const isHardSkillsId = (id?: string | null) =>
    Boolean(
      id && (
        id === 'curso-hard-skills-excel-ferramentas-digitais' ||
        id === 'hard-skills-excel-ferramentas-digitais' ||
        id === 'curso-hard-skills' ||
        id === 'hard-skills' ||
        id.includes('hard-skills')
      )
    );

  const isResolucaoCriativaId = (id?: string | null) =>
    Boolean(
      id && (
        id === 'curso-resolucao-criativa-problemas-adaptacao' ||
        id === 'resolucao-criativa-problemas-adaptacao' ||
        id === 'curso-resolucao-criativa' ||
        id === 'resolucao-criativa' ||
        id.includes('resolucao-criativa')
      )
    );

  const isTransformacaoDigitalId = (id?: string | null) =>
    Boolean(
      id && (
        id === 'curso-transformacao-digital-inovacao' ||
        id === 'transformacao-digital-inovacao' ||
        id === 'curso-transformacao-digital' ||
        id === 'transformacao-digital' ||
        id.includes('transformacao-digital')
      )
    );

  const isInteligenciaNegociosId = (id?: string | null) =>
    Boolean(
      id && (
        id === 'curso-inteligencia-negocios-indicadores' ||
        id === 'inteligencia-negocios-indicadores' ||
        id === 'curso-inteligencia-negocios' ||
        id === 'inteligencia-negocios' ||
        id.includes('inteligencia-negocios')
      )
    );

  const isGestaoProjetosId = (id?: string | null) =>
    Boolean(
      id && (
        id === 'curso-gestao-estrategica-projetos' ||
        id === 'gestao-estrategica-projetos' ||
        id === 'curso-gestao-projetos' ||
        id === 'gestao-projetos' ||
        id.includes('gestao-estrategica-projetos') ||
        id.includes('gestao-projetos')
      )
    );

  const isPowerBiId = (id?: string | null) =>
    Boolean(
      id &&
      !id.includes('excel') && (
        id === 'curso-analise-dados-power-bi' ||
        id === 'analise-dados-power-bi' ||
        id === 'curso-power-bi' ||
        id === 'power-bi' ||
        id.includes('power-bi') ||
        id.includes('powerbi')
      )
    );

  const isAtendimentoId = (id?: string | null) =>
    Boolean(
      id && (
        id === 'curso-atendimento-relacionamento-cliente' ||
        id === 'atendimento-relacionamento-cliente' ||
        id === 'curso-atendimento-cliente' ||
        id === 'atendimento-cliente' ||
        id === 'curso-atendimento-publico' ||
        id.includes('atendimento-relacionamento') ||
        id.includes('atendimento-cliente')
      )
    );

  const isConciliacaoEscolaId = (id?: string | null) =>
    Boolean(
      id && (
        id === 'curso-financas-pessoais' ||
        id === 'curso-gestao-tempo-foco-conciliacao' ||
        id === 'gestao-tempo-foco-conciliacao' ||
        id === 'conciliacao-escola-trabalho' ||
        id.includes('conciliacao')
      )
    );

  const isEticaId = (id?: string | null) =>
    Boolean(
      id && (
        id === 'curso-etica-etiqueta-corporativa' ||
        id === 'etica-etiqueta-corporativa' ||
        id === 'curso-etica-etiqueta' ||
        id === 'etica-etiqueta' ||
        id.includes('etica-etiqueta') ||
        id.includes('etica')
      )
    );

  const isNotebookLMId = (id?: string | null) =>
    Boolean(
      id && (
        id === 'curso-produtividade-notebooklm' ||
        id === 'produtividade-notebooklm' ||
        id === 'notebooklm' ||
        id.includes('notebooklm')
      )
    );

  const isExcelAvancadoId = (id?: string | null) =>
    Boolean(
      id &&
      !id.includes('power-bi') &&
      !id.includes('powerbi') && (
        id === 'curso-excel-avancado-analise-dados' ||
        id === 'excel-avancado-analise-dados' ||
        id === 'curso-excel-avancado' ||
        id === 'excel-avancado' ||
        id.includes('excel-avancado') ||
        (id.includes('excel') && id.includes('analise-dados')) ||
        (id.includes('excel') && id.includes('avancado'))
      )
    );

  const isIaProdutividadeId = (id?: string | null) =>
    Boolean(
      id && (
        id === 'curso-ia-produtividade' ||
        id === 'ia-produtividade' ||
        id === 'curso-inteligencia-artificial-automacao' ||
        id === 'inteligencia-artificial-automacao' ||
        id === 'c13' ||
        id.includes('ia-produtividade') ||
        id.includes('ia-automacao')
      )
    );

  const isSoftSkillsId = (id?: string | null) =>
    Boolean(
      id && (
        id === 'curso-soft-skills-comunicacao-interpessoal' ||
        id === 'soft-skills-comunicacao-interpessoal' ||
        id === 'curso-soft-skills' ||
        id === 'soft-skills' ||
        id.includes('soft-skills')
      )
    );

  const isRotinasId = (id?: string | null) =>
    Boolean(
      id && (
        id === 'curso-rotinas-administrativas' ||
        id === 'rotinas-administrativas' ||
        id === 'curso-rotinas-processos' ||
        id === 'rotinas-processos-escritorio' ||
        id === 'curso-rotinas-administrativas-escritorio' ||
        id.includes('rotinas-administrativas') ||
        id.includes('rotinas-processos')
      )
    );

  const isGestaoTempoId = (id?: string | null) =>
    Boolean(
      id && (
        id === 'curso-gestao-tempo-produtividade-iniciante' ||
        id === 'gestao-tempo-produtividade' ||
        id === 'curso-gestao-tempo-produtividade' ||
        id === 'curso-gestao-tempo' ||
        id === 'gestao-tempo' ||
        id === 'c4' ||
        id.includes('gestao-tempo')
      )
    );

  const isEquilibrioId = (id?: string | null) =>
    Boolean(
      id && (
        id === 'equilibrio-emocional' ||
        id === 'curso-equilibrio-emocional' ||
        id === 'curso-saude-mental-trabalho' ||
        id === 'inteligencia-emocional' ||
        id === 'curso-inteligencia-emocional' ||
        id === 'c16' ||
        id.includes('equilibrio') ||
        id.includes('inteligencia-emocional') ||
        id.includes('saude-mental')
      )
    );

  const isOrcamentoId = (id?: string | null) =>
    Boolean(
      id && (
        id === 'orcamento-primeiro-salario' ||
        id === 'orcamento-primeiro-salarial' ||
        id === 'curso-orcamento-primeiro-salario' ||
        id.includes('orcamento')
      )
    );

  const isExcelId = (id?: string | null) =>
    Boolean(
      id &&
      !id.includes('avancado') &&
      !id.includes('power-bi') &&
      !id.includes('powerbi') && (
        id === 'curso-excel-iniciante' ||
        id === 'c11' ||
        id === 'excel-do-zero' ||
        id === 'curso-excel-do-zero' ||
        id.includes('excel-iniciante') ||
        id.includes('excel-do-zero')
      )
    );

  const isComunicacaoId = (id?: string | null) =>
    Boolean(
      id && (
        id === 'curso-comunicacao-escrita-corporativa' ||
        id === 'curso-comunicacao-corporativa' ||
        id === 'comunicacao-escrita' ||
        id === 'curso-comunicacao-escrita' ||
        id === 'comunicacao-corporativa' ||
        id.includes('comunicacao-escrita') ||
        id.includes('comunicacao-corporativa')
      )
    );

  const isInformaticaId = (id?: string | null) =>
    Boolean(
      id && (
        id === 'curso-informatica-seguranca' ||
        id === 'informatica-basica-nuvem-seguranca' ||
        id === 'informatica-basica' ||
        id.includes('informatica')
      )
    );

  // 1. Prioridade absoluta: correspondência direta de ID único no catálogo
  const exactCourse = COURSES.find((c) => c.id === activeCourseId);

  // 2. Resolução especializada caso activeCourseId seja um alias ou slug alternativo
  const course = 
    exactCourse ||
    (isExcelAvancadoId(activeCourseId)
      ? (COURSES.find((c) => isExcelAvancadoId(c.id)) || CURSO_EXCEL_AVANCADO_ANALISE_DADOS)
      : null) ||
    (isPowerBiId(activeCourseId)
      ? (COURSES.find((c) => isPowerBiId(c.id)) || CURSO_ANALISE_DADOS_POWER_BI)
      : null) ||
    (isHardSkillsId(activeCourseId)
      ? COURSES.find((c) => isHardSkillsId(c.id))
      : null) ||
    (isResolucaoCriativaId(activeCourseId)
      ? COURSES.find((c) => isResolucaoCriativaId(c.id))
      : null) ||
    (isTransformacaoDigitalId(activeCourseId)
      ? COURSES.find((c) => isTransformacaoDigitalId(c.id))
      : null) ||
    (isInteligenciaNegociosId(activeCourseId)
      ? COURSES.find((c) => isInteligenciaNegociosId(c.id))
      : null) ||
    (isGestaoProjetosId(activeCourseId)
      ? COURSES.find((c) => isGestaoProjetosId(c.id))
      : null) ||
    (isAtendimentoId(activeCourseId)
      ? COURSES.find((c) => isAtendimentoId(c.id))
      : null) ||
    (isConciliacaoEscolaId(activeCourseId)
      ? COURSES.find((c) => isConciliacaoEscolaId(c.id))
      : null) ||
    (isEticaId(activeCourseId)
      ? COURSES.find((c) => isEticaId(c.id))
      : null) ||
    (isNotebookLMId(activeCourseId)
      ? COURSES.find((c) => isNotebookLMId(c.id))
      : null) ||
    (isIaProdutividadeId(activeCourseId)
      ? COURSES.find((c) => isIaProdutividadeId(c.id))
      : null) ||
    (isSoftSkillsId(activeCourseId)
      ? COURSES.find((c) => isSoftSkillsId(c.id))
      : null) ||
    (isRotinasId(activeCourseId)
      ? COURSES.find((c) => isRotinasId(c.id))
      : null) ||
    (isGestaoTempoId(activeCourseId)
      ? COURSES.find((c) => isGestaoTempoId(c.id))
      : null) ||
    (isComunicacaoId(activeCourseId)
      ? COURSES.find((c) => isComunicacaoId(c.id))
      : null) ||
    (isInformaticaId(activeCourseId)
      ? COURSES.find((c) => isInformaticaId(c.id))
      : null) ||
    (isEquilibrioId(activeCourseId) 
      ? (COURSES.find((c) => isEquilibrioId(c.id)) || CURSO_EQUILIBRIO_EMOCIONAL)
      : null) ||
    (isOrcamentoId(activeCourseId) 
      ? COURSES.find((c) => isOrcamentoId(c.id)) 
      : null) ||
    (isExcelId(activeCourseId)
      ? COURSES.find((c) => isExcelId(c.id))
      : null) ||
    COURSES.find((c) => isInformaticaId(c.id)) ||
    COURSES.find((c) => isEquilibrioId(c.id)) ||
    CURSO_EQUILIBRIO_EMOCIONAL ||
    COURSES[0];

  const isHardSkills = isHardSkillsId(course?.id) || isHardSkillsId(activeCourseId) || Boolean(course?.title && (course.title.toLowerCase().includes('hard skills') || course.title.toLowerCase().includes('ferramentas digitais')));
  const isResolucaoCriativa = isResolucaoCriativaId(course?.id) || isResolucaoCriativaId(activeCourseId) || Boolean(course?.title && (course.title.toLowerCase().includes('resolução criativa') || course.title.toLowerCase().includes('resolucao criativa')));
  const isTransformacaoDigital = isTransformacaoDigitalId(course?.id) || isTransformacaoDigitalId(activeCourseId) || Boolean(course?.title && (course.title.toLowerCase().includes('transformação digital') || course.title.toLowerCase().includes('transformacao digital')));
  const isInteligenciaNegocios = isInteligenciaNegociosId(course?.id) || isInteligenciaNegociosId(activeCourseId) || Boolean(course?.title && (course.title.toLowerCase().includes('inteligência de negócios') || course.title.toLowerCase().includes('inteligencia de negocios') || course.title.toLowerCase().includes('baseada em indicadores')));
  const isGestaoProjetos = isGestaoProjetosId(course?.id) || isGestaoProjetosId(activeCourseId) || Boolean(course?.title && (course.title.toLowerCase().includes('gestão estratégica de projetos') || course.title.toLowerCase().includes('gestao estrategica de projetos') || course.title.toLowerCase().includes('metodologias de gerenciamento')));
  const isExcelAvancado = isExcelAvancadoId(course?.id) || isExcelAvancadoId(activeCourseId) || Boolean(course?.title && (course.title.toLowerCase().includes('excel avançado') || course.title.toLowerCase().includes('excel avancado')));
  const isPowerBi = !isExcelAvancado && (isPowerBiId(course?.id) || isPowerBiId(activeCourseId) || Boolean(course?.title && (course.title.toLowerCase().includes('power bi') || course.title.toLowerCase().includes('business intelligence'))));
  const isAtendimento = isAtendimentoId(course?.id) || isAtendimentoId(activeCourseId) || Boolean(course?.title && (course.title.toLowerCase().includes('atendimento ao cliente') || course.title.toLowerCase().includes('experiência e relacionamento') || course.title.toLowerCase().includes('experiencia e relacionamento')));
  const isConciliacaoEscola = isConciliacaoEscolaId(course?.id) || isConciliacaoEscolaId(activeCourseId) || Boolean(course?.title && (course.title.toLowerCase().includes('conciliação') || course.title.toLowerCase().includes('conciliacao')));
  const isEtica = isEticaId(course?.id) || isEticaId(activeCourseId) || Boolean(course?.title && (course.title.toLowerCase().includes('ética') || course.title.toLowerCase().includes('etica')));
  const isNotebookLM = isNotebookLMId(course?.id) || isNotebookLMId(activeCourseId) || Boolean(course?.title && course.title.toLowerCase().includes('notebooklm'));
  const isIaProdutividade = isIaProdutividadeId(course?.id) || isIaProdutividadeId(activeCourseId) || Boolean(course?.title && (course.title.toLowerCase().includes('inteligência artificial e automação') || course.title.toLowerCase().includes('automacao no dia a dia') || course.title.toLowerCase().includes('automação no dia a dia')));
  const isSoftSkills = isSoftSkillsId(course?.id) || isSoftSkillsId(activeCourseId) || Boolean(course?.title && (course.title.toLowerCase().includes('soft skills') || course.title.toLowerCase().includes('comunicação interpessoal')));
  const isRotinas = isRotinasId(course?.id) || isRotinasId(activeCourseId) || Boolean(course?.title && (course.title.toLowerCase().includes('rotinas administrativas') || course.title.toLowerCase().includes('processos de escritório')));
  const isGestaoTempo = isGestaoTempoId(course?.id) || isGestaoTempoId(activeCourseId) || Boolean(course?.title && (course.title.toLowerCase().includes('gestão do tempo') || course.title.toLowerCase().includes('gestao do tempo')));
  const isOrcamento = isOrcamentoId(course?.id);
  const isEquilibrio = isEquilibrioId(course?.id) || isEquilibrioId(activeCourseId) || Boolean(course?.title && (course.title.toLowerCase().includes('equilíbrio') || course.title.toLowerCase().includes('inteligência emocional') || course.title.toLowerCase().includes('saúde mental')));
  const isExcel = !isExcelAvancado && (isExcelId(course?.id) || Boolean(course?.title && course.title.toLowerCase().includes('excel do zero')));
  const isInformatica = isInformaticaId(course?.id) || Boolean(course?.title && course.title.toLowerCase().includes('informática básica'));
  const isComunicacao = isComunicacaoId(course?.id) || Boolean(course?.title && course.title.toLowerCase().includes('comunicação escrita'));
  const hasReadingTimer = isHardSkills || isResolucaoCriativa || isOrcamento || isEquilibrio || isExcel || isInformatica || isComunicacao || isGestaoTempo || isRotinas || isSoftSkills || isIaProdutividade || isExcelAvancado || isNotebookLM || isEtica || isConciliacaoEscola || isAtendimento || isPowerBi || isGestaoProjetos || isInteligenciaNegocios || isTransformacaoDigital;

  const currentYoutubeId = isHardSkills
    ? (course?.youtubeId || 'HmLzrPf4x0I')
    : isResolucaoCriativa
    ? (course?.youtubeId || 'kKo9a3ZlqHo')
    : isTransformacaoDigital
    ? (course?.youtubeId || 'ip1XaFJi4g0')
    : isInteligenciaNegocios
    ? (course?.youtubeId || 'NtMwZXOXtKo')
    : isGestaoProjetos
    ? (course?.youtubeId || 'qO0GZGy76gc')
    : isPowerBi
    ? (course?.youtubeId || 'QnCSgEsIHMA')
    : isAtendimento
    ? (course?.youtubeId || '8rjey8HmRxM')
    : isConciliacaoEscola
    ? (course?.youtubeId || 'VcFK4u1IOZQ')
    : isEtica
    ? (course?.youtubeId || 'ps8k_bKoXoU')
    : isNotebookLM
    ? (course?.youtubeId || '1uIR8erwQmI')
    : isExcelAvancado
    ? (course?.youtubeId || 'wdzffBz9XtA')
    : isIaProdutividade
    ? '1uIR8erwQmI'
    : isSoftSkills
    ? 'SFC9uLZSevs'
    : isRotinas
    ? 'HRqLQmuW_kc'
    : isGestaoTempo
    ? (course?.youtubeId || 'Ipjxv5uU1R8')
    : isComunicacao
    ? 'Lt4zabLCJ9I'
    : isInformatica
    ? 'X2wgk02Bqt0'
    : isExcel 
    ? '9QbIuIZMVUw' 
    : isOrcamento 
    ? 'CIdkEei-BdU' 
    : isEquilibrio 
    ? 'PAVaaGa_gug' 
    : (course?.youtubeId || 'X2wgk02Bqt0');

  const currentVideoUrl = isHardSkills
    ? (course?.videoUrl || 'https://youtu.be/HmLzrPf4x0I?si=rNz7acTPrkmAcs84')
    : isResolucaoCriativa
    ? (course?.videoUrl || 'https://youtu.be/kKo9a3ZlqHo?si=yPsxbpTQaoZtGlQ')
    : isTransformacaoDigital
    ? (course?.videoUrl || 'https://www.youtube.com/watch?v=ip1XaFJi4g0')
    : isInteligenciaNegocios
    ? (course?.videoUrl || 'https://www.youtube.com/watch?v=NtMwZXOXtKo')
    : isGestaoProjetos
    ? (course?.videoUrl || 'https://youtu.be/qO0GZGy76gc')
    : isPowerBi
    ? (course?.videoUrl || 'https://youtu.be/QnCSgEsIHMA')
    : isAtendimento
    ? (course?.videoUrl || 'https://www.youtube.com/watch?v=8rjey8HmRxM')
    : isConciliacaoEscola
    ? (course?.videoUrl || 'https://youtu.be/VcFK4u1IOZQ?si=Tu1cU82TTmsVr1Gv')
    : isEtica
    ? (course?.videoUrl || 'https://youtu.be/ps8k_bKoXoU?si=zF7CUiC-AUmgArQB')
    : isNotebookLM
    ? (course?.videoUrl || 'https://youtu.be/LVYRzFxBZLE?si=hjVmprUh1FY5ifFd')
    : isExcelAvancado
    ? (course?.videoUrl || 'https://www.youtube.com/watch?v=wdzffBz9XtA')
    : isIaProdutividade
    ? 'https://youtu.be/1uIR8erwQmI?si=_Q067y0xVY9R8iWQ'
    : isSoftSkills
    ? 'https://youtu.be/SFC9uLZSevs?si=8uoTJHebCyg4PF9z'
    : isRotinas
    ? 'https://youtu.be/HRqLQmuW_kc?si=QN6bzX4Wc1Z-yZ6U'
    : isGestaoTempo
    ? (course?.videoUrl || 'https://youtu.be/Ipjxv5uU1R8?si=bS-CURqa2Exmfp7C')
    : isComunicacao
    ? 'https://youtu.be/Lt4zabLCJ9I?si=NpcDLAKgOkQYGDF9'
    : isInformatica
    ? 'https://youtu.be/X2wgk02Bqt0?si=vwlWKuVB6909U_dG'
    : isExcel
    ? 'https://youtu.be/9QbIuIZMVUw?si=WLZ2FTGusBMd0mU2'
    : isOrcamento
    ? 'https://youtu.be/CIdkEei-BdU?si=V5_UIYlhtdcZjtEZ'
    : isEquilibrio
    ? 'https://youtu.be/PAVaaGa_gug?si=JYdOWSYOz0oJj5TH'
    : (course?.videoUrl || 'https://youtu.be/X2wgk02Bqt0');

  const currentVideoTitle = isHardSkills
    ? 'Hard Skills (Excel e Ferramentas Digitais)'
    : isResolucaoCriativa
    ? 'Resolução Criativa de Problemas e Adaptação'
    : isTransformacaoDigital
    ? 'Transformação Digital, Inovação e Estratégias Empresariais (Aulas 01 e 02)'
    : isInteligenciaNegocios
    ? 'Inteligência de Negócios e Tomada de Decisão Baseada em Indicadores (Aulas 01 e 02)'
    : isGestaoProjetos
    ? 'Gestão Estratégica de Projetos e Metodologias de Gerenciamento'
    : isPowerBi
    ? 'Análise de Dados e Business Intelligence com Power BI'
    : isAtendimento
    ? 'Atendimento ao Cliente, Experiência e Relacionamento Profissional (Aulas 01 e 02)'
    : isConciliacaoEscola
    ? 'Gestão do Tempo, Foco e Conciliação Escola x Trabalho'
    : isEtica
    ? 'Ética e Etiqueta Corporativa (Presencial e Digital)'
    : isNotebookLM
    ? 'Produtividade com NotebookLM'
    : isExcelAvancado
    ? 'Excel Avançado e Análise de Dados'
    : isIaProdutividade
    ? 'Inteligência Artificial e Automação no Dia a Dia de Trabalho'
    : isSoftSkills
    ? 'Soft Skills e Comunicação Interpessoal'
    : isRotinas
    ? 'Rotinas Administrativas e Organização de Processos de Escritório'
    : isGestaoTempo
    ? 'Gestão do Tempo e Produtividade'
    : isComunicacao
    ? 'Comunicação Escrita, E-mails e Redação Corporativa'
    : isInformatica
    ? 'Informática Básica, Nuvem e Segurança da Informação'
    : isExcel
    ? 'Excel do Zero: Primeiras Planilhas, Fórmulas Básicas e Gráficos'
    : isOrcamento
    ? 'Orçamento do Primeiro Salário: Vídeo de Conclusão'
    : isEquilibrio
    ? 'Inteligência Emocional no Trabalho: Equilíbrio Emocional, Ansiedade e Foco'
    : (course?.title || 'Informática Básica, Nuvem e Segurança da Informação');


  const initialTimerSeconds = hasReadingTimer ? 300 : 180;

  return {
    course,
    flags: {
      isHardSkills,
      isResolucaoCriativa,
      isTransformacaoDigital,
      isInteligenciaNegocios,
      isGestaoProjetos,
      isExcelAvancado,
      isPowerBi,
      isAtendimento,
      isConciliacaoEscola,
      isEtica,
      isNotebookLM,
      isIaProdutividade,
      isSoftSkills,
      isRotinas,
      isGestaoTempo,
      isOrcamento,
      isEquilibrio,
      isExcel,
      isInformatica,
      isComunicacao,
    },
    hasReadingTimer,
    currentYoutubeId,
    currentVideoUrl,
    currentVideoTitle,
    initialTimerSeconds,
  };
}
