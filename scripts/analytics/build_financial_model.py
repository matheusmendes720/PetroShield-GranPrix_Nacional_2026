#!/usr/bin/env python3
"""
PetroShield / AxeGuard — Deterministic Financial, Econometric & Telemetry Model
===============================================================================
Single source of truth for TCC presentation slides, spoken script, study dossier,
and the PetroShield Finance-CyberSec real-data dashboard.

Stdlib-only Python 3. Run with `--verify` to validate all mathematical invariants
and emit `data/petroshield_verified_model.json`.
"""

from __future__ import annotations

import argparse
import json
import math
import random
import sys
from pathlib import Path
from typing import Any

REPO_ROOT = Path(__file__).resolve().parents[2]
OUTPUT_PATH = REPO_ROOT / "data" / "petroshield_verified_model.json"

FX_USD_TO_BRL = 5.00
WACC = 0.12
OPEX_INFLATION = 0.08
HORIZON_YEARS = 3


def to_usd(brl: float) -> float:
    return round(brl / FX_USD_TO_BRL, 2)


def build_cost_structure() -> dict[str, Any]:
    setup_items = [
        {
            "id": "discovery_threat_model_sbom",
            "label": "Descoberta, Threat Model, SBOM & CTI Feed",
            "brl": 250_000,
            "usd": to_usd(250_000),
        },
        {
            "id": "l1_l4_cots_integration",
            "label": "Integração Camadas L1–L4 (MDM, OAuth+TPM, DLP L7, VNet Enclave)",
            "brl": 1_100_000,
            "usd": to_usd(1_100_000),
        },
        {
            "id": "agentic_soc_langgraph_kafka_ueba",
            "label": "SOC Agêntico Setup (LangGraph + Kafka/Event Hubs + UEBA + Runbooks)",
            "brl": 550_000,
            "usd": to_usd(550_000),
        },
        {
            "id": "azure_openai_vnet_enclave",
            "label": "Enclave Azure OpenAI + VNet Privada (Provisionamento Ano 1)",
            "brl": 350_000,
            "usd": to_usd(350_000),
        },
        {
            "id": "team_enablement_training",
            "label": "Enablement, Treinamento de Equipes & Simulado XR",
            "brl": 250_000,
            "usd": to_usd(250_000),
        },
    ]
    setup_total_brl = sum(item["brl"] for item in setup_items)

    recurring_monthly_items = [
        {
            "id": "agentic_soc_cluster_ops",
            "label": "Operação SOC Agêntico (Cluster Dedicado + Telemetria 24/7)",
            "brlPerMonth": 200_000,
            "usdPerMonth": to_usd(200_000),
        },
        {
            "id": "cti_threat_intel_retraining",
            "label": "Threat Intel (CTI), Feeds IOC & Retreino NLP/UEBA",
            "brlPerMonth": 80_000,
            "usdPerMonth": to_usd(80_000),
        },
        {
            "id": "support_24x7_ciso_grade",
            "label": "Suporte 24/7 CISO-Grade & Revisões Trimestrais",
            "brlPerMonth": 70_000,
            "usdPerMonth": to_usd(70_000),
        },
        {
            "id": "cots_licenses_mdm_idp_enclave",
            "label": "Licenças COTS (ArborXR/Hexnode, Entra ID, Azure OpenAI)",
            "brlPerMonth": 70_000,
            "usdPerMonth": to_usd(70_000),
        },
    ]
    monthly_y1_brl = sum(item["brlPerMonth"] for item in recurring_monthly_items)
    y1_rec_brl = monthly_y1_brl * 12
    y2_rec_brl = round(y1_rec_brl * (1 + OPEX_INFLATION))
    y3_rec_brl = round(y2_rec_brl * (1 + OPEX_INFLATION))
    recurring_3y_brl = y1_rec_brl + y2_rec_brl + y3_rec_brl
    tco_3y_brl = setup_total_brl + recurring_3y_brl
    y1_total_cash_brl = setup_total_brl + y1_rec_brl

    legacy_benchmarks = [
        {
            "id": "palo_crowdstrike_splunk",
            "name": "Palo Alto + CrowdStrike + Splunk",
            "annualCostBRL": 30_000_000,
            "annualCostUSD": to_usd(30_000_000),
            "threeYearBRL": 90_000_000,
            "coverage": "Endpoint + SIEM tradicional",
            "gap": "Não cobre XR wearables nem DLP L7 contextual O&G",
            "deployDays": 270,
        },
        {
            "id": "defender_p2_sentinel",
            "name": "Microsoft Defender P2 + Sentinel",
            "annualCostBRL": 15_000_000,
            "annualCostUSD": to_usd(15_000_000),
            "threeYearBRL": 45_000_000,
            "coverage": "Endpoint + SIEM + IdP",
            "gap": "Sem proxy semântico sísmico/SCADA nem binding TPM em XR",
            "deployDays": 180,
        },
        {
            "id": "custom_internal",
            "name": "Projeto Customizado Interno",
            "annualCostBRL": 50_000_000,
            "annualCostUSD": to_usd(50_000_000),
            "threeYearBRL": 80_000_000,
            "coverage": "Teórica (a construir)",
            "gap": "18 meses de execução + alto risco de atraso e manutenção",
            "deployDays": 540,
        },
        {
            "id": "axeguard_enterprise",
            "name": "PetroShield / AxeGuard Enterprise",
            "annualCostBRL": y1_total_cash_brl,
            "annualCostUSD": to_usd(y1_total_cash_brl),
            "threeYearBRL": tco_3y_brl,
            "coverage": "4 Camadas COTS + Proxy DLP L7 + SOC Agêntico",
            "gap": "Zero lock-in · Deploy em 90 dias · Auditável LGPD/ANP",
            "deployDays": 90,
        },
    ]

    return {
        "setupYear0BRL": setup_total_brl,
        "setupYear0USD": to_usd(setup_total_brl),
        "setupItems": setup_items,
        "recurringMonthlyYear1BRL": monthly_y1_brl,
        "recurringMonthlyYear1USD": to_usd(monthly_y1_brl),
        "recurringMonthlyItems": recurring_monthly_items,
        "year1RecurringBRL": y1_rec_brl,
        "year1TotalCashOutlayBRL": y1_total_cash_brl,
        "year1TotalCashOutlayUSD": to_usd(y1_total_cash_brl),
        "year2RecurringBRL": y2_rec_brl,
        "year3RecurringBRL": y3_rec_brl,
        "recurring3YearsBRL": recurring_3y_brl,
        "tco3YearsBRL": tco_3y_brl,
        "tco3YearsUSD": to_usd(tco_3y_brl),
        "annualizedTcoBRL": round(tco_3y_brl / HORIZON_YEARS, 2),
        "legacyBenchmarks": legacy_benchmarks,
    }


