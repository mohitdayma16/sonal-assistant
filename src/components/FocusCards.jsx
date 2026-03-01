import { imgSeniors, imgProfessional } from "../assets/images";

const FocusCards = () => {
  const items = [
    {
      title: "For Seniors",
      desc: "I am very patient. I will take the time to show you how to use your phone or computer and help with your appointments.",
      img: imgSeniors,
      tag: "KIND & PATIENT",
    },
    {
      title: "For Busy Workers",
      desc: "I handle your personal to-do list so you can focus on your job. I am very organized and reliable.",
      img: imgProfessional,
      tag: "FAST & ORGANIZED",
    },
  ];

  return (
    <section className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 mb-32">
      {items.map((item, i) => (
        <div key={i} className="group relative rounded-[3rem] overflow-hidden bg-white/60 backdrop-blur-md border border-white shadow-xl flex flex-col transition-all duration-500">
          <div className="h-64 overflow-hidden relative">
            <img src={item.img} className="w-full h-full object-cover grayscale-[30%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000"/>
            <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent"></div>
          </div>
          <div className="p-10 -mt-12 relative z-10 bg-white/20 backdrop-blur-sm">
            <span className="text-[9px] font-black tracking-[0.3em] text-purple-500 mb-2 block">{item.tag}</span>
            <h3 className="text-3xl font-serif italic mb-4 text-slate-900 tracking-tight">{item.title}</h3>
            <p className="text-slate-500 leading-relaxed font-light">{item.desc}</p>
          </div>
        </div>
      ))}
    </section>
  );
};

export default FocusCards;