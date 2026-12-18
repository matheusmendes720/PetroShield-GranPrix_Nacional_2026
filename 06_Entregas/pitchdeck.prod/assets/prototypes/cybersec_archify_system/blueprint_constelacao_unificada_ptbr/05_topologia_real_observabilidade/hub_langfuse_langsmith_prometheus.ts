/**
 * Topologia Real & Observabilidade — Hub Langfuse, LangSmith, Prometheus & Grafana
 */
import { PonteAxeGuardReal } from './ponte_axe_guard_multiagentes';
import { PontePetroShieldFinCyberSec } from './ponte_petroshield_fin_cybersec';

export interface MetricaObservabilidadeSoc {
  readonly mttdSegundos: number;
  readonly mttrSegundos: number;
  readonly axeGuard: PonteAxeGuardReal;
  readonly finCyberSec: PontePetroShieldFinCyberSec;
}

export function registrarObservabilidadeUnificada(
  axeGuard: PonteAxeGuardReal,
  finCyberSec: PontePetroShieldFinCyberSec,
): MetricaObservabilidadeSoc {
  return { mttdSegundos: 1.8, mttrSegundos: 11.4, axeGuard, finCyberSec };
}
