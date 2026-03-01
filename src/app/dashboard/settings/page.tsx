"use client";

import { User, Bell, Shield, CreditCard } from "lucide-react";

export default function SettingsPage() {
    return (
        <div className="w-full max-w-[1000px] mx-auto flex gap-12 h-full pb-12 items-start mt-4">

            {/* Settings Navigation Sidebar */}
            <div className="w-[200px] shrink-0 flex flex-col gap-2">
                <h1 className="text-2xl font-black uppercase tracking-tight text-white mb-6">
                    Settings
                </h1>

                <SettingsNavItem icon={User} label="Profile" isActive />
                <SettingsNavItem icon={Bell} label="Notifications" />
                <SettingsNavItem icon={Shield} label="Security" />
                <SettingsNavItem icon={CreditCard} label="Billing" />
            </div>

            {/* Settings Content Area */}
            <div className="flex-1 bg-card rounded-[32px] p-8 md:p-10 border border-white/5 shadow-2xl">
                <div className="mb-8 flex items-center gap-6 pb-8 border-b border-border">
                    <div className="h-20 w-20 rounded-full bg-zinc-800 border-2 border-[#b3f02d] flex items-center justify-center text-2xl font-black">
                        BN
                    </div>
                    <div>
                        <h2 className="text-xl font-bold text-white uppercase tracking-tight">Bogdan Nikitin</h2>
                        <p className="text-sm text-zinc-500">@Nixtio</p>
                        <button className="mt-2 text-xs font-bold text-[#b3f02d] hover:text-white uppercase tracking-wider transition-colors">
                            Change Avatar
                        </button>
                    </div>
                </div>

                <form className="space-y-6" onSubmit={e => e.preventDefault()}>
                    <div className="grid grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Full Name</label>
                            <input type="text" defaultValue="Bogdan Nikitin" className="w-full h-12 rounded-xl bg-[#151515] border border-border px-4 text-white focus:outline-none focus:border-[#f68b1e]" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Email Address</label>
                            <input type="email" defaultValue="bogdan@example.com" className="w-full h-12 rounded-xl bg-[#151515] border border-border px-4 text-white focus:outline-none focus:border-[#f68b1e]" />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Company Name</label>
                        <input type="text" defaultValue="INI Design" className="w-full h-12 rounded-xl bg-[#151515] border border-border px-4 text-white focus:outline-none focus:border-[#f68b1e]" />
                    </div>

                    <div className="space-y-2">
                        <label className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Bio / Notes</label>
                        <textarea rows={4} className="w-full rounded-xl bg-[#151515] border border-border p-4 text-white focus:outline-none focus:border-[#f68b1e] resize-none" defaultValue="Tech startup focusing on modern design tools." />
                    </div>

                    <div className="pt-6 border-t border-border flex justify-end">
                        <button type="button" className="h-12 px-8 flex items-center gap-2 rounded-full bg-[#1c1c1c] text-white font-bold hover:bg-[#252525] border border-white/10 transition-colors">
                            Save Changes
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

function SettingsNavItem({ icon: Icon, label, isActive = false }: { icon: any, label: string, isActive?: boolean }) {
    return (
        <button className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold tracking-wide transition-all ${isActive
                ? "bg-[#1c1c1c] text-white shadow-md border border-white/10"
                : "text-zinc-500 hover:text-white hover:bg-white/5"
            }`}>
            <Icon className={`h-4 w-4 ${isActive ? "text-[#b3f02d]" : ""}`} />
            {label}
        </button>
    );
}
