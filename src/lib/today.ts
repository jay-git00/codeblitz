export interface CfProblem { contestId?: number; index: string; name: string; rating?: number; tags: string[] }
export interface CfSubmission { creationTimeSeconds: number; verdict?: string; problem: CfProblem }
export interface Pick { label: string; why: string; key: string; name: string; rating: number; tags: string[]; url: string }

export const keyOf = (p: CfProblem) => `${p.contestId}${p.index}`;
const dayOf = (d: Date) => `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;

export function solvedKeys(subs: CfSubmission[]) {
    return new Set(subs.filter(s => s.verdict === "OK").map(s => keyOf(s.problem)));
}

// Consecutive days with an accepted solution, ending today or yesterday
export function streak(subs: CfSubmission[], now = new Date()) {
    const days = new Set(subs.filter(s => s.verdict === "OK").map(s => dayOf(new Date(s.creationTimeSeconds * 1000))));
    const d = new Date(now);
    if (!days.has(dayOf(d))) d.setDate(d.getDate() - 1);
    let n = 0;
    while (days.has(dayOf(d))) { n++; d.setDate(d.getDate() - 1); }
    return n;
}

// The tag with the lowest share of attempted problems that ended up solved
export function weakTopic(subs: CfSubmission[]) {
    const solved = solvedKeys(subs);
    const tried = new Map(subs.map(s => [keyOf(s.problem), s.problem]));
    const tags = new Map<string, { tried: number; solved: number }>();
    for (const [key, p] of tried) {
        for (const tag of p.tags) {
            if (tag.startsWith("*")) continue;
            const t = tags.get(tag) ?? { tried: 0, solved: 0 };
            t.tried++;
            if (solved.has(key)) t.solved++;
            tags.set(tag, t);
        }
    }
    const ranked = [...tags].filter(([, t]) => t.tried >= 3 && t.solved < t.tried)
        .sort((a, b) => a[1].solved / a[1].tried - b[1].solved / b[1].tried || b[1].tried - a[1].tried);
    return ranked[0]?.[0] ?? null;
}

function hash(text: string) {
    let h = 0;
    for (const c of text) h = (h * 31 + c.charCodeAt(0)) >>> 0;
    return h;
}

// Three unsolved, popular problems around the user's rating. Stable for one day.
export function pickThree(problems: CfProblem[], popularity: Map<string, number>, subs: CfSubmission[], rating: number | undefined, handle: string, now = new Date()): Pick[] {
    const base = Math.min(3200, Math.max(800, Math.round((rating ?? 800) / 100) * 100));
    const solved = solvedKeys(subs);
    const weak = weakTopic(subs);
    const used = new Set<string>();
    const slots = [
        { label: "Warm-up", target: base, topic: null, why: "At your level, to get going" },
        { label: "Focus", target: base + 100, topic: weak, why: weak ? `Practises ${weak}, where you miss most often` : "One step above your level" },
        { label: "Stretch", target: base + 200, topic: null, why: "Hard enough to teach you something" },
    ];
    const picks: Pick[] = [];
    for (const slot of slots) {
        const open = problems.filter(p => p.contestId && p.rating && !p.tags.includes("*special") && !solved.has(keyOf(p)) && !used.has(keyOf(p)));
        let pool = open.filter(p => p.rating === slot.target && (!slot.topic || p.tags.includes(slot.topic)));
        let why = slot.why;
        if (!pool.length) {
            pool = open.filter(p => Math.abs(p.rating! - slot.target) <= 200);
            why = "Close to your level";
        }
        if (!pool.length) continue;
        pool.sort((a, b) => (popularity.get(keyOf(b)) ?? 0) - (popularity.get(keyOf(a)) ?? 0));
        const top = pool.slice(0, 60);
        const p = top[hash(`${handle.toLowerCase()}|${dayOf(now)}|${slot.label}`) % top.length];
        used.add(keyOf(p));
        picks.push({ label: slot.label, why, key: keyOf(p), name: p.name, rating: p.rating!, tags: p.tags.slice(0, 3), url: `https://codeforces.com/problemset/problem/${p.contestId}/${p.index}` });
    }
    return picks;
}
