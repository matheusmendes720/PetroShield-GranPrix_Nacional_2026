/**
 * Espinha Esquelética — Membrana DLP & LGPD (Art. 46 e 48)
 * Classifica dados sensíveis e dispara proteção imediata na membrana.
 */
import { TelemetriaDigeridaTipada } from './digestor_esquemas_tipados';

export interface ParecerMembranaDlpLgpd {
  readonly categoriaDado: 'PUBLICO' | 'INTERNO' | 'PII_LGPD' | 'SEGREDO_OT' | 'CREDENCIAIS';
  readonly bloquearTransito: boolean;
  readonly artigoLgpd: string;
  readonly telemetria: TelemetriaDigeridaTipada;
}

export function aplicarMembranaDlpLgpd(telemetria: TelemetriaDigeridaTipada): ParecerMembranaDlpLgpd {
  const critico = telemetria.registro.telemetriaOt.entropia.suspeitaExfiltracao;
  return {
    categoriaDado: critico ? 'SEGREDO_OT' : 'PII_LGPD',
    bloquearTransito: critico,
    artigoLgpd: 'LGPD Art. 46 & Art. 48',
    telemetria,
  };
}
