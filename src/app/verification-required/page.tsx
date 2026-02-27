import Link from "next/link";

export default function VerificationRequired() {
    return (
        <div className="flex flex-col items-center min-h-screen overflow-x-hidden relative font-display text-[#1C1C1E] bg-[#F5F7FA]">
            <div className="fixed top-[-10%] left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-[#2FD6C7]/5 blur-[100px] rounded-full pointer-events-none -z-10"></div>

            <nav className="w-full flex items-center justify-between px-6 py-6 z-10">
                <button className="w-10 h-10 rounded-full flex items-center justify-center text-[#1C1C1E]/40 hover:bg-black/5 active:scale-95 transition-all">
                    <span className="material-symbols-outlined text-[24px]">close</span>
                </button>
                <div className="flex items-center gap-1.5 bg-white/60 backdrop-blur-md px-3 py-1.5 rounded-[9999px] border border-white/80 shadow-sm">
                    <span className="material-symbols-outlined text-[14px] text-[#1C1C1E]/60">lock</span>
                    <span className="text-[11px] font-bold text-[#1C1C1E]/60 uppercase tracking-tight">Fluura Secure</span>
                </div>
                <div className="w-10"></div>
            </nav>

            <main className="flex-1 flex flex-col items-center justify-center px-5 w-full z-10 pb-8">
                <div className="w-full max-w-[390px]">
                    <div className="bg-white/75 backdrop-blur-[30px] shadow-[0_0_0_1px_rgba(255,255,255,1),0_25px_50px_-12px_rgba(0,0,0,0.12),0_15px_35px_-5px_rgba(0,0,0,0.05),0_10px_40px_rgba(0,0,0,0.04)] rounded-[38px] p-8 flex flex-col items-center relative overflow-hidden">
                        <div className="mb-8 flex flex-col items-center relative">
                            <div className="absolute inset-0 bg-[radial-gradient(circle,_rgba(47,214,199,0.25)_0%,_rgba(47,214,199,0)_70%)] rounded-full animate-pulse-soft pointer-events-none"></div>
                            <div className="w-24 h-24 rounded-full bg-white flex items-center justify-center shadow-xl shadow-[#2FD6C7]/10 border border-[#2FD6C7]/20 relative z-10">
                                <span className="material-symbols-outlined text-[48px] text-[#2FD6C7] fill-1">verified_user</span>
                            </div>
                        </div>
                        <h1 className="text-[28px] font-extrabold tracking-tight text-[#000000] mb-3 text-center leading-tight">
                            Verification Required
                        </h1>
                        <p className="text-[#8E8E93] text-[15px] leading-snug mb-8 text-center px-1 font-medium">
                            Fluura is a closed creator network. To maintain platform quality and protect brand partnerships, we require a one-time secure verification.
                        </p>

                        <div className="w-full mb-8 bg-white/40 rounded-[24px] border border-white/60 overflow-hidden flex flex-col divide-y divide-black/5">
                            <div className="flex items-center gap-4 p-4 active:bg-black/5 transition-colors">
                                <div className="w-8 h-8 rounded-full bg-[#2FD6C7]/10 flex items-center justify-center shrink-0">
                                    <span className="material-symbols-outlined text-[18px] text-[#2FD6C7]">verified</span>
                                </div>
                                <div className="flex flex-col">
                                    <span className="text-[14px] font-bold text-[#1C1C1E]">Verified Creator Status</span>
                                    <span className="text-[12px] text-[#8E8E93] leading-tight">Get listed in Fluura’s private network of brand-ready creators.</span>
                                </div>
                            </div>

                            <div className="flex items-center gap-4 p-4 active:bg-black/5 transition-colors">
                                <div className="w-8 h-8 rounded-full bg-[#2FD6C7]/10 flex items-center justify-center shrink-0">
                                    <span className="material-symbols-outlined text-[18px] text-[#2FD6C7]">campaign</span>
                                </div>
                                <div className="flex flex-col">
                                    <span className="text-[14px] font-bold text-[#1C1C1E]">Priority Brand Invitations</span>
                                    <span className="text-[12px] text-[#8E8E93] leading-tight">Get matched with active, paying campaigns.</span>
                                </div>
                            </div>

                            <div className="flex items-center gap-4 p-4 active:bg-black/5 transition-colors">
                                <div className="w-8 h-8 rounded-full bg-[#2FD6C7]/10 flex items-center justify-center shrink-0">
                                    <span className="material-symbols-outlined text-[18px] text-[#2FD6C7]">payments</span>
                                </div>
                                <div className="flex flex-col">
                                    <span className="text-[14px] font-bold text-[#1C1C1E]">Protected Payouts</span>
                                    <span className="text-[12px] text-[#8E8E93] leading-tight">Every deal is escrow-secured before you start.</span>
                                </div>
                            </div>
                        </div>

                        <div className="w-full space-y-4">
                            <Link href="/profile-details" className="w-full flex items-center justify-center bg-gradient-to-br from-[#FF6B2C] to-[#FF8F50] hover:brightness-105 text-white font-bold py-4 rounded-[9999px] transition-all active:scale-[0.98] shadow-xl shadow-[#FF6B2C]/30 text-[17px] tracking-tight">
                                Complete Verification
                            </Link>
                            <Link href="/campaign-feed" className="w-full flex items-center justify-center text-[#8E8E93] hover:text-[#1C1C1E] font-semibold py-2 transition-colors text-[15px]">
                                Back to Feed
                            </Link>
                        </div>

                        <div className="mt-8 flex flex-col items-center gap-1 opacity-80">
                            <div className="flex items-center gap-1.5">
                                <span className="material-symbols-outlined text-[14px] text-[#2FD6C7]">lock</span>
                                <span className="text-[11px] font-bold text-[#1C1C1E]/40 uppercase tracking-widest">Encrypted • Vetted • Private</span>
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            <div className="px-6 pb-12 w-full flex flex-col items-center z-10">
                <div className="flex items-center gap-3 py-3 px-5 bg-white/40 rounded-full border border-white/60">
                    <div className="flex -space-x-2.5">
                        <div className="w-7 h-7 rounded-full border-2 border-white bg-slate-200 flex items-center justify-center text-[9px] text-[#1C1C1E] font-extrabold shadow-sm">EM</div>
                        <div className="w-7 h-7 rounded-full border-2 border-white bg-slate-300 flex items-center justify-center text-[9px] text-[#1C1C1E] font-extrabold shadow-sm">RK</div>
                        <div className="w-7 h-7 rounded-full border-2 border-white bg-slate-400 flex items-center justify-center text-[9px] text-[#1C1C1E] font-extrabold shadow-sm">SJ</div>
                    </div>
                    <p className="text-[13px] font-bold text-[#1C1C1E]/60 italic">Join 10k+ verified creators</p>
                </div>
            </div>
        </div>
    );
}
