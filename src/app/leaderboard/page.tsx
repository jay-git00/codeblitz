import { Trophy, Medal, ArrowUp, ArrowDown, User } from "lucide-react";

export default function LeaderboardPage() {
    const leaders = [
        { rank: 1, name: "Sample user 1", solved: 4502, streak: 120, rating: 3804, avatar: "1" },
        { rank: 2, name: "Sample user 2", solved: 3982, streak: 85, rating: 3652, avatar: "2" },
        { rank: 3, name: "Sample user 3", solved: 3721, streak: 45, rating: 3591, avatar: "3" },
        { rank: 4, name: "Sample user 4", solved: 3510, streak: 32, rating: 3482, avatar: "4" },
        { rank: 5, name: "Sample user 5", solved: 3421, streak: 14, rating: 3421, avatar: "5" },
    ];

    return (
        <div className="pt-24 pb-12 px-4 md:px-8 max-w-5xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
                <div>
                    <h1 className="text-4xl font-bold font-outfit mb-2">Global Leaderboard</h1>
                    <p className="text-slate-400">Preview with sample data. Live rankings are not built yet.</p>
                </div>
            </div>

            <div className="bg-slate-900/40 border border-white/5 rounded-3xl overflow-hidden backdrop-blur-sm">
                <table className="w-full text-left">
                    <thead>
                        <tr className="bg-white/5 border-b border-white/5">
                            <th className="px-8 py-5 text-xs font-bold uppercase text-slate-500 tracking-wider">Rank</th>
                            <th className="px-8 py-5 text-xs font-bold uppercase text-slate-500 tracking-wider">User</th>
                            <th className="px-8 py-5 text-xs font-bold uppercase text-slate-500 tracking-wider">Solved</th>
                            <th className="px-8 py-5 text-xs font-bold uppercase text-slate-500 tracking-wider">Streak</th>
                            <th className="px-8 py-5 text-xs font-bold uppercase text-slate-500 tracking-wider">Rating</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                        {leaders.map((user) => (
                            <tr key={user.name} className="hover:bg-white/[0.02] transition-colors group">
                                <td className="px-8 py-6">
                                    <div className="flex items-center gap-2">
                                        {user.rank === 1 && <Medal className="w-5 h-5 text-yellow-500" />}
                                        {user.rank === 2 && <Medal className="w-5 h-5 text-slate-300" />}
                                        {user.rank === 3 && <Medal className="w-5 h-5 text-amber-700" />}
                                        <span className={`text-lg font-bold font-outfit ${user.rank <= 3 ? "text-white" : "text-slate-500"}`}>
                                            #{user.rank}
                                        </span>
                                    </div>
                                </td>
                                <td className="px-8 py-6">
                                    <div className="flex items-center gap-3">
                                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold shadow-lg ${user.rank === 1 ? "bg-yellow-500/20 text-yellow-500" : "bg-slate-800 text-slate-400"
                                            }`}>
                                            {user.avatar}
                                        </div>
                                        <span className="font-bold group-hover:text-indigo-400 transition-colors uppercase tracking-tight">{user.name}</span>
                                    </div>
                                </td>
                                <td className="px-8 py-6 font-mono text-slate-300">
                                    {user.solved}
                                </td>
                                <td className="px-8 py-6">
                                    <div className="flex items-center gap-1.5 text-orange-400 font-bold">
                                        <span>{user.streak}d</span>
                                    </div>
                                </td>
                                <td className="px-8 py-6 text-right md:text-left">
                                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 font-mono font-bold">
                                        {user.rating}
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
