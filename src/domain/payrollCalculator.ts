export type PayrollContractType = 'APRENDIZ' | 'ESTAGIARIO' | 'PRIMEIRO_EMPREGO';

export type PayrollAdditionalType =
  | 'NENHUM'
  | 'PERICULOSIDADE'
  | 'INSALUBRIDADE_MIN'
  | 'INSALUBRIDADE_MED'
  | 'INSALUBRIDADE_MAX';

export const SALARIO_MINIMO_2026 = 1518;

export interface PayrollInput {
  contractType: PayrollContractType;
  salarioBruto: number;
  dependentes: number;
  optValeTransporte: boolean;
  horasExtras: number;
  tipoAdicional: PayrollAdditionalType;
  outrosAdicionais: number;
  outrosDescontos: number;
}

export interface InssResult {
  valor: number;
  aliquotaEfetiva: number;
  faixa: string;
}

export interface IrpfResult {
  valor: number;
  aliquota: string;
  parcelaDeduzir: number;
}

export interface FgtsResult {
  valor: number;
  percentual: number;
  rotulo: string;
}

export interface AnnualPayrollSummary {
  totalAnualLiquido: number;
  totalFGTSAnual: number;
  mediaMensalReal: number;
}

export interface PayrollSummary {
  valorAdicionalEspecial: number;
  totalProventos: number;
  inssCalculado: InssResult;
  descontoVT: number;
  irpfCalculado: IrpfResult;
  fgtsCalculado: FgtsResult;
  totalDescontosGoverno: number;
  totalDescontosBeneficios: number;
  totalDescontos: number;
  salarioLiquido: number;
  percentLiquido: number;
  percentINSS: number;
  percentIRPF: number;
  percentOutros: number;
  anualAcumulado: AnnualPayrollSummary;
}

export function calculateSpecialAdditional(
  tipoAdicional: PayrollAdditionalType,
  salarioBruto: number
): number {
  if (tipoAdicional === 'PERICULOSIDADE') {
    return salarioBruto * 0.3;
  }
  if (tipoAdicional === 'INSALUBRIDADE_MIN') {
    return SALARIO_MINIMO_2026 * 0.1;
  }
  if (tipoAdicional === 'INSALUBRIDADE_MED') {
    return SALARIO_MINIMO_2026 * 0.2;
  }
  if (tipoAdicional === 'INSALUBRIDADE_MAX') {
    return SALARIO_MINIMO_2026 * 0.4;
  }
  return 0;
}

export function calculateInss(
  totalProventos: number,
  contractType: PayrollContractType
): InssResult {
  if (contractType === 'ESTAGIARIO') {
    return { valor: 0, aliquotaEfetiva: 0, faixa: 'Isento (Estágio não desconta INSS)' };
  }

  const base = totalProventos;
  let imposto = 0;

  const faixa1Teto = 1518.0;
  const faixa2Teto = 2793.88;
  const faixa3Teto = 4190.83;
  const faixa4Teto = 8157.41;

  if (base <= faixa1Teto) {
    imposto = base * 0.075;
  } else if (base <= faixa2Teto) {
    imposto = faixa1Teto * 0.075 + (base - faixa1Teto) * 0.09;
  } else if (base <= faixa3Teto) {
    imposto = faixa1Teto * 0.075 + (faixa2Teto - faixa1Teto) * 0.09 + (base - faixa2Teto) * 0.12;
  } else if (base <= faixa4Teto) {
    imposto =
      faixa1Teto * 0.075 +
      (faixa2Teto - faixa1Teto) * 0.09 +
      (faixa3Teto - faixa2Teto) * 0.12 +
      (base - faixa3Teto) * 0.14;
  } else {
    imposto = 951.63;
  }

  const valorFinal = Math.min(imposto, 951.63);
  const aliquotaEfetiva = base > 0 ? (valorFinal / base) * 100 : 0;

  return {
    valor: valorFinal,
    aliquotaEfetiva: Number(aliquotaEfetiva.toFixed(2)),
    faixa: base > faixa4Teto ? 'Teto Máximo' : `${aliquotaEfetiva.toFixed(1)}% do salário`,
  };
}

export function calculateValeTransporteDiscount(
  optValeTransporte: boolean,
  contractType: PayrollContractType,
  salarioBruto: number
): number {
  if (!optValeTransporte || contractType === 'ESTAGIARIO') return 0;
  return Math.round(salarioBruto * 0.06 * 100) / 100;
}

