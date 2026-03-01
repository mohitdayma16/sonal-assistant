const Contact = () => {
  return (
    <section id="contact" className="max-w-5xl mx-auto">
      <div className="relative rounded-[4rem] bg-white/40 backdrop-blur-3xl p-16 md:p-28 border border-white shadow-2xl text-center">
        <h2 className="text-6xl md:text-8xl font-serif italic mb-10 tracking-tight text-slate-900 leading-none">
          Get in <span className="rainbow-text not-italic font-black">Touch.</span>
        </h2>

        <p className="text-xl font-light text-slate-500 mb-16 max-w-lg mx-auto leading-relaxed font-sans">
          I offer reliable, friendly assistance to make your daily life easier and stress-free. My services are available at $20 per hour, and I’m always happy to support you with whatever you need.
        </p>

        <div className="flex flex-col md:flex-row gap-8 justify-center items-center">
          <a href="tel:9173863608" className="px-12 py-6 bg-slate-900 text-white rounded-2xl font-bold text-xl hover:scale-105 transition-all shadow-xl shadow-slate-200 tracking-wider">
            917-386-3608
          </a>

          <a href="https://wa.me/19173863608" className="px-12 py-6 bg-white border border-slate-200 text-slate-900 rounded-2xl font-bold text-xl hover:border-purple-500 hover:text-purple-600 transition-all tracking-wider">
            WHATSAPP
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;