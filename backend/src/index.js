import express from "express";
import cors from "cors";
import { z } from "zod";
import { initDb, prepare } from "./db.js";
import {
    potOdds, evCall, evRaise, chooseAction,
    suggestBet, sizingFromEquity, clamp, equityFromCategory
} from "./calc.js";

async function startServer() {
    await initDb();

    const app = express();
    app.use(cors());
    app.use(express.json());

    app.get("/health", (_, res) => res.json({ ok: true }));

    app.post("/sessions", (req, res) => {
        const schema = z.object({
            bankroll_start: z.number().positive(),
            big_blind: z.number().positive(),
            risk_cap_hand_pct: z.number().min(0.001).max(0.05), // 0.1%..5%
            stop_loss_bi: z.number().positive(),
            stop_win_bi: z.number().positive()
        });

        const data = schema.parse(req.body);
        const stmt = prepare(`
    INSERT INTO sessions (created_at, bankroll_start, big_blind, risk_cap_hand_pct, stop_loss_bi, stop_win_bi)
    VALUES (?, ?, ?, ?, ?, ?)
  `);
        const info = stmt.run(
            new Date().toISOString(),
            data.bankroll_start,
            data.big_blind,
            data.risk_cap_hand_pct,
            data.stop_loss_bi,
            data.stop_win_bi
        );
        res.json({ id: info.lastInsertRowid, ...data });
    });

    app.get("/sessions/:id", (req, res) => {
        const id = Number(req.params.id);
        const session = prepare(`SELECT * FROM sessions WHERE id=?`).get(id);
        if (!session) return res.status(404).json({ error: "Session not found" });

        const hands = prepare(`SELECT * FROM hands WHERE session_id=? ORDER BY id ASC`).all(id);
        res.json({ session, hands });
    });

    app.post("/sessions/:id/hands", (req, res) => {
        const sessionId = Number(req.params.id);
        const session = prepare(`SELECT * FROM sessions WHERE id=?`).get(sessionId);
        if (!session) return res.status(404).json({ error: "Session not found" });

        const schema = z.object({
            hand_no: z.number().int().positive(),
            position: z.string().min(1),
            hero_cards: z.string().min(2),
            board_cards: z.string().default(""),
            pot: z.number().nonnegative(),
            to_call: z.number().nonnegative(),
            raise_total: z.number().nonnegative(),    // total que arriesgas tú si subes
            fold_equity: z.number().min(0).max(1),

            equity_mode: z.enum(["MANUAL", "FAST"]).default("MANUAL"),
            equity: z.number().min(0).max(1).optional(),
            equity_category: z.string().optional(),

            bankroll_current: z.number().positive()
        });

        const input = schema.parse(req.body);

        let finalEquity = 0.5;

        if (input.equity_mode === "MANUAL") {
            finalEquity = clamp(Number(input.equity ?? 0.5), 0, 1);
        } else {
            const e = equityFromCategory(input.equity_category);
            finalEquity = clamp(Number(e ?? 0.5), 0, 1);
        }

        const po = potOdds(input.pot, input.to_call);
        const ev_fold = 0;
        const ev_call_v = evCall({ pot: input.pot, toCall: input.to_call, equity: finalEquity });
        const ev_raise_v = evRaise({
            pot: input.pot,
            toCall: input.to_call,
            raiseTotal: input.raise_total,
            equity: finalEquity,
            foldEquity: input.fold_equity
        });

        // Regla: si equity < potOdds y EV(call) no supera fold, forzamos fold
        let action = chooseAction({ ev_fold, ev_call: ev_call_v, ev_raise: ev_raise_v });
        if (finalEquity < po && ev_call_v <= 0 && ev_raise_v <= 0) action = "FOLD";

        const sizingPot = sizingFromEquity(finalEquity);
        const betSuggested = suggestBet({
            pot: input.pot,
            bankroll: input.bankroll_current,
            sizingPot,
            riskCapHandPct: session.risk_cap_hand_pct
        });

        const stmt = prepare(`
    INSERT INTO hands (
      session_id, created_at, hand_no, position, hero_cards, board_cards,
      pot, to_call, raise_total, fold_equity, equity,
      action, bet_suggested, ev_fold, ev_call, ev_raise,
      result_net, bankroll_after
    ) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)
  `);

        const info = stmt.run(
            sessionId,
            new Date().toISOString(),
            input.hand_no,
            input.position,
            input.hero_cards,
            input.board_cards ?? "",
            input.pot,
            input.to_call,
            input.raise_total,
            clamp(input.fold_equity, 0, 1),
            clamp(finalEquity, 0, 1),
            action,
            betSuggested,
            ev_fold,
            ev_call_v,
            ev_raise_v,
            0,
            0
        );

        res.json({
            id: info.lastInsertRowid,
            pot_odds: po,
            ev_fold,
            ev_call: ev_call_v,
            ev_raise: ev_raise_v,
            action,
            bet_suggested: betSuggested
        });
    });

    app.patch("/hands/:handId/result", (req, res) => {
        const handId = Number(req.params.handId);
        const schema = z.object({
            result_net: z.number(),          // + o -
            bankroll_after: z.number().nonnegative()
        });
        const data = schema.parse(req.body);

        const hand = prepare(`SELECT * FROM hands WHERE id=?`).get(handId);
        if (!hand) return res.status(404).json({ error: "Hand not found" });

        prepare(`UPDATE hands SET result_net=?, bankroll_after=? WHERE id=?`)
            .run(data.result_net, data.bankroll_after, handId);

        res.json({ ok: true });
    });

    const PORT = 8080;
    app.listen(PORT, () => {
        console.log(`Backend on http://localhost:${PORT}`);
    });
}

startServer().catch(err => {
    console.error("Failed to start server:", err);
    process.exit(1);
});
