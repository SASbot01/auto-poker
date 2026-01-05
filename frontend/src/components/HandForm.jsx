import React, { useMemo, useState } from "react";

export default function HandForm({ disabled, bankrollCurrent, onSubmit }) {
    const [f, setF] = useState({
        hand_no: 1,
        position: "BTN",
        hero_cards: "Ah Kh",
        board_cards: "",
        pot: 2,
        to_call: 0.5,
        raise_total: 2.0,
        fold_equity: 0.25,

        equity_mode: "FAST",
        equity_category: "STRONG",
        equity: 0.55
    });

    const equityPct = useMemo(() => (Number(f.equity) * 100).toFixed(1), [f.equity]);
    const fePct = useMemo(() => (Number(f.fold_equity) * 100).toFixed(1), [f.fold_equity]);

    return (
        <div className="card">
            <div className="h1">Entrada de mano</div>
            <div className="small">Modo rápido (categoría) o manual. La app calcula EV y sizing.</div>

            <div className="grid grid-2" style={{ marginTop: 12 }}>
                <div>
                    <label>Nº mano</label>
                    <input disabled={disabled} value={f.hand_no} onChange={(e) => setF({ ...f, hand_no: e.target.value })} />
                </div>
                <div>
                    <label>Posición</label>
                    <select disabled={disabled} value={f.position} onChange={(e) => setF({ ...f, position: e.target.value })}>
                        {["UTG", "MP", "CO", "BTN", "SB", "BB"].map(p => <option key={p} value={p}>{p}</option>)}
                    </select>
                </div>

                <div>
                    <label>Cartas héroe</label>
                    <input disabled={disabled} value={f.hero_cards} onChange={(e) => setF({ ...f, hero_cards: e.target.value })} />
                </div>
                <div>
                    <label>Board</label>
                    <input disabled={disabled} value={f.board_cards} onChange={(e) => setF({ ...f, board_cards: e.target.value })} />
                </div>

                <div>
                    <label>Bote (€)</label>
                    <input disabled={disabled} value={f.pot} onChange={(e) => setF({ ...f, pot: e.target.value })} />
                </div>
                <div>
                    <label>Para pagar (€)</label>
                    <input disabled={disabled} value={f.to_call} onChange={(e) => setF({ ...f, to_call: e.target.value })} />
                </div>

                <div>
                    <label>Raise total (lo que arriesgas) (€)</label>
                    <input disabled={disabled} value={f.raise_total} onChange={(e) => setF({ ...f, raise_total: e.target.value })} />
                </div>
                <div>
                    <label>Fold Equity (0..1) · {fePct}%</label>
                    <input disabled={disabled} value={f.fold_equity} onChange={(e) => setF({ ...f, fold_equity: e.target.value })} />
                </div>

                <div>
                    <label>Modo Equity</label>
                    <select disabled={disabled} value={f.equity_mode}
                        onChange={(e) => setF({ ...f, equity_mode: e.target.value })}>
                        <option value="FAST">Rápido (categoría)</option>
                        <option value="MANUAL">Manual</option>
                    </select>
                </div>

                <div>
                    <label>Categoría (solo modo rápido)</label>
                    <select
                        disabled={disabled || f.equity_mode !== "FAST"}
                        value={f.equity_category}
                        onChange={(e) => setF({ ...f, equity_category: e.target.value })}
                    >
                        {[
                            ["PREMIUM", "Premium (AA/KK/QQ/AKs)"],
                            ["STRONG", "Fuerte (JJ/TT/AQs/AKo)"],
                            ["MEDIUM", "Media (99-66/AJs/KQs)"],
                            ["SPECULATIVE", "Especulativa (suited connectors)"],
                            ["WEAK", "Débil / marginal"],
                            ["TOP_PAIR_GOOD", "Top pair buen kicker"],
                            ["OVERPAIR", "Overpair"],
                            ["SET", "Set / trío"],
                            ["NUTS", "Nuts"],
                            ["FLUSH_DRAW", "Flush draw"],
                            ["OESD", "OESD"],
                            ["GUTSHOT", "Gutshot"],
                            ["COMBO_DRAW", "Combo draw"]
                        ].map(([k, lbl]) => <option key={k} value={k}>{lbl}</option>)}
                    </select>
                </div>

                <div>
                    <label>Equity (0..1) · {equityPct}% (solo modo manual)</label>
                    <input
                        disabled={disabled || f.equity_mode !== "MANUAL"}
                        value={f.equity}
                        onChange={(e) => setF({ ...f, equity: e.target.value })}
                    />
                </div>

                <div>
                    <label>Banca actual (auto)</label>
                    <input disabled value={bankrollCurrent.toFixed(2)} />
                </div>
            </div>

            <div className="row" style={{ marginTop: 12, justifyContent: "flex-end" }}>
                <button
                    disabled={disabled}
                    onClick={() => onSubmit({
                        hand_no: Number(f.hand_no),
                        position: String(f.position),
                        hero_cards: String(f.hero_cards),
                        board_cards: String(f.board_cards),
                        pot: Number(f.pot),
                        to_call: Number(f.to_call),
                        raise_total: Number(f.raise_total),
                        fold_equity: Number(f.fold_equity),

                        equity_mode: f.equity_mode,
                        equity: Number(f.equity),
                        equity_category: f.equity_category,

                        bankroll_current: Number(bankrollCurrent)
                    })}
                >
                    Calcular y guardar
                </button>
            </div>
        </div>
    );
}
