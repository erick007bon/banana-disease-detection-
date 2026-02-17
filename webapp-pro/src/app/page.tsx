"use client";

import { useState } from "react";
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-emerald-500/20 rounded-full blur-[100px] animate-float" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-500/20 rounded-full blur-[100px] animate-float" style={{ animationDelay: "2s" }} />
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-slate-900/60 backdrop-blur-xl">
        <div className="container-custom py-4 flex justify-between items-center">
          <div className="flex items-center gap-3 hover:scale-105 transition-transform duration-300">
            <span className="text-4xl filter drop-shadow-lg">🍌</span>
            <span className="text-2xl font-bold tracking-tight">
              <span className="text-gradient">Banana</span>
              <span className="text-slate-200">AI</span>
            </span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium tracking-wide">
            {['Características', 'Tecnología', 'Resultados'].map((item) => (
              <a 
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-slate-400 hover:text-emerald-400 transition-colors uppercase tracking-wider text-xs"
              >
                {item}
              </a>
            ))}
            <Link href="/predict" className="px-5 py-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 transition-all text-emerald-400">
              Launch App
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center pt-24 pb-12 relative z-10">
        <div className="container-custom">
          <div className="max-w-7xl mx-auto">
            {/* Title Section */}
            <div className="text-center mb-16 fade-in-up">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 mb-8 animate-float">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-sm font-medium text-emerald-400 uppercase tracking-widest">Next-Gen Agriculture AI</span>
              </div>
              
              <h1 className="text-6xl md:text-7xl lg:text-8xl font-black mb-8 leading-none tracking-tight">
                <span className="text-slate-100 block mb-2">Precision</span>
                <span className="text-gradient">Disease Detection</span>
              </h1>
              
              <p className="text-xl md:text-2xl text-slate-400 max-w-3xl mx-auto leading-relaxed font-light">
                Leveraging <span className="text-emerald-400 font-medium">State-of-the-Art CNNs</span> to protect global crop yields.
                Instant, accurate diagnosis from a single leaf image.
              </p>
            </div>

            {/* Main Content Grid */}
            <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-start">
              {/* Left - Upload Area */}
              <div className="fade-in-up delay-100">
                <div className="glass-panel rounded-3xl p-1">
                  <div className="bg-slate-900/50 rounded-[20px] p-8 border border-white/5">
                    <div className="flex justify-between items-center mb-8">
                       <h3 className="text-2xl font-bold text-white flex items-center gap-3">
                        <span className="p-2 rounded-lg bg-emerald-500/20 text-emerald-400">📸</span>
                        Live Analysis
                       </h3>
                       <div className="h-2 w-2 rounded-full bg-red-500 animate-pulse shadow-[0_0_10px_rgba(239,68,68,0.5)]" />
                    </div>
                    
                    {/* Upload Box */}
                    <div className="relative group cursor-pointer border-2 border-dashed border-slate-700 hover:border-emerald-500/50 rounded-2xl p-16 transition-all duration-300 bg-slate-800/30 hover:bg-slate-800/50">
                      <div className="absolute inset-0 bg-emerald-500/5 opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl pointer-events-none" />
                      <div className="text-center relative z-10">
                        <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-slate-800 flex items-center justify-center border border-slate-700 group-hover:border-emerald-500/30 group-hover:scale-110 transition-all duration-300 shadow-xl">
                          <span className="text-4xl">☁️</span>
                        </div>
                        <h4 className="text-xl font-bold text-white mb-2">Drop Image Here</h4>
                        <p className="text-slate-400 text-sm">Target validation: Banana Leaf (Musa sp.)</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 mt-8">
                      <div className="p-4 rounded-xl bg-slate-800/50 border border-white/5 text-center">
                        <div className="text-3xl font-bold text-white mb-1">99.8%</div>
                        <div className="text-xs text-slate-500 uppercase tracking-wider">Accuracy</div>
                      </div>
                      <div className="p-4 rounded-xl bg-slate-800/50 border border-white/5 text-center">
                        <div className="text-3xl font-bold text-emerald-400 mb-1">45ms</div>
                        <div className="text-xs text-slate-500 uppercase tracking-wider">Inference</div>
                      </div>
                    </div>
                  </div>
                </div>

                <Link href="/predict" className="btn-primary w-full mt-6 py-5 rounded-2xl text-xl font-bold text-white flex items-center justify-center gap-3 group">
                  <span>Start Diagnosis</span>
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </Link>
              </div>

              {/* Right - Neural Network Visualization */}
              <div className="fade-in-up delay-200">
                <div className="glass-panel p-8 rounded-3xl h-full relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-8 opacity-20 text-9xl font-black text-slate-700 pointer-events-none select-none">CNN</div>
                  
                  <h3 className="text-2xl font-bold mb-8 text-white flex items-center gap-3">
                    <span className="p-2 rounded-lg bg-blue-500/20 text-blue-400">🧠</span>
                    Neural Architecture
                  </h3>
                  
                  {/* Neural Network Schematic */}
                  <div className="space-y-8 relative">
                    {/* Layer 1 */}
                    <div className="flex items-center gap-6 group">
                      <div className="w-16 h-16 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center text-2xl shadow-lg relative z-10 group-hover:border-emerald-500/50 transition-colors">
                        📷
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between items-end mb-2">
                          <span className="text-emerald-400 font-mono text-xs">INPUT_LAYER</span>
                          <span className="text-slate-500 text-xs">224×224×3</span>
                        </div>
                        <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                          <div className="h-full bg-emerald-500/50 w-full neural-flow-line" />
                        </div>
                      </div>
                    </div>

                    {/* Layer 2 */}
                    <div className="flex items-center gap-6 group pl-8">
                      <div className="w-16 h-16 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center text-2xl shadow-lg relative z-10 group-hover:border-blue-500/50 transition-colors">
                        ⚙️
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between items-end mb-2">
                          <span className="text-blue-400 font-mono text-xs">MOBILENET_V2</span>
                          <span className="text-slate-500 text-xs">Feature Extraction</span>
                        </div>
                        <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                          <div className="h-full bg-blue-500/50 w-full neural-flow-line" style={{animationDelay: '-0.5s'}} />
                        </div>
                      </div>
                    </div>

                    {/* Layer 3 */}
                    <div className="flex items-center gap-6 group pl-16">
                      <div className="w-16 h-16 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center text-2xl shadow-lg relative z-10 group-hover:border-amber-500/50 transition-colors">
                        🎯
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between items-end mb-2">
                          <span className="text-amber-400 font-mono text-xs">SOFTMAX</span>
                          <span className="text-slate-500 text-xs">Classification</span>
                        </div>
                        <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                          <div className="h-full bg-amber-500/50 w-full neural-flow-line" style={{animationDelay: '-1s'}} />
                        </div>
                      </div>
                    </div>

                    {/* Vertical Connector Line */}
                    <div className="absolute top-8 left-8 w-0.5 h-[calc(100%-4rem)] bg-slate-800 -z-0" />
                  </div>

                  <div className="mt-8 pt-8 border-t border-white/5 grid grid-cols-2 gap-4">
                    <div className="text-xs text-slate-400">
                      <span className="block text-slate-600 mb-1">OPTIMIZER</span>
                      Adam (lr=0.001)
                    </div>
                    <div className="text-xs text-slate-400">
                      <span className="block text-slate-600 mb-1">LOSS FUNCTION</span>
                      Categorical Crossentropy
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Diseases Section */}
      <section className="py-24 relative z-10">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div>
              <h2 className="text-4xl font-bold text-white mb-2">Detectable Conditions</h2>
              <p className="text-slate-400">Automated classification of 4 primary classes.</p>
            </div>
            <Link href="/dataset" className="text-emerald-400 hover:text-emerald-300 text-sm font-medium flex items-center gap-2 group">
              View Dataset Specs <span className="group-hover:translate-x-1 transition-transform">→</span>
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: "Healthy",
                subtitle: "Optimum Condition",
                icon: "🌿",
                color: "text-emerald-400",
                bg: "bg-emerald-500/10",
                desc: "No pathogenic signs. Efficient photosynthesis."
              },
              {
                title: "Fusarium Wilt",
                subtitle: "Critical Threat",
                icon: "🦠",
                color: "text-red-400",
                bg: "bg-red-500/10",
                desc: "Vascular discoloration. Immediate isolation required."
              },
              {
                title: "Rhizome Rot",
                subtitle: "Root System",
                icon: "🟤",
                color: "text-orange-400",
                bg: "bg-orange-500/10",
                desc: "Soft rot in rhizome. Soil drainage issue."
              },
              {
                title: "Leaf Blight",
                subtitle: "Fungal Infection",
                icon: "🍂",
                color: "text-yellow-400",
                bg: "bg-yellow-500/10",
                desc: "Necrotic lesions. Fungicide treatment advised."
              }
            ].map((item, i) => (
              <div key={i} className="disease-card group">
                <div className={`w-14 h-14 rounded-xl ${item.bg} flex items-center justify-center text-2xl mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  {item.icon}
                </div>
                <h3 className={`text-lg font-bold ${item.color} mb-1`}>{item.title}</h3>
                <div className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-4">{item.subtitle}</div>
                <p className="text-sm text-slate-400 leading-relaxed border-t border-white/5 pt-4">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 bg-slate-900/50 py-12 relative z-10">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="text-center md:text-left">
              <div className="text-2xl font-bold text-white mb-2">BananaAI</div>
              <p className="text-slate-500 text-sm">Empowering agriculture with deep learning.</p>
            </div>
            <div className="flex gap-8 text-sm text-slate-400">
               <a href="#" className="hover:text-white transition-colors">Documentation</a>
               <a href="#" className="hover:text-white transition-colors">API</a>
               <a href="#" className="hover:text-white transition-colors">Privacy</a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
