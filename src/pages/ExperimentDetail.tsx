import BottomNav from '../components/BottomNav';
import TopNav from '../components/TopNav';
import { Link } from 'react-router-dom';

export default function ExperimentDetail() {
  return (
    <div className="bg-background text-on-background min-h-screen pb-24 md:pb-0 pt-[72px]">
      <TopNav title="观察指南" />
      
      <main className="max-w-3xl mx-auto px-4 md:px-6 py-8">
        <section className="mb-12 relative">
          <div className="absolute -top-4 -right-4 z-10 w-24 h-24 bg-tertiary-fixed rounded-full blur-2xl opacity-40"></div>
          <h1 className="font-headline text-[3.5rem] leading-tight font-extrabold text-on-background mb-4">
            我的小豆苗
          </h1>
          <p className="text-lg text-on-surface-variant max-w-lg mb-8">
            欢迎回来，小探险家！我们今天来看看小豆苗长得怎么样啦。
          </p>

          <div className="bg-surface-container-highest rounded-xl p-8 relative overflow-hidden transform -rotate-1">
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <span className="material-symbols-outlined text-[120px]" style={{ fontVariationSettings: "'FILL' 1" }}>psychology</span>
            </div>
            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/40 backdrop-blur-md rounded-full text-primary-dim font-bold text-sm tracking-wide uppercase mb-4 shadow-[0_4px_12px_rgba(68,39,28,0.06)]">
                <span className="material-symbols-outlined text-base">flag</span>
                当前任务
              </div>
              <h2 className="font-headline text-2xl font-bold text-on-background mb-6">
                给小豆苗量量身高
              </h2>
              <Link to="/camera" className="w-full md:w-auto bg-gradient-to-r from-primary to-primary-dim text-white font-bold py-4 px-8 rounded-xl hover:scale-[1.02] transition-transform shadow-lg shadow-primary/20 flex items-center justify-center gap-3">
                <span className="material-symbols-outlined">center_focus_strong</span>
                开启智能测量
              </Link>
            </div>
          </div>
        </section>

        <section className="mb-12">
          <h3 className="font-headline text-xl font-bold text-on-background mb-6">成长历程</h3>
          <div className="bg-surface-container-low rounded-xl p-6 md:p-8">
            <div className="flex flex-col md:flex-row justify-between relative">
              <div className="hidden md:block absolute top-1/2 left-10 right-10 h-1 bg-outline-variant/30 -translate-y-1/2 z-0"></div>
              
              <div className="relative z-10 flex flex-col items-center mb-8 md:mb-0">
                <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center text-white shadow-lg shadow-primary/20 mb-3 border-4 border-surface-container-low">
                  <span className="material-symbols-outlined text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>grass</span>
                </div>
                <span className="font-bold text-primary-dim">破土而出</span>
                <span className="text-xs text-on-surface-variant font-medium mt-1">第 3 天</span>
              </div>

              <div className="relative z-10 flex flex-col items-center mb-8 md:mb-0 scale-110">
                <div className="absolute -inset-2 bg-tertiary-fixed/20 rounded-full blur-md z-0"></div>
                <div className="w-16 h-16 rounded-full bg-tertiary-fixed flex items-center justify-center text-on-tertiary-fixed shadow-lg shadow-tertiary-fixed/30 mb-3 border-4 border-surface-container-low relative z-10">
                  <span className="material-symbols-outlined text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>eco</span>
                </div>
                <span className="font-bold text-on-background">长出真叶</span>
                <span className="text-xs text-on-surface-variant font-medium mt-1">今天</span>
              </div>

              <div className="relative z-10 flex flex-col items-center">
                <div className="w-16 h-16 rounded-full bg-surface-variant flex items-center justify-center text-on-surface-variant mb-3 border-4 border-surface-container-low">
                  <span className="material-symbols-outlined text-3xl">forest</span>
                </div>
                <span className="font-bold text-on-surface-variant">越长越高</span>
                <span className="text-xs text-on-surface-variant font-medium mt-1">即将到来</span>
              </div>
            </div>
          </div>
        </section>

        <section>
          <h3 className="font-headline text-xl font-bold text-on-background mb-6 flex items-center gap-2">
            <span className="material-symbols-outlined text-secondary">inventory_2</span>
            你需要准备
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-surface-container-lowest rounded-lg p-6 flex flex-col items-center text-center rotate-1 hover:scale-[1.02] transition-transform">
              <div className="w-12 h-12 bg-secondary-container rounded-full flex items-center justify-center text-on-secondary-container mb-4">
                <span className="material-symbols-outlined">straighten</span>
              </div>
              <span className="font-bold text-on-background">一把尺子</span>
            </div>

            <div className="bg-surface-container-lowest rounded-lg p-6 flex flex-col items-center text-center -rotate-1 hover:scale-[1.02] transition-transform">
              <div className="w-12 h-12 bg-secondary-fixed rounded-full flex items-center justify-center text-on-secondary-fixed mb-4">
                <span className="material-symbols-outlined">water_drop</span>
              </div>
              <span className="font-bold text-on-background">一杯水</span>
            </div>

            <div className="bg-surface-container-lowest rounded-lg p-6 flex flex-col items-center text-center rotate-2 hover:scale-[1.02] transition-transform">
              <div className="w-12 h-12 bg-tertiary-container rounded-full flex items-center justify-center text-on-tertiary-container mb-4">
                <span className="material-symbols-outlined">light_mode</span>
              </div>
              <span className="font-bold text-on-background">温暖的阳光</span>
            </div>
          </div>
        </section>
      </main>
      
      <BottomNav />
    </div>
  );
}
