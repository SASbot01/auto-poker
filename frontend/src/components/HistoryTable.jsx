import React, { useState } from "react";

export default function HistoryTable({ hands, onSetResult }) {
    const [edit, setEdit] = useState({}); // handId -> {result, bankroll}

    return (
        <div className="card">
            <div className="h1">Historial</div>
            <div className="small">Rellena el resultado neto cuando termine la mano para actualizar banca acumulada.</div>

            <div style={{ overflowX: "auto", marginTop: 10 }}>
                <table>
                    <thead>
                        <tr>
                            <th>#</th>
                            <th>Pos</th>
                            <th>Hero</th>
                            <th>Board</th>
                            <th>Pot</th>
                            <th>Call</th>
                            <th>Eq</th>
                            <th>FE</th>
                            <th>EV Call</th>
                            <th>EV Raise</th>
                            <th>Acción</th>
                            <th>Apuesta</th>
                            <th>Resultado</th>
                            <th>Banca after</th>
                            <th>Guardar</th>
                        </tr>
                    </thead>
                    <tbody>
                        {hands.map(h => {
                            const local = edit[h.id] || { result_net: h.result_net ?? 0, bankroll_after: h.bankroll_after ?? 0 };
                            return (
                                <tr key={h.id}>
                                    <td>{h.hand_no}</td>
                                    <td>{h.position}</td>
                                    <td>{h.hero_cards}</td>
                                    <td>{h.board_cards}</td>
                                    <td>{Number(h.pot).toFixed(2)}</td>
                                    <td>{Number(h.to_call).toFixed(2)}</td>
                                    <td>{(Number(h.equity) * 100).toFixed(1)}%</td>
                                    <td>{(Number(h.fold_equity) * 100).toFixed(1)}%</td>
                                    <td>{Number(h.ev_call).toFixed(2)}</td>
                                    <td>{Number(h.ev_raise).toFixed(2)}</td>
                                    <td>{h.action}</td>
                                    <td>{Number(h.bet_suggested).toFixed(2)}</td>
                                    <td>
                                        <input
                                            value={local.result_net}
                                            onChange={(e) => setEdit({ ...edit, [h.id]: { ...local, result_net: e.target.value } })}
                                        />
                                    </td>
                                    <td>
                                        <input
                                            value={local.bankroll_after}
                                            onChange={(e) => setEdit({ ...edit, [h.id]: { ...local, bankroll_after: e.target.value } })}
                                        />
                                    </td>
                                    <td>
                                        <button onClick={() => onSetResult(h.id, Number(local.result_net), Number(local.bankroll_after))}>
                                            OK
                                        </button>
                                    </td>
                                </tr>
                            );
                        })}
                        {hands.length === 0 && (
                            <tr><td colSpan="15" className="small">No hay manos aún.</td></tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
