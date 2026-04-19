import { Link, useLocation } from 'react-router-dom';

export default function BottomNav() {
  const location = useLocation();
  const path = location.pathname;

  return (
    <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 pb-8 pt-4 bg-white/40 dark:bg-stone-950/40 backdrop-blur-2xl rounded-t-[3rem] shadow-[0_-10px_40px_rgba(68,39,28,0.06)] md:hidden">
      {/* Explore */}
      <Link
        to="/"
        className={`flex flex-col items-center justify-center rounded-[2rem] transition-all px-4 py-2 ${
          path === '/' 
            ? 'bg-[#006b1b] text-white scale-110 shadow-lg shadow-green-900/20 px-6' 
            : 'text-[#44271c]/60 dark:text-stone-500 hover:bg-[#006b1b]/10 dark:hover:bg-green-900/20'
        }`}
      >
        <span className="material-symbols-outlined text-2xl" style={{ fontVariationSettings: path === '/' ? "'FILL' 1" : "'FILL' 0" }}>explore</span>
        <span className="font-headline text-[12px] font-bold uppercase tracking-wider mt-1">探索</span>
      </Link>

      {/* Mission */}
      <Link
        to="/experiment"
        className={`flex flex-col items-center justify-center rounded-[2rem] transition-all px-4 py-2 ${
          path === '/experiment' 
            ? 'bg-[#006b1b] text-white scale-110 shadow-lg shadow-green-900/20 px-6' 
            : 'text-[#44271c]/60 dark:text-stone-500 hover:bg-[#006b1b]/10 dark:hover:bg-green-900/20'
        }`}
      >
        <span className="material-symbols-outlined text-2xl" style={{ fontVariationSettings: path === '/experiment' ? "'FILL' 1" : "'FILL' 0" }}>psychology</span>
        <span className="font-headline text-[12px] font-bold uppercase tracking-wider mt-1">任务</span>
      </Link>

      {/* Camera */}
      <Link
        to="/camera"
        className={`flex flex-col items-center justify-center rounded-[2rem] transition-all px-4 py-2 ${
          path === '/camera' 
            ? 'bg-[#006b1b] text-white scale-110 shadow-lg shadow-green-900/20 px-6' 
            : 'text-[#44271c]/60 dark:text-stone-500 hover:bg-[#006b1b]/10 dark:hover:bg-green-900/20'
        }`}
      >
        <span className="material-symbols-outlined text-2xl" style={{ fontVariationSettings: path === '/camera' ? "'FILL' 1" : "'FILL' 0" }}>center_focus_strong</span>
        <span className="font-headline text-[12px] font-bold uppercase tracking-wider mt-1">相机</span>
      </Link>

      {/* Journal / Report */}
      <Link
        to="/report"
        className={`flex flex-col items-center justify-center rounded-[2rem] transition-all px-4 py-2 ${
          path === '/report' 
            ? 'bg-[#006b1b] text-white scale-110 shadow-lg shadow-green-900/20 px-6' 
            : 'text-[#44271c]/60 dark:text-stone-500 hover:bg-[#006b1b]/10 dark:hover:bg-green-900/20'
        }`}
      >
        <span className="material-symbols-outlined text-2xl" style={{ fontVariationSettings: path === '/report' ? "'FILL' 1" : "'FILL' 0" }}>auto_stories</span>
        <span className="font-headline text-[12px] font-bold uppercase tracking-wider mt-1">日记</span>
      </Link>
    </nav>
  );
}
