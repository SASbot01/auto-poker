import React, { useState } from "react";

export default function SessionCard({ session, bankrollCurrent, onCreateSession, onReload }) {
    const [form, setForm] = useState({
        bankroll_start: 200,
        big_blind: 0.50,
        risk_cap_hand_pct: 0.01,
        stop_loss_bi: 3,
        stop_win_bi: 5
    });

    if (!session) {
        return (
            <div className="card">
                <div className="row" style={{ justifyContent: "space-between" }}>
                    <div>
                        <div className="h1">Crear sesión</div>
                        <div className="small">Define banca, BB y límites. Recomendado: cap por mano 0.5%–1.5%.</div>
                    </div>
                    <button onClick={() => onCreateSession({
                        bankroll_start: Number(form.bankroll_start),
                        big_blind: Number(form.big_blind),
                        risk_cap_hand_pct: Number(form.risk_cap_hand_pct),
                        stop_loss_bi: Number(form.stop_loss_bi),
                        stop_win_bi: Number(form.stop_win_bi)
                    })}>
                        Crear
                    </button>
                </div>

                <div className="grid grid-3" style={{ marginTop: 14 }}>
                    <div>
                        <label>Banca inicial (€)</label>
                        <input value={form.bankroll_start} onChange={(e) => setForm({ ...form, bankroll_start: e.target.value })} />
                    </div>
                    <div>
                        <label>Big Blind (€)</label>
                        <input value={form.big_blind} onChange={(e) => setForm({ ...form, big_blind: e.target.value })} />
                    </div>
                    <div>
                        <label>Cap por mano (% banca)</label>
                        <input value={form.risk_cap_hand_pct} onChange={(e) => setForm({ ...form, risk_cap_hand_pct: e.target.value })} />
                    </div>
                    <div>
                        <label>Stop Loss (buy-ins)</label>
                        <input value={form.stop_loss_bi} onChange={(e) => setForm({ ...form, stop_loss_bi: e.target.value })} />
                    </div>
                    <div>
                        <label>Stop Win (buy-ins)</label>
                        <input value={form.stop_win_bi} onChange={(e) => setForm({ ...form, stop_win_bi: e.target.value })} />
                    </div>
                </div>
            </div>
        );
    }

    const buyIn = session.big_blind * 100;
    const stopLossEur = session.stop_loss_bi * buyIn;
    const stopWinEur = session.stop_win_bi * buyIn;

    const profit = bankrollCurrent - session.bankroll_start;
    const profitBadge = profit >= 0 ? "green" : "red";

    const stopLossHit = profit <= -stopLossEur;
    const stopWinHit = profit >= stopWinEur;

    return (
        <div className="card">
            <div className="row" style={{ justifyContent: "space-between" }}>
                <div>
                    <div className="h1">Sesión #{session.id}</div>
                    <div className="small">
                        Banca inicial: {session.bankroll_start.toFixed(2)}€ · BB: {session.big_blind}€ · Cap mano: {(session.risk_cap_hand_pct * 100).toFixed(2)}%
                    </div>
                </div>
                <div className="row">
                    <span className={`badge ${profitBadge}`}>
                        P/L: {profit.toFixed(2)}€
                    </span>
                    <span className="badge">
                        Banca actual: {bankrollCurrent.toFixed(2)}€
                    </span>
                    <button onClick={onReload}>Recargar</button>
                </div>
            </div>

            {stopLossHit && (
                <div style={{ marginTop: 12 }}>
                    <span className="badge red">STOP LOSS alcanzado: parar sesión</span>
                </div>
            )}
            {stopWinHit && (
                <div style={{ marginTop: 12 }}>
                    <span className="badge green">STOP WIN alcanzado: recomendado parar</span>
                </div>
            )}
        </div>
    );
}
