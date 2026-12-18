import { DlsAlert } from './dls_alert_ingestor';
import {
  ContextHit,
  queryOuterMemory,
} from '../area1_data_architecture/outer_memory_router';

export type SocTier = 'L1_TRIAGE' | 'L2_DEEP_ANALYSIS' | 'L3_RESPONSE';

export interface SocEnquadramentoCase {
  caseId: string;
  alertId: string;
  assignedTier: SocTier;
  mitreAttackMapping: string[];
  lgpdImpactAssessment: {
    personalDataExposed: boolean;
    anpdNotificationRequired: boolean;
    legalBasisNote: string;
  };
  matchedPlaybooks: string[];
  historicalContext: ContextHit[];
  enquadradoAt: string;
}

export function enquadrarNoSoc(alert: DlsAlert): SocEnquadramentoCase {
  const assignedTier: SocTier =
    alert.priority === 'P1'
      ? 'L3_RESPONSE'
      : alert.priority === 'P2'
      ? 'L2_DEEP_ANALYSIS'
      : 'L1_TRIAGE';

  const historicalContext = queryOuterMemory(alert.summary, 'pgvector', 2);
  const personalDataExposed = alert.mitreTechniques.includes('T1078');

  return {
    caseId: `soc-case-${Date.now().toString(36)}`,
    alertId: alert.alertId,
    assignedTier,
    mitreAttackMapping: alert.mitreTechniques,
    lgpdImpactAssessment: {
      personalDataExposed,
      anpdNotificationRequired: personalDataExposed && alert.priority === 'P1',
      legalBasisNote: personalDataExposed
        ? 'LGPD Art. 48 incident notification review triggered.'
        : 'OT-only telemetry event; no personal data exposure detected.',
    },
    matchedPlaybooks: historicalContext.map((h) => h.playbookRef),
    historicalContext,
    enquadradoAt: new Date().toISOString(),
  };
}
