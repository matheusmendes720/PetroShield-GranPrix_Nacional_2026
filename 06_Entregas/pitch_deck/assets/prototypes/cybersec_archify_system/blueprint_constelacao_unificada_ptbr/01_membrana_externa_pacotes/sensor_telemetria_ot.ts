/**
 * Membrana Externa — Sensor de Telemetria OT/SCADA
 */
import { InspecaoProtocoloIndustrial } from './inspecao_tls_modbus_scada';
import { IndicioEntropiaExfiltracao } from './detector_entropia_exfiltracao';

export interface PacoteTelemetriaOt {
  readonly inspecao: InspecaoProtocoloIndustrial;
  readonly entropia: IndicioEntropiaExfiltracao;
  readonly zonaIndustrial: string;
}

export function consolidarSensorTelemetriaOt(
  inspecao: InspecaoProtocoloIndustrial,
  entropia: IndicioEntropiaExfiltracao,
): PacoteTelemetriaOt {
  return { inspecao, entropia, zonaIndustrial: 'refinaria-planta-01' };
}