export function calculateIrpf(
  totalProventos: number,
  inssValor: number,
  dependentes: number
): IrpfResult {
  const deducaoDependentes = dependentes * 189.59;
  const baseLegal = totalProventos - inssValor - deducaoDependentes;
  const baseComSimplificado = totalProventos - 564.8;
  const baseCalculo = Math.min(baseLegal, baseComSimplificado);

  if (baseCalculo <= 2259.2) {
    return { valor: 0, aliquota: 'Isento (Não Paga Nada)', parcelaDeduzir: 0 };
  }

  let valor = 0;
  let aliquota = '';
  let parcelaDeduzir = 0;

  if (baseCalculo <= 2826.65) {
    aliquota = '7,5%';
    parcelaDeduzir = 169.44;
    valor = baseCalculo * 0.075 - parcelaDeduzir;
  } else if (baseCalculo <= 3751.05) {
    aliquota = '15%';
    parcelaDeduzir = 381.44;
    valor = baseCalculo * 0.15 - parcelaDeduzir;
  } else if (baseCalculo <= 4664.68) {
    aliquota = '22,5%';
    parcelaDeduzir = 662.77;
    valor = baseCalculo * 0.225 - parcelaDeduzir;
  } else {
    aliquota = '27,5%';
    parcelaDeduzir = 896.0;
    valor = baseCalculo * 0.275 - parcelaDeduzir;
  }

  return {
    valor: Math.max(0, valor),
    aliquota,
    parcelaDeduzir,
  };
}

export function calculateFgts(
  totalProventos: number,
  contractType: PayrollContractType
): FgtsResult {
  if (contractType === 'ESTAGIARIO') {
    return { valor: 0, percentual: 0, rotulo: 'Isento por lei (Lei do Estágio 11.788/08)' };
  }
  if (contractType === 'APRENDIZ') {
    return {
      valor: totalProventos * 0.02,
      percentual: 2,
      rotulo: '2% (Alíquota especial para Jovem Aprendiz - Lei 10.097/00)',
    };
  }
  return {
    valor: totalProventos * 0.08,
    percentual: 8,
    rotulo: '8% (Contrato de Entrada no Mercado / Primeiro Emprego)',
  };
}

export function calculatePayrollSummary(input: PayrollInput): PayrollSummary {
  const valorAdicionalEspecial = calculateSpecialAdditional(
    input.tipoAdicional,
    input.salarioBruto
  );
  const totalProventos =
    input.salarioBruto + input.horasExtras + valorAdicionalEspecial + input.outrosAdicionais;

  const inssCalculado = calculateInss(totalProventos, input.contractType);
  const descontoVT = calculateValeTransporteDiscount(
    input.optValeTransporte,
    input.contractType,
    input.salarioBruto
  );
  const irpfCalculado = calculateIrpf(totalProventos, inssCalculado.valor, input.dependentes);
  const fgtsCalculado = calculateFgts(totalProventos, input.contractType);

  const totalDescontosGoverno = inssCalculado.valor + irpfCalculado.valor;
  const totalDescontosBeneficios = descontoVT + input.outrosDescontos;
  const totalDescontos = totalDescontosGoverno + totalDescontosBeneficios;
  const salarioLiquido = Math.max(0, totalProventos - totalDescontos);

  const percentLiquido = totalProventos > 0 ? (salarioLiquido / totalProventos) * 100 : 100;
  const percentINSS = totalProventos > 0 ? (inssCalculado.valor / totalProventos) * 100 : 0;
  const percentIRPF = totalProventos > 0 ? (irpfCalculado.valor / totalProventos) * 100 : 0;
  const percentOutros = totalProventos > 0 ? (totalDescontosBeneficios / totalProventos) * 100 : 0;

  const totalAnualLiquido = salarioLiquido * 12 + salarioLiquido + salarioLiquido / 3;
  const totalFGTSAnual = fgtsCalculado.valor * 13.33;

  return {
    valorAdicionalEspecial,
    totalProventos,
    inssCalculado,
    descontoVT,
    irpfCalculado,
    fgtsCalculado,
    totalDescontosGoverno,
    totalDescontosBeneficios,
    totalDescontos,
    salarioLiquido,
    percentLiquido,
    percentINSS,
    percentIRPF,
    percentOutros,
    anualAcumulado: {
      totalAnualLiquido,
      totalFGTSAnual,
      mediaMensalReal: (totalAnualLiquido + totalFGTSAnual) / 12,
    },
  };
}

export function formatPayrollSummaryText(
  contractType: PayrollContractType,
  summary: PayrollSummary
): string {
  const nomeModalidade =
    contractType === 'APRENDIZ'
      ? 'Jovem Aprendiz'
      : contractType === 'ESTAGIARIO'
      ? 'Estágio'
      : 'Primeiro Emprego';

  return (
    `📄 RESUMO DO MEU HOLERITE (${nomeModalidade}) — SkillHub\n` +
    `--------------------------------------------------\n` +
    `1. Total Combinado (Bruto): R$ ${summary.totalProventos.toFixed(2)}\n` +
    `2. O que o Governo recolhe (INSS + IR): - R$ ${summary.totalDescontosGoverno.toFixed(2)}\n` +
    (summary.totalDescontosBeneficios > 0
      ? `3. Descontos de Benefícios (VT e outros): - R$ ${summary.totalDescontosBeneficios.toFixed(2)}\n`
      : '') +
    `--------------------------------------------------\n` +
    `✅ O QUE REALMENTE CAI NA MINHA CONTA: R$ ${summary.salarioLiquido.toFixed(2)}\n` +
    `🏦 Poupança FGTS depositada pela empresa: R$ ${summary.fgtsCalculado.valor.toFixed(2)}/mês (NÃO descontado)\n`
  );
}
