"use client";

import { ArrowLeft, Upload, Send, Sparkles, Rocket, Share2 } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { createOrder } from "../actions";

export default function NewOrderPage() {
    const [seoTuning, setSeoTuning] = useState(false);
    const [expressDelivery, setExpressDelivery] = useState(false);
    const [socialAssets, setSocialAssets] = useState(false);
    const searchParams = useSearchParams();
    const errorMsg = searchParams.get('error');

    // Using a server action directly on the form action
    return (
        <div className="w-full max-w-[1200px] mx-auto flex flex-col h-full pb-12">
            <div className="flex items-center gap-4 mb-8">
                <Link
                    href="/dashboard/orders"
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-[#151515] border border-border text-zinc-400 hover:text-white hover:bg-[#1c1c1c] transition-all"
                >
                    <ArrowLeft className="h-4 w-4" />
                </Link>
                <h1 className="text-3xl font-black uppercase tracking-tight text-white">
                    New Content Order
                </h1>
            </div>

            {errorMsg && (
                <div className="w-full bg-[#ff4d4f]/10 border border-[#ff4d4f]/50 text-[#ff4d4f] px-6 py-4 rounded-xl mb-8 font-medium shadow-[0_0_15px_rgba(255,77,79,0.15)] flex flex-col gap-1">
                    <span className="font-bold uppercase tracking-widest text-xs">Error</span>
                    {errorMsg}
                </div>
            )}

            <form action={createOrder} className="flex flex-col xl:flex-row gap-8">

                {/* Left Column: Form Info */}
                <div className="flex-1 bg-card rounded-[32px] p-8 md:p-12 border border-white/5 shadow-2xl">
                    <div className="space-y-10">

                        {/* Section 1: Basic Info */}
                        <div className="space-y-6">
                            <h2 className="text-sm font-bold uppercase tracking-wider text-[#a855f7] border-b border-white/10 pb-2">1. The Basics</h2>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-zinc-400 uppercase tracking-widest" htmlFor="contentType">Content Type</label>
                                    <select name="contentType" id="contentType" className="w-full h-12 rounded-xl bg-[#151515] border border-border px-4 text-white focus:outline-none focus:border-[#a855f7] appearance-none transition-colors">
                                        <option value="Blog Post">Blog Post</option>
                                        <option value="Website Copy">Website Copy</option>
                                        <option value="Social Media Posts">Social Media Posts</option>
                                        <option value="Email Newsletter">Email Newsletter</option>
                                        <option value="Whitepaper">Whitepaper</option>
                                    </select>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-zinc-400 uppercase tracking-widest" htmlFor="wordCount">Word Count / Length</label>
                                    <input type="text" name="wordCount" id="wordCount" required placeholder="e.g. 1500 words" className="w-full h-12 rounded-xl bg-[#151515] border border-border px-4 text-white placeholder:text-zinc-600 focus:outline-none focus:border-[#a855f7] transition-colors" />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-bold text-zinc-400 uppercase tracking-widest" htmlFor="title">Title / Topic / Focus</label>
                                <input type="text" name="title" id="title" required placeholder="What is this piece about?" className="w-full h-12 rounded-xl bg-[#151515] border border-border px-4 text-white placeholder:text-zinc-600 focus:outline-none focus:border-[#a855f7] transition-colors" />
                            </div>
                        </div>

                        {/* Section 2: Details */}
                        <div className="space-y-6">
                            <h2 className="text-sm font-bold uppercase tracking-wider text-[#a855f7] border-b border-white/10 pb-2">2. The Details</h2>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-zinc-400 uppercase tracking-widest" htmlFor="tone">Tone of Voice</label>
                                    <select name="tone" id="tone" className="w-full h-12 rounded-xl bg-[#151515] border border-border px-4 text-white focus:outline-none focus:border-[#a855f7] appearance-none transition-colors">
                                        <option value="Professional">Professional</option>
                                        <option value="Conversational">Conversational</option>
                                        <option value="Humorous">Humorous</option>
                                        <option value="Academic">Academic</option>
                                        <option value="Persuasive">Persuasive</option>
                                    </select>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-zinc-400 uppercase tracking-widest" htmlFor="audience">Target Audience</label>
                                    <input type="text" name="audience" id="audience" required placeholder="Who is reading this?" className="w-full h-12 rounded-xl bg-[#151515] border border-border px-4 text-white placeholder:text-zinc-600 focus:outline-none focus:border-[#a855f7] transition-colors" />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-bold text-zinc-400 uppercase tracking-widest" htmlFor="brief">Detailed Brief</label>
                                <textarea
                                    name="brief"
                                    id="brief"
                                    required
                                    rows={6}
                                    placeholder="Provide any specific requirements, outlines, SEO keywords, or points to cover..."
                                    className="w-full rounded-xl bg-[#151515] border border-border p-4 text-white placeholder:text-zinc-600 focus:outline-none focus:border-[#a855f7] resize-none transition-colors"
                                />
                            </div>
                        </div>

                        {/* Section 3: Attachments */}
                        <div className="space-y-6">
                            <h2 className="text-sm font-bold uppercase tracking-wider text-[#a855f7] border-b border-white/10 pb-2">3. References</h2>

                            <div className="w-full h-32 rounded-xl border-2 border-dashed border-border bg-[#151515] flex flex-col items-center justify-center text-zinc-500 hover:border-[#a855f7] hover:text-[#a855f7] transition-colors cursor-pointer group">
                                <Upload className="h-6 w-6 mb-2 group-hover:-translate-y-1 transition-transform" />
                                <span className="text-sm font-medium">Click to upload brand guidelines or reference files</span>
                            </div>
                        </div>

                    </div>
                </div>

                {/* Right Column: Order Options & Toggles */}
                <div className="w-full xl:w-[350px] flex flex-col gap-6">

                    {/* Add-on Toggles Card */}
                    <div className="bg-card rounded-[32px] p-8 border border-white/5 shadow-2xl flex flex-col">
                        <h2 className="text-sm font-bold uppercase tracking-wider text-white mb-6">Order Options</h2>

                        <div className="space-y-6 flex-1">
                            {/* Toggle 1 */}
                            <label className="flex items-start justify-between cursor-pointer group">
                                <div className="flex flex-col gap-1 pr-4">
                                    <span className="font-bold text-sm text-white flex items-center gap-2">
                                        <Sparkles className="w-4 h-4 text-[#a855f7]" />
                                        SEO Optimization
                                    </span>
                                    <span className="text-xs text-zinc-500">Includes competitor analysis and semantic keywords</span>
                                </div>
                                <div className="relative pt-1">
                                    <input type="checkbox" name="seoTuning" className="sr-only" checked={seoTuning} onChange={(e) => setSeoTuning(e.target.checked)} />
                                    <div className={`block w-10 h-6 rounded-full transition-colors ${seoTuning ? 'bg-[#a855f7]' : 'bg-zinc-800'}`}></div>
                                    <div className={`absolute left-1 top-2 bg-white w-4 h-4 rounded-full transition-transform ${seoTuning ? 'translate-x-4' : ''}`}></div>
                                </div>
                            </label>

                            <hr className="border-white/5" />

                            {/* Toggle 2 */}
                            <label className="flex items-start justify-between cursor-pointer group">
                                <div className="flex flex-col gap-1 pr-4">
                                    <span className="font-bold text-sm text-white flex items-center gap-2">
                                        <Rocket className="w-4 h-4 text-[#f68b1e]" />
                                        Express Delivery (24h)
                                    </span>
                                    <span className="text-xs text-zinc-500">Puts your order at the front of the queue</span>
                                </div>
                                <div className="relative pt-1">
                                    <input type="checkbox" name="expressDelivery" className="sr-only" checked={expressDelivery} onChange={(e) => setExpressDelivery(e.target.checked)} />
                                    <div className={`block w-10 h-6 rounded-full transition-colors ${expressDelivery ? 'bg-[#f68b1e]' : 'bg-zinc-800'}`}></div>
                                    <div className={`absolute left-1 top-2 bg-white w-4 h-4 rounded-full transition-transform ${expressDelivery ? 'translate-x-4' : ''}`}></div>
                                </div>
                            </label>

                            <hr className="border-white/5" />

                            {/* Toggle 3 */}
                            <label className="flex items-start justify-between cursor-pointer group">
                                <div className="flex flex-col gap-1 pr-4">
                                    <span className="font-bold text-sm text-white flex items-center gap-2">
                                        <Share2 className="w-4 h-4 text-[#b3f02d]" />
                                        Social Media Assets
                                    </span>
                                    <span className="text-xs text-zinc-500">Receive 3 tailored tweets and 1 LinkedIn post</span>
                                </div>
                                <div className="relative pt-1">
                                    <input type="checkbox" name="socialAssets" className="sr-only" checked={socialAssets} onChange={(e) => setSocialAssets(e.target.checked)} />
                                    <div className={`block w-10 h-6 rounded-full transition-colors ${socialAssets ? 'bg-[#b3f02d]' : 'bg-zinc-800'}`}></div>
                                    <div className={`absolute left-1 top-2 bg-white w-4 h-4 rounded-full transition-transform ${socialAssets ? 'translate-x-4' : ''}`}></div>
                                </div>
                            </label>
                        </div>

                        {/* Summary Block */}
                        <div className="mt-8 pt-6 border-t border-white/5">
                            <button type="submit" className="w-full h-12 flex items-center justify-center gap-2 rounded-xl bg-white text-black font-black uppercase tracking-wider hover:bg-zinc-200 transition-colors shadow-[0_0_20px_rgba(255,255,255,0.2)]">
                                Submit Order
                                <Send className="h-4 w-4" />
                            </button>
                            <div className="mt-4 text-center">
                                <Link href="/dashboard/orders" className="text-xs font-bold text-zinc-500 hover:text-white transition-colors uppercase tracking-wider">
                                    Cancel & Return
                                </Link>
                            </div>
                        </div>
                    </div>

                </div>
            </form>
        </div>
    );
}
