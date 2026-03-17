import Overlay from "@/components/Overlay";
import Projects from "@/components/Projects";
import ScrollyCanvas from "@/components/ScrollyCanvas";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#121212] selection:bg-white selection:text-black">
      {/* 
        The ScrollyCanvas container is 500vh to allow for a long scroll sequence.
        The sticky canvas and sticky overlay live inside.
      */}
      <div className="relative w-full h-[500vh]">
        <ScrollyCanvas />
        <Overlay />
      </div>

      {/* 
        This section appears exactly after the 500vh scroll area finishes.
      */}
      <Projects />
      
      {/* Footer */}
      <footer className="py-8 text-center text-gray-500 text-sm border-t border-white/10">
        <p>© {new Date().getFullYear()} Rhuan Natan. Built with Next.js & Framer Motion.</p>
      </footer>
    </main>
  );
}
