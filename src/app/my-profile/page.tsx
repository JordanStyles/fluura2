import Link from "next/link";

export default function MyProfileUnderReview() {
    return (
        <div className="relative mx-auto min-h-screen max-w-md flex flex-col bg-profile-bg-light dark:bg-profile-bg-dark pb-24 font-display text-slate-900 dark:text-slate-100 selection:bg-profile-primary/30">
            <header className="sticky top-0 z-50 flex items-center justify-between bg-profile-bg-light/80 backdrop-blur-md px-6 py-4">
                <div className="flex size-10 items-center justify-start">
                    <span className="material-symbols-outlined text-slate-900 dark:text-slate-100 cursor-pointer">arrow_back_ios</span>
                </div>
                <h1 className="text-base font-bold tracking-tight">Profile</h1>
                <div className="flex size-10 items-center justify-end">
                    <button className="material-symbols-outlined text-slate-900 dark:text-slate-100">more_horiz</button>
                </div>
            </header>
            <section className="flex flex-col items-center px-6 pt-6 pb-4">
                <div className="relative">
                    <div className="size-32 rounded-full p-1 ring-2 ring-profile-primary/20 ring-offset-2 ring-offset-profile-bg-light overflow-hidden">
                        <img alt="User profile avatar" className="h-full w-full rounded-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAViADaouq5b_HeoLTixK0BPMzz-enreojWwYnJMQKOue8Y8-b29-0Y9jOmvWQsFxt1z3FCoUGdn3fJv1mXgY-y3elM-4D7w0RQ7UU2rF1RVwzct2R_eyAdYp9A0CDfgqWJqfe6cJfqnXI7i_qtbOg_m_AwT14EnwNXHyFzMs8jqb6iawaSs_b3UiS5zzmk7Rxyecc6yCOnvXt3KlZFUzQ36-QTgmVF2N5k6PW3CwJs9Ow42p0CkMTA_u4LKHX1ItywWEdTj_w2cTA" />
                    </div>
                    <div className="absolute bottom-0 right-1 size-9 rounded-full bg-white dark:bg-slate-800 flex items-center justify-center shadow-lg ring-2 ring-profile-bg-light">
                        <span className="material-symbols-outlined text-slate-300 text-[20px] leading-none fill-1">verified</span>
                    </div>
                </div>
                <div className="mt-6 text-center">
                    <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100">Julian Thorne</h2>
                    <p className="text-slate-500 text-sm font-medium mt-1">@julianthorne</p>
                </div>
                <div className="mt-5 flex items-center gap-2 rounded-full border border-status-teal/30 bg-status-teal/5 px-4 py-1.5 text-status-teal">
                    <span className="material-symbols-outlined text-[18px]">schedule</span>
                    <span className="text-xs font-bold uppercase tracking-widest">Under Review</span>
                </div>
            </section>
            <main className="px-6 space-y-6">
                <div className="rounded-[1.5rem] bg-white dark:bg-slate-900 p-6 shadow-[0_10px_40px_rgba(0,0,0,0.04)] border border-slate-100 dark:border-slate-800">
                    <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 mb-5">Verification Progress</h3>
                    <div className="space-y-4">
                        <div className="flex items-center justify-between py-1">
                            <div className="flex items-center gap-4">
                                <div className="flex size-10 items-center justify-center rounded-full bg-green-50 dark:bg-green-900/20 text-green-600">
                                    <span className="material-symbols-outlined text-[22px]">face</span>
                                </div>
                                <div>
                                    <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">Identity Check</p>
                                    <p className="text-xs text-slate-500">Selfie and profile match verification</p>
                                </div>
                            </div>
                            <div className="flex items-center">
                                <span className="material-symbols-outlined text-green-500 text-[20px] fill-1">check_circle</span>
                            </div>
                        </div>
                        <div className="h-[1px] w-full bg-slate-50 dark:bg-slate-800"></div>
                        <div className="flex items-center justify-between py-1">
                            <div className="flex items-center gap-4">
                                <div className="flex size-10 items-center justify-center rounded-full bg-slate-50 dark:bg-slate-800 text-slate-400">
                                    <span className="material-symbols-outlined text-[22px]">group</span>
                                </div>
                                <div>
                                    <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">Audience Authenticity</p>
                                    <p className="text-xs text-slate-500">Checking audience quality and engagement</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="text-[10px] font-bold text-profile-primary uppercase tracking-tighter">Checking</span>
                                <div className="size-4 border-2 border-profile-primary/20 border-t-profile-primary rounded-full animate-spin"></div>
                            </div>
                        </div>
                        <div className="h-[1px] w-full bg-slate-50 dark:bg-slate-800"></div>
                        <div className="flex items-center justify-between py-1">
                            <div className="flex items-center gap-4">
                                <div className="flex size-10 items-center justify-center rounded-full bg-slate-50 dark:bg-slate-800 text-slate-400">
                                    <span className="material-symbols-outlined text-[22px]">workspace_premium</span>
                                </div>
                                <div>
                                    <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">Brand Readiness</p>
                                    <p className="text-xs text-slate-500">Portfolio and profile assessment</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">In Queue</span>
                                <span className="material-symbols-outlined text-slate-300 text-[18px]">hourglass_empty</span>
                            </div>
                        </div>
                    </div>
                    <div className="mt-6 flex items-center justify-center rounded-full bg-profile-bg-light dark:bg-slate-800/50 py-2.5 px-4">
                        <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Usually takes 24-48 hours</p>
                    </div>
                </div>
                <div className="flex flex-col items-center justify-center text-center px-4 py-[16px] bg-slate-400/5 dark:bg-slate-800/30 rounded-[20px] border border-slate-100 dark:border-slate-800">
                    <div className="flex items-center gap-2.5 mb-1">
                        <span className="material-symbols-outlined text-status-teal text-[18px]">info</span>
                        <p className="text-[13px] font-medium text-slate-700 dark:text-slate-300">
                            Final activation includes a <span className="font-bold text-slate-900 dark:text-white underline decoration-status-teal/30 underline-offset-2">refundable security commitment</span>
                        </p>
                    </div>
                    <p className="text-[11px] text-slate-400 font-normal">Helps us maintain a high-quality creator network.</p>
                </div>
                <div className="relative overflow-hidden rounded-[1.5rem] border border-white/40 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 p-6 shadow-sm">
                    <div className="absolute inset-0 z-10 backdrop-blur-[2px] bg-white/10 dark:bg-black/10 flex items-center justify-center">
                        <div className="rounded-full bg-white/90 dark:bg-slate-800/90 px-4 py-2 shadow-xl flex items-center gap-2 border border-slate-100 dark:border-slate-700">
                            <span className="material-symbols-outlined text-profile-primary text-[18px] fill-1">lock</span>
                            <span className="text-xs font-bold text-slate-700 dark:text-slate-200">Awaiting Verification</span>
                        </div>
                    </div>
                    <div className="space-y-4 opacity-40 grayscale-[0.5]">
                        <div className="flex items-center gap-4">
                            <span className="material-symbols-outlined text-slate-400">campaign</span>
                            <p className="text-sm font-medium">Apply to brand campaigns</p>
                        </div>
                        <div className="flex items-center gap-4">
                            <span className="material-symbols-outlined text-slate-400">mail</span>
                            <p className="text-sm font-medium">Priority invitations</p>
                        </div>
                        <div className="flex items-center gap-4">
                            <span className="material-symbols-outlined text-slate-400">payments</span>
                            <p className="text-sm font-medium">Secured payouts</p>
                        </div>
                    </div>
                </div>
                <div className="pt-2 flex flex-col items-center">
                    <Link href="/secure-checkout" className="w-full flex items-center justify-center rounded-full bg-gradient-to-r from-profile-primary/80 to-profile-primary py-4 px-6 text-sm font-bold text-white shadow-lg shadow-profile-primary/20 hover:shadow-profile-primary/30 active:scale-[0.98] transition-all">
                        Complete Secure Verification
                    </Link>
                    <p className="mt-3 text-[11px] text-slate-500 font-medium">
                        Takes ~30 seconds • Fully refundable
                    </p>
                    <p className="mt-4 text-center text-[10px] text-slate-400 px-8 leading-relaxed">
                        Fluura uses military-grade encryption to protect your identity and professional data.
                    </p>
                </div>
            </main>
            <nav className="fixed bottom-0 left-0 right-0 z-50 mx-auto max-w-md bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-t border-slate-100 dark:border-slate-800 px-6 pb-8 pt-2">
                <div className="flex items-center justify-between">
                    <a className="flex flex-col items-center gap-1 text-slate-400" href="#">
                        <span className="material-symbols-outlined">home</span>
                        <span className="text-[10px] font-bold uppercase tracking-widest">Home</span>
                    </a>
                    <a className="flex flex-col items-center gap-1 text-slate-400" href="#">
                        <span className="material-symbols-outlined">explore</span>
                        <span className="text-[10px] font-bold uppercase tracking-widest">Explore</span>
                    </a>
                    <a className="flex flex-col items-center gap-1 text-slate-400" href="#">
                        <span className="material-symbols-outlined">add_circle</span>
                        <span className="text-[10px] font-bold uppercase tracking-widest">Create</span>
                    </a>
                    <a className="flex flex-col items-center gap-1 text-slate-400" href="#">
                        <span className="material-symbols-outlined">insights</span>
                        <span className="text-[10px] font-bold uppercase tracking-widest">Stats</span>
                    </a>
                    <a className="flex flex-col items-center gap-1 text-profile-primary" href="#">
                        <span className="material-symbols-outlined fill-1">person</span>
                        <span className="text-[10px] font-bold uppercase tracking-widest">Profile</span>
                    </a>
                </div>
            </nav>
            <div className="fixed bottom-1 left-1/2 z-[60] h-1.5 w-32 -translate-x-1/2 rounded-full bg-slate-300 dark:bg-slate-700 opacity-40"></div>
        </div>
    );
}
