export function clamp(n, a, b) {
    return Math.max(a, Math.min(b, n));
}

/**
 * Pot odds = toCall / (pot + toCall)
 */
export function potOdds(pot, toCall) {
    const denom = pot + toCall;
    if (denom <= 0) return 1;
    return toCall / denom;
}

/**
 * EV(CALL) = equity*(pot + toCall) - (1-equity)*toCall
 */
export function evCall({ pot, toCall, equity }) {
    return equity * (pot + toCall) - (1 - equity) * toCall;
}

/**
 * EV(RAISE) simplificado con Fold Equity:
 * EV = FE*pot + (1-FE) * (equity*callPot - (1-equity)*risk)
 *
 * callPot: bote cuando te pagan. Modelo simple:
 *   callPot = pot + (raiseTotal) + (raiseTotal - toCall)
 * Explicación: tú metes raiseTotal; el rival iguala con (raiseTotal - toCall) adicional.
 *
 * risk: lo que tú arriesgas en total si subes: raiseTotal
 */
export function evRaise({ pot, toCall, raiseTotal, equity, foldEquity }) {
    const FE = clamp(foldEquity, 0, 1);
    const risk = Math.max(0, raiseTotal);
    const villainAdd = Math.max(0, raiseTotal - toCall);
    const callPot = pot + risk + villainAdd;

    return FE * pot + (1 - FE) * (equity * callPot - (1 - equity) * risk);
}

export function chooseAction({ ev_fold, ev_call, ev_raise }) {
    const max = Math.max(ev_fold, ev_call, ev_raise);
    if (max === ev_raise) return "RAISE";
    if (max === ev_call) return "CALL";
    return "FOLD";
}

/**
 * Bet sizing:
 * - baseBet = pot * sizingPot (0.33/0.5/0.75 etc.)
 * - capByBankroll = bankroll * riskCapHandPct
 * - suggested = min(baseBet, capByBankroll)
 */
export function suggestBet({ pot, bankroll, sizingPot, riskCapHandPct }) {
    const base = Math.max(0, pot * sizingPot);
    const cap = Math.max(0, bankroll * riskCapHandPct);
    return Math.min(base, cap);
}

/**
 * SizingPot heurística por equity (modo simple):
 * - equity >= 0.70: 0.75 (valor)
 * - 0.55..0.70: 0.50 (valor/protección)
 * - 0.45..0.55: 0.33 (semi-bluff / control)
 * - < 0.45: 0.25 (bloqueo o check; aquí damos bajo)
 */
export function sizingFromEquity(equity) {
    if (equity >= 0.70) return 0.75;
    if (equity >= 0.55) return 0.50;
    if (equity >= 0.45) return 0.33;
    return 0.25;
}

// --- Equity rápida por categoría (heurística) ---
// Nota: son aproximaciones útiles para un "asistente" sin motor de equity.
// Si el usuario pega equity manual, siempre gana manual.

export const EQUITY_CATEGORIES = [
    { key: "PREMIUM", label: "Premium (AA/KK/QQ/AKs)", eq: 0.65 },
    { key: "STRONG", label: "Fuerte (JJ/TT/AQs/AKo)", eq: 0.58 },
    { key: "MEDIUM", label: "Media (99-66/AJs/KQs)", eq: 0.52 },
    { key: "SPECULATIVE", label: "Especulativa (suited connectors)", eq: 0.47 },
    { key: "WEAK", label: "Débil / marginal", eq: 0.40 },

    // Postflop típicas (estimación general)
    { key: "TOP_PAIR_GOOD", label: "Top pair buen kicker", eq: 0.56 },
    { key: "OVERPAIR", label: "Overpair", eq: 0.64 },
    { key: "SET", label: "Set / trío", eq: 0.80 },
    { key: "NUTS", label: "Nuts", eq: 0.92 },

    // Proyectos
    { key: "FLUSH_DRAW", label: "Flush draw", eq: 0.36 },
    { key: "OESD", label: "Escalera abierta (OESD)", eq: 0.32 },
    { key: "GUTSHOT", label: "Gutshot", eq: 0.18 },
    { key: "COMBO_DRAW", label: "Combo draw", eq: 0.45 }
];

export function equityFromCategory(key) {
    const item = EQUITY_CATEGORIES.find(x => x.key === key);
    return item ? item.eq : null;
}
