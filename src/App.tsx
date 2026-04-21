import { Terminal, Code2, Database, ExternalLink, Mail, ShieldCheck } from 'lucide-react';

const Portfolio = () => {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-300 font-sans selection:bg-emerald-500 selection:text-zinc-900 scroll-smooth">
      
      {/* Navigation / Top Bar */}
      <nav className="border-b border-zinc-800/50 bg-zinc-950/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-6 py-4 flex justify-between items-center">
          <span className="font-mono text-emerald-400 font-bold tracking-tighter text-xl">~/naman_neelabh $</span>
          <div className="hidden md:flex gap-6 font-mono text-sm">
            <a href="#projects" className="hover:text-emerald-400 transition-colors">./projects</a>
            <a href="#stack" className="hover:text-emerald-400 transition-colors">./stack</a>
            <a href="#contact" className="hover:text-emerald-400 transition-colors">./contact</a>
          </div>
        </div>
      </nav>

      <main className="max-w-5xl mx-auto px-6 py-20 space-y-32">
        
        {/* Hero Section */}
        <section className="space-y-8">
          <div className="inline-block px-3 py-1 border border-zinc-800 bg-zinc-900/50 text-xs font-mono text-zinc-400 rounded-sm">
            STATUS: DEPLOYING_AI_AGENTS
          </div>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white">
            Naman Neelabh. <br />
            <span className="text-zinc-600">AI Architect & Full-Stack Dev.</span>
          </h1>
          <p className="text-lg text-zinc-400 max-w-2xl leading-relaxed">
            I build high-performance backend architectures, multimodal search engines, and privacy-first LLM applications. I specialize in bridging advanced machine learning models with scalable, modern web frontends.
          </p>
          <div className="flex flex-wrap gap-4 pt-4">
            <a href="#contact" className="bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-mono font-bold px-6 py-3 transition-colors flex items-center gap-2">
              <Terminal size={18} />
              INITIATE_CONTACT
            </a>
            <a href="https://github.com/nneelabh02" target="_blank" rel="noreferrer" className="border border-zinc-800 hover:border-zinc-600 bg-zinc-900/50 px-6 py-3 font-mono transition-colors flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/>
                <path d="M9 18c-4.51 2-5-2-7-2"/>
              </svg>
              GITHUB
            </a>
          </div>
        </section>

        {/* The Grid / Projects Section */}
        <section id="projects" className="space-y-8">
          <h2 className="text-2xl font-mono text-white flex items-center gap-2">
            <span className="text-emerald-400">#</span> Project_Repositories
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Project 1: AI Finance Parser (Deployed) */}
            <div className="group border border-zinc-800 bg-zinc-900/20 p-8 hover:bg-zinc-900/50 hover:border-zinc-700 transition-all flex flex-col">
              <div className="flex justify-between items-start mb-6">
                <ShieldCheck className="text-emerald-400" size={32} />
                <a href="https://ai-finance-parser.vercel.app/" target="_blank" rel="noreferrer" className="text-zinc-500 hover:text-white transition-colors" title="View Live App">
                  <ExternalLink size={20} />
                </a>
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">AI Finance Parser</h3>
              <p className="text-zinc-400 text-sm leading-relaxed mb-6 flex-grow">
                A privacy-focused automated financial analysis tool. Uses OCR and quantized local LLMs to read, categorize, and extract structured data from sensitive bank statements with zero data leakage to external APIs.
              </p>
              <div className="flex flex-wrap gap-2 mt-auto">
                {['React', 'Local LLMs', 'OCR', 'Data Privacy', 'Vercel'].map(tech => (
                  <span key={tech} className="text-xs font-mono px-2 py-1 bg-zinc-900 border border-zinc-800 text-zinc-300">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Project 2: Visual Dictionary (GitHub) */}
            <div className="group border border-zinc-800 bg-zinc-900/20 p-8 hover:bg-zinc-900/50 hover:border-zinc-700 transition-all flex flex-col">
              <div className="flex justify-between items-start mb-6">
                <Database className="text-emerald-400" size={32} />
                <a href="https://github.com/nneelabh02/visual-dictionary" target="_blank" rel="noreferrer" className="text-zinc-500 hover:text-white transition-colors" title="View Repository">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/>
                    <path d="M9 18c-4.51 2-5-2-7-2"/>
                  </svg>
                </a>
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">Visual Dictionary</h3>
              <p className="text-zinc-400 text-sm leading-relaxed mb-6 flex-grow">
                A semantic, multimodal AI search engine. Utilizes Hugging Face CLIP embeddings and a Qdrant vector database to perform instant text-to-image and image-to-image similarity searches via an asynchronous FastAPI backend.
              </p>
              <div className="flex flex-wrap gap-2 mt-auto">
                {['Python', 'FastAPI', 'Qdrant', 'React', 'Hugging Face'].map(tech => (
                  <span key={tech} className="text-xs font-mono px-2 py-1 bg-zinc-900 border border-zinc-800 text-zinc-300">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

             {/* Project 3: AI Prompt Engineering Battle (Event) */}
             <div className="md:col-span-2 group border border-zinc-800 bg-zinc-900/20 p-8 hover:bg-zinc-900/50 hover:border-zinc-700 transition-all flex flex-col md:flex-row gap-8 items-start">
              <div className="flex-1">
                <div className="flex justify-between items-start mb-6">
                  <Code2 className="text-emerald-400" size={32} />
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">AI Prompt Engineering Battle</h3>
                <p className="text-zinc-400 text-sm leading-relaxed mb-6">
                  Architected and managed a competitive technical event for a university festival. Designed complex problem statements to test participants on advanced LLM manipulation, agentic reasoning, and deterministic output constraints.
                </p>
                <div className="flex flex-wrap gap-2">
                  {['Event Leadership', 'LLM Engineering', 'Agentic Systems', 'System Design'].map(tech => (
                    <span key={tech} className="text-xs font-mono px-2 py-1 bg-zinc-900 border border-zinc-800 text-zinc-300">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* Tech Stack Terminal */}
        <section id="stack" className="space-y-8">
           <h2 className="text-2xl font-mono text-white flex items-center gap-2">
            <span className="text-emerald-400">#</span> System_Configuration
          </h2>
          <div className="border border-zinc-800 bg-[#0c0c0c] rounded-md overflow-hidden shadow-2xl">
            <div className="bg-zinc-900 px-4 py-2 flex items-center gap-2 border-b border-zinc-800">
              <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/50"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500/20 border border-yellow-500/50"></div>
              <div className="w-3 h-3 rounded-full bg-green-500/20 border border-green-500/50"></div>
              <span className="ml-4 font-mono text-xs text-zinc-500">neofetch</span>
            </div>
            <div className="p-6 font-mono text-sm text-zinc-400 leading-relaxed">
              <div className="flex gap-4">
                <span className="text-emerald-400">OS:</span>
                <span>Arch Linux x86_64</span>
              </div>
              <div className="flex gap-4">
                <span className="text-emerald-400">Languages:</span>
                <span>Python, TypeScript, JavaScript, C++, Rust</span>
              </div>
              <div className="flex gap-4">
                <span className="text-emerald-400">Web_Stack:</span>
                <span>React, Node.js, FastAPI, Tailwind CSS</span>
              </div>
              <div className="flex gap-4">
                <span className="text-emerald-400">AI_&_Data:</span>
                <span>Qdrant (Vector DB), Local LLMs, Hugging Face</span>
              </div>
              <div className="mt-4 flex">
                 <span className="text-emerald-400 animate-pulse">█</span>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="space-y-8 pb-12">
          <h2 className="text-2xl font-mono text-white flex items-center gap-2">
            <span className="text-emerald-400">#</span> Open_Connections
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            
            <a href="mailto:nxsh0201@gmail.com" className="flex items-center gap-4 p-4 border border-zinc-800 bg-zinc-900/30 hover:bg-zinc-800/50 hover:border-zinc-600 transition-all group">
              <Mail className="text-zinc-500 group-hover:text-emerald-400 transition-colors" size={24} />
              <div>
                <p className="text-xs font-mono text-zinc-500 mb-1">EMAIL</p>
                <p className="text-sm text-zinc-300">nxsh0201@gmail.com</p>
              </div>
            </a>

            <a href="https://www.linkedin.com/in/namanneelabhdev" target="_blank" rel="noreferrer" className="flex items-center gap-4 p-4 border border-zinc-800 bg-zinc-900/30 hover:bg-zinc-800/50 hover:border-zinc-600 transition-all group">
              <svg className="text-zinc-500 group-hover:text-emerald-400 transition-colors" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                <rect x="2" y="9" width="4" height="12"></rect>
                <circle cx="4" cy="4" r="2"></circle>
              </svg>
              <div>
                <p className="text-xs font-mono text-zinc-500 mb-1">LINKEDIN</p>
                <p className="text-sm text-zinc-300">/in/namanneelabhdev</p>
              </div>
            </a>

            <a href="https://github.com/nneelabh02" target="_blank" rel="noreferrer" className="flex items-center gap-4 p-4 border border-zinc-800 bg-zinc-900/30 hover:bg-zinc-800/50 hover:border-zinc-600 transition-all group">
               <svg className="text-zinc-500 group-hover:text-emerald-400 transition-colors" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/>
                <path d="M9 18c-4.51 2-5-2-7-2"/>
              </svg>
              <div>
                <p className="text-xs font-mono text-zinc-500 mb-1">GITHUB</p>
                <p className="text-sm text-zinc-300">nneelabh02</p>
              </div>
            </a>

          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-zinc-800/50 pt-8 pb-12 flex justify-between items-center font-mono text-xs text-zinc-600">
          <p>SYSTEM UPTIME: 21_YEARS</p>
          <p>LOCATION: RAIPUR_INDIA</p>
        </footer>

      </main>
    </div>
  );
};

export default Portfolio;