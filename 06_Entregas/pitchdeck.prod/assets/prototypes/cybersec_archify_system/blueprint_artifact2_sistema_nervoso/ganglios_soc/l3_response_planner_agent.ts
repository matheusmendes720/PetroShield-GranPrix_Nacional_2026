import { SocEnquadramentoVerdict } from './l2_mitre_lgpd_enquadramento_agent';

export interface L3ResponsePlaybook {
  readonly verdict: SocEnquadramentoVerdict;
  readonly playbookId: string;
  readonly requiresHitlApproval: boolean;
}

export function planL3Response(verdict: SocEnquadramentoVerdict): L3ResponsePlaybook {
  return {
    verdict,
    playbookId: 'PB-OT-ISOLATE-AND-PATCH-07',
    requiresHitlApproval: true,
  };
}
