import { SensitiveDataTag } from './sensitive_data_classifier';

export interface MembraneEnforcementDecision {
  readonly allowTransit: boolean;
  readonly emitDlpAlert: boolean;
  readonly lgpdArticleRef: string;
}

export function enforceDlpMembrane(tag: SensitiveDataTag): MembraneEnforcementDecision {
  const highRisk = tag.classification === 'OT_SECRET' || tag.classification === 'LGPD_PII' || tag.classification === 'CREDENTIAL_LEAK';
  return {
    allowTransit: !highRisk,
    emitDlpAlert: highRisk,
    lgpdArticleRef: highRisk ? 'LGPD Art. 46 & 48' : 'N/A',
  };
}
