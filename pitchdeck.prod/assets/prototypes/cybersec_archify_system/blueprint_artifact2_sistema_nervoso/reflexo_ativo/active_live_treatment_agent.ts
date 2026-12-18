import { HitlApprovalReceipt } from './hitl_tui_gate';

export interface LiveContainmentOutcome {
  readonly receipt: HitlApprovalReceipt;
  readonly hostIsolated: boolean;
  readonly sessionTerminated: boolean;
}

export function executeActiveLiveTreatment(receipt: HitlApprovalReceipt): LiveContainmentOutcome {
  return {
    receipt,
    hostIsolated: true,
    sessionTerminated: true,
  };
}
