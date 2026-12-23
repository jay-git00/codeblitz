import Link from "next/link";

export const metadata = { title: "CodeBlitz | Product case study" };

const decisions = [
    ["Removed made-up stats", "A new user who spots one fake number stops trusting every real one.", "The home page and dashboard look emptier."],
    ["Removed Google and GitHub sign-in", "A button that fails is worse than no button. Email sign-up already works.", "Sign-up takes a few more seconds."],
    ["Show only the Codeforces problem list", "One source that is real beats several that show a single sample problem.", "No LeetCode or AtCoder coverage for now."],
    ["Open only the beginner ladder", "Marking the rest as coming soon is clearer than repeating the same problems.", "Intermediate users have less to do."],
];

const roadmap = [
    ["Now", "Link a Codeforces handle to show real solved count and streak", "High impact: answers “am I improving?”. Medium effort."],
    ["Next", "Suggest three problems just above the user’s rating, from weak topics", "High impact: answers “what should I solve next?”. Medium effort."],
    ["Later", "Contest reminders, more ladders, friends leaderboard", "Useful only once people return weekly."],
];

const metrics = [
    ["North star", "Weekly users who solve at least one problem they opened from CodeBlitz"],
    ["Activation", "New users who open a problem in their first session"],
    ["Retention", "Users who come back in week 2"],
    ["Guardrail", "Sign-up completion, so new steps do not push people away"],
];

function Section({ title, children }: { title: string; children: React.ReactNode }) {
    return (
        <section className="mb-12">
            <h2 className="text-2xl font-bold font-outfit mb-4">{title}</h2>
            <div className="text-slate-300 leading-relaxed space-y-3">{children}</div>
        </section>
    );
}

function Rows({ rows }: { rows: string[][] }) {
    return (
        <div className="space-y-3">
            {rows.map(([head, ...rest]) => (
                <div key={head} className="p-5 rounded-2xl bg-slate-900/40 border border-white/5">
                    <p className="font-bold text-white">{head}</p>
                    {rest.map((line, i) => (
                        <p key={line} className="text-sm text-slate-400 mt-1">
                            {rest.length === 2 && i === 1 ? `Trade-off: ${line}` : line}
                        </p>
                    ))}
                </div>
            ))}
        </div>
    );
}

export default function ProductPage() {
    return (
        <div className="pt-28 pb-20 px-4 max-w-3xl mx-auto">
            <h1 className="text-4xl font-bold font-outfit mb-3">How I think about CodeBlitz</h1>
            <p className="text-slate-400 mb-12">A short product case study. Ideas marked as hypotheses have not been tested with users yet.</p>

            <Section title="Who it is for">
                <p>A college student who has started competitive programming and practises a few times a week, often before placements.</p>
            </Section>

            <Section title="The problem (hypothesis)">
                <p>Problems and contest dates are easy to find. Deciding what to do today is not. With thousands of problems and no clear next step, beginners pick at random, stall and stop.</p>
            </Section>

            <Section title="Product bet (hypothesis)">
                <p>If CodeBlitz gives a student one clear next problem at the right level, they will practise more often than with a long filterable list.</p>
            </Section>

            <Section title="Decisions and trade-offs">
                <Rows rows={decisions} />
            </Section>

            <Section title="Roadmap">
                <Rows rows={roadmap.map(([when, what, why]) => [`${when}: ${what}`, why])} />
            </Section>

            <Section title="How I would measure it">
                <Rows rows={metrics} />
                <p className="text-sm text-slate-500">These are not tracked yet.</p>
            </Section>

            <Section title="What I would test first">
                <p>Interview five to eight students about how they chose their last three problems. If choosing is not a real pain, change the bet before building recommendations.</p>
            </Section>

            <Link href="/practice" className="inline-block px-6 py-3 rounded-2xl bg-indigo-600 font-bold hover:bg-indigo-500">
                Try the product
            </Link>
        </div>
    );
}