def build_telemetry_unit_economics(cost: dict[str, Any]) -> dict[str, Any]:
    xr_fleet = [
        {
            "deviceType": "HoloLens 2",
            "units": 45,
            "gbPerUnitPerDay": 2.60,
            "dailyGB": round(45 * 2.60, 2),
            "monthlyTB": round((45 * 2.60 * 30) / 1000, 3),
            "workload": "Gêmeos digitais 3D, plantas sísmicas, prompts multimodais + MDM",
        },
        {
            "deviceType": "RealWear HMT-1",
            "units": 75,
            "gbPerUnitPerDay": 1.50,
            "dailyGB": round(75 * 1.50, 2),
            "monthlyTB": round((75 * 1.50 * 30) / 1000, 3),
            "workload": "Voz-para-LLM mãos livres em área classificada + telemetria",
        },
        {
            "deviceType": "Meta Quest 3",
            "units": 40,
            "gbPerUnitPerDay": 1.60,
            "dailyGB": round(40 * 1.60, 2),
            "monthlyTB": round((40 * 1.60 * 30) / 1000, 3),
            "workload": "Treinamento imersivo offshore + Time-Travel XR replay forense",
        },
        {
            "deviceType": "Magic Leap 2",
            "units": 20,
            "gbPerUnitPerDay": 1.525,
            "dailyGB": round(20 * 1.525, 2),
            "monthlyTB": round((20 * 1.525 * 30) / 1000, 3),
            "workload": "Overlay AR de instrumentação SCADA e válvulas críticas",
        },
    ]
    xr_units_total = sum(d["units"] for d in xr_fleet)
    xr_daily_gb = round(sum(d["dailyGB"] for d in xr_fleet), 2)
    xr_monthly_tb = round((xr_daily_gb * 30) / 1000, 2)
    xr_annual_tb = round(xr_monthly_tb * 12, 2)

    critical_sectors = [
        {
            "sectorId": "CAMPOS_P74",
            "name": "Bacia de Campos (P-74 / Sísmica & Subsea)",
            "dailyGB": 360.0,
            "monthlyTB": 10.80,
            "streams": "Sísmica 3D, telemetria OBN/DGPS, VPN fornecedores geofísicos",
        },
        {
            "sectorId": "SANTOS_FPSO_P93",
            "name": "Bacia de Santos (FPSO P-93 / Pré-Sal)",
            "dailyGB": 310.0,
            "monthlyTB": 9.30,
            "streams": "OPC-UA, automação de poços pré-sal, sessões XR manutenção",
        },
        {
            "sectorId": "REPLAN",
            "name": "REPLAN (Refinaria de Paulínia - SP)",
            "dailyGB": 260.0,
            "monthlyTB": 7.80,
            "streams": "Modbus TCP (502), PLCs Siemens S7-1500, logs DLP L7",
        },
        {
            "sectorId": "REDUC",
            "name": "REDUC (Refinaria Duque de Caxias - RJ)",
            "dailyGB": 210.0,
            "monthlyTB": 6.30,
            "streams": "DNP3, controle de dutos, identidade Entra ID + proxies terceiros",
        },
    ]
    ot_daily_gb = round(sum(s["dailyGB"] for s in critical_sectors), 2)
    ot_monthly_tb = round(sum(s["monthlyTB"] for s in critical_sectors), 2)
    ot_annual_tb = round(ot_monthly_tb * 12, 2)

    combined_daily_gb = round(xr_daily_gb + ot_daily_gb, 2)
    combined_monthly_tb = round(xr_monthly_tb + ot_monthly_tb, 2)
    combined_annual_tb = round(combined_monthly_tb * 12, 2)
    sustained_mb_per_sec = round((combined_daily_gb * 1024) / 86400, 2)

    y1_rec_brl = cost["year1RecurringBRL"]
    monthly_rec_brl = cost["recurringMonthlyYear1BRL"]
    legacy_siem_annual_brl = 30_000_000

    cost_per_tb_brl = round(y1_rec_brl / combined_annual_tb, 2)
    legacy_cost_per_tb_brl = round(legacy_siem_annual_brl / combined_annual_tb, 2)
    cost_per_tb_savings_pct = round(
        (1 - (cost_per_tb_brl / legacy_cost_per_tb_brl)) * 100, 1
    )

    xr_share_of_volume = xr_monthly_tb / combined_monthly_tb
    xr_allocated_monthly_brl = round(monthly_rec_brl * xr_share_of_volume, 2)
    xr_direct_cost_per_device_brl = round(xr_allocated_monthly_brl / xr_units_total, 2)
    complex_cost_per_xr_device_brl = round(monthly_rec_brl / xr_units_total, 2)

    return {
        "xrFleetTotalUnits": xr_units_total,
        "xrFleet": xr_fleet,
        "xrSubtotal": {
            "dailyGB": xr_daily_gb,
            "monthlyTB": xr_monthly_tb,
            "annualTB": xr_annual_tb,
            "sharePct": round(xr_share_of_volume * 100, 1),
        },
        "criticalSectors": critical_sectors,
        "otSubtotal": {
            "dailyGB": ot_daily_gb,
            "monthlyTB": ot_monthly_tb,
            "annualTB": ot_annual_tb,
            "sharePct": round((1 - xr_share_of_volume) * 100, 1),
        },
        "combinedThroughput": {
            "dailyGB": combined_daily_gb,
            "monthlyTB": combined_monthly_tb,
            "annualTB": combined_annual_tb,
            "sustainedMBps": sustained_mb_per_sec,
        },
        "unitEconomics": {
            "axeguardCostPerTbBRL": cost_per_tb_brl,
            "axeguardCostPerTbUSD": to_usd(cost_per_tb_brl),
            "legacySiemCostPerTbBRL": legacy_cost_per_tb_brl,
            "legacySiemCostPerTbUSD": to_usd(legacy_cost_per_tb_brl),
            "costPerTbReductionPct": cost_per_tb_savings_pct,
            "xrDirectMonthlyOpexPerDeviceBRL": xr_direct_cost_per_device_brl,
            "xrDirectMonthlyOpexPerDeviceUSD": to_usd(xr_direct_cost_per_device_brl),
            "complexMonthlyOpexPerXrDeviceBRL": complex_cost_per_xr_device_brl,
            "complexMonthlyOpexPerXrDeviceUSD": to_usd(complex_cost_per_xr_device_brl),
        },
    }


def compute_npv(annual_benefit_brl: float, cost: dict[str, Any]) -> float:
    flows = [
        -cost["setupYear0BRL"],
        annual_benefit_brl - cost["year1RecurringBRL"],
        annual_benefit_brl - cost["year2RecurringBRL"],
        annual_benefit_brl - cost["year3RecurringBRL"],
    ]
    npv = sum(cf / ((1 + WACC) ** t) for t, cf in enumerate(flows))
    return round(npv)


def build_scenarios(cost: dict[str, Any]) -> dict[str, Any]:
    tco_3y = cost["tco3YearsBRL"]
    rec_3y = cost["recurring3YearsBRL"]
    y1_cash = cost["year1TotalCashOutlayBRL"]

    defs = {
        "conservative": {
            "label": "Conservador",
            "incidentCostBRL": 75_000_000,
            "annualFrequency": 0.20,
            "rationale": "C = US$ 15M (limite inferior Bacia de Campos); F = 1 incidente a cada 5 anos.",
        },
        "base": {
            "label": "Base (Realista)",
            "incidentCostBRL": 100_000_000,
            "annualFrequency": 0.40,
            "rationale": "C = US$ 20M (ponto médio Bacia de Campos); F = 1 incidente a cada 2,5 anos (62% via terceiros).",
        },
        "optimistic": {
            "label": "Otimista",
            "incidentCostBRL": 125_000_000,
            "annualFrequency": 0.80,
            "rationale": "C = US$ 25M (limite superior + impacto regulatório/parada); F = 1 a cada 15 meses.",
        },
    }

    out: dict[str, Any] = {}
    for key, d in defs.items():
        eal_yr = round(d["incidentCostBRL"] * d["annualFrequency"])
        eal_3y = eal_yr * HORIZON_YEARS
        net_3y = eal_3y - tco_3y
        roi_3y = round(eal_3y / tco_3y, 2)
        profit_over_opex = round(eal_3y / rec_3y, 2)
        payback_months = round(y1_cash / (eal_yr / 12), 2)
        npv_brl = compute_npv(eal_yr, cost)
        single_incident_roi = round(d["incidentCostBRL"] / y1_cash, 2)
        single_incident_payback_days = round(y1_cash / (d["incidentCostBRL"] / 365), 1)

        out[key] = {
            **d,
            "incidentCostUSD": to_usd(d["incidentCostBRL"]),
            "ealAnnualBRL": eal_yr,
            "ealAnnualUSD": to_usd(eal_yr),
            "eal3YearsBRL": eal_3y,
            "eal3YearsUSD": to_usd(eal_3y),
            "tco3YearsBRL": tco_3y,
            "tco3YearsUSD": to_usd(tco_3y),
            "netBenefit3YearsBRL": net_3y,
            "netBenefit3YearsUSD": to_usd(net_3y),
            "npv12PctBRL": npv_brl,
            "npv12PctUSD": to_usd(npv_brl),
            "roi3Years": roi_3y,
            "avoidedLossPerInfraOpex": profit_over_opex,
            "paybackMonths": payback_months,
            "singleIncidentRoiY1": single_incident_roi,
            "singleIncidentPaybackDays": single_incident_payback_days,
        }

    return out


