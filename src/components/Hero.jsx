import React from 'react';
import { heroData } from '../constants';
import Hero3D from './Hero3D';
import { ArrowRight, Download, Terminal, Sparkles, Mail, CheckCircle2, Cpu } from 'lucide-react';

const Hero = () => {
  return (
    <section
      id="hero"
      className="relative min-h-screen pt-28 pb-16 flex items-center justify-center overflow-hidden bg-grid-pattern bg-radial-gradient"
    >
      {/* Ambient background glow orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-purple-600/15 rounded-full blur-[120px] pointer-events-none -z-10" />
      <div className="absolute top-1/3 right-10 w-[350px] h-[350px] bg-cyan-500/10 rounded-full blur-[100px] pointer-events-none -z-10" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Headline, Bio & CTAs (Mobile: First, Desktop: Left) */}
          <div className="order-1 lg:order-1 lg:col-span-7 flex flex-col items-start space-y-6">
            
            {/* Internship Status Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-950/40 border border-purple-500/30 text-purple-300 text-xs sm:text-sm font-medium backdrop-blur-md shadow-lg shadow-purple-900/20 animate-float">
              <Sparkles className="w-4 h-4 text-purple-400" />
              <span>{heroData.badge}</span>
            </div>

            {/* Main Hero Title */}
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold font-heading text-white tracking-tight leading-[1.1]">
              Hi, I'm <br />
              <span className="text-gradient hover:opacity-90 transition-opacity">
                {heroData.name}
              </span>
            </h1>

            {/* Role & Tagline */}
            <div className="flex items-center gap-2 text-lg sm:text-xl font-semibold text-slate-300 font-mono">
              <Terminal className="w-5 h-5 text-indigo-400" />
              <span className="text-gradient-cyan">IT & Full-Stack Developer</span>
            </div>

            {/* Description */}
            <p className="text-base sm:text-lg text-slate-400 max-w-2xl leading-relaxed font-light">
              {heroData.description}
            </p>

            {/* Tech Pill Tags */}
            <div className="flex flex-wrap gap-2 pt-1">
              {['React', 'JavaScript', 'Node.js', 'Python', 'Tailwind CSS', 'Git & GitHub', 'SQL', 'Three.js'].map((tech, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1 text-xs font-mono rounded-lg bg-slate-900/80 border border-slate-800 text-slate-300 hover:border-purple-500/50 hover:text-purple-300 transition-all duration-200"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-4 w-full sm:w-auto">
              <a
                href="#projects"
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white font-semibold text-sm transition-all duration-300 shadow-xl shadow-purple-900/30 hover:shadow-purple-500/40 hover:-translate-y-1"
              >
                View Projects
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href={heroData.resumeUrl}
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-slate-900/90 border border-slate-700/80 hover:border-purple-500/50 text-slate-200 hover:text-white font-semibold text-sm transition-all duration-300 shadow-lg hover:-translate-y-1"
              >
                <Download className="w-4 h-4 text-purple-400" />
                Download CV
              </a>
            </div>

            {/* Social Links & Quick Contact */}
            <div className="flex items-center gap-6 pt-4 border-t border-slate-800/80 w-full">
              <span className="text-xs text-slate-500 uppercase tracking-wider font-mono font-semibold">
                Connect:
              </span>
              <div className="flex items-center gap-3">
                {/* GitHub Icon */}
                <a
                  href={heroData.socials.github}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2.5 rounded-xl bg-slate-900/80 border border-slate-800 text-slate-400 hover:text-purple-400 hover:border-purple-500/40 transition-all duration-200"
                  aria-label="GitHub"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                  </svg>
                </a>
                {/* LinkedIn Icon */}
                <a
                  href={heroData.socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2.5 rounded-xl bg-slate-900/80 border border-slate-800 text-slate-400 hover:text-indigo-400 hover:border-indigo-500/40 transition-all duration-200"
                  aria-label="LinkedIn"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                  </svg>
                </a>
                {/* Email Icon */}
                <a
                  href={heroData.socials.email}
                  className="p-2.5 rounded-xl bg-slate-900/80 border border-slate-800 text-slate-400 hover:text-blue-400 hover:border-blue-500/40 transition-all duration-200"
                  aria-label="Email"
                >
                  <Mail className="w-4 h-4" />
                </a>
              </div>
            </div>

          </div>

          {/* Right Column: Three.js Interactive 3D Stage (Mobile: Second/Underneath, Desktop: Right) */}
          <div className="order-2 lg:order-2 lg:col-span-5 flex flex-col items-center justify-center">
            
            {/* Visual Container with React Three Fiber Canvas */}
            <div className="relative w-full aspect-square max-w-[440px] rounded-3xl glass-panel p-4 border border-purple-500/20 flex flex-col justify-between shadow-2xl shadow-purple-950/40 overflow-hidden group">
              
              {/* Top Bar inside Showcase Box */}
              <div className="flex items-center justify-between border-b border-slate-800/80 pb-3 z-10">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-green-500/80" />
                  <span className="ml-2 text-xs font-mono text-slate-400">hero_scene.3d</span>
                </div>
                <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-purple-950/60 text-purple-300 text-[11px] font-mono border border-purple-500/30">
                  <Cpu className="w-3 h-3 text-purple-400" />
                  Three.js Active
                </div>
              </div>

              {/* Center Content: React Three Fiber 3D Canvas Viewport */}
              <div className="relative w-full flex-1 flex items-center justify-center my-2">
                <Hero3D />
              </div>

              {/* Bottom Feature Badges inside Box */}
              <div className="grid grid-cols-2 gap-2 pt-3 border-t border-slate-800/80 z-10">
                <div className="flex items-center gap-2 p-2 rounded-xl bg-slate-900/60 border border-slate-800 text-xs text-slate-300">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>3.8 CS GPA</span>
                </div>
                <div className="flex items-center gap-2 p-2 rounded-xl bg-slate-900/60 border border-slate-800 text-xs text-slate-300">
                  <CheckCircle2 className="w-3.5 h-3.5 text-purple-400" />
                  <span>Full-Stack Ready</span>
                </div>
              </div>

            </div>

            {/* Quick Stats Grid under Hero Card */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full max-w-[440px] mt-4">
              {heroData.stats.map((stat, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-2xl glass-panel text-center border border-slate-800/80 hover:border-purple-500/30 transition-colors"
                >
                  <div className="text-base sm:text-lg font-extrabold font-heading text-white text-gradient">
                    {stat.value}
                  </div>
                  <div className="text-[11px] text-slate-400 font-medium">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

          </div>

        </div>
      </div>

      {/* Scroll Down Indicator */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 hidden sm:flex flex-col items-center gap-1 opacity-75 hover:opacity-100 transition-opacity">
        <span className="text-[10px] uppercase font-mono tracking-widest text-slate-400">Scroll</span>
        <div className="w-5 h-9 rounded-full border-2 border-slate-600 flex justify-center p-1">
          <div className="w-1 h-2 bg-purple-400 rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
