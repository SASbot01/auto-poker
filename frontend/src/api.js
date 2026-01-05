const BASE = "http://localhost:8080";

export async function createSession(payload) {
    const r = await fetch(`${BASE}/sessions`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
    });
    return r.json();
}

export async function getSession(id) {
    const r = await fetch(`${BASE}/sessions/${id}`);
    return r.json();
}

export async function addHand(sessionId, payload) {
    const r = await fetch(`${BASE}/sessions/${sessionId}/hands`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
    });
    return r.json();
}

export async function setHandResult(handId, payload) {
    const r = await fetch(`${BASE}/hands/${handId}/result`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
    });
    return r.json();
}
