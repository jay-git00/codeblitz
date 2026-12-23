"use client";

import { useEffect, useState } from "react";
import { CfSubmission, Pick, pickThree, solvedKeys, streak, weakTopic } from "@/lib/today";

const levels = [
    { name: "Just starting", rating: 800 },
    { name: "Comfortable with basics", rating: 1200 },
    { name: "Solving regularly", rating: 1600 },
];

interface Result { handle: string; rating?: number; solved: number; streak: number; weak: string | null; picks: Pick[]; done: string[] }

async function cf(path: string) {
    const res = await fetch(`https://codeforces.com/api/${path}`);
    const data = await res.json();
    if (data.status !== "OK") throw new Error(data.comment || "Codeforces did not respond");
    return data.result;
}

export default function TodayPage() {
    const [handle, setHandle] = useState("");
    const [result, setResult] = useState<Result | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    async function load(name: string) {
        setLoading(true);
        setError("");
        try {
            const h = encodeURIComponent(name.trim());
            // One at a time: Codeforces limits how fast it can be called
            const [user] = await cf(`user.info?handles=${h}`);
            const subs: CfSubmission[] = await cf(`user.status?handle=${h}`);
            const set = await cf("problemset.problems");
            const popularity = new Map<string, number>(set.problemStatistics.map((s: { contestId: number; index: string; solvedCount: number }) => [`${s.contestId}${s.index}`, s.solvedCount]));
            // Picks ignore today's solves, so the three stay the same after you solve one
            const midnight = new Date().setHours(0, 0, 0, 0) / 1000;
            const before = subs.filter(s => s.creationTimeSeconds < midnight);
            const picks = pickThree(set.problems, popularity, before, user.rating, user.handle);
            const solved = solvedKeys(subs);
            setResult({ handle: user.handle, rating: user.rating, solved: solved.size, streak: streak(subs), weak: weakTopic(subs), picks, done: picks.filter(p => solved.has(p.key)).map(p => p.key) });
            localStorage.setItem("cfHandle", user.handle);
        } catch (e) {
            setResult(null);
            setError(e instanceof Error && e.message.includes("not found") ? "That Codeforces handle was not found." : "Could not reach Codeforces. Please try again in a minute.");
        } finally {
            setLoading(false);
        }
    }

    // For students without a Codeforces account: progress is kept in this browser
    async function loadGuest(level: number) {
        setLoading(true);
        setError("");
        try {
            const set = await cf("problemset.problems");
            const popularity = new Map<string, number>(set.problemStatistics.map((s: { contestId: number; index: string; solvedCount: number }) => [`${s.contestId}${s.index}`, s.solvedCount]));
            const marked: { key: string; time: number }[] = JSON.parse(localStorage.getItem("guestDone") ?? "[]");
            const subs: CfSubmission[] = marked.map(m => {
                const [, contestId, index] = m.key.match(/^(\d+)(.*)$/)!;
                return { creationTimeSeconds: m.time, verdict: "OK", problem: { contestId: Number(contestId), index, name: "", tags: [] } };
            });
            const midnight = new Date().setHours(0, 0, 0, 0) / 1000;
            const picks = pickThree(set.problems, popularity, subs.filter(s => s.creationTimeSeconds < midnight), level, "guest");
            const solved = solvedKeys(subs);
            setResult({ handle: "", rating: level, solved: solved.size, streak: streak(subs), weak: null, picks, done: picks.filter(p => solved.has(p.key)).map(p => p.key) });
            localStorage.setItem("guestLevel", String(level));
            localStorage.removeItem("cfHandle");
        } catch {
            setResult(null);
            setError("Could not reach Codeforces. Please try again in a minute.");
        } finally {
            setLoading(false);
        }
    }

    function markDone(key: string) {
        const marked = JSON.parse(localStorage.getItem("guestDone") ?? "[]");
        localStorage.setItem("guestDone", JSON.stringify([...marked, { key, time: Math.floor(Date.now() / 1000) }]));
        loadGuest(result!.rating!);
    }

    useEffect(() => {
        const saved = localStorage.getItem("cfHandle");
        if (saved) { setHandle(saved); load(saved); }
        else if (localStorage.getItem("guestLevel")) loadGuest(Number(localStorage.getItem("guestLevel")));
    }, []);

    return (
        <div className="pt-28 pb-20 px-4 max-w-3xl mx-auto min-h-screen">
            <h1 className="text-4xl md:text-5xl font-bold font-outfit mb-3">Your 3 problems for today</h1>
            <p className="text-slate-400 mb-8">Enter your Codeforces handle, or pick your level. No CodeBlitz sign-up needed.</p>

            <form onSubmit={e => { e.preventDefault(); if (handle.trim()) load(handle); }} className="flex gap-3 mb-8">
                <input value={handle} onChange={e => setHandle(e.target.value)} placeholder="Codeforces handle" aria-label="Codeforces handle"
                    className="flex-1 min-w-0 bg-slate-900/60 border border-white/10 rounded-2xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-indigo-500/40" />
                <button disabled={loading} className="px-6 rounded-2xl bg-indigo-600 font-bold hover:bg-indigo-500 disabled:opacity-50">
                    {loading ? "Loading..." : "Show my 3"}
                </button>
            </form>

            <div className="mb-8">
                <p className="text-sm text-slate-400 mb-3">New here, with no Codeforces account? Pick your level.</p>
                <div className="flex flex-wrap gap-3">
                    {levels.map(l => (
                        <button key={l.rating} onClick={() => loadGuest(l.rating)} disabled={loading}
                            className="px-4 py-2 rounded-xl border border-white/10 text-sm font-bold hover:bg-white/5 disabled:opacity-50">
                            {l.name}
                        </button>
                    ))}
                </div>
            </div>

            {error && <p role="alert" className="mb-6 text-red-400">{error}</p>}

            {result && (
                <>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
                        {[[result.handle ? "Rating" : "Level", result.rating ?? "Unrated"], ["Solved", result.solved], ["Day streak", result.streak], ["Weakest topic", result.weak ?? "Not enough data"]].map(([label, value]) => (
                            <div key={label} className="p-4 rounded-2xl bg-slate-900/40 border border-white/5">
                                <p className="text-xs text-slate-500">{label}</p>
                                <p className="text-lg font-bold">{value}</p>
                            </div>
                        ))}
                    </div>

                    <p className="mb-3 font-bold">{result.done.length} of {result.picks.length} done today</p>
                    <div className="space-y-3">
                        {result.picks.map(p => (
                            <a key={p.key} href={p.url} target="_blank" rel="noopener noreferrer"
                                className={`block p-5 rounded-2xl border transition-all ${result.done.includes(p.key) ? "bg-green-500/10 border-green-500/30" : "bg-slate-900/40 border-white/5 hover:border-indigo-500/40"}`}>
                                <p className="text-xs font-bold uppercase tracking-widest text-indigo-400">{p.label} · {p.rating}{result.done.includes(p.key) && " · Solved ✓"}</p>
                                <p className="text-xl font-bold mt-1">{p.name}</p>
                                <p className="text-sm text-slate-400 mt-1">{p.why}</p>
                                <p className="text-xs text-slate-500 mt-2">{p.tags.join(" · ")}</p>
                            </a>
                        ))}
                    </div>
                    {result.handle ? (
                    <button onClick={() => load(result.handle)} disabled={loading} className="mt-5 px-5 py-3 rounded-2xl border border-white/10 text-sm font-bold hover:bg-white/5 disabled:opacity-50">
                        I solved one, update my progress
                    </button>
                    ) : (
                        <div className="mt-5 space-y-3">
                            <div className="flex flex-wrap gap-3">
                                {result.picks.filter(p => !result.done.includes(p.key)).map(p => (
                                    <button key={p.key} onClick={() => markDone(p.key)} disabled={loading}
                                        className="px-4 py-2 rounded-xl border border-white/10 text-sm font-bold hover:bg-white/5 disabled:opacity-50">
                                        Mark {p.name} done
                                    </button>
                                ))}
                            </div>
                            <p className="text-sm text-slate-400">
                                You can read every problem without an account. To submit a solution,{" "}
                                <a href="https://codeforces.com/register" target="_blank" rel="noopener noreferrer" className="text-indigo-400 underline">create a free Codeforces account</a>, then enter your handle above.
                            </p>
                        </div>
                    )}
                </>
            )}
        </div>
    );
}
