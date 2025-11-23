import React, { useState, useEffect } from 'react';
import { ArrowRight, Sparkles, Plus, Code2, BrainCircuit, Activity, Globe } from 'lucide-react';

interface LandingPageProps {
  onSearch: (username: string, focus?: string) => void;
}

// Small decorative crosshair component
const Crosshair = ({ className }: { className?: string }) => (
  <div className={`absolute w-3 h-3 flex items-center justify-center pointer-events-none opacity-40 ${className}`}>
    <div className="w-full h-[1px] bg-white/50"></div>
    <div className="h-full w-[1px] bg-white/50 absolute"></div>
  </div>
);

export const LandingPage: React.FC<LandingPageProps> = ({ onSearch }) => {
  const [username, setUsername] = useState('');
  const [focus, setFocus] = useState('Overview');
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (username.trim()) {
      onSearch(username, focus);
    }
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div 
      className="bg-[#050505] text-white overflow-x-hidden font-inter relative selection:bg-[#ccff00] selection:text-black group"
      style={{
        '--mouse-x': `${mousePos.x}px`,
        '--mouse-y': `${mousePos.y}px`
      } as React.CSSProperties}
    >
      
      {/* --- BACKGROUND LAYERS (FIXED) --- */}
      
      {/* 1. Base Grid (Static) */}
      <div 
        className="fixed inset-0 z-0 pointer-events-none opacity-10"
        style={{
          backgroundImage: `
            linear-gradient(to right, #ffffff 1px, transparent 1px),
            linear-gradient(to bottom, #ffffff 1px, transparent 1px)
          `,
          backgroundSize: '3rem 3rem',
        }}
      ></div>

      {/* 2. Interactive Spotlight Grid (Revealed on Hover) */}
      <div 
        className="fixed inset-0 z-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          backgroundImage: `
            linear-gradient(to right,rgba(204, 255, 0, 0.27) 1px, transparent 1px),
            linear-gradient(to bottom,rgba(204, 255, 0, 0.27) 1px, transparent 1px)
          `,
          backgroundSize: '3rem 3rem',
          maskImage: 'radial-gradient(350px circle at var(--mouse-x) var(--mouse-y), black, transparent)',
          WebkitMaskImage: 'radial-gradient(350px circle at var(--mouse-x) var(--mouse-y), black, transparent)',
        }}
      ></div>

      {/* --- CONTENT --- */}

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-6 max-w-[1400px] mx-auto border-b border-white/5 bg-[#050505]/80 backdrop-blur-md">
        <div 
          onClick={() => window.scrollTo(0, 0)}
          className="cursor-pointer border border-white/80 px-3 py-1 text-xl font-bold tracking-wider uppercase bg-black/50 hover:bg-[#ccff00] hover:text-black hover:border-transparent transition-all"
        >
          GitLens
        </div>
        <div className="hidden md:flex items-center gap-8 text-xs font-semibold tracking-widest text-gray-300">
          <button onClick={() => scrollToSection('features')} className="hover:text-[#ccff00] transition-colors">FEATURES</button>
          <button onClick={() => scrollToSection('analysis')} className="hover:text-[#ccff00] transition-colors">HOW IT WORKS</button>
          <button onClick={() => scrollToSection('about')} className="hover:text-[#ccff00] transition-colors">ABOUT</button>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="relative z-10 max-w-[1400px] mx-auto px-6 pt-32 md:pt-40 pb-20 min-h-screen flex flex-col justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-0 items-center">
          
          {/* Left: Hero Text */}
          <div className="lg:col-span-8 flex flex-col justify-center relative">
            <div className="relative z-10">
              <h1 className="text-7xl md:text-9xl font-medium leading-[0.9] tracking-tighter text-center lg:text-left select-none">
                Unlock <br />
                <span className="relative inline-block mx-2">
                  <span className="font-serif-italic relative z-10 px-2">Code</span>
                  {/* Orbital Ring Graphic */}
                  <svg className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[160%] z-0 pointer-events-none opacity-80" viewBox="0 0 200 100">
                    <ellipse cx="100" cy="50" rx="90" ry="40" fill="none" stroke="white" strokeWidth="1.5" transform="rotate(-10 100 50)" />
                    <path d="M 190 50 Q 195 40 185 45" stroke="white" strokeWidth="1.5" fill="none" />
                    <circle cx="188" cy="48" r="2" fill="white" />
                    <circle cx="20" cy="55" r="3" fill="#ccff00" />
                  </svg>
                  <div className="absolute -top-4 -right-4 text-[#ccff00] text-3xl">
                     <Sparkles />
                  </div>
                </span>
                <br />
                Insights
              </h1>
              
              <div className="mt-12 flex justify-center lg:justify-start">
                 <div className="flex items-center gap-3 rounded-full border border-white/20 bg-white/5 backdrop-blur-sm px-6 py-2 text-sm text-gray-300">
                   <div className="w-2 h-2 rounded-full bg-[#ccff00] animate-pulse"></div>
                   AI-Powered GitHub Profile Analysis
                 </div>
              </div>
            </div>
          </div>

          {/* Right: The Lime Card */}
          <div className="lg:col-span-4 flex justify-center lg:justify-end items-start relative mt-8 lg:mt-0">
            <div className="bg-[#ccff00] text-black p-8 rounded-[2rem] w-full max-w-md shadow-[0_20px_50px_rgba(204,255,0,0.15)] relative overflow-hidden group/card hover:shadow-[0_20px_70px_rgba(204,255,0,0.3)] transition-shadow duration-500">
              
              <div className="absolute top-6 right-6">
                <Plus className="w-6 h-6 text-black/40" />
              </div>

              <h2 className="text-5xl font-medium leading-none mb-6 tracking-tight">
                Get <br /> Started
              </h2>
              
              <p className="text-black/70 mb-8 font-medium">
                Get your free developer persona report instantly.
              </p>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold uppercase tracking-wider opacity-60">GitHub Username</label>
                  <input 
                    type="text" 
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="octocat" 
                    className="w-full bg-[#b8e600] border-none rounded-lg px-4 py-3 text-lg font-medium placeholder-black/30 focus:ring-2 focus:ring-black/20 focus:outline-none transition-all"
                    required
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold uppercase tracking-wider opacity-60">Analysis Focus</label>
                  <select 
                    value={focus}
                    onChange={(e) => setFocus(e.target.value)}
                    className="w-full bg-[#b8e600] border-none rounded-lg px-4 py-3 text-lg font-medium focus:ring-2 focus:ring-black/20 focus:outline-none transition-all appearance-none cursor-pointer"
                  >
                    <option>Overview</option>
                    <option>Code Quality</option>
                    <option>Activity</option>
                    <option>Recruitment</option>
                  </select>
                </div>
                <button 
                  type="submit"
                  className="w-full mt-6 bg-black text-white hover:bg-gray-900 rounded-full py-4 font-bold tracking-wide flex items-center justify-between px-8 group-hover/card:scale-[1.02] transition-transform duration-300 cursor-pointer"
                >
                  <span>ANALYZE</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              </form>
            </div>
          </div>
        </div>
        
        {/* Intro Text */}
        <div className="max-w-4xl mx-auto px-6 text-center mt-24">
          <p className="text-xl md:text-3xl leading-tight font-light text-gray-300">
            GITLENS is a <span className="font-serif-italic text-white">smart</span> ANALYTICS TOOL that helps <br className="hidden md:block" />
            <span className="font-serif-italic text-[#ccff00]">developers</span> and <span className="uppercase tracking-widest text-sm align-middle border border-white/20 rounded-full px-2 py-1 mx-2">Recruiters</span>
            UNDERSTAND CODE <span className="font-serif-italic text-white">Better.</span>
          </p>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section id="features" className="relative z-10 py-32 border-t border-white/10 bg-[#050505]">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="mb-16">
            <h3 className="text-[#ccff00] font-mono text-sm tracking-widest mb-4">/// CAPABILITIES</h3>
            <h2 className="text-5xl md:text-7xl font-medium tracking-tighter">Deep Dive Analysis</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { 
                icon: <BrainCircuit className="w-8 h-8" />, 
                title: "AI Persona Generation", 
                desc: "Powered by Gemini 2.5, we generate a narrative developer personality based on commit history and code style." 
              },
              { 
                icon: <Code2 className="w-8 h-8" />, 
                title: "Tech Stack Profiling", 
                desc: "Instantly visualize language distribution and framework preferences across all public repositories." 
              },
              { 
                icon: <Activity className="w-8 h-8" />, 
                title: "Impact Metrics", 
                desc: "Go beyond green squares. Analyze code quality, documentation frequency, and community impact." 
              }
            ].map((feature, i) => (
              <div key={i} className="group p-8 border border-white/10 hover:border-[#ccff00] bg-white/5 hover:bg-white/10 transition-all duration-300 rounded-xl relative overflow-hidden">
                <div className="absolute top-0 left-0 w-1 h-0 bg-[#ccff00] group-hover:h-full transition-all duration-300"></div>
                <div className="mb-6 text-[#ccff00]">{feature.icon}</div>
                <h4 className="text-2xl font-bold mb-4">{feature.title}</h4>
                <p className="text-gray-400 leading-relaxed">{feature.desc}</p>
                <div className="mt-8 flex items-center text-sm font-bold text-white opacity-0 group-hover:opacity-100 transition-opacity transform translate-x-[-10px] group-hover:translate-x-0">
                  LEARN MORE <ArrowRight className="w-4 h-4 ml-2" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ANALYSIS / HOW IT WORKS SECTION */}
      <section id="analysis" className="relative z-10 py-32 bg-[#0a0a0a]">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h3 className="text-[#ccff00] font-mono text-sm tracking-widest mb-4">/// WORKFLOW</h3>
              <h2 className="text-5xl md:text-6xl font-medium tracking-tighter mb-8">From Raw Data to <br/><span className="font-serif-italic text-gray-400">Actionable Insight</span></h2>
              <div className="space-y-8">
                {[
                  { step: "01", title: "Data Ingestion", text: "We fetch public profile data, repositories, and commit history via the GitHub API." },
                  { step: "02", title: "Pattern Recognition", text: "Our engine aggregates statistics to find work habits, peak activity times, and language mastery." },
                  { step: "03", title: "Gemini Synthesis", text: "The structured data is fed into Google's Gemini 2.5 model to create a human-readable professional summary." }
                ].map((item, i) => (
                  <div key={i} className="flex gap-6 border-b border-white/10 pb-8 last:border-0">
                    <span className="text-3xl font-mono text-white/20 font-bold">{item.step}</span>
                    <div>
                      <h4 className="text-xl font-bold text-white mb-2">{item.title}</h4>
                      <p className="text-gray-400">{item.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative h-[600px] bg-[#111] rounded-2xl border border-white/10 p-8 flex items-center justify-center overflow-hidden">
               {/* Abstract Visualization */}
               <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
               <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#ccff00]/5 rounded-full blur-3xl"></div>
               
               <div className="relative z-10 text-center space-y-4">
                 <div className="inline-flex items-center justify-center w-24 h-24 rounded-2xl bg-[#1a1a1a] border border-white/20 shadow-2xl mb-8">
                    <BrainCircuit className="w-12 h-12 text-[#ccff00]" />
                 </div>
                 <div className="w-[2px] h-16 bg-gradient-to-b from-white/20 to-transparent mx-auto"></div>
                 <div className="bg-black/50 backdrop-blur border border-white/10 p-6 rounded-lg max-w-xs mx-auto">
                    <p className="font-mono text-xs text-[#ccff00] mb-2">Prompt:</p>
                    <p className="text-sm text-gray-300 italic">"Analyze user commit patterns and generate a persona..."</p>
                 </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="relative z-10 py-40 border-t border-white/10">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-6xl font-serif-italic leading-tight mb-8">
            "Code is more than just syntax. <br/> It's a reflection of thought."
          </h2>
          <p className="text-xl text-gray-400 leading-relaxed max-w-3xl mx-auto">
            We built GitLens because standard GitHub profiles don't tell the full story. 
            Recruiters see squares; we see dedication. Managers see PRs; we see problem-solving. 
            Our mission is to translate git history into human potential.
          </p>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="relative z-10 bg-[#020202] pt-24 pb-12 border-t border-white/10">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-20">
            
            {/* Brand Column */}
            <div className="md:col-span-4">
              <div className="border border-white px-4 py-2 text-2xl font-bold tracking-wider uppercase inline-block bg-white text-black mb-6">
                GitLens
              </div>
            </div>

            {/* Spacer */}
            <div className="md:col-span-2"></div>

            {/* Links */}
            <div className="md:col-span-3">
              <h4 className="text-white font-bold mb-6">Services</h4>
              <ul className="space-y-4 text-gray-400">
                <li><a href="#" className="hover:text-[#ccff00] transition-colors">Profile Analysis</a></li>
                <li><a href="#" className="hover:text-[#ccff00] transition-colors">Recruitment Reports</a></li>
                <li><a href="#" className="hover:text-[#ccff00] transition-colors">API Access</a></li>
              </ul>
            </div>

            <div className="md:col-span-3">
              <h4 className="text-white font-bold mb-6">Company</h4>
              <ul className="space-y-4 text-gray-400">
                <li><a href="#" className="hover:text-[#ccff00] transition-colors">About</a></li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/10 text-gray-500 text-sm">
            <p>©2025 GITLENS®</p>
            <Globe className="w-5 h-5 mt-4 md:mt-0 animate-pulse text-[#ccff00]" />
            <div className="flex gap-6 mt-4 md:mt-0">
               <a href="#" className="hover:text-white">Privacy</a>
               <a href="#" className="hover:text-white">Terms</a>
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
};