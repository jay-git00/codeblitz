import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import Link from "next/link";

export default async function DashboardPage() {
    const session = await getServerSession(authOptions);

    if (!session) {
        redirect("/auth/login");
    }

    const user = session.user as any;

    return (
        <div className="pt-24 pb-12 px-4 md:px-8 max-w-7xl mx-auto">
            <div className="mb-12">
                <h1 className="text-4xl font-bold font-outfit mb-2">Welcome back, {user.name || user.username || "Coder"}!</h1>
                <p className="text-slate-400">Pick up where you want to practise.</p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
                <Link href="/practice" className="p-6 rounded-3xl bg-slate-900/40 border border-white/5 hover:border-indigo-500/30 transition-all">
                    <h2 className="text-xl font-bold font-outfit mb-2">Practice</h2>
                    <p className="text-sm text-slate-400">Browse and filter problems.</p>
                </Link>
                <Link href="/calendar" className="p-6 rounded-3xl bg-slate-900/40 border border-white/5 hover:border-indigo-500/30 transition-all">
                    <h2 className="text-xl font-bold font-outfit mb-2">Calendar</h2>
                    <p className="text-sm text-slate-400">See upcoming contests.</p>
                </Link>
                <Link href="/ladder" className="p-6 rounded-3xl bg-slate-900/40 border border-white/5 hover:border-indigo-500/30 transition-all">
                    <h2 className="text-xl font-bold font-outfit mb-2">Ladders</h2>
                    <p className="text-sm text-slate-400">Work through a set of starter problems.</p>
                </Link>
            </div>

            <p className="mt-8 text-sm text-slate-500">Progress tracking (streaks, solved count, rank) is not built yet.</p>
        </div>
    );
}
