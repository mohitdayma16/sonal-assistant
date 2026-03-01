const Navbar = () => {
  return (
    <nav className="fixed top-0 w-full z-50 px-6 py-4">
      <div className="max-w-6xl mx-auto backdrop-blur-md bg-white/40 border border-white/60 rounded-3xl px-8 py-4 flex items-center justify-between shadow-lg shadow-slate-100/50">
        <span className="text-xl font-black tracking-widest rainbow-text uppercase italic">
          SONAL SHARMA
        </span>

        <div className="hidden md:flex gap-10 text-[10px] uppercase tracking-[0.4em] font-bold text-slate-500">
          <a href="#about" className="hover:text-purple-600 transition-colors">About</a>
          <a href="#assists" className="hover:text-purple-600 transition-colors">Assists</a>
          <a href="#contact" className="hover:text-purple-600 transition-colors underline underline-offset-8 decoration-purple-400">Contact</a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;