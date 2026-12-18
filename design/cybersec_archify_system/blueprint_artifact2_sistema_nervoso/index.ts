import { receiveDlpAlertSynapse } from './sinapses_dlp/dlp_alert_receptor';
import { runL1TriageAgent } from './ganglios_soc/l1_triage_agent';
import { runL2MitreLgpdEnquadramento } from './ganglios_soc/l2_mitre_lgpd_enquadramento_agent';
import { planL3Response } from './ganglios_soc/l3_response_planner_agent';
import { requestHitlTuiApproval } from './reflexo_ativo/hitl_tui_gate';
import { executeActiveLiveTreatment } from './reflexo_ativo/active_live_treatment_agent';
import { closeActiveVulnerability } from './reflexo_ativo/active_vuln_closer_agent';
import { publishAdaptiveImmunity } from './imunidade_adaptativa/hunt_and_lessons_feedback';

export function runSistemaNervosoPipeline(packetId: string) {
  const synapse = receiveDlpAlertSynapse(packetId, 'DLP-OT-EXFIL-001');
  const l1 = runL1TriageAgent(synapse);
  const l2 = runL2MitreLgpdEnquadramento(l1);
  const l3 = planL3Response(l2);
  const hitl = requestHitlTuiApproval(l3);
  const live = executeActiveLiveTreatment(hitl);
  const closed = closeActiveVulnerability(live);
  return publishAdaptiveImmunity(closed);
}
