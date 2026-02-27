import Link from "next/link";

export default function CampaignFeed() {
    const campaigns = [
        {
            brand: "Stride Athletics",
            campaign: "Summer Fitness Launch",
            tag: "Trending",
            img: "https://lh3.googleusercontent.com/aida-public/AB6AXuB91Xteger2P2SNJiVbBXiB_-RhjHMPbwvUYx4w9ZTqWrVXRZ87aFs1UFZA4VLLZPAlq8oZz0ayUk1i7RH3UnlkkLFLpR4LBsC-54RLsCTk6Pd4VE-YxhcWMVVtVx9A7xyf8h6M73icE__HJ-iVeMo0CBsf_jSXklIANHVU4-MB1sDEAMwbd-jIEq1zzd_GOawmB8XVhYvdCNT1rVMV2keQjyow5j6WCIG424mTT9N05Ds6lJuu9FPjtHyl1H6ASOAUG4iqmBVIqbQ",
            payout: "₹15k - ₹20k",
            format: "UGC Video",
            spotsTotal: 20,
            spotsFilled: 12,
            location: "India",
            slotsLeft: 8,
            formatIcon: "videocam"
        },
        {
            brand: "Aura Chrono",
            campaign: "Classic Collection",
            tag: "New",
            img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDBfS7j6w7fLHdITKAtoIVIi-z2bZZHgtx_x9FaV64Zlloq2c4Xkk2-8qCFFTMgMLG_EJ2BfwKCeasKPPT7GtQXd8iMiAVjavwnqAGCDWiJiyETz89h6m-kJ8CB34luMcz0626X91_hRYIVlxSRfCogMBuDP_7RUViBtkp2NPfnjto0zRHqAPlz259Mr7jMwkOQxm0GJDqoKIRcymlrf3E99eQvXyvh86m2QTQqstDHWDkqpV4W6Gr8psP56cxZRorvszaQsGId3tc",
            payout: "₹12k - ₹18k",
            format: "Product Shoot",
            spotsTotal: 15,
            spotsFilled: 5,
            location: "Mumbai",
            slotsLeft: 10,
            formatIcon: "photo_camera"
        },
        {
            brand: "Lumina Glow",
            campaign: "Summer Skincare",
            tag: "Hot",
            img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAOhWct35eCW0t_9HtuFX01hjyzEZlJY8_cS1Ou2kmTPKQHa7WaixqC2VYyzhPi8QOnppQe235mNHkR_CseNA5mp00tLaZOP0me6CxKOlm6BVjKJ3F76Ondprx8wgNqlvjUMceupeX8wdzlimSuI1cQiES8kP9AzlCT82xrRQLU0iYDUYsXYMRltuB9BsrVRvsqb-UTv3Y52ZfDYQHRvlm37V6oVVHHmpL54s8n49IEb5cWIpDUhfIKas9PPPU9MlC0UXZp-_UWEyg",
            payout: "₹18k - ₹25k",
            format: "Reels Series",
            spotsTotal: 30,
            spotsFilled: 24,
            location: "Pan India",
            slotsLeft: 6,
            formatIcon: "video_stable"
        },
        {
            brand: "Urban Beats",
            campaign: "Headphone Series",
            tag: "Premium",
            isIcon: true,
            iconName: "shopping_bag",
            payout: "₹20k - ₹35k",
            format: "Tech Review",
            spotsTotal: 25,
            spotsFilled: 10,
            location: "Bangalore",
            slotsLeft: 15,
            formatIcon: "rate_review"
        },
        {
            brand: "EcoHome",
            campaign: "Green Living Campaign",
            tag: "New",
            isIcon: true,
            iconName: "spa",
            payout: "₹10k - ₹15k",
            format: "Static Post",
            spotsTotal: 10,
            spotsFilled: 2,
            location: "Chennai",
            slotsLeft: 8,
            formatIcon: "photo_library"
        },
        {
            brand: "FitFuel Pro",
            campaign: "Protein Snacks",
            tag: "Fast",
            isIcon: true,
            iconName: "restaurant",
            payout: "₹12k - ₹18k",
            format: "Unboxing",
            spotsTotal: 50,
            spotsFilled: 45,
            location: "Pune",
            slotsLeft: 5,
            formatIcon: "movie"
        },
        {
            brand: "Vibe Wear",
            campaign: "Autumn Styles",
            tag: "Top",
            isIcon: true,
            iconName: "styler",
            payout: "₹8k - ₹12k",
            format: "Outfit Reel",
            spotsTotal: 40,
            spotsFilled: 15,
            location: "Delhi NCR",
            slotsLeft: 25,
            formatIcon: "video_file"
        },
        {
            brand: "Glow Up Co",
            campaign: "Brightening Serum",
            tag: "Trending",
            isIcon: true,
            iconName: "face",
            payout: "₹15k - ₹22k",
            format: "Tutorial",
            spotsTotal: 20,
            spotsFilled: 8,
            location: "Global",
            slotsLeft: 12,
            formatIcon: "play_circle"
        },
    ];

    return (
        <div className="bg-app-bg text-charcoal-header min-h-screen pb-32 overflow-x-hidden font-display">
            <header className="sticky top-0 z-50 glass-header border-b border-gray-100 px-5 py-4">
                <div className="flex items-center justify-between max-w-md mx-auto">
                    <div className="flex items-center gap-3">
                        <div className="size-9 rounded-full bg-cover bg-center border border-white shadow-sm" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAGCxGfDrdnfHjLKI1to4E_5AJIV9PDiSUMwdIBjR3Y3F1V7iAt8ft3fi4fC0_knwDhBv0l-5PaGm-3o2TQVlDX_n3hUv9Z_Cbkbjx32QXt-IqD-X7E9UC7HpNHEo_2vuauIjjCqT4hgEBsJhohVbyRuzRyaDhMPEds22jgaamQed9xjkl_vpwH590fLXWwWzE-oxNi9KcTImB9cxDQm35pkBfez7KBffeRdL31v4j0fXyI8Rp-9yHPMURC_EbrH2stgxpa7bNZoso")' }}></div>
                        <h1 className="text-xl font-extrabold text-charcoal-header flex items-baseline leading-none tracking-tighter">fluura<span className="text-brand-teal text-2xl">.</span></h1>
                    </div>
                    <div className="bg-white flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-gray-100 shadow-sm">
                        <span className="text-sm font-bold text-charcoal-header tracking-tight">₹84,250</span>
                        <div className="size-5 rounded-full bg-brand-teal flex items-center justify-center">
                            <span className="material-symbols-outlined !text-[12px] text-white">account_balance_wallet</span>
                        </div>
                    </div>
                </div>
            </header>
            <main className="max-w-md mx-auto px-5 pt-6">
                <section>
                    <div className="flex items-center justify-between mb-6 px-1">
                        <div className="flex items-center gap-2">
                            <h2 className="text-2xl font-extrabold tracking-tight text-charcoal-header">Active Campaigns</h2>
                            <span className="bg-brand-teal/10 text-brand-teal text-[12px] font-bold px-2 py-0.5 rounded-full">12</span>
                        </div>
                        <button className="size-10 flex items-center justify-center rounded-full bg-white border border-gray-200 shadow-sm">
                            <span className="material-symbols-outlined !text-[20px] text-gray-600">tune</span>
                        </button>
                    </div>
                    <div className="space-y-6">
                        {campaigns.map((c, idx) => (
                            <div key={idx} className="bg-white rounded-ios-card shadow-premium border border-gray-100/80 p-5">
                                <div className="flex justify-between items-start mb-6">
                                    <div className="flex items-center gap-3">
                                        <div className="size-11 rounded-xl bg-gray-50 border border-gray-100 flex items-center justify-center overflow-hidden">
                                            {c.isIcon ? (
                                                <span className="material-symbols-outlined text-gray-400">{c.iconName}</span>
                                            ) : (
                                                <img className="w-full h-full object-cover" src={c.img} alt={c.brand} />
                                            )}
                                        </div>
                                        <div>
                                            <div className="flex items-center gap-1.5">
                                                <span className="font-bold text-base text-charcoal-header tracking-tight">{c.brand}</span>
                                                <span className="material-symbols-outlined !text-[16px] text-trust-blue fill-1">verified</span>
                                            </div>
                                            <p className="text-[12px] text-text-muted font-medium">{c.campaign}</p>
                                        </div>
                                    </div>
                                    <div className="bg-orange-50 px-3 py-1.5 rounded-lg border border-orange-100">
                                        <span className="text-[10px] font-bold text-brand-orange uppercase tracking-wider">{c.tag}</span>
                                    </div>
                                </div>
                                <div className="grid grid-cols-2 gap-3 mb-6">
                                    <div className="bg-gray-50 rounded-2xl p-3 flex items-center gap-3 border border-gray-100/50">
                                        <div className="size-9 rounded-xl bg-white border border-gray-100 flex items-center justify-center shadow-sm">
                                            <span className="material-symbols-outlined text-brand-teal !text-[20px]">payments</span>
                                        </div>
                                        <div>
                                            <p className="text-[9px] text-text-muted font-bold uppercase tracking-widest">Payout</p>
                                            <p className="text-[13px] font-bold text-charcoal-header tracking-tight">{c.payout}</p>
                                        </div>
                                    </div>
                                    <div className="bg-gray-50 rounded-2xl p-3 flex items-center gap-3 border border-gray-100/50">
                                        <div className="size-9 rounded-xl bg-white border border-gray-100 flex items-center justify-center shadow-sm">
                                            <span className="material-symbols-outlined text-brand-teal !text-[20px]">{c.formatIcon}</span>
                                        </div>
                                        <div>
                                            <p className="text-[9px] text-text-muted font-bold uppercase tracking-widest">Format</p>
                                            <p className="text-[13px] font-bold text-charcoal-header tracking-tight">{c.format}</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="mb-5">
                                    <div className="flex justify-between items-end mb-2">
                                        <span className="text-[12px] font-bold text-charcoal-header">Selection Progress</span>
                                        <span className="text-[12px] font-bold text-brand-teal">{c.spotsFilled}/{c.spotsTotal} Spots</span>
                                    </div>
                                    <div className="w-full h-2 teal-progress rounded-full overflow-hidden">
                                        <div className="h-full teal-fill rounded-full" style={{ width: `${(c.spotsFilled / c.spotsTotal) * 100}%` }}></div>
                                    </div>
                                </div>
                                <div className="flex flex-wrap gap-2 mb-6">
                                    <div className="bg-gray-100/60 px-3 py-1.5 rounded-full flex items-center gap-1.5">
                                        <span className="material-symbols-outlined !text-[14px] text-text-medium">location_on</span>
                                        <span className="text-[11px] font-bold text-text-medium">{c.location}</span>
                                    </div>
                                    <div className="bg-orange-50 px-3 py-1.5 rounded-full flex items-center gap-1.5">
                                        <span className="material-symbols-outlined !text-[14px] text-brand-orange">group</span>
                                        <span className="text-[11px] font-bold text-brand-orange">{c.slotsLeft} slots left</span>
                                    </div>
                                </div>
                                <div className="flex items-center justify-between pt-4 border-t border-gray-100 mb-6">
                                    <div className="flex items-center gap-4">
                                        <div className="flex items-center gap-1">
                                            <span className="material-symbols-outlined !text-[14px] text-trust-green">verified_user</span>
                                            <span className="text-[10px] font-bold text-text-medium">Payment secured</span>
                                        </div>
                                        <div className="flex items-center gap-1">
                                            <span className="material-symbols-outlined !text-[14px] text-trust-green">lock</span>
                                            <span className="text-[10px] font-bold text-text-medium">Escrow protected</span>
                                        </div>
                                    </div>
                                    <span className="material-symbols-outlined !text-[18px] text-brand-teal">shield_with_heart</span>
                                </div>
                                <Link href="/verification-required" className="w-full orange-solid shadow-btn-orange text-white py-4 rounded-ios-btn font-extrabold text-sm tracking-wide active:scale-[0.98] transition-all flex items-center justify-center">
                                    Apply Now
                                </Link>
                            </div>
                        ))}
                    </div>
                </section>
            </main>
            <div className="fixed bottom-8 left-0 right-0 z-50 px-6 pointer-events-none">
                <nav className="max-w-md mx-auto glass-pill-nav rounded-[32px] h-[76px] flex justify-between items-center px-8 pointer-events-auto shadow-ios-nav">
                    <button className="flex flex-col items-center justify-center transition-all group">
                        <span className="material-symbols-outlined !text-[28px] text-brand-orange fill-1">grid_view</span>
                        <div className="w-1.5 h-1.5 bg-brand-orange rounded-full mt-1"></div>
                    </button>
                    <button className="flex flex-col items-center justify-center group">
                        <span className="material-symbols-outlined !text-[28px] text-text-muted group-hover:text-charcoal-header transition-colors">explore</span>
                        <div className="h-1.5 mt-1"></div>
                    </button>
                    <div className="relative">
                        <button className="size-14 -mt-2 rounded-full orange-solid flex items-center justify-center text-white shadow-lg active:scale-90 transition-all border-4 border-white">
                            <span className="material-symbols-outlined !text-[30px] !font-bold">add</span>
                        </button>
                    </div>
                    <button className="flex flex-col items-center justify-center group relative">
                        <span className="material-symbols-outlined !text-[28px] text-text-muted group-hover:text-charcoal-header transition-colors">chat_bubble</span>
                        <div className="absolute top-0 right-0 size-2 bg-brand-orange rounded-full border-2 border-white"></div>
                        <div className="h-1.5 mt-1"></div>
                    </button>
                    <button className="flex flex-col items-center justify-center group">
                        <span className="material-symbols-outlined !text-[28px] text-text-muted group-hover:text-charcoal-header transition-colors">person</span>
                        <div className="h-1.5 mt-1"></div>
                    </button>
                </nav>
            </div>
        </div>
    );
}
