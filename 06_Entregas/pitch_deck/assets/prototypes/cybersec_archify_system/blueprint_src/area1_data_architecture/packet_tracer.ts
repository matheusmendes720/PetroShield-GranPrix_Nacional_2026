export interface PacketFrame {
  frameId: string;
  timestamp: string;
  srcIp: string;
  dstIp: string;
  srcPort: number;
  dstPort: number;
  protocol: 'TCP' | 'UDP' | 'MODBUS_TCP' | 'OPC_UA' | 'HTTPS';
  payloadBytes: number;
  flags: string[];
  vlanId?: number;
}

export interface PacketTraceSession {
  sessionId: string;
  sensorNode: string;
  interfaceName: string;
  capturedAt: string;
  frames: PacketFrame[];
  anomalyScore: number;
}

export function capturePacketTrace(
  sensorNode: string,
  interfaceName: string,
  frames: PacketFrame[]
): PacketTraceSession {
  const anomalyScore = extractFlowAnomaly(frames);
  return {
    sessionId: `pcap-${sensorNode}-${Date.now().toString(36)}`,
    sensorNode,
    interfaceName,
    capturedAt: new Date().toISOString(),
    frames,
    anomalyScore,
  };
}

export function extractFlowAnomaly(frames: PacketFrame[]): number {
  if (frames.length === 0) {
    return 0;
  }
  const otFrames = frames.filter(
    (f) => f.protocol === 'MODBUS_TCP' || f.protocol === 'OPC_UA'
  );
  const largePayloads = frames.filter((f) => f.payloadBytes > 4096);
  const synFloodIndicators = frames.filter(
    (f) => f.flags.includes('SYN') && !f.flags.includes('ACK')
  );

  const rawScore =
    (otFrames.length * 0.35 +
      largePayloads.length * 0.4 +
      synFloodIndicators.length * 0.25) /
    frames.length;

  return Math.min(1, Number(rawScore.toFixed(3)));
}
