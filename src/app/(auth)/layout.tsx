export default function AuthLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="min-h-screen bg-[#0a0a0a] flex flex-col items-center justify-center p-4">
            <div className="mb-8">
                {/* Simple Logo Placeholder */}
                <div className="flex items-center justify-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center">
                        <span className="w-4 h-4 rounded-full bg-black"></span>
                    </div>
                    <span className="text-2xl font-black text-white uppercase tracking-tight">C.Dashboard</span>
                </div>
            </div>
            <div className="w-full max-w-md">
                {children}
            </div>
        </div>
    )
}
