const Footer = () => {
  return (
    <footer className="relative z-10 py-16 text-center border-t border-slate-50">
      <p className="text-[10px] font-black uppercase tracking-[0.5em] text-slate-300">
        Sonal Sharma • Daily Help • {new Date().getFullYear()}
      </p>
    </footer>
  );
};

export default Footer;