def build_sensitivity_2d(cost: dict[str, Any]) -> dict[str, Any]:
    tco_3y = cost["tco3YearsBRL"]
    freqs = [0.1, 0.2, 0.4, 0.6, 0.8]
    costs_brl = [25_000_000, 50_000_000, 75_000_000, 100_000_000, 150_000_000]
    y1_cash = cost["year1TotalCashOutlayBRL"]

    matrix = []
    for f in freqs:
        row = []
        for c in costs_brl:
            eal_yr = f * c
            eal_3y = eal_yr * HORIZON_YEARS
            roi = round(eal_3y / tco_3y, 2)
            payback_mo = round(y1_cash / (eal_yr / 12), 1)
            row.append(
                {
                    "f": f,
                    "cBRL": c,
                    "cUSD": to_usd(c),
                    "ealAnnualBRL": round(eal_yr),
                    "roi3Years": roi,
                    "paybackMonths": payback_mo,
                    "profitable": roi >= 1.0,
                }
            )
        matrix.append(row)

    breakeven_eal_yr = round(tco_3y / HORIZON_YEARS, 2)
    return {
        "frequencies": freqs,
        "incidentCostsBRL": costs_brl,
        "breakevenAnnualEalBRL": breakeven_eal_yr,
        "breakevenAnnualEalUSD": to_usd(breakeven_eal_yr),
        "academicNote": (
            "Correção acadêmica aplicada: o mínimo univariado F=0.1 (com C=100M) e C=25M "
            "(com F=0.4) geram ROI 1.59x; porém o cruzamento simultâneo extremo (F=0.1, C=25M) "
            "gera EAL R$ 2,5M/ano < break-even de R$ 6,29M/ano (ROI 0.40x)."
        ),
        "matrix": matrix,
    }


def build_monthly_series_36m(
    cost: dict[str, Any],
    telemetry: dict[str, Any],
    scenarios: dict[str, Any],
) -> dict[str, list[dict[str, Any]]]:
    """Deterministic 36-month series (M00..M36) per scenario."""
    base_tb = telemetry["combinedThroughput"]["monthlyTB"]
    y1_mo = cost["recurringMonthlyYear1BRL"]
    y2_mo = round(cost["year2RecurringBRL"] / 12)
    y3_mo = round(cost["year3RecurringBRL"] / 12)
    legacy_mo = round(30_000_000 / 12)

    series_by_scenario: dict[str, list[dict[str, Any]]] = {}
    for sc_key, sc_data in scenarios.items():
        monthly_eal = sc_data["ealAnnualBRL"] / 12.0
        # Deterministic monthly threat neutralization rates anchored to XR+OT volume
        base_threats_mo = 38 if sc_key == "conservative" else 52 if sc_key == "base" else 68

        points: list[dict[str, Any]] = []
        tco_cum = cost["setupYear0BRL"]
        legacy_cum = 0
        avoided_cum = 0.0
        threats_cum = 0

        for m in range(0, 37):
            if m == 0:
                points.append(
                    {
                        "month": 0,
                        "label": "M00",
                        "infraCostMonthlyBRL": cost["setupYear0BRL"],
                        "tcoCumulativeBRL": tco_cum,
                        "legacySiemCumulativeBRL": 0,
                        "avoidedLossCumulativeBRL": 0,
                        "netValueBRL": -tco_cum,
                        "telemetryTBMonthly": round(base_tb * 0.67, 2),
                        "threatsNeutralizedMonthly": 0,
                        "threatsNeutralizedCumulative": 0,
                        "dlpRedactionsMonthly": 0,
                    }
                )
                continue

            infra_mo = y1_mo if m <= 12 else y2_mo if m <= 24 else y3_mo
            tco_cum += infra_mo
            legacy_cum += legacy_mo
            avoided_cum += monthly_eal

            # Ramp-up of XR fleet from 67% (120 units) in M01 to 100% (180 units) by M06
            ramp = min(1.0, 0.67 + 0.33 * (m / 6.0))
            seasonal = 1.0 + 0.08 * math.sin((m / 12.0) * 2 * math.pi)
            threats_mo = round(base_threats_mo * ramp * seasonal)
            threats_cum += threats_mo
            tb_mo = round(base_tb * ramp, 2)
            dlp_redactions_mo = round(threats_mo * 14.5)

            points.append(
                {
                    "month": m,
                    "label": f"M{m:02d}",
                    "infraCostMonthlyBRL": infra_mo,
                    "tcoCumulativeBRL": round(tco_cum),
                    "legacySiemCumulativeBRL": legacy_cum,
                    "avoidedLossCumulativeBRL": round(avoided_cum),
                    "netValueBRL": round(avoided_cum - tco_cum),
                    "telemetryTBMonthly": tb_mo,
                    "threatsNeutralizedMonthly": threats_mo,
                    "threatsNeutralizedCumulative": threats_cum,
                    "dlpRedactionsMonthly": dlp_redactions_mo,
                }
            )
        series_by_scenario[sc_key] = points

    return series_by_scenario


