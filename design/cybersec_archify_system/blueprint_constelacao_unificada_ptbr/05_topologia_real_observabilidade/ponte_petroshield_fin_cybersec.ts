/**
 * Topologia Real & Observabilidade — Ponte com PetroShield Finance-CyberSec
 */
import { ResultadoFechamentoAtivo } from '../04_soc_enquadramento_reflexo/tratamento_ativo_e_fechamento_vuln';

export interface PontePetroShieldFinCyberSec {
  readonly repoReal: 'PetroShield_Finance-CyberSec';
  readonly riscoFinanceiroMitigadoBrl: number;
  readonly fechamento: ResultadoFechamentoAtivo;
}

export function conectarPontePetroShieldFin(fechamento: ResultadoFechamentoAtivo): PontePetroShieldFinCyberSec {
  return {
    repoReal: 'PetroShield_Finance-CyberSec',
    riscoFinanceiroMitigadoBrl: 4800000,
    fechamento,
  };
}
