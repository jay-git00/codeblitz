import { ChevronLeft, ExternalLink } from "lucide-react";
import { notFound } from "next/navigation";
import Link from "next/link";

export default async function LadderDetailPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    if (id !== "beginner") notFound();

    const problems = [
        { id: "cf-4a", title: "Watermelon", platform: "Codeforces", rating: 800 },
        { id: "cf-71a", title: "Way Too Long Words", platform: "Codeforces", rating: 800 },
        { id: "cf-231a", title: "Team", platform: "Codeforces", rating: 800 },
        { id: "cf-158a", title: "Next Round", platform: "Codeforces", rating: 800 },
        { id: "cf-282a", title: "Bit++", platform: "Codeforces", rating: 800 },
        { id: "cf-50a", title: "Domino piling", platform: "Codeforces", rating: 800 },
    ];

    return (
        <div className="pt-24 pb-12 px-4 md:px-8 max-w-5xl mx-auto">
            <Link href="/ladder" className="flex items-center gap-2 text-slate-500 hover:text-white transition-colors mb-8 group">
                <ChevronLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                Back to Ladders
            </Link>

            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
                <div>
                    <h1 className="text-4xl font-bold font-outfit mb-2 capitalize">{id.replace("-", " ")} Ladder</h1>
                    <p className="text-slate-400">Complete these core problems to master the level.</p>
                </div>
            </div>

            <div className="grid gap-3">
                {problems.map((pb, idx) => (
                    <div
                        key={pb.id}
                        className="flex items-center justify-between p-5 rounded-2xl border transition-all bg-slate-900/40 border-white/5 hover:border-white/10"
                    >
                        <div className="flex items-center gap-4">
                            <span className="text-xs font-mono text-slate-600 w-4">#{idx + 1}</span>
                            <div>
                                <h4 className="font-bold group-hover:text-indigo-400 transition-colors">{pb.title}</h4>
                                <div className="flex gap-3 mt-1">
                                    <span className="text-[10px] text-slate-500 uppercase font-bold tracking-tighter">{pb.platform}</span>
                                    <span className="text-[10px] text-slate-400 font-mono">Rating: {pb.rating}</span>
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center gap-4">
                            <a
                                href={`https://codeforces.com/problemset/problem/${pb.id.replace('cf-', '').replace(/(\d+)([a-z])/i, '$1/$2')}`}
                                target="_blank"
                                rel="noreferrer"
                                className="p-2 rounded-lg bg-white/5 text-slate-500 hover:text-white transition-colors"
                            >
                                <ExternalLink className="w-4 h-4" />
                            </a>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
