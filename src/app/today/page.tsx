"use client";

import { useEffect, useState } from "react";
import { CfSubmission, Pick, pickThree, solvedKeys, streak, weakTopic } from "@/lib/today";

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

    useEffect(() => {
        const saved = localStorage.getItem("cfHandle");
        if (saved) { setHandle(saved); load(saved); }
    }, []);

    return (
        <div className="pt-28 pb-20 px-4 max-w-3xl mx-auto min-h-screen">
            <h1 className="text-4xl md:text-5xl font-bold font-outfit mb-3">Your 3 problems for today</h1>
            <p className="text-slate-400 mb-8">Enter your Codeforces handle. No sign-up needed.</p>

            <form onSubmit={e => { e.preventDefault(); if (handle.trim()) load(handle); }} className="flex gap-3 mb-8">
                <input value={handle} onChange={e => setHandle(e.target.value)} placeholder="Codeforces handle" aria-label="Codeforces handle"
                    className="flex-1 min-w-0 bg-slate-900/60 border border-white/10 rounded-2xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-indigo-500/40" />
                <button disabled={loading} className="px-6 rounded-2xl bg-indigo-600 font-bold hover:bg-indigo-500 disabled:opacity-50">
                    {loading ? "Loading..." : "Show my 3"}
                </button>
            </form>

            {error && <p role="alert" className="mb-6 text-red-400">{error}</p>}

            {result && (
                <>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
                        {[["Rating", result.rating ?? "Unrated"], ["Solved", result.solved], ["Day streak", result.streak], ["Weakest topic", result.weak ?? "Not enough data"]].map(([label, value]) => (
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
                    <button onClick={() => load(result.handle)} disabled={loading} className="mt-5 px-5 py-3 rounded-2xl border border-white/10 text-sm font-bold hover:bg-white/5 disabled:opacity-50">
                        I solved one, update my progress
                    </button>
                </>
            )}
        </div>
    );
}
