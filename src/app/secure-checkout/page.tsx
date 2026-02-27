import Link from "next/link";

export default function SecureCheckout() {
    return (
        <div className="bg-[#FDFCFB] dark:bg-[#121212] font-display text-slate-900 dark:text-slate-100 min-h-screen flex justify-center overflow-x-hidden">
            <div className="relative w-full max-w-[430px] min-h-screen bg-[#FDFCFB] dark:bg-[#121212] flex flex-col shadow-2xl">
                <header className="flex items-center justify-between px-6 pt-12 pb-4 sticky top-0 bg-[#FDFCFB]/90 dark:bg-[#121212]/90 backdrop-blur-xl z-20">
                    <button className="w-10 h-10 flex items-center justify-center rounded-full bg-white dark:bg-slate-800 shadow-sm border border-slate-100 dark:border-slate-700 active:scale-95 transition-transform">
                        <span className="material-symbols-outlined text-slate-600 dark:text-slate-300 !text-xl">arrow_back_ios_new</span>
                    </button>
                    <h1 className="text-[17px] font-bold tracking-tight">Secure Checkout</h1>
                    <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#0d9488]/5 border border-[#0d9488]/20">
                        <span className="material-symbols-outlined text-[14px] text-[#0d9488] font-bold">lock</span>
                        <span className="text-[10px] font-bold text-[#0d9488] uppercase tracking-widest">Encrypted</span>
                    </div>
                </header>
                <main className="flex-1 px-6 pb-12 overflow-y-auto">
                    <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] p-8 py-10 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.06),0_4px_12px_-2px_rgba(0,0,0,0.02)] border border-slate-50 dark:border-slate-800 mb-8 mt-2 transition-all duration-300">
                        <div className="flex flex-col items-center text-center">
                            <div className="relative z-10 w-14 h-14 rounded-full bg-orange-50 dark:bg-orange-950/20 flex items-center justify-center mb-6">
                                <div className="absolute top-1/2 left-1/2 w-full h-full bg-[radial-gradient(circle,_#FF8C00_0%,_transparent_70%)] -translate-x-1/2 -translate-y-1/2 -z-10 rounded-full animate-[breathing_4s_ease-in-out_infinite] opacity-20"></div>
                                <span className="material-symbols-outlined text-[#FF8C00] text-3xl fill-1">verified_user</span>
                            </div>
                            <div className="flex items-center justify-center gap-2 mb-3">
                                <span className="text-slate-400 dark:text-slate-500 text-[10px] font-extrabold uppercase tracking-[0.2em]">Security Commitment</span>
                                <Link href="/security-commitment" className="flex items-center justify-center w-5 h-5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 hover:bg-slate-200 cursor-pointer transition-colors shadow-sm">
                                    <span className="material-symbols-outlined !text-[13px] font-bold">info</span>
                                </Link>
                            </div>
                            <div className="flex items-center justify-center gap-3 mb-6">
                                <h2 className="text-5xl font-[800] text-[#1A1A1A] dark:text-white tracking-tighter">₹50</h2>
                                <span className="px-3 py-1 rounded-full bg-[#0d9488]/10 text-[#0d9488] text-[11px] font-semibold border border-[#0d9488]/20">
                                    Fully Refundable
                                </span>
                            </div>
                            <p className="text-[15px] text-slate-500 dark:text-slate-400 leading-[1.6] max-w-[310px] mb-10">
                                This refundable commitment helps us keep Fluura’s creator network high-quality and spam-free. The full amount is automatically returned after successful verification.
                            </p>
                            <div className="w-full space-y-7 text-left border-t border-slate-50 dark:border-slate-800 pt-10">
                                <div className="flex items-start gap-4">
                                    <div className="w-9 h-9 rounded-full bg-[#0d9488]/5 flex items-center justify-center shrink-0 border border-[#0d9488]/10">
                                        <span className="material-symbols-outlined text-[#0d9488] text-xl">hub</span>
                                    </div>
                                    <div className="pt-0.5">
                                        <h4 className="text-[14px] font-bold text-slate-900 dark:text-white leading-tight mb-1">High-Quality Creator Network</h4>
                                        <p className="text-[12px] text-slate-400 dark:text-slate-500 leading-normal">Your commitment helps maintain a trusted, brand-ready creator ecosystem on Fluura.</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <div className="w-9 h-9 rounded-full bg-[#0d9488]/5 flex items-center justify-center shrink-0 border border-[#0d9488]/10">
                                        <span className="material-symbols-outlined text-[#0d9488] text-xl">assignment_return</span>
                                    </div>
                                    <div className="pt-0.5">
                                        <h4 className="text-[14px] font-bold text-slate-900 dark:text-white leading-tight mb-1">Refunded After Successful Activation</h4>
                                        <p className="text-[12px] text-slate-400 dark:text-slate-500 leading-normal">Returned after your first successful campaign — or automatically within 60 days.</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <div className="w-9 h-9 rounded-full bg-[#0d9488]/5 flex items-center justify-center shrink-0 border border-[#0d9488]/10">
                                        <span className="material-symbols-outlined text-[#0d9488] text-xl">admin_panel_settings</span>
                                    </div>
                                    <div className="pt-0.5">
                                        <h4 className="text-[14px] font-bold text-slate-900 dark:text-white leading-tight mb-1">Bank-Grade Secure Processing</h4>
                                        <p className="text-[12px] text-slate-400 dark:text-slate-500 leading-normal">Protected with encrypted payment infrastructure and secure verification.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="flex flex-col items-center gap-4 mb-12">
                        <div className="flex -space-x-3 overflow-hidden">
                            <img alt="Creator 1" className="inline-block h-10 w-10 rounded-full ring-4 ring-[#FDFCFB] dark:ring-[#121212] object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBXzreRPDNoqnI-M9vsaHXe1xZnMy6LS1dISDIb-oHbQb6zxTe94XDxS25C_EAO9P5rwFWsArbxZerzneg-O_L4JlSOzcf6aQfY9F9iG9TPIy2dieAz58WQ4NbtZSdLywvhfaiU20NZjENwZ1eMEwOooHcPoyMg6CkGFe9qry1WZnAFIINtlw8TJh4n78oOV6fzqiThxeXhJM32R3gpE3FqR8nCTiaL13s3vZim530dt07hV7haCWShJnJq9eIsjEQk_L9bVNvrJZU" />
                            <img alt="Creator 2" className="inline-block h-10 w-10 rounded-full ring-4 ring-[#FDFCFB] dark:ring-[#121212] object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBx4oNWHx-OlehUVV6J41jQVgsZ9dh7RSbNPqNaUi4zgc_Y--sDF3eFf6ZWydGy7RtO48EOlSA65m4wlxdSrHdO8XSw6pt3WnzUSlyfMTS97qxFyz7MN39x23gklfoy-kqMS5LUs1e6ZWOzutwn3-p7DPVEg6Pi51JWbQYazQtyTDOspi5oHACfW-DeNbI9by0eD8KXSdAYY71goCIrJlSi2QAE14GqXsFHpT0Vl9-ovMFB4XFcCtJKZFU8tu7NLduulXaYsIPDoTA" />
                            <img alt="Creator 3" className="inline-block h-10 w-10 rounded-full ring-4 ring-[#FDFCFB] dark:ring-[#121212] object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCUds9PIcJy1PZsWnQ6wJylv8H0YmOx0pCF81IYtpyHAKOL_H6x8QXxvvcwgZs_HvXqiN64zEIFdAdgW3DuaV9F27-6Y42SWq7DwUDlhaBCoGGto1iuHkxXTVUWkZgV5YtaFb-rr17TeZaT27XqUg5kPPCydezGiEG_lVYP17fSSdZajUXu2Jk82tw11hvDZTyInQDfuET8QMp5JOoiOEExP5Zm9bBsYtjUao2QdJQJFLupWLVr_YNXlRAleLo0jBXF7laO8QucL8E" />
                            <div className="inline-block h-10 w-10 rounded-full ring-4 ring-[#FDFCFB] dark:ring-[#121212] bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-[10px] font-bold text-slate-500 border border-slate-200/50">
                                +10k
                            </div>
                        </div>
                        <p className="text-[13px] text-slate-500 dark:text-slate-400 font-medium">Join <span className="text-slate-900 dark:text-white font-bold">10,000+</span> verified creators</p>
                    </div>

                    <div className="space-y-8">
                        <div className="bg-[#f0fdfa] dark:bg-teal-950/20 border border-[#0d9488]/10 rounded-full py-3 px-5 flex items-center gap-3 shadow-sm mx-auto w-fit">
                            <div className="w-5 h-5 rounded-full bg-[#0d9488] flex items-center justify-center shrink-0">
                                <span className="material-symbols-outlined text-white text-[12px] font-bold">check</span>
                            </div>
                            <p className="text-[11px] text-teal-800 dark:text-teal-200 font-bold tracking-tight">
                                Profile passed initial quality checks.
                            </p>
                        </div>

                        <div className="space-y-5">
                            <button className="w-full py-5 rounded-full bg-gradient-to-r from-[#FF8C00] via-[#FF9F33] to-[#e89c30] text-white font-extrabold text-lg shadow-xl shadow-orange-500/20 flex items-center justify-center gap-3 active:scale-[0.98] transition-all duration-200">
                                <span className="material-symbols-outlined text-white">lock_open</span>
                                Secure ₹50 &amp; Activate
                            </button>

                            <div className="text-center space-y-3">
                                <div className="flex items-center justify-center gap-3 text-[10px] text-slate-400/70 dark:text-slate-500/70 font-bold uppercase tracking-[0.15em]">
                                    <span>Fully refundable</span>
                                    <span className="w-1 h-1 rounded-full bg-slate-300 dark:bg-slate-700"></span>
                                    <span>Takes ~30 seconds</span>
                                </div>
                                <p className="text-[10px] text-slate-400 dark:text-slate-500 max-w-[280px] mx-auto leading-relaxed font-medium">
                                    Your data is protected with bank-grade encryption and will never be shared without consent.
                                </p>
                            </div>
                        </div>
                    </div>
                </main>
                <div className="h-8 w-full flex justify-center items-end pb-3">
                    <div className="w-32 h-1.5 bg-slate-200 dark:bg-slate-800 rounded-full opacity-50"></div>
                </div>
            </div>
        </div>
    );
}
