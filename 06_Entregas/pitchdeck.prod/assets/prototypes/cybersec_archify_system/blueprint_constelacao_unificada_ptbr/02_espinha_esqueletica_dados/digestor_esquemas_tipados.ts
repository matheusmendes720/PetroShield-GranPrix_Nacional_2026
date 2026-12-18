/**
 * Espinha Esquelética — Digestor de Esquemas Tipados
 */
import { RegistroEtlNormalizado } from './normalizador_etl_distill';

export interface TelemetriaDigeridaTipada {
  readonly versaoEsquema: '3.0-ptbr';
  readonly registro: RegistroEtlNormalizado;
  readonly resumoSemantico: string;
}

export function digerirEsquemaTipado(registro: RegistroEtlNormalizado): TelemetriaDigeridaTipada {
  return {
    versaoEsquema: '3.0-ptbr',
    registro,
    resumoSemantico: `Pacote ${registro.telemetriaOt.inspecao.pacote.protocolo} + ${registro.eventoSiem.origem}`,
  };
}
