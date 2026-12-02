export interface ExportableKanbanCandidate {
  vagaTitulo: string;
  nomeCompleto?: string;
  nomeMascarado: string;
  idade: number;
  bairro: string;
  cidade?: string;
  compatibilidade: number;
  status: string;
  dataEntrevista?: string;
  horarioEntrevista?: string;
  anotacoes?: string;
}

export function buildRecruiterKanbanCsv(
  companyFantasyName: string,
  kanbanItems: ExportableKanbanCandidate[]
): string {
  const headers = [
    'Empresa',
    'Vaga',
    'Candidato',
    'Idade',
    'Bairro/Cidade',
    'Compatibilidade %',
    'Etapa Funil',
    'Data Entrevista',
    'Anotacoes RH',
  ];

  const rows = kanbanItems.map((item) => [
    `"${companyFantasyName}"`,
    `"${item.vagaTitulo}"`,
    `"${item.nomeCompleto || item.nomeMascarado}"`,
    item.idade,
    `"${item.bairro} - ${item.cidade || 'Curitiba'}"`,
    `"${item.compatibilidade}%"`,
    `"${item.status}"`,
    `"${
      item.dataEntrevista
        ? item.dataEntrevista + ' às ' + (item.horarioEntrevista || '')
        : 'Não Agendada'
    }"`,
    `"${(item.anotacoes || '').replace(/"/g, '""')}"`,
  ]);

  return '\uFEFF' + [headers.join(','), ...rows.map((r) => r.join(','))].join('\r\n');
}

export function getRecruiterCsvFilename(companyFantasyName: string): string {
  return `relatorio_rh_${companyFantasyName
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '_')}.csv`;
}
