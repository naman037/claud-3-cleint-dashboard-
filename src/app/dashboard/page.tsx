"use client";

import { useState, useEffect } from "react";
import { ChevronDown, MoreHorizontal, Settings2, TrendingUp, TrendingDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { createClient } from "@/lib/supabase/client";

export default function DashboardOverview() {
    const [timelineView, setTimelineView] = useState("Customer");
    const [orders, setOrders] = useState<any[]>([]);

    useEffect(() => {
        async function fetchOrders() {
            const supabase = createClient();
            const { data } = await supabase.from('orders').select('*').order('created_at', { ascending: false });
            if (data) setOrders(data);
        }
        fetchOrders();
    }, []);

    // Pad chart data to always have 8 columns visually
    const chartData = orders.slice(0, 8).map(o => o.progress || 10);
    while (chartData.length < 8) chartData.push(0);

    return (
        <div className="w-full h-full max-w-[1400px] mx-auto">
            {/* Header Area */}
            <div className="flex items-center justify-between mb-8">
                <h1 className="text-4xl font-black uppercase tracking-tight text-white font-sans">
                    Check Box
                </h1>

                <div className="flex items-center gap-3">
                    <DropdownButton label="Date: Now" />
                    <DropdownButton label="Product: All" />
                    <DropdownButton label="Profile: Bogdan" />
                    <button className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1c1c1c] text-white hover:bg-[#252525] border border-white/10">
                        <Settings2 className="h-4 w-4" />
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

                {/* Left Column (Takes up 2/3 width) */}
                <div className="xl:col-span-2 flex flex-col gap-6">

                    {/* Top Row: 2 Small Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                        {/* Customer Card */}
                        <Card>
                            <CardHeader title="CUSTOMER" />
                            <div className="flex gap-8 mt-4">
                                <StatItem value="2.4%" label="Web Surfing" isUp />
                                <StatItem value="1.1%" label="Radio Station" isUp={false} />
                            </div>
                            <div className="mt-8 h-16 w-full flex items-end">
                                {/* Mock Sparkline Image / SVG */}
                                <svg className="w-full h-full" viewBox="0 0 200 50" preserveAspectRatio="none">
                                    <path d="M0 40 L40 30 L80 45 L120 20 L160 35 L200 15" fill="none" stroke="#f68b1e" strokeWidth="2" />
                                    <path d="M0 45 L50 35 L100 50 L150 25 L200 20" fill="none" stroke="#b3f02d" strokeWidth="2" opacity="0.6" />
                                </svg>
                            </div>
                        </Card>

                        {/* Product Card 1 */}
                        <Card>
                            <CardHeader title="PRODUCT" />
                            <div className="flex gap-8 mt-4">
                                <StatItem value="2.8%" label="Partners" isUp />
                                <StatItem value={`${orders.length}`} label="Active Orders" isUp />
                            </div>
                            <div className="mt-8 h-16 w-full flex flex-col justify-end gap-1">
                                {/* Dots visualization mock */}
                                <div className="flex justify-between items-end w-full h-full">
                                    {[...Array(20)].map((_, i) => (
                                        <div key={i} className="flex flex-col gap-1 justify-end items-center h-full">
                                            {Math.random() > 0.5 && <div className="w-1.5 h-1.5 rounded-full bg-white opacity-20"></div>}
                                            {Math.random() > 0.3 && <div className="w-1.5 h-1.5 rounded-full bg-white opacity-60"></div>}
                                            <div className={cn("w-1.5 h-1.5 rounded-full", Math.random() > 0.5 ? "bg-[#b3f02d]" : "bg-[#f68b1e]")}></div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </Card>
                    </div>

                    {/* Bottom Row: Large Product Chart */}
                    <Card className="h-[350px] flex flex-col justify-between relative">
                        <CardHeader title="ORDER PROGRESS" />

                        {/* Chart Area Moc */}
                        <div className="flex-1 flex items-end justify-between px-4 pb-12 pt-8">
                            {chartData.map((val, i) => (
                                <div key={i} className="flex flex-col items-center justify-end h-full gap-2 relative group w-8">
                                    <div
                                        className={cn(
                                            "w-4 rounded-full transition-all duration-500",
                                            Number(val) > 70 ? "bg-[#b3f02d]" : "bg-[#f68b1e]",
                                            Number(val) === 0 ? "h-1 bg-zinc-800" : ""
                                        )}
                                        style={{ height: Number(val) > 0 ? `${Number(val)}%` : '4px' }}
                                    ></div>
                                    <div className="absolute top-1/2 -translate-y-1/2 bg-white text-black text-[10px] font-bold w-6 h-6 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity z-10">
                                        {val}
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Legend */}
                        <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between text-xs text-zinc-400 font-medium">
                            <div className="flex items-center gap-6">
                                <div className="flex items-center gap-2">
                                    <span className="w-2 h-2 rounded-full border-2 border-white"></span>
                                    Resources
                                </div>
                                <div className="flex items-center gap-2">
                                    <span className="w-2 h-2 rounded-full bg-[#b3f02d]"></span>
                                    Valid
                                </div>
                                <div className="flex items-center gap-2">
                                    <span className="w-2 h-2 rounded-full bg-[#f68b1e]"></span>
                                    Invalid
                                </div>
                            </div>
                            <div>Total: {orders.length}</div>
                        </div>
                    </Card>
                </div>

                {/* Right Column: Projects Timeline */}
                <div className="xl:col-span-1">
                    <Card className="h-full min-h-[500px] flex flex-col relative overflow-hidden">
                        <CardHeader title="PROJECTS TIMELINE" />

                        {timelineView !== "New Option" ? (
                            <div className="flex-1 mt-6 relative pl-12 pr-4">
                                {/* Y Axis labels */}
                                <div className="absolute left-0 top-0 bottom-8 w-10 flex flex-col justify-between text-[10px] text-zinc-500 font-medium">
                                    <span>30.09</span>
                                    <span>29.09</span>
                                    <span>28.09</span>
                                    <span>27.09</span>
                                    <span>26.09</span>
                                    <span>25.09</span>
                                    <span>24.09</span>
                                </div>

                                {/* Grid lines vertical */}
                                <div className="absolute left-12 right-0 top-0 bottom-8 flex justify-between px-2">
                                    {[0, 5, 10, 15, 20, 25, 30].map(val => (
                                        <div key={val} className="w-px bg-white/5 h-full relative"></div>
                                    ))}
                                </div>

                                {/* Chart Bars */}
                                <div className="relative h-[85%] flex flex-col justify-between py-2 z-10 w-full">

                                    {/* Bar 1 */}
                                    <div className="w-[60%] ml-[10%] bg-[#b3f02d] h-8 rounded-full flex items-center justify-between overflow-hidden shadow-lg relative group">
                                        <div className="w-6 h-6 rounded-full bg-white ml-1 flex items-center justify-center">
                                            <span className="w-3 h-3 text-blue-500 🌀">S</span>
                                        </div>
                                        <span className="mr-4 text-xs font-bold text-black opacity-0 group-hover:opacity-100 transition-opacity">16</span>
                                    </div>

                                    {/* Bar 2 */}
                                    <div className="w-[40%] ml-[50%] bg-[#f68b1e] h-8 rounded-full flex items-center justify-between overflow-hidden shadow-lg relative group">
                                        <div className="w-6 h-6 rounded-full bg-black ml-1 flex items-center justify-center">
                                            <span className="text-[10px] text-white">X</span>
                                        </div>
                                        <span className="mr-4 text-xs font-bold text-black opacity-0 group-hover:opacity-100 transition-opacity">29</span>
                                    </div>

                                    {/* Bar 3 */}
                                    <div className="w-[50%] ml-[15%] bg-white h-8 rounded-full flex items-center shadow-lg px-1 relative group">
                                        <div className="flex -space-x-2">
                                            <div className="w-6 h-6 rounded-full bg-zinc-800 border-2 border-white flex items-center justify-center text-[8px]">U1</div>
                                            <div className="w-6 h-6 rounded-full bg-zinc-700 border-2 border-white flex items-center justify-center text-[8px]">U2</div>
                                            <div className="w-6 h-6 rounded-full bg-zinc-600 border-2 border-white flex items-center justify-center text-[8px]">U3</div>
                                        </div>
                                        <span className="ml-auto mr-4 text-xs font-bold text-black opacity-0 group-hover:opacity-100 transition-opacity">15</span>
                                    </div>

                                    {/* Bar 4 */}
                                    <div className="w-[30%] ml-[25%] bg-[#b3f02d] h-8 rounded-full flex items-center px-1 shadow-lg relative group">
                                        <div className="w-6 h-6 rounded-full bg-[#ff4d4f] flex items-center justify-center">
                                            <span className="text-[10px] pb-1">🏀</span>
                                        </div>
                                        <span className="ml-auto mr-4 text-xs font-bold text-black opacity-0 group-hover:opacity-100 transition-opacity">21</span>
                                    </div>

                                    {/* Bar 5 */}
                                    <div className="w-[20%] ml-[5%] bg-white h-8 rounded-full flex items-center px-1 shadow-lg relative group">
                                        <div className="w-6 h-6 rounded-full bg-[#5865F2] flex items-center justify-center">
                                            <span className="text-[10px] text-white">D</span>
                                        </div>
                                        <span className="ml-auto mr-4 text-xs font-bold text-black opacity-0 group-hover:opacity-100 transition-opacity">10</span>
                                    </div>

                                    {/* Bar 6 */}
                                    <div className="w-[70%] ml-[20%] bg-[#b3f02d] h-8 rounded-full flex items-center px-1 shadow-lg relative group mb-2">
                                        <div className="flex -space-x-2">
                                            <div className="w-6 h-6 rounded-full bg-zinc-800 border-2 border-white flex items-center justify-center text-[8px]">P1</div>
                                            <div className="w-6 h-6 rounded-full bg-zinc-700 border-2 border-white flex items-center justify-center text-[8px]">P2</div>
                                        </div>
                                        <span className="ml-auto mr-4 text-xs font-bold text-black opacity-0 group-hover:opacity-100 transition-opacity">19</span>
                                    </div>
                                </div>

                                {/* X Axis labels */}
                                <div className="absolute bottom-0 left-12 right-0 flex justify-between px-2 text-[10px] text-zinc-500 font-medium">
                                    <span>0</span>
                                    <span>5</span>
                                    <span>10</span>
                                    <span>15</span>
                                    <span>20</span>
                                    <span>25</span>
                                    <span>30</span>
                                </div>
                            </div>
                        ) : (
                            <div className="flex-1 mt-6 relative overflow-auto pb-16">
                                <table className="w-full text-left border-collapse text-xs">
                                    <thead>
                                        <tr className="text-zinc-500 border-b border-border">
                                            <th className="pb-3 pl-4 font-bold uppercase tracking-wider">Project Name</th>
                                            <th className="pb-3 font-bold uppercase tracking-wider">Status</th>
                                            <th className="pb-3 text-right pr-4 font-bold uppercase tracking-wider">Progress</th>
                                        </tr>
                                    </thead>
                                    <tbody className="text-zinc-300 text-sm">
                                        {orders.slice(0, 6).map((order) => (
                                            <tr key={order.id} className="border-b border-white/5 hover:bg-white/[0.02]">
                                                <td className="py-4 pl-4 font-medium text-white max-w-[120px] truncate">{order.title}</td>
                                                <td className="py-4">
                                                    <span className={cn(
                                                        "inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold uppercase",
                                                        order.status === 'Complete' && "bg-[#b3f02d]/10 text-[#b3f02d]",
                                                        order.status === 'In Progress' && "bg-[#f68b1e]/10 text-[#f68b1e]",
                                                        order.status === 'Review' && "bg-[#a855f7]/10 text-[#a855f7]",
                                                        order.status === 'Pending' && "bg-zinc-800 text-zinc-400"
                                                    )}>
                                                        {order.status}
                                                    </span>
                                                </td>
                                                <td className="py-4 text-right pr-4">{order.progress || 0}%</td>
                                            </tr>
                                        ))}
                                        {orders.length === 0 && (
                                            <tr>
                                                <td colSpan={3} className="py-8 text-center text-zinc-500">No projects found.</td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        )}

                        {/* Bottom Legend / Tab Selectors */}
                        <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between text-xs text-zinc-400 font-medium border-t border-white/5 pt-4">
                            <div className="flex gap-4">
                                <button
                                    onClick={() => setTimelineView("Customer")}
                                    className={cn("flex items-center gap-2 transition-colors", timelineView === "Customer" ? "text-white" : "hover:text-zinc-300")}
                                >
                                    <span className="w-2 h-2 rounded-full border-2 border-[#b3f02d]"></span>
                                    Customer
                                </button>
                                <button
                                    onClick={() => setTimelineView("Product")}
                                    className={cn("flex items-center gap-2 transition-colors", timelineView === "Product" ? "text-white" : "hover:text-zinc-300")}
                                >
                                    <span className="w-2 h-2 rounded-full bg-[#f68b1e]"></span>
                                    Product
                                </button>
                                <button
                                    onClick={() => setTimelineView("Web")}
                                    className={cn("flex items-center gap-2 transition-colors", timelineView === "Web" ? "text-white" : "hover:text-zinc-300")}
                                >
                                    <span className="w-2 h-2 rounded-full border-2 border-white"></span>
                                    Web
                                </button>
                                <button
                                    onClick={() => setTimelineView("New Option")}
                                    className={cn("flex items-center gap-2 transition-colors px-2 py-1 -my-1 rounded", timelineView === "New Option" ? "text-white bg-white/10 font-bold" : "hover:text-white hover:bg-white/5")}
                                >
                                    New Option
                                </button>
                            </div>

                            {timelineView !== "New Option" && (
                                <div>Total: 284</div>
                            )}
                        </div>

                    </Card>
                </div>
            </div>
        </div>
    );
}

// Subcomponents helper
function DropdownButton({ label }: { label: string }) {
    return (
        <button className="flex h-10 items-center gap-2 rounded-full bg-[#1c1c1c] px-4 text-sm font-medium text-zinc-300 hover:bg-[#252525] border border-white/10 transition-colors">
            {label}
            <ChevronDown className="h-4 w-4 opacity-50" />
        </button>
    );
}

function Card({ children, className }: { children: React.ReactNode, className?: string }) {
    return (
        <div className={cn("bg-card rounded-[32px] p-6 border border-white/5 shadow-2xl overflow-hidden", className)}>
            {children}
        </div>
    );
}

function CardHeader({ title }: { title: string }) {
    return (
        <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
                {title}
            </h3>
            <button className="text-zinc-500 hover:text-white transition-colors">
                <MoreHorizontal className="h-4 w-4" />
            </button>
        </div>
    );
}

function StatItem({ value, label, isUp }: { value: string, label: string, isUp: boolean }) {
    return (
        <div className="flex flex-col gap-1">
            <div className="flex items-center gap-1.5">
                {isUp ? (
                    <TrendingUp className="h-4 w-4 text-[#b3f02d]" />
                ) : (
                    <TrendingDown className="h-4 w-4 text-[#ff4d4f]" />
                )}
            </div>
            <div>
                <div className="text-3xl font-bold tracking-tight text-white mb-0.5">{value}</div>
                <div className="text-[10px] uppercase font-bold text-zinc-500 tracking-wider hidden sm:block">
                    {label}
                </div>
            </div>
        </div>
    );
}
