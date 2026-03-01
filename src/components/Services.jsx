import { assists } from "../data/servicesData";

const Services = () => {
  return (
    <section id="assists" className="max-w-6xl mx-auto mb-32">
      <div className="text-center mb-20">
        <h2 className="text-[10px] uppercase tracking-[0.6em] font-black text-purple-500 mb-4">My Services</h2>
        <h3 className="text-5xl font-serif italic text-slate-900 tracking-tight">How I can help you.</h3>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {assists.map((assist, idx) => {
          const Icon = assist.icon;

          return (
            <div key={idx} className="group relative h-72 perspective-1000">
              <div className="relative w-full h-full transition-all duration-700 preserve-3d group-hover:rotate-y-12">
                <div className="absolute inset-0 p-10 rounded-[2.5rem] bg-white/60 backdrop-blur-xl border border-white shadow-md flex flex-col justify-between group-hover:opacity-0 transition-opacity duration-500">
                  <div className="p-3 w-fit rounded-xl bg-white shadow-sm text-purple-500">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-xl font-serif italic text-slate-900 mb-2">{assist.title}</h4>
                    <div className="h-0.5 w-8 bg-purple-200 group-hover:w-full transition-all duration-700"></div>
                  </div>
                </div>

                <div className="absolute inset-0 p-10 rounded-[2.5rem] bg-slate-900 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-center gap-6 text-center">
                  <p className="text-slate-300 text-lg leading-relaxed font-light italic font-serif">
                    "{assist.detail}"
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Services;