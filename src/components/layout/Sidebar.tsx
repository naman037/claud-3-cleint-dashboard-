"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Heart, Calendar, Diamond, Settings, Plus } from "lucide-react";

const NAV_ITEMS = [
    { icon: Heart, href: "/dashboard", label: "Overview" },
    { icon: Calendar, href: "/dashboard/orders", label: "Orders" },
    { icon: Diamond, href: "/dashboard/notifications", label: "Notifications" },
    { icon: Settings, href: "/dashboard/settings", label: "Settings" },
];

export function Sidebar() {
    const pathname = usePathname();

    return (
        <aside className="w-[80px] shrink-0 bg-sidebar border-r border-border flex flex-col items-center py-6 hidden md:flex h-screen sticky top-0">
            {/* Logo */}
            <Link href="/dashboard" className="mb-12 flex h-12 w-12 items-center justify-center rounded-full bg-white text-black font-bold text-xl tracking-tighter shadow-[0_0_15px_rgba(255,255,255,0.2)]">
                INI
            </Link>

            {/* Nav Icons */}
            <nav className="flex flex-col gap-6 flex-1 w-full items-center">
                {NAV_ITEMS.map((item) => {
                    const isActive = pathname === item.href;
                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={cn(
                                "group relative flex h-12 w-12 items-center justify-center rounded-full transition-all duration-300",
                                isActive
                                    ? "bg-[#1c1c1c] text-white shadow-sm"
                                    : "text-zinc-500 hover:text-white hover:bg-[#1a1a1a]"
                            )}
                        >
                            <item.icon className="h-5 w-5" />
                            <span className="sr-only">{item.label}</span>

                            {/* Tooltip */}
                            <div className="absolute left-14 hidden group-hover:block rounded-md bg-zinc-800 px-2 py-1 text-xs font-medium text-white shadow-lg whitespace-nowrap z-50">
                                {item.label}
                            </div>
                        </Link>
                    );
                })}
            </nav>

            {/* Add New Button */}
            <div className="mt-auto">
                <Link href="/dashboard/orders/new">
                    <button className="flex h-12 w-12 items-center justify-center rounded-full bg-[#1c1c1c] text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors border border-zinc-800 hover:border-zinc-700">
                        <Plus className="h-5 w-5" />
                    </button>
                </Link>
            </div>
        </aside>
    );
}
