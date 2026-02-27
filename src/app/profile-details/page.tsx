import Link from "next/link";

export default function ProfileDetails() {
    return (
        <div className="max-w-[480px] mx-auto min-h-screen flex flex-col relative bg-[#F5F7FA] text-[#1C1C1E] antialiased">
            <header className="sticky top-0 z-50 bg-[#F5F7FA]/85 backdrop-blur-[20px] px-6 py-4 flex items-center justify-between">
                <button className="w-10 h-10 flex items-center justify-start text-[#1C1C1E] active:opacity-50 transition-all">
                    <span className="material-symbols-outlined text-[20px] font-bold">arrow_back_ios</span>
                </button>
                <div className="flex flex-col items-center">
                    <span className="text-[14px] font-medium tracking-wide text-[#1C1C1E]">Fluura</span>
                </div>
                <button className="text-[#FF6B00] text-[14px] font-semibold active:opacity-50">Support</button>
            </header>

            <main className="flex-1 px-6 pt-8 pb-48">
                <div className="mb-10">
                    <div className="flex justify-between items-center mb-4">
                        <span className="text-[12px] font-medium tracking-[0.1em] text-[#636366] uppercase opacity-70">Creator Application</span>
                        <span className="px-3 py-1 bg-[#F0F9F9] text-[#2D6A6A] text-[11px] font-bold uppercase tracking-wider rounded-full border border-[#D8EAEA]">Verification Phase</span>
                    </div>
                    <h1 className="text-[32px] font-bold tracking-[-0.02em] text-[#1C1C1E] leading-tight mb-3">
                        Creator Verification
                    </h1>
                    <p className="text-[15px] font-medium text-[#636366] leading-relaxed">
                        Submit your details to enter Fluura’s verified creator network and unlock paid brand collaborations.
                    </p>
                </div>

                <div className="mb-10">
                    <button className="w-full bg-white/80 backdrop-blur-[20px] border border-white/50 h-[84px] rounded-[24px] flex items-center justify-between px-5 active:scale-[0.98] transition-all shadow-[0_8px_32px_0_rgba(31,38,135,0.04)] relative group">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-2xl bg-[#FF6B00]/10 flex items-center justify-center border border-[#FF6B00]/5">
                                <span className="material-symbols-outlined text-[24px] text-[#FF6B00]">sync</span>
                            </div>
                            <div className="flex flex-col items-start text-left">
                                <span className="text-[16px] font-bold text-[#1C1C1E]">Sync Social Data</span>
                                <span className="text-[13px] font-medium text-[#636366]">Import Instagram &amp; YouTube</span>
                            </div>
                        </div>
                        <span className="material-symbols-outlined text-[#636366]/40 text-[20px]">chevron_right</span>
                    </button>
                </div>

                <div className="space-y-12">
                    <section className="space-y-4">
                        <h3 className="text-[14px] font-bold text-[#1C1C1E] tracking-widest uppercase border-l-2 border-[#FF6B00]/30 pl-4">Identity Details</h3>
                        <div className="space-y-3">
                            <div className="relative flex items-center bg-white rounded-2xl shadow-[0_1px_2px_rgba(0,0,0,0.02)] overflow-hidden transition-all duration-200 border border-transparent focus-within:border-[#FF6B00]/20">
                                <span className="material-symbols-outlined absolute left-4 text-[#636366]/40 text-[20px] pointer-events-none">badge</span>
                                <input className="w-full bg-transparent border-none px-4 py-4 pl-12 text-[#1C1C1E] text-[15px] font-medium placeholder:text-[#636366]/40 focus:ring-0 outline-none" placeholder="Full name as on Government ID" type="text" />
                            </div>

                            <div className="relative flex items-center bg-white rounded-2xl shadow-[0_1px_2px_rgba(0,0,0,0.02)] overflow-hidden transition-all duration-200 border border-transparent focus-within:border-[#FF6B00]/20">
                                <span className="material-symbols-outlined absolute left-4 text-[#636366]/40 text-[20px] pointer-events-none">mail</span>
                                <input className="w-full bg-transparent border-none px-4 py-4 pl-12 text-[#1C1C1E] text-[15px] font-medium placeholder:text-[#636366]/40 focus:ring-0 outline-none" placeholder="Email address" type="email" />
                            </div>

                            <div className="relative flex items-center bg-white rounded-2xl shadow-[0_1px_2px_rgba(0,0,0,0.02)] overflow-hidden transition-all duration-200 border border-transparent focus-within:border-[#FF6B00]/20">
                                <span className="material-symbols-outlined absolute left-4 text-[#636366]/40 text-[20px] pointer-events-none">call</span>
                                <input className="w-full bg-transparent border-none px-4 py-4 pl-12 text-[#1C1C1E] text-[15px] font-medium placeholder:text-[#636366]/40 focus:ring-0 outline-none" placeholder="Phone number" type="tel" />
                            </div>
                        </div>
                    </section>

                    <section className="space-y-4">
                        <h3 className="text-[14px] font-bold text-[#1C1C1E] tracking-widest uppercase border-l-2 border-[#FF6B00]/30 pl-4">Delivery Address</h3>
                        <div className="space-y-3">
                            <div className="grid grid-cols-2 gap-3">
                                <div className="relative flex items-center bg-white rounded-2xl shadow-[0_1px_2px_rgba(0,0,0,0.02)] overflow-hidden transition-all duration-200 border border-transparent focus-within:border-[#FF6B00]/20">
                                    <span className="material-symbols-outlined absolute left-4 text-[#636366]/40 text-[20px] pointer-events-none">map</span>
                                    <input className="w-full bg-transparent border-none px-4 py-4 pl-12 text-[#1C1C1E] text-[15px] font-medium placeholder:text-[#636366]/40 focus:ring-0 outline-none" placeholder="State" type="text" />
                                </div>
                                <div className="relative flex items-center bg-white rounded-2xl shadow-[0_1px_2px_rgba(0,0,0,0.02)] overflow-hidden transition-all duration-200 border border-transparent focus-within:border-[#FF6B00]/20">
                                    <span className="material-symbols-outlined absolute left-4 text-[#636366]/40 text-[20px] pointer-events-none">location_city</span>
                                    <input className="w-full bg-transparent border-none px-4 py-4 pl-12 text-[#1C1C1E] text-[15px] font-medium placeholder:text-[#636366]/40 focus:ring-0 outline-none" placeholder="City" type="text" />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <div className="relative flex items-center bg-white rounded-2xl shadow-[0_1px_2px_rgba(0,0,0,0.02)] overflow-hidden transition-all duration-200 border border-transparent focus-within:border-[#FF6B00]/20">
                                    <span className="material-symbols-outlined absolute left-4 text-[#636366]/40 text-[20px] pointer-events-none">home</span>
                                    <input className="w-full bg-transparent border-none px-4 py-4 pl-12 text-[#1C1C1E] text-[15px] font-medium placeholder:text-[#636366]/40 focus:ring-0 outline-none" placeholder="Address" type="text" />
                                </div>
                            </div>

                            <div className="relative flex items-start bg-white rounded-2xl shadow-[0_1px_2px_rgba(0,0,0,0.02)] overflow-hidden transition-all duration-200 border border-transparent focus-within:border-[#FF6B00]/20">
                                <span className="material-symbols-outlined absolute left-4 mt-4 text-[#636366]/40 text-[20px] pointer-events-none">home</span>
                                <textarea className="w-full bg-transparent border-none px-4 py-4 pl-12 text-[#1C1C1E] text-[15px] font-medium placeholder:text-[#636366]/40 focus:ring-0 outline-none min-h-[110px] resize-none" placeholder="Street address"></textarea>
                            </div>

                            <p className="text-[12px] text-[#636366] mt-2 ml-1 leading-relaxed">Where brand products and collaboration kits will be delivered.</p>

                            <div className="relative flex items-center bg-white rounded-2xl shadow-[0_1px_2px_rgba(0,0,0,0.02)] overflow-hidden transition-all duration-200 border border-transparent focus-within:border-[#FF6B00]/20">
                                <span className="material-symbols-outlined absolute left-4 text-[#636366]/40 text-[20px] pointer-events-none">location_on</span>
                                <input className="w-full bg-transparent border-none px-4 py-4 pl-12 text-[#1C1C1E] text-[15px] font-medium placeholder:text-[#636366]/40 focus:ring-0 outline-none" placeholder="Postal code" type="text" />
                            </div>
                        </div>
                    </section>

                    <section className="space-y-4">
                        <h3 className="text-[14px] font-bold text-[#1C1C1E] tracking-widest uppercase border-l-2 border-[#FF6B00]/30 pl-4">Creator Details</h3>
                        <div className="relative flex items-center bg-white rounded-2xl shadow-[0_1px_2px_rgba(0,0,0,0.02)] overflow-hidden transition-all duration-200 border border-transparent focus-within:border-[#FF6B00]/20 group">
                            <span className="material-symbols-outlined absolute left-4 text-[#636366]/40 text-[20px] pointer-events-none">category</span>
                            <select className="w-full bg-transparent border-none px-4 py-4 pl-12 text-[#1C1C1E] text-[15px] font-medium placeholder:text-[#636366]/40 focus:ring-0 outline-none appearance-none cursor-pointer" defaultValue="">
                                <option disabled value="">Content niche</option>
                                <option value="beauty">Beauty &amp; Cosmetics</option>
                                <option value="fashion">Fashion &amp; Style</option>
                                <option value="tech">Consumer Tech</option>
                                <option value="fitness">Fitness &amp; Wellness</option>
                                <option value="lifestyle">Lifestyle</option>
                            </select>
                            <div className="absolute right-4 pointer-events-none text-[#636366]/40">
                                <span className="material-symbols-outlined text-[20px]">expand_more</span>
                            </div>
                        </div>
                    </section>

                    <section className="space-y-4">
                        <h3 className="text-[14px] font-bold text-[#1C1C1E] tracking-widest uppercase border-l-2 border-[#FF6B00]/30 pl-4">Liveness Check</h3>
                        <div className="grid grid-cols-3 gap-4">
                            <div className="space-y-3">
                                <button className="w-full aspect-square bg-white/70 backdrop-blur-md rounded-2xl flex flex-col items-center justify-center gap-2 border border-white shadow-[0_4px_20px_rgba(0,0,0,0.03)] active:scale-95 transition-all relative overflow-hidden">
                                    <span className="material-symbols-outlined text-[#D1D5DB] text-[40px] opacity-40">face</span>
                                    <div className="absolute bottom-2 right-2 w-5 h-5 bg-[#2D6A6A] rounded-full flex items-center justify-center text-white shadow-sm">
                                        <span className="material-symbols-outlined text-[12px] font-bold">check</span>
                                    </div>
                                </button>
                                <p className="text-[11px] font-bold text-[#636366]/60 text-center uppercase tracking-wider">Front</p>
                            </div>
                            <div className="space-y-3">
                                <button className="w-full aspect-square bg-white/70 backdrop-blur-md rounded-2xl flex flex-col items-center justify-center gap-2 border border-white shadow-[0_4px_20px_rgba(0,0,0,0.03)] active:scale-95 transition-all relative overflow-hidden">
                                    <span className="material-symbols-outlined text-[#D1D5DB] text-[40px] opacity-40">face</span>
                                    <div className="absolute bottom-2 right-2 w-5 h-5 bg-[#2D6A6A] rounded-full flex items-center justify-center text-white shadow-sm">
                                        <span className="material-symbols-outlined text-[12px] font-bold">check</span>
                                    </div>
                                </button>
                                <p className="text-[11px] font-bold text-[#636366]/60 text-center uppercase tracking-wider">Left</p>
                            </div>
                            <div className="space-y-3">
                                <button className="w-full aspect-square bg-white/70 backdrop-blur-md rounded-2xl flex flex-col items-center justify-center gap-2 border border-white shadow-[0_4px_20px_rgba(0,0,0,0.03)] active:scale-95 transition-all relative overflow-hidden">
                                    <span className="material-symbols-outlined text-[#D1D5DB] text-[40px] opacity-40">face</span>
                                    <div className="absolute bottom-2 right-2 w-5 h-5 bg-[#2D6A6A] rounded-full flex items-center justify-center text-white shadow-sm">
                                        <span className="material-symbols-outlined text-[12px] font-bold">check</span>
                                    </div>
                                </button>
                                <p className="text-[11px] font-bold text-[#636366]/60 text-center uppercase tracking-wider">Right</p>
                            </div>
                        </div>
                        <p className="text-[12px] text-[#636366] mt-2 ml-1 leading-relaxed italic text-center">Take clear selfies in good lighting for faster approval.</p>
                    </section>

                    <section className="space-y-4">
                        <div className="flex items-baseline justify-between">
                            <h3 className="text-[14px] font-bold text-[#1C1C1E] tracking-widest uppercase border-l-2 border-[#FF6B00]/30 pl-4">Tax Information</h3>
                            <span className="text-[10px] font-extrabold text-[#636366]/40 uppercase tracking-widest">Optional</span>
                        </div>
                        <div className="space-y-2">
                            <div className="relative flex items-center bg-white rounded-2xl shadow-[0_1px_2px_rgba(0,0,0,0.02)] overflow-hidden transition-all duration-200 border border-transparent focus-within:border-[#FF6B00]/20">
                                <span className="material-symbols-outlined absolute left-4 text-[#636366]/40 text-[20px] pointer-events-none">description</span>
                                <input className="w-full bg-transparent border-none px-4 py-4 pl-12 text-[#1C1C1E] text-[15px] font-medium placeholder:text-[#636366]/40 focus:ring-0 outline-none" placeholder="VAT / ID Number (optional)" type="text" />
                            </div>
                            <p className="text-[12px] text-[#636366] mt-2 ml-1 leading-relaxed">Used for secure high-value payouts and tax-compliant transfers</p>
                        </div>
                    </section>

                </div>
            </main>

            <footer className="fixed bottom-0 left-0 right-0 max-w-[480px] mx-auto px-6 pb-8 pt-10 bg-gradient-to-t from-[#F5F7FA] via-[#F5F7FA]/95 to-transparent z-40 pointer-events-none">
                <div className="pointer-events-auto">
                    <Link href="/application-status" className="w-full h-[62px] bg-gradient-to-br from-[#FF8C33] to-[#FF6B00] text-white font-bold text-[17px] rounded-[24px] shadow-[0_10px_25px_-5px_rgba(255,107,0,0.35)] flex items-center justify-center gap-2 transition-all active:scale-[0.97] hover:brightness-105">
                        Submit for Review
                        <span className="material-symbols-outlined text-[20px] font-bold">send</span>
                    </Link>
                    <div className="flex items-center justify-center gap-2 mt-5 opacity-60">
                        <span className="material-symbols-outlined text-[14px]">lock</span>
                        <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#636366]">
                            SECURED BY FLUURA ENCRYPTION
                        </p>
                    </div>
                </div>
            </footer>
        </div>
    );
}
