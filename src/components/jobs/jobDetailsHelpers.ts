import { JobVacancy } from '@/types';
import { BAIRROS_CURITIBA } from '@/data/mockData';

export type JobDetailsTab =
  | 'TODAS'
  | 'LOCALIZACAO'
  | 'EMPRESA'
  | 'ATIVIDADES'
  | 'REQUISITOS'
  | 'BENEFICIOS';

// Informações completas de Mobilidade Urbana, Transporte e Pontos de Interesse por Bairro da RMC
export function getCuritibaMapLocationData(bairro: string, userBairro: string = 'CIC') {
  const normalized = (bairro || '').toLowerCase();

  const matchKey = Object.keys(BAIRROS_CURITIBA).find((k) =>
    normalized.includes(k.toLowerCase()) || k.toLowerCase().includes(normalized)
  );
  const data = matchKey ? BAIRROS_CURITIBA[matchKey] : null;

  let transportInfo = {
    terminais: ['Terminal de Integração da Região'],
    linhas: ['Linha Direta Ligeirinho', 'Alimentadores Locais URBS', 'Interbairros'],
    pontosInteresse: ['Polos Comerciais e de Serviços', 'Ruas da Cidadania', 'Centros Corporativos'],
    tipoTarifa: 'Tarifa Única URBS Curitiba'
  };

  if (normalized.includes('cic')) {
    transportInfo = {
      terminais: ['Terminal CIC', 'Terminal Fazendinha', 'Terminal Capão Raso'],
      linhas: [
        'Ligeirinho 040 CIC / Cabral (Conexão direta Norte-Sul)',
        'Biarticulado 607 Colombo / CIC',
        'Interbairros 020 Interbairros II (Horário e Anti-Horário)',
        'Alimentadores 628 Sabará, 658 Capão Raso / Barigui, 674 N. Sra. da Luz'
      ],
      pontosInteresse: [
        'Polo Industrial da CIC (Bosch, Mondelez, Positivo Tecnologia, Electrolux)',
        'Rua da Cidadania da CIC e Parque Tecnológico da Informação',
        'Parque dos Tropeiros e Faculdade de Tecnologia SENAI CIC',
        'Complexo Empresarial da Rodovia do Xisto e Contorno Sul'
      ],
      tipoTarifa: 'Tarifa Única URBS Curitiba (VT 100% Subsidiado pela Lei)'
    };
  } else if (normalized.includes('pinheirinho')) {
    transportInfo = {
      terminais: ['Terminal Pinheirinho', 'Terminal Capão Raso'],
      linhas: [
        'Biarticulado 503 Boqueirão / Pinheirinho',
        'Biarticulado 603 Santa Cândida / Capão Raso',
        'Ligeirão 550 Linha Verde Sul / Rui Barbosa',
        'Alimentadores 642 Ganchinho, 644 Pinheirinho / CIC'
      ],
      pontosInteresse: [
        'Corredor Comercial e Atacadista da Linha Verde Sul (Assaí, Atacadão, Condor)',
        'Rua da Cidadania do Pinheirinho e Centro de Atendimento ao Cidadão',
        'Hospital do Idoso e UPA 24h Pinheirinho',
        'Polo Logístico das concessionárias da BR-116'
      ],
      tipoTarifa: 'Tarifa Única URBS Curitiba'
    };
  } else if (normalized.includes('portão') || normalized.includes('portao')) {
    transportInfo = {
      terminais: ['Terminal Portão', 'Terminal Capão Raso'],
      linhas: [
        'Biarticulado 203 Santa Cândida / Capão Raso',
        '021 Interbairros II e 023 Interbairros II Anti-Horário',
        'Ligeirinho Santa Cândida / Pinheirinho',
        'Alimentadores 611 Fazendinha / Portão, 612 Portão / CIC'
      ],
      pontosInteresse: [
        'Shopping Palladium e Shopping Ventura (Grandes Polos de Varejo e Serviços)',
        'Rua da Cidadania Fazendinha/Portão',
        'SESC e SENAC Unidade Portão',
        'Eixo Comercial da Avenida República Argentina e Arthur Bernardes'
      ],
      tipoTarifa: 'Tarifa Única URBS Curitiba'
    };
  } else if (normalized.includes('tatuquara')) {
    transportInfo = {
      terminais: ['Terminal Tatuquara', 'Terminal Pinheirinho'],
      linhas: [
        'Linha Direta Ligeirinho Tatuquara / Rui Barbosa',
        '680 Rurbana, 681 Dalagassa e 684 Besenello',
        'Troncal 619 Santa Rita / CIC',
        'Integração RMC Fazenda Rio Grande / Araucária'
      ],
      pontosInteresse: [
        'Rua da Cidadania do Tatuquara e UPA Regional 24h',
        'Centro de Distribuição Tatuquara Express e Hub E-commerce',
        'Ceasa Curitiba (Maior centro de abastecimento de alimentos do PR)',
        'Parque Linear do Tatuquara'
      ],
      tipoTarifa: 'Tarifa Integrada URBS Curitiba'
    };
  } else if (normalized.includes('batel')) {
    transportInfo = {
      terminais: ['Acesso rápido a Praça Rui Barbosa e Terminal Campina do Siqueira'],
      linhas: [
        'Ligeirinho 303 Centenário / Campo Comprido',
        '380 Detran / Vicente Machado',
        '860 Vila Sandra / Batel',
        '011 Interbairros I'
      ],
      pontosInteresse: [
        'Hub Financeiro e Jurídico de Curitiba (Av. Batel e Rua Visconde de Nácar)',
        'Shopping Pátio Batel e Shopping Curitiba',
        'Complexo Hospitalar Cruz Vermelha e Hospital Santa Cruz',
        'Agências de Comunicação, Consultorias de RH e Startups'
      ],
      tipoTarifa: 'Tarifa Única URBS Curitiba'
    };
  } else if (normalized.includes('boqueirão') || normalized.includes('boqueirao')) {
    transportInfo = {
      terminais: ['Terminal Boqueirão', 'Terminal Carmo', 'Terminal Hauer'],
      linhas: [
        'Biarticulado 500 Ligeirão Boqueirão (Expresso Rui Barbosa)',
        'Biarticulado 502 Circular Sul',
        '503 Boqueirão / Pinheirinho',
        'Alimentadores 521 Mad. Boqueirão, 522 Maringá'
      ],
      pontosInteresse: [
        'Rua da Cidadania do Boqueirão e Terminal Integrado',
        'Polo Têxtil e Comercial da Rua Bley Zornig',
        'Eixo Comercial da Av. Marechal Floriano Peixoto',
        'Parque Náutico e Polo Logístico da Região Sul'
      ],
      tipoTarifa: 'Tarifa Única URBS Curitiba'
    };
  } else if (normalized.includes('centro')) {
    transportInfo = {
      terminais: ['Praça Rui Barbosa', 'Praça Tiradentes', 'Terminal Guadalupe (Hub RMC)'],
      linhas: [
        'Linha Direta Ligeirinho Aeroporto / Centro Cívico',
        'Biarticulado Eixo Norte-Sul (Santa Cândida / Capão Raso)',
        'Circular Centro (Linha Branca e Linha Amarela)',
        'Todas as linhas troncais de integração metropolitana'
      ],
      pontosInteresse: [
        'Calçadão da Rua XV de Novembro e Rua das Flores',
        'Palácio Avenida, Edifício Garcez e sedes corporativas',
        'Complexo Educacional UFPR, UTFPR e Colégio Estadual do Paraná (CEP)',
        'Palácio das Araucárias e Centro Cívico de Curitiba'
      ],
      tipoTarifa: 'Tarifa Central URBS Curitiba'
    };
  } else if (normalized.includes('araucária') || normalized.includes('araucaria')) {
    transportInfo = {
      terminais: ['Terminal Central de Araucária', 'Terminal Angélica'],
      linhas: [
        'H01 Araucária / Curitiba (Conexão Metrocard)',
        'H12 Araucária / Portão (Linha Direta)',
        'H24 T. Angélica / T. Pinheirinho',
        'Alimentadores municipais de Araucária (TRIAR)'
      ],
      pontosInteresse: [
        'Complexo Petroquímico REPAR / Petrobras e CSN Paraná',
        'Polo Metalmecânico e de Montadoras da Rodovia do Xisto',
        'Parque Cachoeira e Centro Administrativo de Araucária',
        'Hub de Cargas e Transportadoras RMC Sul'
      ],
      tipoTarifa: 'Tarifa Integrada Metrocard / URBS'
    };
  } else if (normalized.includes('são josé') || normalized.includes('sao jose')) {
    transportInfo = {
      terminais: ['Terminal Central de São José dos Pinhais', 'Terminal Afonso Pena'],
      linhas: [
        'E05 Curitiba / São José (Linha Direta Guadalupe)',
        'E11 Afonso Pena / Terminal Boqueirão',
        'E21 Centro São José / Boqueirão',
        'Linhas metropolitanas integradas de SJP'
      ],
      pontosInteresse: [
        'Aeroporto Internacional Afonso Pena (Hub Aéreo do Paraná)',
        'Complexo Automotivo Renault / Nissan e Polo de Autopeças',
        'Shopping São José e Centro Histórico de SJP',
        'Armazéns Logísticos e E-commerce da BR-277 e BR-376'
      ],
      tipoTarifa: 'Tarifa Integrada Metrocard / URBS'
    };
  } else if (normalized.includes('colombo')) {
    transportInfo = {
      terminais: ['Terminal Maracanã', 'Terminal Roça Grande', 'Terminal Guaraituba'],
      linhas: [
        'B03 Colombo / Guadalupe',
        'B06 Maracanã / Curitiba',
        'B20 Safira / Maracanã',
        'Alimentadores municipais COMEC / Metrocard'
      ],
      pontosInteresse: [
        'Polo Comercial e Bancário do Alto Maracanã',
        'Rodovia da Uva e Parques Rurais de Colombo',
        'Park Shopping Colombo e Grandes Varejistas',
        'Centros de Distribuição da Rodovia Regis Bittencourt (BR-116)'
      ],
      tipoTarifa: 'Tarifa Integrada Metrocard / URBS'
    };
  } else if (normalized.includes('pinhais')) {
    transportInfo = {
      terminais: ['Terminal de Pinhais'],
      linhas: [
        'C01 Pinhais / Rui Barbosa',
        'C03 Pinhais / Guadalupe',
        'C04 Pinhais / Cabral',
        'Alimentadores municipais de Pinhais'
      ],
      pontosInteresse: [
        'Expotrade Convention Center',
        'Polo Industrial Metalmecânico e Autopeças de Pinhais',
        'Avenida Camilo di Lellis e Centro de Serviços de Pinhais',
        'Parque das Águas de Pinhais'
      ],
      tipoTarifa: 'Tarifa Integrada Metrocard / URBS'
    };
  }

  const distKm = data ? data.distKmDaCIC : 5.0;
  const tempoEstimado = Math.round(15 + distKm * 2.5);

  return {
    nomeFormal: data ? data.nome : `${bairro}, Curitiba & RMC`,
    regiao: data ? data.regiao : 'Curitiba',
    coords: data ? data.coords : [-25.4284, -49.2733],
    descricao: data
      ? data.desc
      : `Região estratégica de Curitiba & RMC com constantes oportunidades para inserção de estudantes e jovens no mercado de trabalho formal.`,
    distanciaKm: distKm,
    tempoEstimadoMinutos: tempoEstimado,
    linhasOnibus: transportInfo.linhas,
    terminaisProximos: transportInfo.terminais,
    pontosInteresse: transportInfo.pontosInteresse,
    tipoTarifa: transportInfo.tipoTarifa
  };
}

