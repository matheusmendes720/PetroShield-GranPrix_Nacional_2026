import { ActiveVulnClosure } from '../reflexo_ativo/active_vuln_closer_agent';

export interface AdaptiveImmunityRecord {
  readonly closure: ActiveVulnClosure;
  readonly huntQueryAdded: string;
  readonly syncedToOuterMemory: boolean;
}

export function publishAdaptiveImmunity(closure: ActiveVulnClosure): AdaptiveImmunityRecord {
  return {
    closure,
    huntQueryAdded: `hunt:${closure.synthesizedWafRule}`,
    syncedToOuterMemory: true,
  };
}
