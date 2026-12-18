/**
 * Membrana Externa — Coletor SIEM & Syslog Corporativo
 */
export interface EventoSiemBruto {
  readonly idEvento: string;
  readonly origem: 'SIEM' | 'FIREWALL' | 'WAF' | 'EDR';
  readonly severidadeBruta: 'baixa' | 'media' | 'alta' | 'critica';
  readonly mensagem: string;
}

export function coletarEventoSiemSyslog(origem: EventoSiemBruto['origem'], mensagem: string): EventoSiemBruto {
  return {
    idEvento: `siem-${Date.now()}`,
    origem,
    severidadeBruta: mensagem.includes('EXFIL') ? 'critica' : 'alta',
    mensagem,
  };
}
