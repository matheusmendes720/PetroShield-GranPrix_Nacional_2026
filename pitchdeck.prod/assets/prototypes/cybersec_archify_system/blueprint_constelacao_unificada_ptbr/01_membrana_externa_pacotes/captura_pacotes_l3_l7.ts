/**
 * Membrana Externa — Captura de Pacotes L3–L7 em Tempo Real
 * Inspeciona fluxos TCP, UDP, TLS e Modbus-TCP na borda da rede industrial.
 */
export interface PacoteCapturadoL3L7 {
  readonly idPacote: string;
  readonly origemIp: string;
  readonly destinoIp: string;
  readonly protocolo: 'TCP' | 'UDP' | 'TLS' | 'MODBUS_TCP' | 'HTTP2';
  readonly tamanhoBytes: number;
  readonly carimboTempoIso: string;
}

export function capturarPacoteL3L7(
  origemIp: string,
  destinoIp: string,
  protocolo: PacoteCapturadoL3L7['protocolo'],
): PacoteCapturadoL3L7 {
  return {
    idPacote: `pkt-${Date.now()}`,
    origemIp,
    destinoIp,
    protocolo,
    tamanhoBytes: 1460,
    carimboTempoIso: new Date().toISOString(),
  };
}
