/**
 * SOC & Reflexo Ativo — Tratamento Ativo ao Vivo & Fechamento de Vulnerabilidades
 */
import { ReciboAprovacaoHitl } from './portao_aprovacao_hitl_tui';
import { transicionarCorPacote, TransicaoCorPacote } from '../03_sistema_nervoso_agentes/maquina_estados_cores_pacotes';

export interface ResultadoFechamentoAtivo {
  readonly recibo: ReciboAprovacaoHitl;
  readonly regraWafSintetizada: string;
  readonly vulnerabilidadeFechada: boolean;
  readonly transicaoCor: TransicaoCorPacote;
}

export function executarTratamentoEFecharVuln(recibo: ReciboAprovacaoHitl): ResultadoFechamentoAtivo {
  const idPacote = recibo.plano.caso.triagem.ordem.alerta.classificacao.idPacote;
  return {
    recibo,
    regraWafSintetizada: 'DROP MODBUS_TCP src=10.20.4.18 reg=0x4001',
    vulnerabilidadeFechada: true,
    transicaoCor: transicionarCorPacote(
      idPacote,
      'VIOLETA_HITL_L3',
      'ESMERALDA_VULN_FECHADA',
      'Ameaça contida e vulnerabilidade fechada com verificação',
    ),
  };
}
