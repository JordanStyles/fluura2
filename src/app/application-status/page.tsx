import Link from "next/link";

export default function ApplicationStatus() {
    return (
        <div className="relative flex min-h-screen w-full flex-col max-w-[430px] mx-auto bg-background-light">
            <header className="flex items-center justify-center pt-14 pb-8 px-6">
                <span className="text-[10px] font-bold tracking-[0.2em] text-slate-400 uppercase">Verification in Progress</span>
            </header>
            <main className="flex-1 px-8 flex flex-col items-center">
                <div className="relative flex items-center justify-center mb-10 mt-6">
                    <div className="absolute size-48 border border-accent-teal/10 rounded-full animate-spin-slow"></div>
                    <div className="absolute size-48 border-t-2 border-accent-teal/15 rounded-full animate-spin-slow"></div>
                    <div className="absolute size-40 bg-accent-teal/10 rounded-full blur-3xl animate-pulse-soft"></div>
                    <div className="relative flex items-center justify-center size-28 rounded-full bg-white shadow-sm border border-slate-50">
                        <span className="material-symbols-outlined text-[54px] text-accent-teal fill-1 opacity-70">shield_person</span>
                    </div>
                </div>
                <div className="text-center mb-10">
                    <h1 className="text-[32px] font-bold tracking-tight text-slate-900 mb-3">Under Review</h1>
                    <p className="text-[15px] leading-relaxed text-slate-500 max-w-[320px] mx-auto font-medium">
                        Our team is reviewing your profile to ensure it meets our quality standards before granting access.
                    </p>
                </div>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-100/60 border border-slate-200/50 mb-12">
                    <span className="material-symbols-outlined text-slate-400 text-[18px]">schedule</span>
                    <span className="text-[13px] font-medium text-slate-600">Usually takes <span className="font-bold text-slate-800">24–48 hours</span></span>
                </div>
                <div className="w-full bg-white rounded-[24px] p-8 ios-shadow-premium border border-slate-100/50 mb-12">
                    <h3 className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-6">Profile Evaluation</h3>
                    <div className="space-y-7">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className="size-2 bg-accent-teal rounded-full shadow-[0_0_8px_rgba(20,184,166,0.5)]"></div>
                                <span className="text-[15px] font-medium text-slate-700">Audience authenticity</span>
                            </div>
                            <div className="loader-ring"></div>
                        </div>
                        <div className="h-px w-full bg-slate-50"></div>
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className="size-2 bg-accent-teal/40 rounded-full"></div>
                                <span className="text-[15px] font-medium text-slate-700">Brand partnership</span>
                            </div>
                            <span className="material-symbols-outlined text-slate-300 text-[20px]">hourglass_top</span>
                        </div>
                    </div>
                </div>
                <div className="w-full px-1 mb-10">
                    <h2 className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-7">What happens next</h2>
                    <div className="space-y-7">
                        <div className="flex items-start gap-4">
                            <div className="flex items-center justify-center size-9 rounded-full bg-orange-50 flex-shrink-0">
                                <span className="material-symbols-outlined text-primary text-[18px]">mail</span>
                            </div>
                            <p className="text-[14px] leading-[1.4] text-slate-600 self-center">You’ll receive a confirmation email once your profile is approved</p>
                        </div>
                        <div className="flex items-start gap-4">
                            <div className="flex items-center justify-center size-9 rounded-full bg-orange-50 flex-shrink-0">
                                <span className="material-symbols-outlined text-primary text-[18px]">lock</span>
                            </div>
                            <p className="text-[14px] leading-[1.4] text-slate-600 self-center">Access to premium brand collaborations is enabled upon approval</p>
                        </div>
                    </div>
                </div>
            </main>
            <footer className="px-7 pb-12 w-full mt-auto relative z-10">
                <Link href="/my-profile" className="flex items-center justify-center w-full bg-gradient-to-r from-primary to-[#fbbf24] active:scale-[0.98] transition-all text-white font-bold h-[58px] rounded-[20px] ios-btn-shadow mb-6 text-[16px]">
                    Go to My Profile
                </Link>
                <div className="text-center">
                    <button className="text-[14px] font-medium text-slate-400 hover:text-slate-600 transition-colors">
                        Contact Support
                    </button>
                </div>
            </footer>
            <div className="pb-2 flex justify-center w-full relative z-10">
                <div className="w-32 h-1.5 bg-slate-200/40 rounded-full"></div>
            </div>
            <div className="fixed top-[-5%] right-[-10%] size-96 bg-primary/5 rounded-full blur-[120px] pointer-events-none"></div>
            <div className="fixed bottom-[15%] left-[-15%] size-96 bg-accent-teal/5 rounded-full blur-[120px] pointer-events-none"></div>
        </div>
    );
}
