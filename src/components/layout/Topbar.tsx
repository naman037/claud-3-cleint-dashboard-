"use client";

import { Search, SquareCheck, BarChart2, MessageSquare, LogOut } from "lucide-react";
import { signout } from "@/app/(auth)/actions";

export function Topbar() {
    return (
        <header className="flex h-24 w-full items-center justify-between px-8 py-4">
            {/* Left side nav pills */}
            <div className="flex items-center gap-4">
                <button className="flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium bg-[#1c1c1c] text-white border border-white/20 hover:bg-[#252525] transition-colors">
                    <SquareCheck className="h-4 w-4" />
                    Check Box
                </button>
                <button className="flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium bg-[#151515] text-zinc-400 hover:text-white hover:bg-[#1c1c1c] transition-colors">
                    <BarChart2 className="h-4 w-4" />
                    Monitoring
                </button>
                <button className="flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium bg-[#151515] text-zinc-400 hover:text-white hover:bg-[#1c1c1c] transition-colors">
                    <MessageSquare className="h-4 w-4" />
                    Support
                </button>

                {/* Search */}
                <button className="ml-2 flex h-10 w-10 items-center justify-center rounded-full bg-[#151515] text-zinc-400 hover:text-white hover:bg-[#1c1c1c] transition-colors">
                    <Search className="h-4 w-4" />
                </button>
            </div>

            {/* Right User Profile */}
            <div className="flex items-center gap-4">
                <div className="flex flex-col items-end">
                    <span className="text-sm font-semibold text-white">Bogdan Nikitin</span>
                    <span className="text-xs text-zinc-500">@Nixtio</span>
                </div>
                <div className="relative">
                    {/* Avatar Placeholder */}
                    <div className="h-10 w-10 rounded-full bg-zinc-800 overflow-hidden border border-zinc-700 flex items-center justify-center">
                        {/* Using an img if we had one, but fallback to initials or a generic shape */}
                        <span className="text-zinc-500 font-medium text-sm">BN</span>
                    </div>
                    {/* Notification Badge */}
                    <div className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#ff4d4f] text-[9px] font-bold text-white border-2 border-background">
                        2
                    </div>
                </div>

                <form action={signout}>
                    <button type="submit" className="flex h-10 w-10 items-center justify-center rounded-full bg-[#ff4d4f]/10 text-[#ff4d4f] hover:bg-[#ff4d4f]/20 transition-colors ml-2" title="Sign out">
                        <LogOut className="h-4 w-4" />
                    </button>
                </form>
            </div>
        </header>
    );
}
