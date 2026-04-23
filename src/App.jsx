import React from 'react';

function App() {
  const projects = [
    {
      name: "DAYUM",
      url: "https://march-portfolio-amber.vercel.app/",
      description: "March's Portfolio"
    },
    {
      name: "DANGG",
      url: "https://portfolio-one-sigma-38.vercel.app/",
      description: "Zaul's Portfolio"
    },
    {
      name: "SSIIIUUUU",
      url: "https://wedding-invitation-murex-eta.vercel.app/",
      description: "Wedding Invitation Project"
    }
  ];

  return (
    /* Deep blue gradient background */
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-950 flex flex-col items-center justify-center p-6 text-white">
      
      <header className="text-center mb-16">
        {/* Title with gradient text effect */}
        <h1 className="text-5xl font-extrabold tracking-tight sm:text-7xl bg-clip-text text-transparent bg-gradient-to-r from-blue-200 to-cyan-400">
          Portfolio Hub
        </h1>
        <p className="mt-4 text-lg text-blue-200/80">
          Welcome to the Portfolio Hub!
        </p>
      </header>

      <main className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 max-w-6xl w-full">
        {projects.map((project, index) => (
          /* Glassmorphism card effect */
          <div 
            key={index} 
            className="group flex flex-col justify-between p-8 bg-white/10 backdrop-blur-md rounded-2xl border border-white/10 hover:border-blue-400/50 transition-all duration-300 hover:-translate-y-2 shadow-2xl"
          >
            <div>
              <h2 className="text-2xl font-bold mb-2 group-hover:text-cyan-300 transition-colors">
                {project.name}
              </h2>
              <p className="text-blue-100/60 mb-6 italic">
                {project.description}
              </p>
            </div>
            <a 
              href={project.url} 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center w-full bg-cyan-500 text-slate-950 px-5 py-3 rounded-xl font-bold hover:bg-cyan-400 transition-all shadow-lg shadow-cyan-500/20"
            >
              Visit Project
              <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </a>
          </div>
        ))}
      </main>

      <footer className="mt-20 text-blue-300/30 text-xs tracking-widest uppercase font-semibold">
        Built with Vite & Tailwind CSS v3
      </footer>
    </div>
  );
}

export default App;