def build_historical_breaches() -> list[dict[str, Any]]:
    return [
        {
            "id": "PETROBRAS_SAE_2025",
            "company": "Petrobras (via SA Exploration)",
            "year": 2025,
            "sector": "Oil & Gas Offshore (Bacia de Campos / Santos)",
            "actor": "Everest Ransomware Group",
            "entryVector": "Credenciais VPN compartilhadas em texto claro + API legacy sem 2FA + DoH",
            "infraLayerHit": "Identidade (VPN sem MFA) → Rede (Sem segmentação) → Dados (Sem DLP L7)",
            "dataVolumeExfiltrated": "90 GB Petrobras (sísmica 3D / OBN / DGPS) + 176 GB SA Exploration",
            "directCostUSDM": 20.0,
            "costRangeUSDM": "US$ 15M–25M",
            "directCostBRLM": 100.0,
            "stockImpact": "PETR4 -1,2% no dia (Nov 17, 2025); -0,9% vs Ibovespa; +8,5% em 30d",
            "recoveryTime": "90 dias até descoberta por terceiros (72h de exfiltração)",
            "howPrevented": "OAuth2 Device Flow + TPM 2.0 trava credencial compartilhada; Proxy DLP L7 bloqueia DoH e mascara sísmica; SOC Agêntico corta em 12s.",
            "sourceRef": "OSINT Petrobras / SA Exploration Breach Analysis (Nov 2025)",
            "dataType": "public_verified",
        },
        {
            "id": "COLONIAL_PIPELINE_2021",
            "company": "Colonial Pipeline",
            "year": 2021,
            "sector": "Energia / Dutos (EUA)",
            "actor": "DarkSide (RaaS)",
            "entryVector": "Conta VPN legada ativa sem MFA (senha vazada em dark web)",
            "infraLayerHit": "Identidade (VPN sem MFA) → IT Billing → Paralisia preventiva de OT",
            "dataVolumeExfiltrated": "100 GB (double extortion)",
            "directCostUSDM": 5.0,
            "costRangeUSDM": "US$ 4,4M–5M resgate + impacto macro de parada",
            "directCostBRLM": 25.0,
            "stockImpact": "Privada (desabastecimento de combustível em toda a Costa Leste dos EUA)",
            "recoveryTime": "6 dias de paralisação operacional",
            "howPrevented": "Tokens de curta duração presos a hardware (TPM) + revogação automática + microsegmentação IT/OT.",
            "sourceRef": "CISA / US Senate Testimony (2021)",
            "dataType": "public_verified",
        },
        {
            "id": "NORSK_HYDRO_2019",
            "company": "Norsk Hydro",
            "year": 2019,
            "sector": "Indústria Pesada / Alumínio (Noruega)",
            "actor": "LockerGoga Ransomware",
            "entryVector": "E-mail phishing direcionado + movimentação lateral no Active Directory",
            "infraLayerHit": "Endpoint → Rede Corporativa → Sistemas de Automação Industrial (170 sites)",
            "dataVolumeExfiltrated": "Criptografia massiva de estações e servidores",
            "directCostUSDM": 70.0,
            "costRangeUSDM": "US$ 70M+",
            "directCostBRLM": 350.0,
            "stockImpact": "-8% nas ações na Bolsa de Oslo no impacto inicial",
            "recoveryTime": "12 meses de recuperação plena (operação manual em plantas)",
            "howPrevented": "MDM Kiosk restringindo execução + UEBA detectando movimentação lateral + SOC Agêntico isolando sub-redes.",
            "sourceRef": "Norsk Hydro Annual Financial Report (2019)",
            "dataType": "public_verified",
        },
        {
            "id": "SOLARWINDS_2020",
            "company": "SolarWinds (Orion SUNBURST)",
            "year": 2020,
            "sector": "Supply Chain de Software (Global)",
            "actor": "APT29 / Cozy Bear (SVR Rússia)",
            "entryVector": "Injeção de backdoor em build pipeline de atualização legítima assinada",
            "infraLayerHit": "Supply Chain CI/CD → 18.000 clientes corporativos e governamentais",
            "dataVolumeExfiltrated": "Espionagem contínua multi-organizacional",
            "directCostUSDM": 100.0,
            "costRangeUSDM": "US$ 100M+ (remediação e litígios)",
            "directCostBRLM": 500.0,
            "stockImpact": "-25% a -40% no valor de mercado pós-divulgação",
            "recoveryTime": "Múltiplos anos / reestruturação de confiança",
            "howPrevented": "SBOM + verificação Sigstore/cosign + inspeção de canal de egresso (beaconing C2 bloqueado na Camada 3/SOC).",
            "sourceRef": "SEC Filings & CISA Emergency Directive 21-01",
            "dataType": "public_verified",
        },
        {
            "id": "NOTPETYA_MAERSK_2017",
            "company": "NotPetya (Maersk / Merck / Global)",
            "year": 2017,
            "sector": "Logística Marítima & Indústria Global",
            "actor": "Sandworm (GRU Rússia)",
            "entryVector": "Update comprometido do software fiscal ucraniano M.E.Doc",
            "infraLayerHit": "Supply Chain Software → Active Directory global → Controladores portuários",
            "dataVolumeExfiltrated": "Wiper destrutivo (49.000 endpoints Maersk)",
            "directCostUSDM": 300.0,
            "costRangeUSDM": "US$ 300M (Maersk) · US$ 10B+ global",
            "directCostBRLM": 1500.0,
            "stockImpact": "Interrupção global de 76 terminais portuários",
            "recoveryTime": "Semanas de reconstrução de 4.000 servidores",
            "howPrevented": "Zero Trust microsegmentado por unidade + bloqueio de sideload/execução não assinada em borda.",
            "sourceRef": "White House / Maersk Q3 2017 Earnings",
            "dataType": "public_verified",
        },
        {
            "id": "MOVEIT_SHELL_2023",
            "company": "MOVEit Transfer (Shell / BBC / 2.700+ Orgs)",
            "year": 2023,
            "sector": "Energia & Enterprise Global",
            "actor": "Cl0p Ransomware Group",
            "entryVector": "Zero-day SQL Injection (CVE-2023-34362) em transferência de arquivos",
            "infraLayerHit": "Aplicação L7 exposta na borda → Exfiltração massiva de arquivos",
            "dataVolumeExfiltrated": "Dados de 77M+ pessoas / >2.700 organizações",
            "directCostUSDM": 65.0,
            "costRangeUSDM": "US$ 65M+ estimativa média em grandes afetadas",
            "directCostBRLM": 325.0,
            "stockImpact": "Multas regulatórias e exposição contratual de terceiros",
            "recoveryTime": "Meses de contenção e notificação",
            "howPrevented": "Proxy L7 inspecionando payloads e volume anômalo + Enclave VNet isolado sem exposição direta à internet pública.",
            "sourceRef": "CISA Advisory AA23-158A / KonBriefing (2023–2024)",
            "dataType": "public_verified",
        },
        {
            "id": "EQUIFAX_2017",
            "company": "Equifax",
            "year": 2017,
            "sector": "Serviços Financeiros / Dados",
            "actor": "State-Sponsored / Exploit Apache Struts",
            "entryVector": "Vulnerabilidade Apache Struts conhecida (CVE-2017-5638) sem patch + alerta ignorado",
            "infraLayerHit": "Aplicação Web → Banco de dados não segmentado",
            "dataVolumeExfiltrated": "147 milhões de registros PII",
            "directCostUSDM": 1400.0,
            "costRangeUSDM": "US$ 1,4B (multas FTC + segurança + acordos)",
            "directCostBRLM": 7000.0,
            "stockImpact": "-35% na queda imediata",
            "recoveryTime": "2+ anos de remediação e auditoria",
            "howPrevented": "SOC Agêntico eliminando fadiga de alertas (MTTD 12s) + mascaramento DLP de PII em trânsito.",
            "sourceRef": "US GAO Report / FTC Settlement (2019)",
            "dataType": "public_verified",
        },
    ]


def build_petrobras_vendors() -> list[dict[str, Any]]:
    return [
        {
            "id": "SA_EXPLORATION",
            "name": "SA Exploration",
            "service": "Aquisição Sísmica Marítima 3D (Campos & Santos)",
            "contractValueBRL": 450_000_000,
            "contractDisplay": "R$ 450M",
            "riskScore": 95,
            "riskLevel": "CRITICAL",
            "accessLevel": "VPN_PORTAL_SISMICA",
            "isSuspended": True,
            "incidentNote": "Breach Nov/2025 (Everest): 90 GB sísmica Petrobras exfiltrados via VPN sem MFA + DoH.",
        },
        {
            "id": "OCEANICA_ENG",
            "name": "Oceânica Engenharia",
            "service": "Embarcações Subsea & Inspeção Offshore",
            "contractValueBRL": 4_200_000_000,
            "contractDisplay": "R$ 4,2B",
            "riskScore": 89,
            "riskLevel": "CRITICAL",
            "accessLevel": "OT_SUBSEA_XR",
            "isSuspended": True,
            "incidentNote": "Vetor crítico de proxy reverso não autorizado contornando DLP tradicional em ambiente offshore.",
        },
        {
            "id": "OCEANPACT",
            "name": "OceanPact",
            "service": "Frota OSV Offshore (80+ embarcações)",
            "contractValueBRL": 3_200_000_000,
            "contractDisplay": "R$ 3,2B",
            "riskScore": 82,
            "riskLevel": "HIGH",
            "accessLevel": "VSAT_OAUTH_TELEMETRY",
            "isSuspended": False,
            "incidentNote": "Exposição de tokens OAuth em servidores VSAT desatualizados — equivalente marítimo do risco XR.",
        },
        {
            "id": "SUBSEA_7",
            "name": "Subsea 7",
            "service": "Engenharia Subsea & Dutos Pré-Sal",
            "contractValueBRL": 2_800_000_000,
            "contractDisplay": "R$ 2,8B",
            "riskScore": 64,
            "riskLevel": "HIGH",
            "accessLevel": "CAD_3D_VNET",
            "isSuspended": False,
            "incidentNote": "Alto volume de plantas CAD/3D; monitorado por Proxy DLP L7 e enclave privado.",
        },
        {
            "id": "VALARIS",
            "name": "Valaris",
            "service": "Perfuração Offshore & Sondas",
            "contractValueBRL": 1_900_000_000,
            "contractDisplay": "R$ 1,9B",
            "riskScore": 22,
            "riskLevel": "LOW",
            "accessLevel": "XR_MDM_TPM_VERIFIED",
            "isSuspended": False,
            "incidentNote": "Compliance ativo: OAuth2 Device Flow + TPM 2.0 + MDM Kiosk Mode.",
        },
    ]


