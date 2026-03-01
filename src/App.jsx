import Navbar from "./components/Navbar";
import About from "./components/About";
import FocusCards from "./components/FocusCards";
import Services from "./components/Services";
import Languages from "./components/Languages";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="min-h-screen bg-white text-slate-800 selection:bg-purple-200 font-sans overflow-x-hidden relative text-[14px]">
      <Navbar />
      <main className="relative z-10 pt-40 pb-20 px-4 md:px-6">
        <About />
        <FocusCards />
        <Services />
        <Languages />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;