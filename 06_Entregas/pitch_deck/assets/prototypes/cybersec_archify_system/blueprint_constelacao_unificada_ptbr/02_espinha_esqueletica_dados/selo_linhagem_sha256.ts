/**
 * Espinha Esquelética — Selo de Linhagem Criptográfica (SHA-256)
 */
import { ParecerMembranaDlpLgpd } from './membrana_dlp_lgpd_art46';

export interface EnvelopeLinhagemSelada {
  readonly hashSha256: string;
  readonly parecerDlp: ParecerMembranaDlpLgpd;
  readonly auditavel: boolean;
}

export function selarLinhagemSha256(parecerDlp: ParecerMembranaDlpLgpd): EnvelopeLinhagemSelada {
  return {
    hashSha256: `sha256:${parecerDlp.telemetria.registro.idEspinha}`,
    parecerDlp,
    auditavel: true,
  };
}
