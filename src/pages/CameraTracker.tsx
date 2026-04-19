import BottomNav from '../components/BottomNav';
import TopNav from '../components/TopNav';
import { Link } from 'react-router-dom';

export default function CameraTracker() {
  return (
    <div className="bg-surface text-on-surface font-body h-screen w-screen overflow-hidden flex flex-col antialiased">
      <main className="relative flex-grow w-full h-full">
        <div className="absolute inset-0 w-full h-full bg-surface-container-highest z-0">
          <img 
            alt="Camera feed of a potted monstera plant" 
            className="w-full h-full object-cover" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAtDfKjpXMIxmegERu1HsdLQthH_8zVSFlSHKk1Sw8uiZkil3W0em805OHrufDKO-h7LVtgYCaPRCTCdd_U-Kb--grv3TY21tNc9agsaC9qrjqmZVXuyrG-RfrsWRx5WynpiV22_4SVwoz4pa_kumfC9XJIiDCNbp0xpGVCln7cHbkv6zoJ4C8XRI7jojEm5WDDPAGX2mu1ol7Fz_mIYQbP1dkBfgFRjZoKzos6WlnXLebU0qLIemLUZ_bwMfueEyA5bLvRq1EW3Q"
          />
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
            <div className="relative w-64 h-80 rounded-xl border-4 border-tertiary-fixed border-dashed shadow-[0_0_32px_6px_rgba(253,192,3,0.4)] flex items-center justify-center">
              <span className="material-symbols-outlined text-tertiary-fixed text-6xl" style={{ fontVariationSettings: "'FILL' 0" }}>
                center_focus_strong
              </span>
              <div className="absolute -top-2 -left-2 w-6 h-6 border-t-4 border-l-4 border-primary rounded-tl-lg"></div>
              <div className="absolute -top-2 -right-2 w-6 h-6 border-t-4 border-r-4 border-primary rounded-tr-lg"></div>
              <div className="absolute -bottom-2 -left-2 w-6 h-6 border-b-4 border-l-4 border-primary rounded-bl-lg"></div>
              <div className="absolute -bottom-2 -right-2 w-6 h-6 border-b-4 border-r-4 border-primary rounded-br-lg"></div>
            </div>
          </div>
        </div>

        <TopNav transparent={true} />

        <div className="absolute top-28 left-1/2 transform -translate-x-1/2 w-11/12 max-w-md z-40">
          <div className="bg-surface-bright/40 backdrop-blur-2xl rounded-lg p-4 shadow-[0_8px_32px_rgba(68,39,28,0.06)] flex gap-4 items-start relative border border-white/20">
            <div className="absolute -top-3 -right-3 w-10 h-10 bg-tertiary-fixed rounded-full flex items-center justify-center transform rotate-12 shadow-sm border-2 border-surface-container-lowest">
              <span className="material-symbols-outlined text-on-tertiary-fixed text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>
                eco
              </span>
            </div>
            <div className="w-10 h-10 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center flex-shrink-0">
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
                smart_toy
              </span>
            </div>
            <div>
              <h3 className="font-headline font-bold text-sm text-primary mb-1">AI 小助手说：</h3>
              <p className="font-body text-body-lg text-on-surface font-medium">你的植物看起来很健康哦！这周长高了 2 厘米呢！🌱</p>
            </div>
          </div>
        </div>

        <div className="absolute bottom-28 w-full z-40 px-6 flex flex-col items-center gap-6">
          <div className="bg-surface-container-lowest/90 backdrop-blur-sm rounded-full px-6 py-2 shadow-sm">
            <p className="font-headline font-bold text-primary tracking-wide uppercase text-sm">拍照并记录</p>
          </div>
          <div className="flex justify-between items-end w-full max-w-md mx-auto">
            <button className="w-16 h-16 rounded-xl overflow-hidden border-4 border-surface-container-lowest shadow-sm hover:scale-105 transition-transform bg-surface-container-high flex-shrink-0 relative">
              <img 
                alt="Previous photo of a plant" 
                className="w-full h-full object-cover" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuA0Ns4UZmp88ZjXD6XOciR160cae1gLKODFizgPcsQcvQ-ywcIFOrcjMvy7WzZ08Qwn3NnIWnwLenLeUGvzD6oFbFOrd2zWJ9hQ-PFKiAS2IRPJk9q5msixSxkccKFPaxj2HwRyXOX2uDzUlAycqVnDJdJOurCblEyWx3yezWbR4pL2gcDzqq4Q7pmQGgkiitq_l70vpnupiuyC23XPvX8wzREqrdLynTReW-uabySdq36OWTHCWPAlfYj5QC7k7pFOUt7-TMfaIw"
              />
              <div className="absolute inset-0 bg-surface/20 flex items-center justify-center">
                <span className="material-symbols-outlined text-surface-container-lowest drop-shadow-md">photo_library</span>
              </div>
            </button>

            <Link to="/report" className="w-24 h-24 rounded-[3rem] bg-gradient-to-br from-primary to-primary-dim shadow-[0_8px_32px_rgba(0,107,27,0.3)] flex items-center justify-center hover:scale-105 active:scale-95 transition-all group relative border-4 border-surface-container-lowest">
              <span className="material-symbols-outlined text-surface-container-lowest text-5xl group-hover:rotate-12 transition-transform" style={{ fontVariationSettings: "'FILL' 1" }}>
                local_florist
              </span>
            </Link>

            <button className="w-14 h-14 rounded-full bg-surface-container-lowest shadow-sm flex items-center justify-center text-primary hover:bg-surface-container transition-colors flex-shrink-0">
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>tune</span>
            </button>
          </div>
        </div>
      </main>

      <BottomNav />
    </div>
  );
}
