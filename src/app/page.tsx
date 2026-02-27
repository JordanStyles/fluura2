import Image from "next/image";
import Link from "next/link";

export default function CreatorLogin() {
  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-hidden max-w-[430px] mx-auto bg-off-white shadow-2xl">
      <header className="flex items-center justify-between px-8 pt-14 pb-6 relative z-10">
        <div className="flex items-center gap-1">
          <span className="text-2xl font-extrabold tracking-tight text-brand-charcoal">
            fluura<span className="text-brand-orange">.</span>
          </span>
        </div>
        <button className="size-11 rounded-full bg-white border border-border-light shadow-sm flex items-center justify-center active:scale-95 transition-all">
          <span className="material-symbols-outlined text-brand-charcoal text-[22px] font-light">menu</span>
        </button>
      </header>
      <main className="flex-1 px-8 pb-12 relative z-10">
        <div className="flex justify-center mb-6">
          <div className="bg-white px-4 py-1.5 rounded-full flex items-center gap-2 border border-border-light shadow-sm">
            <span className="material-symbols-outlined text-[16px] text-[#34C759] fill-1">verified</span>
            <span className="text-[10px] font-bold text-slate-500 tracking-[0.1em] uppercase">Verified Creator Network</span>
          </div>
        </div>
        <div className="text-center mb-10">
          <h1 className="text-brand-charcoal text-[42px] font-black tracking-tighter leading-[0.95] mb-5 kerning-optimized">
            Build your <br /><span className="text-orange-gradient">Career with Real Brands.</span>
          </h1>
          <p className="text-slate-500 text-[16px] leading-relaxed max-w-[300px] mx-auto font-normal tracking-tight">
            Verified creator network. Secure campaigns. Real partnerships.
          </p>
        </div>
        <div className="grid grid-cols-3 gap-3 mb-8">
          <div className="white-card rounded-[24px] p-5 flex flex-col items-center gap-2.5 active:bg-slate-50 transition-colors">
            <div className="text-brand-orange">
              <span className="material-symbols-outlined text-[28px] font-light">auto_videocam</span>
            </div>
            <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">UGC</span>
          </div>
          <div className="white-card rounded-[24px] p-5 flex flex-col items-center gap-2.5 active:bg-slate-50 transition-colors">
            <div className="text-brand-orange">
              <span className="material-symbols-outlined text-[28px] font-light">dynamic_feed</span>
            </div>
            <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Reels</span>
          </div>
          <div className="white-card rounded-[24px] p-5 flex flex-col items-center gap-2.5 active:bg-slate-50 transition-colors">
            <div className="text-brand-orange">
              <span className="material-symbols-outlined text-[28px] font-light">filter_frames</span>
            </div>
            <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Static</span>
          </div>
        </div>
        <div className="glass-stats rounded-[28px] p-7 mb-10 shadow-sm border border-slate-200">
          <div className="grid grid-cols-3 gap-0 divide-x divide-slate-300">
            <div className="text-center px-1">
              <p className="text-[20px] font-bold text-brand-charcoal tracking-tighter">12k<span className="text-brand-orange text-xs align-top">+</span></p>
              <p className="text-[8px] text-slate-500 font-bold uppercase tracking-[0.15em] mt-1">Collabs</p>
            </div>
            <div className="text-center px-1">
              <p className="text-[20px] font-bold text-brand-charcoal tracking-tighter">4.2M</p>
              <p className="text-[8px] text-slate-500 font-bold uppercase tracking-[0.15em] mt-1">Payouts</p>
            </div>
            <div className="text-center px-1">
              <p className="text-[20px] font-bold text-brand-charcoal tracking-tighter">99.8<span className="text-brand-orange text-xs align-top">%</span></p>
              <p className="text-[8px] text-slate-500 font-bold uppercase tracking-[0.15em] mt-1">Success</p>
            </div>
          </div>
        </div>
        <div className="space-y-6 mb-16">
          <div className="relative">
            <label className="absolute -top-2 left-6 px-2 bg-white text-slate-400 text-[9px] font-bold uppercase tracking-widest z-10 rounded-full border border-slate-100 shadow-sm">Secure Access</label>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 flex items-center pl-6 pointer-events-none">
                <span className="text-lg font-semibold tracking-tight text-slate-400 border-r border-slate-200 pr-4 mr-4">+1</span>
              </div>
              <input className="w-full bg-soft-gray border border-slate-200 rounded-[24px] h-[72px] pl-24 pr-6 text-xl font-medium text-brand-charcoal outline-none focus:border-brand-orange/30 focus:bg-white transition-all placeholder:text-slate-300 tracking-tight" placeholder="000 000 0000" type="tel" />
            </div>
          </div>
          <Link href="/campaign-feed" className="cinematic-button w-full text-white font-bold text-[17px] h-[72px] rounded-[24px] shadow-glow-orange flex items-center justify-center gap-3 relative overflow-hidden group">
            <span className="relative z-10">Get access code</span>
            <span className="material-symbols-outlined text-[22px] font-light relative z-10 group-hover:translate-x-1 transition-transform">arrow_forward</span>
          </Link>
          <div className="flex items-center justify-center gap-2 opacity-60">
            <span className="material-symbols-outlined text-slate-400 text-[14px] fill-1">lock</span>
            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-[0.15em]">End-to-End Encrypted Link</p>
          </div>
        </div>
        <div className="space-y-8">
          <div className="flex items-end justify-between px-1">
            <div className="space-y-0.5">
              <h3 className="text-[10px] font-black text-brand-orange uppercase tracking-[0.25em]">Success Portfolio</h3>
              <p className="text-3xl font-black text-elite-gradient tracking-tighter">Elite Outcomes</p>
            </div>
            <div className="flex gap-2 pb-2">
              <div className="w-10 h-1.5 bg-brand-orange rounded-full"></div>
              <div className="w-1.5 h-1.5 bg-slate-200 rounded-full"></div>
              <div className="w-1.5 h-1.5 bg-slate-200 rounded-full"></div>
            </div>
          </div>
          <div className="flex gap-6 overflow-x-auto no-scrollbar pb-10 snap-x snap-mandatory -mx-8 px-8">
            <div className="snap-center relative min-w-[310px] aspect-[4/5] rounded-[40px] overflow-hidden group shrink-0 shadow-glossy-depth border-2 border-white/40">
              <img alt="Aisha Verma" className="absolute inset-0 w-full h-full object-cover photo-bright transition-transform duration-1000 group-hover:scale-110" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCd-77brlUeF7jlzdTHWAUulgdR8D8utMIDgQs2B9-kc0NDL--qwGl0q1HdSdpq68N58Jp8auiXmpnyzDkSX4HZ2XMvEMlIL-oOvgFqTPf9N0BnRy74s1D1ngY8cLQxbnDZXA3W1AyQM4Tv2lRYZvMcr_r5_Pe3Oe5442MuIKHa2JHmTcuka_dFdgU1jS5uaVk0-4d5CAPrlvbA5RRfA3Eh7xVfbyMsH6HsNZzKpXtovQBul0f2PjhZyjzjkT3G7WIsgVfcfvD4y5Q" />
              <div className="absolute inset-0 glossy-overlay z-10"></div>
              <div className="absolute top-5 left-5 z-20">
                <div className="bg-white/95 backdrop-blur-xl px-4 py-2 rounded-full border border-white/60 flex items-center gap-2 shadow-lg">
                  <span className="material-symbols-outlined text-[16px] text-brand-orange fill-1">verified</span>
                  <span className="text-[10px] font-black text-brand-charcoal uppercase tracking-[0.05em]">Verified Elite</span>
                </div>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent flex flex-col justify-end p-8 z-20">
                <div className="space-y-1 transform transition-transform duration-500 group-hover:-translate-y-1">
                  <p className="text-2xl font-black text-white tracking-tight">Aisha Verma</p>
                  <p className="text-[13px] text-brand-orange-light font-bold tracking-wide flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-[14px]">trending_up</span>
                    Earned ₹85k+ this month
                  </p>
                </div>
              </div>
            </div>
            <div className="snap-center relative min-w-[310px] aspect-[4/5] rounded-[40px] overflow-hidden group shrink-0 shadow-glossy-depth border-2 border-white/40">
              <img alt="Rahul Sen" className="absolute inset-0 w-full h-full object-cover photo-bright transition-transform duration-1000 group-hover:scale-110" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAdriFZm6sFRQGCryaDvE4s8gMlx4GEwIFuzHVpdYmB5YBD8e76nef7K5XEZqfOgvby2QgS12h8kXALq6mTsSHMxO9hiUK1IqWAR0_ofmaKO2FGPequty4amCLWai9KI_QT5waDECak5qokS1MN6FFnNEHtXWX7wDSN5fy_lO2uj1Ix4eQuioQFFUi2kSgfp181gZfw4LW8rZc8bJ2sUfGuv9ZJfqT747R1SAxoL-kXSK5b5Miln0xcN3FOmt_JmO-9djmmwf8jwWk" />
              <div className="absolute inset-0 glossy-overlay z-10"></div>
              <div className="absolute top-5 left-5 z-20">
                <div className="bg-white/95 backdrop-blur-xl px-4 py-2 rounded-full border border-white/60 flex items-center gap-2 shadow-lg">
                  <span className="material-symbols-outlined text-[16px] text-brand-orange fill-1">verified</span>
                  <span className="text-[10px] font-black text-brand-charcoal uppercase tracking-[0.05em]">Verified Elite</span>
                </div>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent flex flex-col justify-end p-8 z-20">
                <div className="space-y-1 transform transition-transform duration-500 group-hover:-translate-y-1">
                  <p className="text-2xl font-black text-white tracking-tight">Rahul Sen</p>
                  <p className="text-[13px] text-brand-orange-light font-bold tracking-wide flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-[14px]">star</span>
                    4 Long-term Brand Deals
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <footer className="px-8 py-10 bg-white border-t border-slate-100 space-y-10">
        <div className="grid grid-cols-3 gap-4">
          <div className="flex flex-col items-center gap-2 group">
            <div className="p-3 rounded-2xl bg-soft-gray group-hover:bg-slate-200 transition-colors">
              <span className="material-symbols-outlined text-slate-500 text-xl font-light">verified_user</span>
            </div>
            <span className="text-[8px] text-slate-400 font-bold uppercase tracking-[0.1em] text-center leading-tight">Encrypted<br />Secure</span>
          </div>
          <div className="flex flex-col items-center gap-2 group">
            <div className="p-3 rounded-2xl bg-soft-gray group-hover:bg-slate-200 transition-colors">
              <span className="material-symbols-outlined text-slate-500 text-xl font-light">account_balance</span>
            </div>
            <span className="text-[8px] text-slate-400 font-bold uppercase tracking-[0.1em] text-center leading-tight">Global<br />Settlement</span>
          </div>
          <div className="flex flex-col items-center gap-2 group">
            <div className="p-3 rounded-2xl bg-soft-gray group-hover:bg-slate-200 transition-colors">
              <span className="material-symbols-outlined text-slate-500 text-xl font-light">support_agent</span>
            </div>
            <span className="text-[8px] text-slate-400 font-bold uppercase tracking-[0.1em] text-center leading-tight">Priority<br />Support</span>
          </div>
        </div>
        <div className="text-center space-y-6">
          <div className="flex justify-center gap-6 text-[10px] text-slate-400 font-bold uppercase tracking-[0.1em]">
            <a className="hover:text-brand-charcoal transition-colors" href="#">Legal</a>
            <a className="hover:text-brand-charcoal transition-colors" href="#">Privacy</a>
            <a className="hover:text-brand-charcoal transition-colors" href="#">Wealth</a>
          </div>
          <p className="text-[9px] text-slate-300 font-medium uppercase tracking-[0.3em]">
            © MMXXIV Fluura Luxury Partners
          </p>
        </div>
      </footer>
      <div className="h-8 flex justify-center items-end pb-2 shrink-0 bg-white">
        <div className="w-32 h-1.5 bg-slate-200 rounded-full"></div>
      </div>
    </div>
  );
}
