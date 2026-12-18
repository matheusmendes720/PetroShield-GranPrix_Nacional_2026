/**
 * Espinha Esquelética — Normalizador ETL (Distill)
 * Padroniza eventos SIEM e telemetria OT em uma linha dorsal única.
 */
import { EventoSiemBruto } from '../01_membrana_externa_pacotes/coletor_siem_syslog';
import { PacoteTelemetriaOt } from '../01_membrana_externa_pacotes/sensor_telemetria_ot';

export interface RegistroEtlNormalizado {
  readonly idEspinha: string;
  readonly eventoSiem: EventoSiemBruto;
  readonly telemetriaOt: PacoteTelemetriaOt;
}

export function normalizarEtlDistill(
  eventoSiem: EventoSiemBruto,
  telemetriaOt: PacoteTelemetriaOt,
): RegistroEtlNormalizado {
  return {
    idEspinha: `espinha-${telemetriaOt.inspecao.pacote.idPacote}`,
    eventoSiem,
    telemetriaOt,
  };
}
