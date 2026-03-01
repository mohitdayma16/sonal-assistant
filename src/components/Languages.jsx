import { languages } from "../data/servicesData";

const Languages = () => {
  return (
    <section className="mb-32 overflow-hidden border-y border-slate-100 py-16 bg-white/10 backdrop-blur-sm">
      <div className="flex whitespace-nowrap">
        <div className="flex gap-24 items-center animate-scroll">
          {languages.map((lang, i) => (
            <span key={i} className="text-7xl font-serif italic text-slate-200 hover:text-purple-400 transition-colors tracking-tighter">
              {lang}
            </span>
          ))}
        </div>

        <div className="flex gap-24 items-center animate-scroll ml-24">
          {languages.map((lang, i) => (
            <span key={i + "copy"} className="text-7xl font-serif italic text-slate-200 hover:text-purple-400 transition-colors tracking-tighter">
              {lang}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Languages;