// Perfil institucional realista da empresa com base no nome e segmento
export function getCompanyProfile(vaga: JobVacancy) {
  const nome = vaga.empresaNome.toLowerCase();

  if (nome.includes('bosch')) {
    return {
      descricao:
        'A Robert Bosch Ltda. é uma líder global em tecnologia e serviços automotivos e industriais. No polo da Cidade Industrial de Curitiba (CIC), a empresa mantém fábricas de alta precisão e centros de pesquisa avançada, promovendo um dos programas de formação de Jovens Aprendizes mais respeitados do país, focado em excelência técnica e desenvolvimento humano.',
      porte: 'Grande Porte (+5.000 colaboradores no PR)',
      setor: 'Tecnologia Automotiva & Indústria 4.0',
      polo: `${vaga.bairro}, ${vaga.cidade} - PR (Acesso direto por alimentadores do Terminal CIC)`
    };
  }

  if (nome.includes('positivo')) {
    return {
      descricao:
        'O Grupo Positivo é um dos maiores e mais tradicionais ecossistemas de educação e tecnologia do Paraná e do Brasil, com mais de 50 anos de história. A instituição investe na formação contínua de jovens talentos, oferecendo ambiente colaborativo, moderno e voltado para a inovação e impacto social.',
      porte: 'Grande Porte (+4.000 colaboradores)',
      setor: 'Educação, Editorial & Tecnologia da Informação',
      polo: `${vaga.bairro}, ${vaga.cidade} - PR (Eixo Batel / Centro)`
    };
  }

  if (nome.includes('condor')) {
    return {
      descricao:
        'A Rede Condor é uma das maiores redes supermercadistas e atacadistas do Sul do Brasil, fundada em Curitiba há mais de 45 anos. Com dezenas de lojas e centros de distribuição na RMC, é uma das principais portas de entrada do jovem no mercado de trabalho formal, com plano de carreira estruturado.',
      porte: 'Grande Porte (+14.000 colaboradores)',
      setor: 'Varejo Supermercadista & Logística',
      polo: `${vaga.bairro}, ${vaga.cidade} - PR (Próximo a terminais da Linha Direta URBS)`
    };
  }

  if (nome.includes('batel') || nome.includes('advocacia') || nome.includes('consultoria')) {
    return {
      descricao:
        'A Advocacia & Consultoria Batel RH é um escritório corporativo consolidado que presta assessoria jurídica, trabalhista e de gestão de talentos para médias e grandes empresas da Região Metropolitana de Curitiba. Proporciona aprendizado prático em rotinas administrativas e atendimento de alto padrão.',
      porte: 'Médio Porte (150 a 300 colaboradores)',
      setor: 'Serviços Jurídicos & Consultoria Corporativa',
      polo: `${vaga.bairro}, ${vaga.cidade} - PR (Região nobre do Batel, fácil acesso a ônibus)`
    };
  }

  if (nome.includes('tatuquara') || nome.includes('expedição') || nome.includes('distribuição')) {
    return {
      descricao:
        'O Centro de Distribuição Tatuquara Express é um dos principais hubs logísticos e de e-commerce do anel sul de Curitiba, integrando fluxos da BR-116 e do Contorno Sul. Oferece programas de capacitação para jovens na área de cadeia de suprimentos, conferência e controle de estoque.',
      porte: 'Grande Porte (+800 colaboradores)',
      setor: 'Logística, Armazenagem & E-commerce',
      polo: `${vaga.bairro}, ${vaga.cidade} - PR (Linhas integradas do Terminal Tatuquara)`
    };
  }

  if (nome.includes('pinheirinho') || nome.includes('atacadista')) {
    return {
      descricao:
        'O Atacadista Sul Linha Verde é um centro atacadista e de autosserviço de grande porte localizado no corredor da Linha Verde Sul. Destaca-se pelo ambiente dinâmico, respeito aos direitos de aprendizagem e constante promoção interna de jovens estudantes.',
      porte: 'Médio/Grande Porte (450 colaboradores)',
      setor: 'Atacado & Distribuição Comercial',
      polo: `${vaga.bairro}, ${vaga.cidade} - PR (Conexão direta com Terminal Pinheirinho)`
    };
  }

  if (nome.includes('renault') || nome.includes('araucária') || nome.includes('são josé')) {
    return {
      descricao:
        'Complexo automotivo e fabril referência no Paraná, pioneiro em manufatura avançada e sustentabilidade. Seus programas de estágio e primeiro emprego são amplamente reconhecidos por proporcionar mentoria de líderes seniores e cursos técnicos integrados.',
      porte: 'Grande Porte (+7.000 colaboradores)',
      setor: 'Indústria Automobilística & Engenharia',
      polo: `${vaga.bairro}, ${vaga.cidade} - PR (Linhas metropolitanas integradas Metrocard)`
    };
  }

  if (nome.includes('hospital') || nome.includes('saúde') || nome.includes('médic')) {
    return {
      descricao:
        'Instituição hospitalar e de assistência à saúde de referência no Paraná, pautada pela humanização, ética e responsabilidade comunitária. O setor administrativo capacita jovens nas rotinas de recepção, prontuários digitais e acolhimento aos pacientes.',
      porte: 'Grande Porte (+2.500 colaboradores)',
      setor: 'Saúde, Atendimento Hospitalar & Ensino',
      polo: `${vaga.bairro}, ${vaga.cidade} - PR (Área central hospitalar de Curitiba)`
    };
  }

  return {
    descricao: `${vaga.empresaNome} é uma instituição corporativa de referência com polo atuante no bairro ${vaga.bairro}, em Curitiba & Região Metropolitana. Reconhecida pelas boas práticas de gestão de pessoas e cumprimento rigoroso da Lei do Aprendiz e do Estágio, investe ativamente no desenvolvimento de jovens talentos para o mercado paranaense.`,
    porte: 'Médio / Grande Porte (+350 colaboradores)',
    setor: vaga.tipoVaga === 'Estagiário' ? 'Serviços Corporativos & Tecnologia' : 'Comércio, Logística & Administração',
    polo: `${vaga.bairro}, ${vaga.cidade} - PR (Fácil acesso ao transporte coletivo)`
  };
}

