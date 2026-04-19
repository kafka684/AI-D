import { Link, useLocation } from 'react-router-dom';

type TopNavProps = {
  title?: string;
  transparent?: boolean;
};

export default function TopNav({ title = "野外指南", transparent = false }: TopNavProps) {
  const location = useLocation();
  const path = location.pathname;

  return (
    <>
      <header className={`fixed top-0 w-full z-50 flex justify-between items-center px-6 py-4 md:hidden
        ${transparent ? 'bg-[#fff4f1]/80 backdrop-blur-xl' : 'bg-[#fff4f1]/80 dark:bg-stone-900/80 backdrop-blur-xl bg-gradient-to-b from-[#fff4f1] to-transparent'}`}>
        <button className="text-[#006b1b] dark:text-green-400 hover:scale-105 transition-transform scale-102 duration-200">
          <span className="material-symbols-outlined text-3xl">menu</span>
        </button>
        <h1 className="text-2xl font-extrabold text-[#006b1b] dark:text-green-400 font-headline tracking-tight">{title}</h1>
        <button className="hover:scale-105 transition-transform scale-102 duration-200">
          <img 
            alt="学生个人头像" 
            className="w-10 h-10 rounded-full object-cover border-2 border-primary/10 shadow-sm"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBR8qPF2jWX-xwsDdam2gF5rF-mEC9Pe5ff-Zynzx_73KgPnfop5PueOD9ChRDPaPkrbArhSWjcs3S_hdHFcFkNXdWVEnvVRd0JUpIisAVNA60Apefo7jv4VjqrCU51A6HVrzrIrlrR_S5Dc4d79U3XjHK8a0i1RnZQZ5wTTg9rqo9xPBym8TqSK17nPFou5mobuP5G8F1B0APhe2f4T0ss4IYjYiBj_s5TqrOM2eHiEeT66-op_CphkU18b49omHdjYHk5yufqUA"
          />
        </button>
      </header>

      {/* Web Top Nav (Hidden on Mobile, Visible on md+) */}
      <nav className={`hidden md:flex fixed top-0 w-full z-50 justify-between items-center px-8 py-4 shadow-sm
        ${transparent ? 'bg-[#fff4f1]/90 backdrop-blur-xl' : 'bg-[#fff4f1]/90 backdrop-blur-xl'}`}>
        <div className="flex items-center gap-4">
          <span className="material-symbols-outlined text-primary text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>eco</span>
          <span className="text-2xl font-extrabold text-[#006b1b] font-headline">{title}</span>
        </div>
        <div className="flex gap-8">
          <Link to="/" className={`font-headline font-bold text-lg tracking-tight transition-colors ${path === '/' ? 'text-[#006b1b] border-b-2 border-primary' : 'text-[#44271c] hover:text-primary'}`}>探索</Link>
          <Link to="/experiment" className={`font-headline font-bold text-lg tracking-tight transition-colors ${path === '/experiment' ? 'text-[#006b1b] border-b-2 border-primary' : 'text-[#44271c] hover:text-primary'}`}>任务</Link>
          <Link to="/camera" className={`font-headline font-bold text-lg tracking-tight transition-colors ${path === '/camera' ? 'text-[#006b1b] border-b-2 border-primary' : 'text-[#44271c] hover:text-primary'}`}>相机</Link>
          <Link to="/report" className={`font-headline font-bold text-lg tracking-tight transition-colors ${path === '/report' ? 'text-[#006b1b] border-b-2 border-primary' : 'text-[#44271c] hover:text-primary'}`}>日记</Link>
        </div>
        <div className="w-10 h-10 rounded-full border-2 border-surface-container-lowest flex items-center justify-center bg-primary-container">
          <img 
            alt="Explorer Avatar" 
            className="w-full h-full object-cover rounded-full" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBR8qPF2jWX-xwsDdam2gF5rF-mEC9Pe5ff-Zynzx_73KgPnfop5PueOD9ChRDPaPkrbArhSWjcs3S_hdHFcFkNXdWVEnvVRd0JUpIisAVNA60Apefo7jv4VjqrCU51A6HVrzrIrlrR_S5Dc4d79U3XjHK8a0i1RnZQZ5wTTg9rqo9xPBym8TqSK17nPFou5mobuP5G8F1B0APhe2f4T0ss4IYjYiBj_s5TqrOM2eHiEeT66-op_CphkU18b49omHdjYHk5yufqUA"
          />
        </div>
      </nav>
    </>
  );
}
