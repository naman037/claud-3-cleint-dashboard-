"use client";

import { useState, useEffect } from "react";
import { Search, Plus, Filter, MoreVertical } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { createClient } from "@/lib/supabase/client";

export default function OrdersPage() {
    const [activeTab, setActiveTab] = useState("All");
    const [orders, setOrders] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    const supabase = createClient();

    useEffect(() => {
        async function fetchOrders() {
            const { data, error } = await supabase
                .from('orders')
                .select('*')
                .order('created_at', { ascending: false });

            if (!error && data) {
                setOrders(data);
            }
            setLoading(false);
        }
        fetchOrders();
    }, []);

    const filteredOrders = orders.filter(o => {
        if (activeTab === "All") return true;
        return o.status === activeTab;
    });

    return (
        <div className="w-full max-w-[1400px] mx-auto flex flex-col h-full">
            <div className="flex items-center justify-between mb-8">
                <h1 className="text-3xl font-black uppercase tracking-tight text-white focus:outline-none">
                    Orders
                </h1>
                <Link
                    href="/dashboard/orders/new"
                    className="flex h-10 items-center gap-2 rounded-full bg-[#a855f7] text-white px-5 text-sm font-bold hover:bg-[#9333ea] transition-colors shadow-[0_0_15px_rgba(168,85,247,0.3)]"
                >
                    <Plus className="h-4 w-4" />
                    New Order
                </Link>
            </div>

            <div className="bg-card rounded-[32px] p-8 border border-white/5 shadow-2xl flex-1 flex flex-col">
                {/* Toolbar */}
                <div className="flex flex-col md:flex-row items-start md:items-center justify-between border-b border-border pb-6 mb-6 gap-4">
                    <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0">
                        {["All", "Pending", "In Progress", "Review", "Complete"].map(tab => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={cn(
                                    "px-4 py-2 rounded-full text-sm font-medium transition-colors whitespace-nowrap",
                                    activeTab === tab
                                        ? "bg-[#1c1c1c] text-white border border-white/10"
                                        : "text-zinc-500 hover:text-white hover:bg-white/5"
                                )}
                            >
                                {tab}
                            </button>
                        ))}
                    </div>

                    <div className="flex items-center gap-3 w-full md:w-auto">
                        <div className="relative w-full md:w-auto">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-500" />
                            <input
                                type="text"
                                placeholder="Search orders..."
                                className="h-10 w-full md:w-64 rounded-full bg-[#151515] border border-border pl-10 pr-4 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-[#a855f7] focus:ring-1 focus:ring-[#a855f7] transition-all"
                            />
                        </div>
                        <button className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#151515] border border-border text-zinc-400 hover:text-white transition-colors">
                            <Filter className="h-4 w-4" />
                        </button>
                    </div>
                </div>

                {/* Table */}
                <div className="flex-1 overflow-auto">
                    <table className="w-full text-left border-collapse min-w-[800px]">
                        <thead>
                            <tr className="text-xs font-bold text-zinc-500 uppercase tracking-wider border-b border-border">
                                <th className="pb-4 pl-4 font-medium">Order ID</th>
                                <th className="pb-4 font-medium">Title</th>
                                <th className="pb-4 font-medium">Type</th>
                                <th className="pb-4 font-medium">Status</th>
                                <th className="pb-4 font-medium">Created At</th>
                                <th className="pb-4 text-right pr-4"></th>
                            </tr>
                        </thead>
                        <tbody className="text-sm">
                            {loading && (
                                <tr>
                                    <td colSpan={6} className="text-center py-8 text-zinc-500">Loading orders...</td>
                                </tr>
                            )}
                            {!loading && filteredOrders.length === 0 && (
                                <tr>
                                    <td colSpan={6} className="text-center py-8 text-zinc-500">No orders found.</td>
                                </tr>
                            )}
                            {!loading && filteredOrders.map((order) => (
                                <tr key={order.id} className="border-b border-border/50 hover:bg-white/[0.02] transition-colors group cursor-pointer">
                                    <td className="py-4 pl-4 font-mono text-zinc-400">{order.id}</td>
                                    <td className="py-4 font-medium text-white">{order.title}</td>
                                    <td className="py-4 text-zinc-400">{order.content_type}</td>
                                    <td className="py-4">
                                        <span className={cn(
                                            "inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider",
                                            order.status === 'Complete' && "bg-[#b3f02d]/10 text-[#b3f02d]",
                                            order.status === 'In Progress' && "bg-[#f68b1e]/10 text-[#f68b1e]",
                                            order.status === 'Review' && "bg-[#a855f7]/10 text-[#a855f7]",
                                            order.status === 'Pending' && "bg-zinc-800 text-zinc-400",
                                        )}>
                                            {order.status}
                                        </span>
                                    </td>
                                    <td className="py-4 text-zinc-400">
                                        {new Date(order.created_at).toLocaleDateString()}
                                    </td>
                                    <td className="py-4 text-right pr-4">
                                        <button className="text-zinc-500 hover:text-white opacity-0 group-hover:opacity-100 transition-opacity">
                                            <MoreVertical className="h-5 w-5" />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
