import { ThreatClassification } from '../area1_data_architecture/llm_reasoning_classifier';

export interface DlsAlert {
  alertId: string;
  classificationId: string;
  receivedAt: string;
  priority: 'P1' | 'P2' | 'P3' | 'P4';
  mitreTechniques: string[];
  dlsStreamChannel: string;
  summary: string;
}

export function correlateDlsAlert(
  classification: ThreatClassification,
  dlsStreamChannel = 'dls-ot-refinery-core'
): DlsAlert {
  const priority: DlsAlert['priority'] =
    classification.severity === 'CRITICAL'
      ? 'P1'
      : classification.severity === 'HIGH'
      ? 'P2'
      : classification.severity === 'MEDIUM'
      ? 'P3'
      : 'P4';

  return {
    alertId: `dls-${Date.now().toString(36)}`,
    classificationId: classification.classificationId,
    receivedAt: new Date().toISOString(),
    priority,
    mitreTechniques: classification.mitreTechniques,
    dlsStreamChannel,
    summary: `DLS alert correlated from ${classification.classificationId} (${classification.severity}, conf=${classification.confidence}).`,
  };
}
