export interface PacketProbeFrame {
  readonly probeId: string;
  readonly timestampIso: string;
  readonly srcIp: string;
  readonly dstIp: string;
  readonly protocol: 'TCP' | 'UDP' | 'TLS' | 'MODBUS_TCP' | 'HTTP2';
  readonly payloadEntropy: number;
  readonly byteLength: number;
}

export function captureL3L7Packet(srcIp: string, dstIp: string, protocol: PacketProbeFrame['protocol']): PacketProbeFrame {
  return {
    probeId: `probe-${Date.now()}`,
    timestampIso: new Date().toISOString(),
    srcIp,
    dstIp,
    protocol,
    payloadEntropy: 7.42,
    byteLength: 1460,
  };
}
