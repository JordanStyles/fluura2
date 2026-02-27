export default function SecurityCommitment() {
    return (
        <div className="bg-slate-200 font-display antialiased">
            <div className="flex items-end justify-center min-h-screen bg-slate-900/40">
                <div className="relative flex h-auto max-w-md w-full flex-col bg-[#f8f7f6] dark:bg-[#211a11] rounded-t-[3rem] overflow-hidden shadow-2xl">
                    <div className="flex h-6 w-full items-center justify-center pt-3 pb-1">
                        <div className="h-1 w-12 rounded-full bg-slate-300 dark:bg-slate-700"></div>
                    </div>

                    <div className="flex flex-col px-6 pb-12 pt-8">
                        <div className="mb-10">
                            <h3 className="text-slate-900 dark:text-slate-100 tracking-tight text-2xl font-bold leading-snug mb-4">
                                Why Fluura requires a security commitment
                            </h3>
                            <p className="text-slate-600 dark:text-slate-400 text-base font-normal leading-7">
                                Fluura is a curated creator network built for serious brand collaborations. The refundable security commitment helps maintain a trusted, high-quality creator network for our brands.
                            </p>
                        </div>

                        <div className="flex flex-col gap-8 mb-10">
                            <div className="flex items-start gap-5">
                                <div className="flex items-center justify-center rounded-full bg-[#e89c30]/10 text-[#e89c30] shrink-0 p-3 h-12 w-12">
                                    <span className="material-symbols-outlined text-[24px]">shield_person</span>
                                </div>
                                <div className="flex flex-col pt-0.5">
                                    <p className="text-slate-900 dark:text-slate-100 text-base font-semibold leading-snug">Prevents fake and impersonation accounts</p>
                                    <p className="text-slate-500 dark:text-slate-400 text-sm font-normal mt-2 leading-6">
                                        We verify that every creator on Fluura represents their real identity and authentic audience, keeping the platform credible and brand-safe.
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-5">
                                <div className="flex items-center justify-center rounded-full bg-[#e89c30]/10 text-[#e89c30] shrink-0 p-3 h-12 w-12">
                                    <span className="material-symbols-outlined text-[24px]">verified</span>
                                </div>
                                <div className="flex flex-col pt-0.5">
                                    <p className="text-slate-900 dark:text-slate-100 text-base font-semibold leading-snug">Ensures reliable brand collaborations</p>
                                    <p className="text-slate-500 dark:text-slate-400 text-sm font-normal mt-2 leading-6">
                                        Brands on Fluura work only with committed creators. This helps reduce no-show campaigns and protects serious creators from low-quality competition.
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-5">
                                <div className="flex items-center justify-center rounded-full bg-[#e89c30]/10 text-[#e89c30] shrink-0 p-3 h-12 w-12">
                                    <span className="material-symbols-outlined text-[24px]">star_half</span>
                                </div>
                                <div className="flex flex-col pt-0.5">
                                    <p className="text-slate-900 dark:text-slate-100 text-base font-semibold leading-snug">Maintains a premium creator network</p>
                                    <p className="text-slate-500 dark:text-slate-400 text-sm font-normal mt-2 leading-6">
                                        Your commitment helps Fluura remain a high-trust platform where verified creators receive priority access to real brand opportunities.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="bg-slate-100 dark:bg-slate-800/50 rounded-[2rem] p-6 mb-10 border border-slate-200 dark:border-slate-700">
                            <div className="flex items-center gap-3 mb-3">
                                <span className="material-symbols-outlined text-teal-600 dark:text-teal-400 text-[22px]">account_balance_wallet</span>
                                <h4 className="text-slate-900 dark:text-slate-100 font-bold text-sm uppercase tracking-wider">Refund assurance</h4>
                            </div>
                            <p className="text-slate-600 dark:text-slate-400 text-sm leading-6 mb-4">
                                The ₹50 commitment is fully refundable upon successful campaign completion or automatically if no match is found within 45 days.
                            </p>
                            <div className="flex gap-4">
                                <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">No hidden charges</span>
                                <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">No subscription</span>
                            </div>
                        </div>

                        <div className="flex flex-col gap-6 pt-2">
                            <div className="flex justify-center">
                                <div className="flex items-center gap-1.5 text-slate-400 dark:text-slate-500">
                                    <span className="material-symbols-outlined text-sm">lock</span>
                                    <p className="text-[10px] font-semibold uppercase tracking-wider">Bank-grade encrypted infrastructure</p>
                                </div>
                            </div>
                            <div className="flex flex-col gap-4">
                                <button className="w-full bg-[#e89c30] hover:bg-[#e89c30]/90 text-white font-bold py-4 rounded-full shadow-lg shadow-[#e89c30]/20 transition-all active:scale-[0.98] text-base tracking-wide">
                                    I Understand
                                </button>
                                <p className="text-center text-slate-500 dark:text-slate-400 text-xs font-medium tracking-wide">
                                    Join 25,000+ verified creators on Fluura
                                </p>
                            </div>
                        </div>

                    </div>
                    <div className="h-6 bg-transparent"></div>
                </div>
            </div>
        </div>
    );
}
