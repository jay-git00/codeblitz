import Link from "next/link";

export const metadata = { title: "CodeBlitz | Why it exists" };

const compare = [
    ["Codeforces", "Huge problem set and rated contests", "Choosing from thousands of problems is on you"],
    ["LeetCode", "Interview-style practice and a daily question", "Built around its own problems, not your Codeforces history"],
    ["CodeChef", "Contests and learning paths", "A separate place with its own progress"],
    ["CodeBlitz", "Three problems picked from your Codeforces history", "A focused layer on top, not another judge"],
];

const principles = [
    ["Decide less, solve more", "Three choices, not three thousand. Opening the app should lead straight to a problem."],
    ["Right level, every day", "A warm-up to start, a focus problem on your weakest topic, and a stretch to grow."],
    ["Value before sign-up", "Type your handle and get your plan. No account, no setup."],
    ["Progress you can trust", "Solved marks, streak and rating come from your real Codeforces record."],
];

const roadmap = [
    ["Now", "Today's 3: a daily plan from your own history"],
    ["Next", "A weekly view of which topics are improving"],
    ["Later", "Study groups that share a daily set, and contest reminders"],
];

const metrics = [
    ["North star", "Students who solve at least one recommended problem each week"],
    ["First-visit win", "New visitors who open a recommended problem"],
    ["Habit", "Students who come back the following week"],
];

function Section({ title, children }: { title: string; children: React.ReactNode }) {
    return (
        <section className="mb-14">
            <h2 className="text-2xl font-bold font-outfit mb-4">{title}</h2>
            {children}
        </section>
    );
}

function Cards({ rows }: { rows: string[][] }) {
    return (
        <div className="grid sm:grid-cols-2 gap-3">
            {rows.map(([head, body]) => (
                <div key={head} className="p-5 rounded-2xl bg-slate-900/40 border border-white/5">
                    <p className="font-bold">{head}</p>
                    <p className="text-sm text-slate-400 mt-1">{body}</p>
                </div>
            ))}
        </div>
    );
}

export default function ProductPage() {
    return (
        <div className="pt-28 pb-20 px-4 max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-black font-outfit tracking-tight mb-4">Know what to solve next.</h1>
            <p className="text-xl text-slate-300 mb-6 max-w-2xl">CodeBlitz turns your Codeforces history into a three-problem plan for today.</p>
            <Link href="/today" className="inline-block mb-16 px-6 py-3 rounded-2xl bg-indigo-600 font-bold hover:bg-indigo-500">Get your 3 problems</Link>

            <Section title="The student we build for">
                <p className="text-slate-300 leading-relaxed">You practise between classes, often with placements in mind. You have an hour, not an evening. The hard part is not finding problems. It is knowing which one is worth that hour.</p>
            </Section>

            <Section title="Where CodeBlitz fits">
                <div className="rounded-2xl border border-white/5 overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-white/5"><tr><th className="p-4">Platform</th><th className="p-4">Great at</th><th className="p-4">What it means for you</th></tr></thead>
                        <tbody className="divide-y divide-white/5">
                            {compare.map(([name, good, gap]) => (
                                <tr key={name} className={name === "CodeBlitz" ? "bg-indigo-500/10" : ""}>
                                    <td className="p-4 font-bold">{name}</td><td className="p-4 text-slate-300">{good}</td><td className="p-4 text-slate-400">{gap}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </Section>

            <Section title="Product principles"><Cards rows={principles} /></Section>
            <Section title="Strategy"><Cards rows={roadmap} /></Section>
            <Section title="What success looks like"><Cards rows={metrics} /></Section>
        </div>
    );
}
