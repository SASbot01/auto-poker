import React, { useEffect, useMemo, useState } from "react";
import { createSession, getSession, addHand, setHandResult } from "./api.js";
import Header from "./components/Header.jsx";
import SessionCard from "./components/SessionCard.jsx";
import HandForm from "./components/HandForm.jsx";
import DecisionPanel from "./components/DecisionPanel.jsx";
import HistoryTable from "./components/HistoryTable.jsx";

export default function App() {
    const [sessionId, setSessionId] = useState(null);
    const [session, setSession] = useState(null);
    const [hands, setHands] = useState([]);
    const [lastDecision, setLastDecision] = useState(null);

    const bankrollCurrent = useMemo(() => {
        if (!session) return 0;
        const last = hands.slice().reverse().find(h => h.bankroll_after && h.bankroll_after > 0);
        if (last) return last.bankroll_after;
        // si no hay bankroll_after aún, usamos start + sum(result_net)
        const sum = hands.reduce((acc, h) => acc + (h.result_net || 0), 0);
        return session.bankroll_start + sum;
    }, [session, hands]);

    async function refresh(id) {
        const data = await getSession(id);
        setSession(data.session);
        setHands(data.hands);
    }

    async function onCreateSession(payload) {
        const s = await createSession(payload);
        setSessionId(s.id);
        await refresh(s.id);
    }

    async function onAddHand(payload) {
        if (!sessionId) return;
        const r = await addHand(sessionId, payload);
        setLastDecision(r);
        await refresh(sessionId);
    }

    async function onSetResult(handId, result_net, bankroll_after) {
        await setHandResult(handId, { result_net, bankroll_after });
        await refresh(sessionId);
    }

    useEffect(() => {
        // Recuperar última sesión en localStorage (simple)
        const saved = localStorage.getItem("poker_session_id");
        if (saved) {
            const id = Number(saved);
            setSessionId(id);
            refresh(id);
        }
    }, []);

    useEffect(() => {
        if (sessionId) localStorage.setItem("poker_session_id", String(sessionId));
    }, [sessionId]);

    return (
        <div className="container">
            <Header />

            <div className="grid" style={{ gap: 16 }}>
                <SessionCard
                    session={session}
                    bankrollCurrent={bankrollCurrent}
                    onCreateSession={onCreateSession}
                    onReload={() => sessionId && refresh(sessionId)}
                />

                <div className="grid grid-2">
                    <HandForm
                        disabled={!session}
                        bankrollCurrent={bankrollCurrent}
                        onSubmit={onAddHand}
                    />
                    <DecisionPanel decision={lastDecision} />
                </div>

                <HistoryTable hands={hands} onSetResult={onSetResult} />
            </div>
        </div>
    );
}