// Cursos sugeridos com base no perfil da vaga
export function getRecommendedCourses(vaga: JobVacancy) {
  const t = (vaga.titulo + ' ' + vaga.descricao).toLowerCase();
  const list = [];

  if (/administra|escritório|processo|documento|recepção/.test(t)) {
    list.push({
      id: 'curso-rotinas-administrativas',
      title: 'Rotinas Administrativas e Processos de Escritório',
      category: 'Administração',
      hours: '12h'
    });
  }

  if (/excel|planilha|financeir|suprimento|estoque/.test(t)) {
    list.push({
      id: 'curso-excel-basico-avancado',
      title: 'Microsoft Excel & Planilhas para Escritório',
      category: 'Ferramentas de Escritório',
      hours: '16h'
    });
  }

  if (/comunica|conteúdo|atendimento|cliente|suporte/.test(t)) {
    list.push({
      id: 'curso-comunicacao-corporativa',
      title: 'Comunicação Escrita, E-mails e Redação Corporativa',
      category: 'Comunicação',
      hours: '10h'
    });
    list.push({
      id: 'curso-comunicacao-nao-violenta',
      title: 'Comunicação Não-Violenta (CNV) e Empatia no Trabalho',
      category: 'Desenvolvimento Pessoal',
      hours: '10h'
    });
  }

  if (/ti|tecnologia|software|web|suporte técnico|informática/.test(t)) {
    list.push({
      id: 'curso-informatica-seguranca',
      title: 'Informática Básica, Nuvem e Segurança da Informação',
      category: 'Tecnologia da Informação',
      hours: '12h'
    });
    list.push({
      id: 'curso-ia-produtividade',
      title: 'Inteligência Artificial & Produtividade no Trabalho',
      category: 'Tecnologia da Informação',
      hours: '14h'
    });
  }

  list.push({
    id: 'curso-orcamento-primeiro-salario',
    title: 'Orçamento do Primeiro Salário, Holerite e Gestão Financeira',
    category: 'Finanças Pessoais',
    hours: '8h'
  });

  return list.slice(0, 3);
}
