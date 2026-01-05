import React from "react";

export default function Header() {
    return (
        <div className="card" style={{ marginBottom: 16 }}>
            <p className="h1">Poker Assistant (MVP)</p>
            <p className="h2 small">
                Landing simple para sesión cash: EV, Pot Odds, sizing con cap por banca y registro en SQLite.
            </p>
        </div>
    );
}