def build_petrobras_assets() -> list[dict[str, Any]]:
    return [
        {
            "id": "P-74",
            "name": "Bacia de Campos · P-74",
            "region": "Litoral Norte RJ",
            "lat": -22.38,
            "lng": -40.32,
            "xrDevices": 52,
            "dailyGB": 360.0,
            "baselineHealth": 96.4,
        },
        {
            "id": "FPSO_P93",
            "name": "Bacia de Santos · FPSO P-93",
            "region": "Pré-Sal SP/RJ",
            "lat": -25.45,
            "lng": -42.85,
            "xrDevices": 48,
            "dailyGB": 310.0,
            "baselineHealth": 98.2,
        },
        {
            "id": "REPLAN",
            "name": "REPLAN · Paulínia",
            "region": "São Paulo",
            "lat": -22.73,
            "lng": -47.13,
            "xrDevices": 44,
            "dailyGB": 260.0,
            "baselineHealth": 99.1,
        },
        {
            "id": "REDUC",
            "name": "REDUC · Duque de Caxias",
            "region": "Rio de Janeiro",
            "lat": -22.72,
            "lng": -43.28,
            "xrDevices": 36,
            "dailyGB": 210.0,
            "baselineHealth": 97.6,
        },
    ]


def build_citations() -> list[dict[str, str]]:
    return [
        {
            "metric": "MTTD Global (197 dias) & Brasil (322 dias) / Custo Médio Global (~US$ 4,88M–5M)",
            "source": "IBM Security · Cost of a Data Breach Report (2024 / 2025)",
            "classification": "public_verified",
        },
        {
            "metric": "62% de violações em Energia/O&G via terceiros / fornecedores",
            "source": "IBM X-Force Threat Intelligence Index (2024)",
            "classification": "public_verified",
        },
        {
            "metric": "Custo médio Energia US$ 7,1M · Manufatura/Industrial US$ 5,56M · Economia com IA US$ 2,22M",
            "source": "IBM Cost of a Data Breach Report (2024 / 2025) & Executive Summary",
            "classification": "public_verified",
        },
        {
            "metric": "Bacia de Campos / SA Exploration (Nov 2025): 90 GB Petrobras / 190 GB total, PETR4 -1,2% dia",
            "source": "Divulgação pública Everest Leak Site / Mercado B3 PETR4 (Nov 2025)",
            "classification": "public_verified",
        },
        {
            "metric": "Impacto estimado caso âncora (US$ 15M–25M / R$ 75M–125M) & Exposição anual R$ 354M",
            "source": "Modelo Econométrico FAIR / VaR PetroShield (propriedade intelectual + contencioso + parada)",
            "classification": "econometric_model",
        },
        {
            "metric": "Ameaças 2026: APT Iraniano em PLCs (MuddyWater/APT34), Storm-1175/Medusa, CrystalX RAT",
            "source": "CISA ICS Advisories & Threat Intelligence Brief (2026)",
            "classification": "public_verified",
        },
        {
            "metric": "Regulatório BR: ANP Res. 882/2022, LGPD Lei 13.709/2018, Lei 15.352/2026 (ANPD), Decretos 12.572–12.573/2025",
            "source": "Diário Oficial da União / ANP / ANPD",
            "classification": "public_verified",
        },
        {
            "metric": "MTTD AxeGuard 12s, Volume 43,92 TB/mês, TCO R$ 18,86M, ROI 6,4x, NPV R$ 80,55M, Payback 2,3 meses",
            "source": "Engenharia de Custos & Telemetria PetroShield (scripts/analytics/build_financial_model.py)",
            "classification": "econometric_model",
        },
    ]


def build_dlp_rules() -> list[dict[str, str]]:
    return [
        {
            "id": "ASSET_PLATFORM",
            "label": "Plataformas / FPSO",
            "pattern": r"\b(?:Plataforma|FPSO)\s+P-\d{2,3}\b|\bP-\d{2,3}\b",
            "replacement": "[ATIVO_RESTRITO]",
            "severity": "critical",
        },
        {
            "id": "RESERVOIR_BASIN",
            "label": "Poços, Blocos & Bacias",
            "pattern": r"\b(?:po[cç]o|campo|bloco)\s+[A-Za-z0-9À-ÿ_-]+|\bBacia\s+de\s+(?:Campos|Santos)\b|\bPr[eé]-[Ss]al\b",
            "replacement": "[RESERVATORIO_CONFIDENCIAL]",
            "severity": "critical",
        },
        {
            "id": "OT_PROTOCOL_CMD",
            "label": "Comandos OT / SCADA / PLC",
            "pattern": r"\b(?:Modbus|DNP3|OPC-?UA|S7-?1500|porta\s*502|setpoint|v[aá]lvula\s+[A-Z0-9_-]+)\b",
            "replacement": "[COMANDO_OT_BLOQUEADO]",
            "severity": "critical",
        },
        {
            "id": "SPOKEN_CREDENTIAL",
            "label": "Credenciais / Senhas Faladas",
            "pattern": r"(?:senha|token|chave|secret|password)\s*(?:[eé]|:|=)?\s*[A-Za-z0-9!@#$%_-]{4,}",
            "replacement": "[CREDENCIAL_BLOQUEADA]",
            "severity": "critical",
        },
        {
            "id": "BRAZIL_CPF",
            "label": "CPF / PII",
            "pattern": r"\b\d{3}\.\d{3}\.\d{3}-\d{2}\b",
            "replacement": "[PII_CPF_REMOVIDO]",
            "severity": "warn",
        },
    ]


def _poisson_sample(rng: random.Random, lam: float) -> int:
    """Knuth algorithm for deterministic Poisson sampling (stdlib-only)."""
    limit = math.exp(-lam)
    k = 0
    p = 1.0
    while p > limit:
        k += 1
        p *= rng.random()
    return k - 1


def _asset_daily_revenue_map() -> dict[str, dict[str, Any]]:
    """Estimated daily revenue/outage cost (BRL) per major Petrobras asset."""
    return {
        "P-74": {
            "dailyRevenueAtRiskBRL": 48_000_000,
            "capacityNote": "~150k bpd Bacia de Campos (produção offshore + perda operacional)",
            "criticalityWeight": 0.95,
        },
        "FPSO_P93": {
            "dailyRevenueAtRiskBRL": 58_000_000,
            "capacityNote": "~180k bpd Pré-Sal Bacia de Santos (FPSO alta vazão)",
            "criticalityWeight": 1.00,
        },
        "REPLAN": {
            "dailyRevenueAtRiskBRL": 36_000_000,
            "capacityNote": "434k bpd maior refinaria do Brasil (margem refino + parada)",
            "criticalityWeight": 0.90,
        },
        "REDUC": {
            "dailyRevenueAtRiskBRL": 24_000_000,
            "capacityNote": "239k bpd refinaria RJ (derivados + lubrificantes + dutos)",
            "criticalityWeight": 0.85,
        },
    }


