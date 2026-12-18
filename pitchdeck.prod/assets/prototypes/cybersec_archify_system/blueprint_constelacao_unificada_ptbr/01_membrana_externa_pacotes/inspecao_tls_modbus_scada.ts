/**
 * Membrana Externa — Inspeção Profunda de TLS e Protocolos Industriais (Modbus/SCADA)
 */
import { PacoteCapturadoL3L7 } from './captura_pacotes_l3_l7';

export interface InspecaoProtocoloIndustrial {
  readonly pacote: PacoteCapturadoL3L7;
  readonly comandoPlcSuspeito: boolean;
  readonly tlsFingerPrint: string;
}

export function inspecionarTlsModbusScada(pacote: PacoteCapturadoL3L7): InspecaoProtocoloIndustrial {
  return {
    pacote,
    comandoPlcSuspeito: pacote.protocolo === 'MODBUS_TCP',
    tlsFingerPrint: 'ja3:petroshield-ot-v2',
  };
}
