import { ArrowRight } from "lucide-react";
import profileImg from "../assets/profile.png";

const About = () => {
  return (
    <section
      id="about"
      className="max-w-6xl mx-auto mb-32 p-6 md:p-12 lg:p-16 rounded-[3rem] bg-white/30 backdrop-blur-sm border border-white/60 shadow-xl shadow-slate-100/20"
    >
      <div className="flex flex-col md:flex-row items-center justify-between gap-12 lg:gap-20">

        {/* LEFT SIDE CONTENT */}
        <div className="w-full md:w-2/3 space-y-8 text-center md:text-left">

          {/* Status badge */}
          <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-white/80 border border-white shadow-sm text-slate-500 text-[9px] font-black uppercase tracking-[0.3em]">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
            Virtual & In-Person Help
          </div>

          {/* Heading */}
          <h1 className="text-5xl md:text-6xl lg:text-8xl font-serif italic tracking-tight leading-[1.1] text-slate-900">
            Hello, I'm <br />
            <span className="rainbow-text not-italic font-black tracking-tighter">
              Sonal Sharma.
            </span>
          </h1>

          {/* Description */}
          <p className="text-lg md:text-xl lg:text-2xl text-slate-500 max-w-2xl leading-relaxed font-light font-sans mx-auto md:mx-0">
            I am here to make your life easier. I help{" "}
            <span className="text-slate-900 font-medium">Senior Citizens</span>{" "}
            with technology and doctor visits, and I help{" "}
            <span className="text-slate-900 font-medium">Busy Workers</span>{" "}
            manage their daily chores and travel.
          </p>

          {/* Button */}
          <div className="flex flex-wrap gap-5 pt-4 justify-center md:justify-start">
            <a
              href="#contact"
              className="px-10 py-4 bg-slate-900 text-white font-bold rounded-2xl transition-all flex items-center gap-4 hover:bg-slate-800 hover:scale-105 active:scale-95 shadow-lg shadow-slate-300 uppercase tracking-widest text-[11px]"
            >
              Let's Talk <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* RIGHT SIDE PROFILE CARD */}
        <div className="w-full md:w-1/3 flex justify-center md:justify-end">

          <div className="relative w-48 h-64 md:w-56 md:h-72 lg:w-60 lg:h-80 rounded-[2.5rem] bg-white/40 backdrop-blur-xl border border-white/80 p-[6px] shadow-2xl shadow-slate-200/50 overflow-hidden group">

            {/* Inner frame */}
            <div className="relative w-full h-full border-2 border-dashed border-slate-200 rounded-[2rem] group-hover:border-purple-300 transition-colors bg-white/10 overflow-hidden">

              {/* PROFILE IMAGE (PERFECT CENTER) */}
              <img
                src={profileImg}
                alt="Sonal Sharma"
                className="absolute inset-0 w-full h-full object-cover rounded-[2rem]"
              />

            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default About;