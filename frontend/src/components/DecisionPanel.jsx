import React from "react";

function badgeClass(action) {
    if (action === "RAISE") return "green";
    if (action === "CALL") return "yellow";
    return "red";
}

export default function DecisionPanel({ decision }) {
    return (
        <div className="card">
            <div className="h1">Decisión</div>
            {!decision ? (
                <div className="small">Introduce una mano y pulsa "Calcular y guardar".</div>
            ) : (
                <>
                    <div className="row" style={{ marginTop: 8 }}>
                        <span className={`badge ${badgeClass(decision.action)}`}>{decision.action}</span>
                        <span className="badge">Pot Odds: {(decision.pot_odds * 100).toFixed(1)}%</span>
                        <span className="badge">Apuesta sugerida: {decision.bet_suggested.toFixed(2)}€</span>
                    </div>

                    <div style={{ marginTop: 12 }} className="small">
                        EV(Fold): {decision.ev_fold.toFixed(2)}€<br />
                        EV(Call): {decision.ev_call.toFixed(2)}€<br />
                        EV(Raise): {decision.ev_raise.toFixed(2)}€
                    </div>
                </>
            )}
        </div>
    );
}
