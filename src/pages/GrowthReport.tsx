import BottomNav from '../components/BottomNav';
import TopNav from '../components/TopNav';

export default function GrowthReport() {
  return (
    <div className="bg-surface text-on-surface font-body min-h-screen antialiased relative overflow-x-hidden">
      <div className="fixed top-20 left-10 w-24 h-24 bg-tertiary-fixed/20 rounded-full blur-3xl pointer-events-none z-0"></div>
      <div className="fixed bottom-40 right-10 w-40 h-40 bg-secondary-fixed/20 rounded-full blur-3xl pointer-events-none z-0"></div>
      <div className="fixed top-40 right-20 text-tertiary-fixed opacity-40 pointer-events-none z-0 transform rotate-12">
        <span className="material-symbols-outlined text-4xl">eco</span>
      </div>
      <div className="fixed bottom-60 left-12 text-secondary opacity-30 pointer-events-none z-0 transform -rotate-12">
        <span className="material-symbols-outlined text-3xl">colors_spark</span>
      </div>

      <TopNav title="自然探索指南" />

      <main className="pt-24 pb-32 px-6 max-w-4xl mx-auto relative z-10 flex flex-col gap-10">
        <div className="flex flex-col items-center text-center mt-4">
          <h2 className="font-headline text-4xl md:text-5xl font-extrabold text-on-surface mb-2 leading-tight">
            小小探险家山姆的 <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">成长报告</span>
            <span className="inline-block ml-2 text-3xl">🍃</span>
          </h2>
          <div className="w-32 h-6 bg-primary rounded-full mb-4 mx-auto opacity-90 shadow-sm flex items-center justify-center">
            <span className="text-[10px] text-white font-bold opacity-0">PROGRESS</span>
          </div>
          <p className="font-body text-lg text-on-surface-variant max-w-md mx-auto">
            快看看你的向日葵这个月长了多少呀！
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-8 bg-surface-container-lowest rounded-xl p-6 relative overflow-hidden flex flex-col">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h3 className="font-headline text-xl font-bold text-on-surface flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary">show_chart</span>
                  身高变化
                </h3>
                <p className="text-sm text-on-surface-variant font-medium">过去的4个星期</p>
              </div>
              <div className="bg-tertiary-fixed text-on-tertiary-fixed px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide flex items-center gap-1 shadow-sm">
                <span className="material-symbols-outlined text-[14px]">trending_up</span> +12 厘米
              </div>
            </div>

            <div className="relative h-64 w-full mt-auto flex items-end justify-between px-4 pb-10 border-b-2 border-outline-variant/20">
              {/* Y Axis Grid Lines */}
              <div className="absolute w-full h-full left-0 top-0 flex flex-col justify-between pointer-events-none pb-10">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="w-full border-t border-outline-variant/10"></div>
                ))}
              </div>

              {[
                { week: '第一周', val: 5, h: '30%', color: 'bg-primary/30' },
                { week: '第二周', val: 10, h: '60%', color: 'bg-primary/50' },
                { week: '第三周', val: 14, h: '82%', color: 'bg-primary/70' },
                { week: '第四周', val: 17, h: '98%', color: 'bg-primary', active: true },
              ].map((item, idx) => (
                <div key={idx} className="relative flex flex-col items-center group w-1/5 h-full justify-end">
                  {/* Height Label */}
                  <div className={`mb-2 px-2 py-1 rounded-lg text-xs font-bold shadow-sm whitespace-nowrap transition-all duration-300
                    ${item.active ? 'bg-tertiary-fixed text-on-tertiary-fixed scale-110' : 'bg-surface-container text-primary opacity-0 group-hover:opacity-100'}`}>
                    {item.val}厘米
                  </div>
                  
                  {/* Bar Pillar */}
                  <div 
                    className={`w-full max-w-[48px] rounded-t-2xl transition-all duration-700 ease-out relative
                      ${item.active ? 'shadow-[0_0_25px_rgba(0,107,27,0.3)]' : ''} ${item.color}`}
                    style={{ height: item.h }}
                  >
                    {/* Leaf Detail at top */}
                    <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-white/30 rounded-full blur-sm"></div>
                  </div>

                  <span className={`absolute -bottom-8 text-xs whitespace-nowrap transition-colors
                    ${item.active ? 'text-primary font-bold' : 'text-on-surface-variant font-medium'}`}>
                    {item.week}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="md:col-span-4 bg-secondary-fixed/30 backdrop-blur-md rounded-xl p-6 relative flex flex-col justify-center border border-secondary-fixed/50 transform rotate-1 md:-translate-y-2 hover:rotate-0 transition-all duration-300">
            <div className="absolute -top-4 -right-4 w-12 h-12 bg-tertiary-fixed rounded-full flex items-center justify-center shadow-lg shadow-tertiary-fixed/20 transform rotate-12">
              <span className="material-symbols-outlined text-on-tertiary-fixed icon-fill text-2xl">smart_toy</span>
            </div>
            <h3 className="font-headline text-lg font-bold text-on-secondary-fixed mb-3 flex items-center gap-2">
              <span className="material-symbols-outlined text-secondary text-xl">auto_awesome</span>
              AI 小助手总结
            </h3>
            <p className="font-body text-base text-on-secondary-fixed-variant leading-relaxed">
              “做得太棒啦！因为你给植物晒了足够的太阳，它现在长得超级茂盛哦！要记得继续检查泥土干不干呀。”
            </p>
            <div className="mt-4 flex gap-2">
              <span className="inline-flex items-center gap-1 bg-surface-container-lowest/60 px-2 py-1 rounded-md text-xs font-bold text-secondary-dim">
                <span className="material-symbols-outlined text-[14px]">light_mode</span> 阳光充足
              </span>
              <span className="inline-flex items-center gap-1 bg-surface-container-lowest/60 px-2 py-1 rounded-md text-xs font-bold text-primary-dim">
                <span className="material-symbols-outlined text-[14px]">water_drop</span> 水分饱满
              </span>
            </div>
          </div>

          <div className="md:col-span-12 bg-surface-container-low rounded-xl p-6 md:p-8 relative">
            <div className="absolute -top-3 left-8 bg-surface-container-lowest px-3 py-1 rounded-md transform -rotate-3 shadow-sm border border-outline-variant/20 z-20">
              <span className="font-headline text-xs font-bold text-on-surface">自然笔记</span>
            </div>
            <div className="flex justify-between items-end mb-6 pl-2">
              <h3 className="font-headline text-2xl font-bold text-on-surface">照片大合集</h3>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              <div className="relative group aspect-square rounded-lg overflow-hidden bg-surface-container shadow-sm hover:shadow-md transition-shadow">
                <img alt="Seedling" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAdzD75sDNAzPe8yC76g6UiEAnxYkrVqloKKCcXqgz4HLcDN6RLd5YpFl9yV2BErh5zfLCp6ELhsGmkwnfKkdu5UCR4NcoWdR7vTOkP8Wb5YqtohuzfzrO4vp7wbl2txj9ds6wmXTaWs6IzuEjCrr18sPR3XyiARlSeZAWryOiJ-ZYKqe6_P5MIjMGdn1LiUk1SDzAHxW4uMOr3tGLa-ZYGKcsCYiq6HCggBMEQrVfuzXbHlOsMuMPh5Q7yf-MpSKHGANgf-HN6KQ"/>
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-3">
                  <span className="text-white font-headline text-sm font-bold">第一周</span>
                </div>
              </div>

              <div className="relative group aspect-square rounded-lg overflow-hidden bg-surface-container shadow-sm hover:shadow-md transition-shadow transform md:translate-y-2">
                <img alt="Small Plant" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD8gcaf588hFenk5YYWInrpniAKV8cWoO0bf4xlQZhI5Plfmf12afP9sgJkXk8h9htoY4YPD8DDBgKIBucQaCiH_veGcylx0prYgNKpUg_1YHOJjr1gTh1iwAhtsqYOTr59lljozFbHB0OMWrgMPaIXJEzORaofHhvV7hn0fXTuEpppoZWItir7rrCdUJSJLJBCy8seWknq1T6TCkjmC8zEuGlnMKfY-74T5TG4u5i2-Nk9JYpCAWo4i_i74cQe-CDa2h2uz5gFrw"/>
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-3">
                  <span className="text-white font-headline text-sm font-bold">第二周</span>
                </div>
              </div>

              <div className="relative group aspect-square rounded-lg overflow-hidden bg-surface-container shadow-sm hover:shadow-md transition-shadow">
                <img alt="Growing Plant" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBQH-AXup8C0GdgoS_1oJLqj-Faisoq0xJ1WF567aJNXKvO8ifp0WRzESuF36VNYMOCA_dn0_CgYRhDGdptldgwCMZsFVW-aMhnWCNbGSoufoR0HwfUh8i8weFc1zOcdnp7Vj-mAy-vL01DHSWu1cn7Ikmdm2G34wdlX9JSdjFhH9-WxzfoqtHFm4jyUdpflAEPixk7TRpeKfyQ14rTIkC_yTSj942iURSMpF1CFGuZ2GymHtRJ0BLyPEhGiKqb97Om-WZe_cw67w"/>
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-3">
                  <span className="text-white font-headline text-sm font-bold">第三周</span>
                </div>
              </div>

              <div className="relative group aspect-square rounded-lg overflow-hidden bg-surface-container shadow-sm hover:shadow-md transition-shadow transform md:-translate-y-2">
                <div className="absolute top-2 right-2 z-10 bg-tertiary-fixed text-on-tertiary-fixed w-8 h-8 rounded-full flex items-center justify-center shadow-md">
                  <span className="material-symbols-outlined text-sm icon-fill">star</span>
                </div>
                <img alt="Mature Plant" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" src="https://lh3.googleusercontent.com/aida-public/AB6AXuClYfNWu0h2ztESpjAtdRrwS1vcT9BJk96QlkQ9IRF7P0CD0o5YPnuFd1p5EgZBrpIM93k-DldoITuARTe4OcUze9p5graMG3L80_lVCFm2gIDGJTlP2MDnN8niQPei8DdHDSXhPTVejnoUgdZsCXcBshXm6f1vzx_hjWBFygk2-lIs5TZl0j46wy9zhn98Ypzgk6TObidQsL6BBECWXQOrUmSfTSU_2EwuEmBcCRNxOc-Ad4_DeMbnSAnYwLDPPptzepZC2p68LA"/>
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-3">
                  <span className="text-white font-headline text-sm font-bold">第四周</span>
                </div>
              </div>
            </div>
          </div>
        </div> 

        <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8 pt-8 border-t-0">
          <button className="bg-gradient-to-r from-primary to-primary-dim text-white font-headline font-bold text-lg py-4 px-8 rounded-xl shadow-[0_8px_24px_rgba(0,107,27,0.2)] hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-2 group">
            <span className="material-symbols-outlined group-hover:-translate-y-1 transition-transform">send</span>
            分享给老师
          </button>
          <button className="bg-secondary-container text-on-secondary-container font-headline font-bold text-lg py-4 px-8 rounded-xl hover:bg-secondary-fixed-dim hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-2">
            <span className="material-symbols-outlined icon-fill">book</span>
            存进日记本
          </button>
        </div>
      </main>

      <BottomNav />
    </div>
  );
}
