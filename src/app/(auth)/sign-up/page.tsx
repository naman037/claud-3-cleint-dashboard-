import Link from 'next/link';
import { signup } from '../actions';

export default async function SignUpPage(props: { searchParams: Promise<{ message?: string }> }) {
    const searchParams = await props.searchParams;

    return (
        <div className="bg-[#151515] p-8 rounded-[32px] border border-white/5 shadow-2xl relative overflow-hidden">
            {/* Ambient Background Glow */}
            <div className="absolute -top-32 -left-32 w-64 h-64 bg-[#a855f7]/20 rounded-full blur-[80px] pointer-events-none"></div>

            <div className="mb-8 text-center relative z-10">
                <h1 className="text-2xl font-black uppercase tracking-tight text-white mb-2">Create Account</h1>
                <p className="text-zinc-400 text-sm">Join to request and manage content orders</p>
            </div>

            <form action={signup} className="flex flex-col gap-5 relative z-10">
                {searchParams?.message && (
                    <div className="p-3 bg-zinc-800 text-[#a855f7] rounded-lg text-sm border border-[#a855f7]/50 font-medium">
                        {searchParams.message}
                    </div>
                )}

                <div className="flex flex-col gap-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-zinc-400" htmlFor="fullName">Full Name</label>
                    <input
                        className="bg-[#1c1c1c] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#a855f7] transition-colors"
                        type="text"
                        name="fullName"
                        id="fullName"
                        required
                        placeholder="John Doe"
                    />
                </div>

                <div className="flex flex-col gap-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-zinc-400" htmlFor="email">Email</label>
                    <input
                        className="bg-[#1c1c1c] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#a855f7] transition-colors"
                        type="email"
                        name="email"
                        id="email"
                        required
                        placeholder="you@company.com"
                    />
                </div>

                <div className="flex flex-col gap-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-zinc-400" htmlFor="password">Password</label>
                    <input
                        className="bg-[#1c1c1c] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#a855f7] transition-colors"
                        type="password"
                        name="password"
                        id="password"
                        required
                        placeholder="••••••••"
                        minLength={6}
                    />
                </div>

                <button
                    type="submit"
                    className="mt-4 bg-[#a855f7] text-white font-black uppercase tracking-wide py-3.5 rounded-xl hover:bg-[#9333ea] transition-all shadow-[0_0_20px_rgba(168,85,247,0.4)]"
                >
                    Sign Up
                </button>
            </form>

            <div className="mt-6 text-center text-sm text-zinc-500 relative z-10">
                Already have an account? <Link href="/sign-in" className="text-white hover:text-[#a855f7] transition-colors font-bold underline underline-offset-4">Sign in</Link>
            </div>
        </div>
    );
}
