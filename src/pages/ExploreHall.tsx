import BottomNav from '../components/BottomNav';
import TopNav from '../components/TopNav';
import { Link } from 'react-router-dom';

export default function ExploreHall() {
  return (
    <div className="bg-surface text-on-surface font-body antialiased min-h-screen pb-32">
      <TopNav title="野外指南" />
      
      <main className="pt-28 px-4 md:px-8 max-w-5xl mx-auto space-y-8">
        <div className="px-2">
          <h2 className="font-headline text-4xl font-extrabold text-primary mb-2">探索大厅</h2>
          <p className="text-lg text-on-surface-variant font-medium">准备好开始下一次大发现了吗？</p>
        </div>

        <section className="bg-surface-container-lowest rounded-xl p-6 flex items-center gap-6 shadow-[0_12px_32px_rgba(68,39,28,0.06)] relative overflow-hidden group hover:scale-[1.01] transition-transform duration-300">
          <div className="absolute -right-8 -top-8 w-32 h-32 bg-tertiary-fixed rounded-full opacity-20 blur-2xl"></div>
          <div className="w-16 h-16 rounded-full bg-tertiary-container flex items-center justify-center shrink-0 shadow-inner">
            <span className="material-symbols-outlined text-4xl text-on-tertiary-container" style={{ fontVariationSettings: "'FILL' 1" }}>workspace_premium</span>
          </div>
          <div className="flex-1">
            <h3 className="font-headline text-xl font-bold text-on-surface mb-1">每日任务：树叶收藏家</h3>
            <p className="text-on-surface-variant font-medium text-sm">今天找到3片不同形状的叶子吧！</p>
          </div>
          <button className="bg-primary text-white font-headline font-bold py-3 px-6 rounded-full hover:scale-105 transition-transform shadow-lg shadow-primary/20">
            开始
          </button>
        </section>

        <section className="bg-surface-container-low rounded-xl p-8 relative overflow-hidden shadow-sm">
          <div className="flex flex-col md:flex-row gap-8 items-center relative z-10">
            <div className="flex-1 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-secondary-container text-on-secondary-container rounded-full text-xs font-bold uppercase tracking-wider font-headline">
                <span className="material-symbols-outlined text-sm">star</span> 推荐活动
              </div>
              <h2 className="font-headline text-3xl font-extrabold text-primary">植物生长日记</h2>
              <p className="text-on-surface-variant text-base leading-relaxed">看着你的小种子变成强壮的植物！每天记录水分、阳光和高度。</p>
              
              <div className="pt-4 space-y-2">
                <div className="flex justify-between text-sm font-bold text-on-surface">
                  <span>进度</span>
                  <span>完成3/10个任务</span>
                </div>
                <div className="h-4 bg-surface-container-highest rounded-full overflow-hidden">
                  <div className="h-full bg-primary rounded-full w-[30%]"></div>
                </div>
              </div>

              <Link to="/experiment" className="mt-6 inline-flex bg-gradient-to-r from-primary to-primary-dim text-white font-headline font-bold py-4 px-8 rounded-full hover:scale-105 transition-transform shadow-lg shadow-primary/30 w-full md:w-auto items-center justify-center">
                继续任务
              </Link>
            </div>
            <div className="w-full md:w-1/2 flex justify-center">
              <img 
                alt="植物新芽" 
                className="w-64 h-64 object-cover rounded-[3rem] shadow-2xl shadow-primary/20 transform rotate-2" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCHHDPDZuqZzWO3tKlg9LUoD22KQ6p06pxukWr2gNlaIr-roztjWeJAFboddGI_b_f5YedxdSpsxMqREhN4zcZbThZ0m1zxN3G0_omlQo5hR0YPTUUXgXFMAkRwxNDEmyhluMrOxK6cwDvW206C2kycmeXJMR0AmytNr-sLai9xIzWKSmfu1g2XlruJIJIwQzLtxFly6c42wzWauJhMcRAnl4hlgPT97z6yupiVKxOP9dcSjAjDZnPOTTGrEw3TV9du8aRGvb7ucQ"
              />
            </div>
          </div>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-[#ffd3c5] rounded-xl p-6 relative group cursor-pointer hover:-translate-y-1 transition-transform duration-300">
            <div className="absolute -top-3 -right-3 w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg transform rotate-12 group-hover:rotate-45 transition-transform">
              <span className="material-symbols-outlined text-2xl text-on-surface-variant">pest_control</span>
            </div>
            <div className="w-14 h-14 rounded-full bg-white/50 flex items-center justify-center mb-4">
              <span className="material-symbols-outlined text-3xl text-on-surface" style={{ fontVariationSettings: "'FILL' 1" }}>bug_report</span>
            </div>
            <h3 className="font-headline text-2xl font-bold text-on-surface mb-2">昆虫观察员</h3>
            <p className="text-on-surface-variant text-sm mb-4">在后院里寻找小虫子，并学习它们的名字。</p>
            <div className="flex items-center gap-3 text-sm font-bold text-on-surface-variant bg-white/40 rounded-full px-4 py-2 w-max">
              <span className="material-symbols-outlined text-base">check_circle</span>
              1/5 个任务
            </div>
          </div>

          <div className="bg-secondary-container rounded-xl p-6 relative group cursor-pointer hover:-translate-y-1 transition-transform duration-300">
            <div className="absolute -top-3 -right-3 w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg transform -rotate-12 group-hover:-rotate-45 transition-transform">
              <span className="material-symbols-outlined text-2xl text-secondary">explore</span>
            </div>
            <div className="w-14 h-14 rounded-full bg-white/50 flex items-center justify-center mb-4">
              <span className="material-symbols-outlined text-3xl text-on-secondary-container" style={{ fontVariationSettings: "'FILL' 1" }}>search</span>
            </div>
            <h3 className="font-headline text-2xl font-bold text-on-secondary-container mb-2">寻石小能手</h3>
            <p className="text-on-secondary-container/80 text-sm mb-4">收集五颜六色的石头，发现它们的地理秘密。</p>
            <div className="flex items-center gap-3 text-sm font-bold text-on-secondary-container bg-white/40 rounded-full px-4 py-2 w-max">
              <span className="material-symbols-outlined text-base">radio_button_unchecked</span>
              0/8 个任务
            </div>
          </div>
        </section>
      </main>
      
      <BottomNav />
    </div>
  );
}