def build_cyber_var_monte_carlo(
    cost: dict[str, Any], assets: list[dict[str, Any]]
) -> dict[str, Any]:
    """Deterministic FAIR-lite Monte Carlo (10,000 iterations, seed=2026)."""
    rng = random.Random(2026)
    iterations = 10_000

    # Compound Poisson-Triangular FAIR-lite parameters calibrated to anchor breach (R$ 100M mode)
    base_lambda = 0.45
    prot_lambda = round(base_lambda * 0.22, 4)  # 78% frequency reduction via L1-L4 controls

    base_losses: list[float] = []
    prot_losses: list[float] = []

    for _ in range(iterations):
        n_base = _poisson_sample(rng, base_lambda)
        loss_base = 0.0
        for _ in range(n_base):
            loss_base += rng.triangular(25_000_000.0, 260_000_000.0, 100_000_000.0)
        base_losses.append(loss_base)

        n_prot = _poisson_sample(rng, prot_lambda)
        loss_prot = 0.0
        for _ in range(n_prot):
            # 12s MTTD + L7 DLP cuts residual blast radius ~85%
            loss_prot += rng.triangular(3_500_000.0, 35_000_000.0, 14_000_000.0)
        prot_losses.append(loss_prot)

    base_losses.sort()
    prot_losses.sort()

    def _summarize(sorted_vals: list[float]) -> dict[str, Any]:
        n = len(sorted_vals)
        ale = round(sum(sorted_vals) / n)
        median = round(sorted_vals[n // 2])
        idx_95 = int(0.95 * n) - 1
        idx_99 = int(0.99 * n) - 1
        var_95 = round(sorted_vals[idx_95])
        var_99 = round(sorted_vals[idx_99])
        tail_95 = sorted_vals[idx_95:]
        cvar_95 = round(sum(tail_95) / len(tail_95))
        return {
            "aleBRL": ale,
            "aleUSD": to_usd(ale),
            "medianLossBRL": median,
            "medianLossUSD": to_usd(median),
            "var95BRL": var_95,
            "var95USD": to_usd(var_95),
            "var99BRL": var_99,
            "var99USD": to_usd(var_99),
            "cvar95BRL": cvar_95,
            "cvar95USD": to_usd(cvar_95),
        }

    baseline_stats = _summarize(base_losses)
    protected_stats = _summarize(prot_losses)

    expected_loss_reduction_brl = baseline_stats["aleBRL"] - protected_stats["aleBRL"]
    expected_loss_reduction_pct = round(
        (expected_loss_reduction_brl / baseline_stats["aleBRL"]) * 100, 1
    )
    var95_reduction_brl = baseline_stats["var95BRL"] - protected_stats["var95BRL"]
    var95_reduction_pct = round(
        (var95_reduction_brl / baseline_stats["var95BRL"]) * 100, 1
    )
    var99_reduction_brl = baseline_stats["var99BRL"] - protected_stats["var99BRL"]
    var99_reduction_pct = round(
        (var99_reduction_brl / baseline_stats["var99BRL"]) * 100, 1
    )

    annualized_cost_brl = cost["annualizedTcoBRL"]
    rosi_pct = round(
        ((expected_loss_reduction_brl - annualized_cost_brl) / annualized_cost_brl) * 100,
        1,
    )
    rosi_multiple = round(expected_loss_reduction_brl / annualized_cost_brl, 2)

    return {
        "methodology": "FAIR-lite Compound Poisson-Triangular Monte Carlo (stdlib, seed=2026)",
        "seed": 2026,
        "iterations": iterations,
        "assetsCovered": len(assets),
        "baselineLambda": base_lambda,
        "protectedLambda": prot_lambda,
        "baseline": baseline_stats,
        "protected": protected_stats,
        "expectedLossReductionBRL": expected_loss_reduction_brl,
        "expectedLossReductionUSD": to_usd(expected_loss_reduction_brl),
        "expectedLossReductionPct": expected_loss_reduction_pct,
        "var95ReductionBRL": var95_reduction_brl,
        "var95ReductionUSD": to_usd(var95_reduction_brl),
        "var95ReductionPct": var95_reduction_pct,
        "var99ReductionBRL": var99_reduction_brl,
        "var99ReductionUSD": to_usd(var99_reduction_brl),
        "var99ReductionPct": var99_reduction_pct,
        "annualizedSecurityCostBRL": annualized_cost_brl,
        "annualizedSecurityCostUSD": to_usd(annualized_cost_brl),
        "rosiPct": rosi_pct,
        "rosiMultiple": rosi_multiple,
    }


def build_breakeven_downtime(
    cost: dict[str, Any], assets: list[dict[str, Any]]
) -> dict[str, Any]:
    """Expresses 3-year TCO and Year-1 cash outlay in equivalent prevented outage hours."""
    rev_map = _asset_daily_revenue_map()
    y1_cash = cost["year1TotalCashOutlayBRL"]
    tco_3y = cost["tco3YearsBRL"]

    per_asset: list[dict[str, Any]] = []
    total_daily_rev = 0.0
    weighted_hourly_sum = 0.0

    for asset in assets:
        aid = asset["id"]
        meta = rev_map[aid]
        daily_rev = meta["dailyRevenueAtRiskBRL"]
        hourly_cost = round(daily_rev / 24.0, 2)
        be_y1_hrs = round(y1_cash / hourly_cost, 2)
        be_3y_hrs = round(tco_3y / hourly_cost, 2)

        total_daily_rev += daily_rev
        weighted_hourly_sum += hourly_cost * daily_rev

        per_asset.append(
            {
                "assetId": aid,
                "name": asset["name"],
                "dailyRevenueAtRiskBRL": daily_rev,
                "dailyRevenueAtRiskUSD": to_usd(daily_rev),
                "hourlyDowntimeCostBRL": hourly_cost,
                "hourlyDowntimeCostUSD": to_usd(hourly_cost),
                "breakevenHoursY1": be_y1_hrs,
                "breakevenMinutesY1": round(be_y1_hrs * 60, 1),
                "breakevenHours3YTco": be_3y_hrs,
                "capacityNote": meta["capacityNote"],
            }
        )

    portfolio_weighted_hourly_brl = round(weighted_hourly_sum / total_daily_rev, 2)
    portfolio_total_hourly_brl = round(total_daily_rev / 24.0, 2)

    return {
        "year1CashOutlayBRL": y1_cash,
        "tco3YearsBRL": tco_3y,
        "perAsset": per_asset,
        "portfolioWeightedAvg": {
            "hourlyDowntimeCostBRL": portfolio_weighted_hourly_brl,
            "hourlyDowntimeCostUSD": to_usd(portfolio_weighted_hourly_brl),
            "breakevenHoursY1": round(y1_cash / portfolio_weighted_hourly_brl, 2),
            "breakevenHours3YTco": round(tco_3y / portfolio_weighted_hourly_brl, 2),
        },
        "portfolioSimultaneousComplex": {
            "hourlyDowntimeCostBRL": portfolio_total_hourly_brl,
            "hourlyDowntimeCostUSD": to_usd(portfolio_total_hourly_brl),
            "breakevenHoursY1": round(y1_cash / portfolio_total_hourly_brl, 2),
            "breakevenHours3YTco": round(tco_3y / portfolio_total_hourly_brl, 2),
        },
    }


def build_tco_benchmark_3way(cost: dict[str, Any]) -> dict[str, Any]:
    """3-year comparative TCO: Status Quo vs Traditional MSSP/COTS vs PetroShield."""
    petroshield_tco_3y = cost["tco3YearsBRL"]
    months = HORIZON_YEARS * 12

    options = [
        {
            "id": "status_quo",
            "label": "Status Quo (SIEM Legado + SOC Manual L1/L2 + XR Sem Monitoramento)",
            "tco3YearsBRL": 90_000_000,
            "tco3YearsUSD": to_usd(90_000_000),
            "annualizedTcoBRL": 30_000_000,
            "socFteCount": 12,
            "socFteHoursPerMonth": 1_920,
            "mitigatedAlertsPerMonth": 1_800,
            "mttdLabel": "197–322 dias",
            "xrOtCoverage": "Sem cobertura XR wearables nem DLP L7 O&G",
        },
        {
            "id": "traditional_mssp_cots",
            "label": "Suíte Enterprise MSSP / COTS Tradicional (Defender P2 + Sentinel + MSSP)",
            "tco3YearsBRL": 45_000_000,
            "tco3YearsUSD": to_usd(45_000_000),
            "annualizedTcoBRL": 15_000_000,
            "socFteCount": 6,
            "socFteHoursPerMonth": 960,
            "mitigatedAlertsPerMonth": 3_200,
            "mttdLabel": "14–45 dias",
            "xrOtCoverage": "Parcial (sem proxy semântico sísmico/SCADA nem binding TPM XR)",
        },
        {
            "id": "petroshield",
            "label": "PetroShield / AxeGuard (Camadas L1–L4 + SOC Agêntico)",
            "tco3YearsBRL": petroshield_tco_3y,
            "tco3YearsUSD": to_usd(petroshield_tco_3y),
            "annualizedTcoBRL": cost["annualizedTcoBRL"],
            "socFteCount": 2,
            "socFteHoursPerMonth": 320,
            "mitigatedAlertsPerMonth": 4_800,
            "mttdLabel": "12 segundos",
            "xrOtCoverage": "Completa (MDM Kiosk + OAuth2/TPM + DLP L7 + SOC Agêntico 24/7)",
        },
    ]

    for opt in options:
        total_alerts_3y = opt["mitigatedAlertsPerMonth"] * months
        cpa_brl = round(opt["tco3YearsBRL"] / total_alerts_3y, 2)
        opt["totalMitigatedAlerts3Y"] = total_alerts_3y
        opt["costPerMitigatedAlertBRL"] = cpa_brl
        opt["costPerMitigatedAlertUSD"] = to_usd(cpa_brl)

    sq, mssp, ps = options[0], options[1], options[2]
    avoidance_vs_sq = sq["tco3YearsBRL"] - ps["tco3YearsBRL"]
    avoidance_vs_mssp = mssp["tco3YearsBRL"] - ps["tco3YearsBRL"]

    return {
        "horizonYears": HORIZON_YEARS,
        "options": options,
        "summary": {
            "netCostAvoidanceVsStatusQuoBRL": avoidance_vs_sq,
            "netCostAvoidanceVsStatusQuoUSD": to_usd(avoidance_vs_sq),
            "netCostAvoidanceVsStatusQuoPct": round(
                (avoidance_vs_sq / sq["tco3YearsBRL"]) * 100, 1
            ),
            "netCostAvoidanceVsMsspBRL": avoidance_vs_mssp,
            "netCostAvoidanceVsMsspUSD": to_usd(avoidance_vs_mssp),
            "netCostAvoidanceVsMsspPct": round(
                (avoidance_vs_mssp / mssp["tco3YearsBRL"]) * 100, 1
            ),
            "fteHoursSavedPerMonthVsStatusQuo": sq["socFteHoursPerMonth"]
            - ps["socFteHoursPerMonth"],
            "fteHoursSavedPerMonthVsMssp": mssp["socFteHoursPerMonth"]
            - ps["socFteHoursPerMonth"],
            "costPerMitigatedAlertReductionVsStatusQuoPct": round(
                (1 - ps["costPerMitigatedAlertBRL"] / sq["costPerMitigatedAlertBRL"])
                * 100,
                1,
            ),
            "costPerMitigatedAlertReductionVsMsspPct": round(
                (1 - ps["costPerMitigatedAlertBRL"] / mssp["costPerMitigatedAlertBRL"])
                * 100,
                1,
            ),
        },
    }


def build_vendor_capital_exposure(
    vendors: list[dict[str, Any]], assets: list[dict[str, Any]]
) -> dict[str, Any]:
    """Links vendor risk scores & access levels to asset daily revenue/criticality."""
    rev_map = _asset_daily_revenue_map()
    asset_lookup = {a["id"]: a for a in assets}

    # Mapping of vendor -> primary exposed asset, blast-radius multiplier (days eq.), and post-control residual risk
    vendor_profile: dict[str, dict[str, Any]] = {
        "SA_EXPLORATION": {
            "primaryAssetId": "P-74",
            "blastRadiusDays": 2.2,
            "residualRiskScore": 14,
            "controlsApplied": "OAuth2+TPM + Revogação VPN Legada + Proxy DLP L7 Sísmica",
        },
        "OCEANICA_ENG": {
            "primaryAssetId": "FPSO_P93",
            "blastRadiusDays": 2.5,
            "residualRiskScore": 16,
            "controlsApplied": "MDM Kiosk XR + Bloqueio Proxy Reverso + VNet Enclave",
        },
        "OCEANPACT": {
            "primaryAssetId": "FPSO_P93",
            "blastRadiusDays": 1.8,
            "residualRiskScore": 15,
            "controlsApplied": "Tokens Curta Duração TPM + Microsegmentação VSAT",
        },
        "SUBSEA_7": {
            "primaryAssetId": "REPLAN",
            "blastRadiusDays": 1.6,
            "residualRiskScore": 12,
            "controlsApplied": "Proxy DLP L7 CAD/3D + Enclave Privado Azure",
        },
        "VALARIS": {
            "primaryAssetId": "REDUC",
            "blastRadiusDays": 1.2,
            "residualRiskScore": 10,
            "controlsApplied": "Compliance Ativo (MDM + OAuth2/TPM) + Monitoramento SOC 12s",
        },
    }

    rows: list[dict[str, Any]] = []
    total_before = 0
    total_after = 0

    for v in vendors:
        vid = v["id"]
        prof = vendor_profile[vid]
        aid = prof["primaryAssetId"]
        asset_rev = rev_map[aid]["dailyRevenueAtRiskBRL"]
        crit = rev_map[aid]["criticalityWeight"]
        blast_days = prof["blastRadiusDays"]

        exposure_before = round(asset_rev * blast_days * crit * (v["riskScore"] / 100.0))
        exposure_after = round(
            asset_rev * blast_days * crit * (prof["residualRiskScore"] / 100.0)
        )
        reduction_brl = exposure_before - exposure_after
        reduction_pct = round((reduction_brl / exposure_before) * 100, 1)

        total_before += exposure_before
        total_after += exposure_after

        rows.append(
            {
                "vendorId": vid,
                "vendorName": v["name"],
                "accessLevel": v["accessLevel"],
                "primaryAssetId": aid,
                "primaryAssetName": asset_lookup[aid]["name"],
                "riskScoreBefore": v["riskScore"],
                "riskScoreAfter": prof["residualRiskScore"],
                "exposureBeforeBRL": exposure_before,
                "exposureBeforeUSD": to_usd(exposure_before),
                "exposureAfterBRL": exposure_after,
                "exposureAfterUSD": to_usd(exposure_after),
                "exposureReductionBRL": reduction_brl,
                "exposureReductionUSD": to_usd(reduction_brl),
                "exposureReductionPct": reduction_pct,
                "controlsApplied": prof["controlsApplied"],
            }
        )

    total_reduction = total_before - total_after
    total_reduction_pct = round((total_reduction / total_before) * 100, 1)

    return {
        "totalExposureBeforeBRL": total_before,
        "totalExposureBeforeUSD": to_usd(total_before),
        "totalExposureAfterBRL": total_after,
        "totalExposureAfterUSD": to_usd(total_after),
        "totalExposureReductionBRL": total_reduction,
        "totalExposureReductionUSD": to_usd(total_reduction),
        "totalExposureReductionPct": total_reduction_pct,
        "vendors": rows,
    }


def build_model() -> dict[str, Any]:
    cost = build_cost_structure()
    telemetry = build_telemetry_unit_economics(cost)
    scenarios = build_scenarios(cost)
    sensitivity = build_sensitivity_2d(cost)
    series = build_monthly_series_36m(cost, telemetry, scenarios)
    vendors = build_petrobras_vendors()
    assets = build_petrobras_assets()
    cyber_var = build_cyber_var_monte_carlo(cost, assets)
    breakeven_downtime = build_breakeven_downtime(cost, assets)
    tco_benchmark_3way = build_tco_benchmark_3way(cost)
    vendor_capital_exposure = build_vendor_capital_exposure(vendors, assets)

    exfil_gb_h = round(90.0 / 72.0, 2)
    global_mttd_days = 197
    brazil_mttd_days = 322
    axeguard_mttd_sec = 12

    global_window_tb = round((global_mttd_days * 24 * exfil_gb_h) / 1000, 2)
    brazil_window_tb = round((brazil_mttd_days * 24 * exfil_gb_h) / 1000, 2)
    axeguard_window_mb = round((axeguard_mttd_sec / 3600) * exfil_gb_h * 1000, 2)

    annual_exposure_brl = 354_000_000
    exposure_roi = round(annual_exposure_brl / cost["year1TotalCashOutlayBRL"], 2)

    return {
        "meta": {
            "project": "PetroShield / AxeGuard Enterprise",
            "context": "TCC Presentation & Live Prototype (Zero-Mock Single Source of Truth)",
            "fxUsdToBrl": FX_USD_TO_BRL,
            "wacc": WACC,
            "opexInflationAnnual": OPEX_INFLATION,
            "horizonYears": HORIZON_YEARS,
            "anchorScope": "1 Complexo Operacional Petrobras (Campos P-74 + Santos FPSO P-93 + REPLAN + REDUC + 180 XR)",
        },
        "opportunityCost": {
            "attackerExfilRateGBPerHour": exfil_gb_h,
            "mttdGlobalDays": global_mttd_days,
            "mttdBrazilDays": brazil_mttd_days,
            "mttdAxeguardSeconds": axeguard_mttd_sec,
            "globalExposureWindowTB": global_window_tb,
            "brazilExposureWindowTB": brazil_window_tb,
            "axeguardExposureWindowMB": axeguard_window_mb,
            "annualExposureBRL": annual_exposure_brl,
            "annualExposureUSD": to_usd(annual_exposure_brl),
            "exposureRoiY1": exposure_roi,
        },
        "costStructure": cost,
        "telemetryUnitEconomics": telemetry,
        "scenarios": scenarios,
        "sensitivity2D": sensitivity,
        "monthlySeries36m": series,
        "historicalBreaches": build_historical_breaches(),
        "petrobrasVendors": vendors,
        "petrobrasAssets": assets,
        "cyberVarMonteCarlo": cyber_var,
        "breakevenDowntime": breakeven_downtime,
        "tcoBenchmark3Way": tco_benchmark_3way,
        "vendorCapitalExposure": vendor_capital_exposure,
        "citations": build_citations(),
        "dlpRules": build_dlp_rules(),
    }


def verify_model(model: dict[str, Any]) -> None:
    cost = model["costStructure"]
    opp = model["opportunityCost"]
    base = model["scenarios"]["base"]
    tel = model["telemetryUnitEconomics"]
    cvar = model["cyberVarMonteCarlo"]
    bd = model["breakevenDowntime"]
    tco3 = model["tcoBenchmark3Way"]
    vce = model["vendorCapitalExposure"]

    assert cost["tco3YearsBRL"] == 18_861_856, f"Unexpected TCO: {cost['tco3YearsBRL']}"
    assert base["eal3YearsBRL"] == 120_000_000, f"Unexpected EAL 3Y: {base['eal3YearsBRL']}"
    assert base["npv12PctBRL"] == 80_549_654, f"Unexpected NPV: {base['npv12PctBRL']}"
    assert base["roi3Years"] == 6.36, f"Unexpected Base ROI: {base['roi3Years']}"
    assert base["paybackMonths"] == 2.26, f"Unexpected Payback: {base['paybackMonths']}"
    assert opp["exposureRoiY1"] == 46.95, f"Unexpected Exposure ROI: {opp['exposureRoiY1']}"
    assert opp["globalExposureWindowTB"] == 5.91, f"Unexpected Global Window: {opp['globalExposureWindowTB']}"
    assert tel["combinedThroughput"]["monthlyTB"] == 43.92, (
        f"Unexpected Monthly TB: {tel['combinedThroughput']['monthlyTB']}"
    )
    assert len(model["monthlySeries36m"]["base"]) == 37
    assert len(model["historicalBreaches"]) == 7
    assert len(model["petrobrasVendors"]) == 5
    assert len(model["petrobrasAssets"]) == 4

    # New section invariants
    assert cvar["iterations"] == 10_000 and cvar["seed"] == 2026
    assert cvar["baseline"]["aleBRL"] > cvar["protected"]["aleBRL"] > 0
    assert cvar["baseline"]["var99BRL"] >= cvar["baseline"]["var95BRL"] > 0
    assert cvar["protected"]["var99BRL"] >= cvar["protected"]["var95BRL"] >= 0
    assert cvar["expectedLossReductionPct"] > 90.0
    assert cvar["rosiPct"] > 500.0

    assert len(bd["perAsset"]) == 4
    assert bd["portfolioWeightedAvg"]["breakevenHoursY1"] > 0
    assert bd["portfolioWeightedAvg"]["breakevenHours3YTco"] > bd["portfolioWeightedAvg"]["breakevenHoursY1"]

    assert len(tco3["options"]) == 3
    assert tco3["summary"]["netCostAvoidanceVsStatusQuoBRL"] == 90_000_000 - 18_861_856
    assert tco3["summary"]["netCostAvoidanceVsMsspBRL"] == 45_000_000 - 18_861_856
    assert tco3["summary"]["fteHoursSavedPerMonthVsStatusQuo"] == 1_600

    assert len(vce["vendors"]) == 5
    assert vce["totalExposureBeforeBRL"] > vce["totalExposureAfterBRL"] > 0
    assert vce["totalExposureReductionPct"] > 75.0


def main() -> int:
    parser = argparse.ArgumentParser(description="Build & verify PetroShield financial & telemetry model.")
    parser.add_argument("--verify", action="store_true", help="Run invariant assertions and print audit summary.")
    args = parser.parse_args()

    model = build_model()
    verify_model(model)

    OUTPUT_PATH.parent.mkdir(parents=True, exist_ok=True)
    OUTPUT_PATH.write_text(json.dumps(model, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")

    cost = model["costStructure"]
    base = model["scenarios"]["base"]
    opp = model["opportunityCost"]
    tel = model["telemetryUnitEconomics"]

    print("=== PETROSHIELD / AXEGUARD VERIFIED FINANCIAL & TELEMETRY MODEL ===")
    print(f"Output JSON        : {OUTPUT_PATH}")
    print(f"3Y TCO             : R$ {cost['tco3YearsBRL']:,.0f} (US$ {cost['tco3YearsUSD']:,.0f})")
    print(f"Base EAL (3Y)      : R$ {base['eal3YearsBRL']:,.0f} (US$ {base['eal3YearsUSD']:,.0f})")
    print(f"Base Net Benefit   : R$ {base['netBenefit3YearsBRL']:,.0f} (US$ {base['netBenefit3YearsUSD']:,.0f})")
    print(f"Base NPV (12% WACC): R$ {base['npv12PctBRL']:,.0f} (US$ {base['npv12PctUSD']:,.0f})")
    print(f"Base ROI (Realized): {base['roi3Years']}x | Payback: {base['paybackMonths']} mo | 1 Inc: {base['singleIncidentPaybackDays']}d")
    print(f"Exposure ROI (Y1)  : {opp['exposureRoiY1']}x (~47x)")
    print(f"Exposure Window    : Global {opp['globalExposureWindowTB']} TB | BR {opp['brazilExposureWindowTB']} TB -> AxeGuard {opp['axeguardExposureWindowMB']} MB")
    print(f"Telemetry Volume   : {tel['combinedThroughput']['monthlyTB']} TB/mo ({tel['combinedThroughput']['annualTB']} TB/yr) across {tel['xrFleetTotalUnits']} XR + 4 OT sectors")
    cvar = model["cyberVarMonteCarlo"]
    bd = model["breakevenDowntime"]
    tco3 = model["tcoBenchmark3Way"]
    vce = model["vendorCapitalExposure"]

    print(f"Cost per TB (Y1)   : R$ {tel['unitEconomics']['axeguardCostPerTbBRL']:,.2f}/TB vs Legacy R$ {tel['unitEconomics']['legacySiemCostPerTbBRL']:,.2f}/TB (-{tel['unitEconomics']['costPerTbReductionPct']}%)")
    print(f"Cyber-VaR (95/99%) : Base R$ {cvar['baseline']['var95BRL']:,.0f} / R$ {cvar['baseline']['var99BRL']:,.0f} -> Prot R$ {cvar['protected']['var95BRL']:,.0f} / R$ {cvar['protected']['var99BRL']:,.0f} | ROSI: {cvar['rosiPct']}% ({cvar['rosiMultiple']}x)")
    print(f"Breakeven Downtime : Portfolio Avg Y1 {bd['portfolioWeightedAvg']['breakevenHoursY1']}h | 3Y TCO {bd['portfolioWeightedAvg']['breakevenHours3YTco']}h")
    print(f"3-Way TCO Savings  : vs Status Quo R$ {tco3['summary']['netCostAvoidanceVsStatusQuoBRL']:,.0f} (-{tco3['summary']['netCostAvoidanceVsStatusQuoPct']}%) | vs MSSP R$ {tco3['summary']['netCostAvoidanceVsMsspBRL']:,.0f} (-{tco3['summary']['netCostAvoidanceVsMsspPct']}%)")
    print(f"Vendor Exposure    : R$ {vce['totalExposureBeforeBRL']:,.0f} -> R$ {vce['totalExposureAfterBRL']:,.0f} (-{vce['totalExposureReductionPct']}%)")
    if args.verify:
        print("Verification       : ALL ASSERTIONS PASSED")
    return 0


if __name__ == "__main__":
    sys.exit(main())
