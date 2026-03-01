"use client";

import { Bell, CheckSquare } from "lucide-react";
import { cn } from "@/lib/utils";

const MOCK_NOTIFICATIONS = [
    { id: 1, title: "Revision Requested", message: "Client requested changes for 'Q3 Marketing Blog Post'", time: "2 hours ago", read: false, type: "urgent" },
    { id: 2, title: "Order Completed", message: "Your order 'SaaS Whitepaper' has been delivered.", time: "1 day ago", read: true, type: "success" },
    { id: 3, title: "New Message", message: "Emma W. left a comment on your recent order.", time: "1 day ago", read: true, type: "info" },
    { id: 4, title: "Invoice Paid", message: "Payment for Invoice #INV-204 was successful.", time: "3 days ago", read: true, type: "success" },
];

export default function NotificationsPage() {
    return (
        <div className="w-full max-w-[800px] mx-auto flex flex-col h-full mt-4">
            <div className="flex items-center justify-between mb-8">
                <h1 className="text-3xl font-black uppercase tracking-tight text-white focus:outline-none">
                    Notifications
                </h1>
                <button className="flex h-10 items-center gap-2 rounded-full px-5 text-sm font-bold bg-[#151515] border border-border text-zinc-400 hover:text-white hover:bg-[#1c1c1c] transition-colors">
                    <CheckSquare className="h-4 w-4" />
                    Mark All as Read
                </button>
            </div>

            <div className="bg-card rounded-[32px] p-6 border border-white/5 shadow-2xl flex-1">
                <div className="space-y-4">
                    {MOCK_NOTIFICATIONS.map((notif) => (
                        <div
                            key={notif.id}
                            className={cn(
                                "group relative overflow-hidden rounded-2xl p-6 transition-all border",
                                notif.read
                                    ? "bg-[#151515] border-transparent hover:bg-white/[0.02]"
                                    : "bg-[#1c1c1c] border-white/10 shadow-lg"
                            )}
                        >
                            {/* Active Indicator Strip */}
                            {!notif.read && (
                                <div className={cn(
                                    "absolute left-0 top-0 bottom-0 w-1",
                                    notif.type === 'urgent' ? "bg-[#f68b1e]" : "bg-[#b3f02d]"
                                )} />
                            )}

                            <div className="flex items-start gap-4">
                                <div className={cn(
                                    "flex h-10 w-10 shrink-0 items-center justify-center rounded-full mt-1",
                                    notif.type === 'urgent' ? "bg-[#f68b1e]/10 text-[#f68b1e]" :
                                        notif.type === 'success' ? "bg-[#b3f02d]/10 text-[#b3f02d]" :
                                            "bg-zinc-800 text-zinc-400"
                                )}>
                                    <Bell className="h-4 w-4" />
                                </div>

                                <div className="flex-1 space-y-1">
                                    <div className="flex items-center justify-between">
                                        <p className={cn(
                                            "text-sm font-bold uppercase tracking-wider",
                                            notif.read ? "text-zinc-400" : "text-white"
                                        )}>
                                            {notif.title}
                                        </p>
                                        <p className="text-xs font-medium text-zinc-500">{notif.time}</p>
                                    </div>
                                    <p className={cn("text-sm", notif.read ? "text-zinc-500" : "text-zinc-300")}>
                                        {notif.message}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
