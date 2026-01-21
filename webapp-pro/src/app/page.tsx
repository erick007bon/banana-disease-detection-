"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

// Neural Network Component
const NeuralNetwork = ({ isProcessing }: { isProcessing: boolean }) => {
  const layers = [6, 10, 10, 6, 4];
  
  return (
    <div className="relative w-full h-[320px] flex items-center justify-center overflow-hidden">
      <svg className="w-full h-full" viewBox="0 0 800 320">
        {/* Connections */}
        {layers.map((neurons, layerIdx) => {
          if (layerIdx === layers.length - 1) return null;
          const nextLayerNeurons = layers[layerIdx + 1];
          const x1 = 100 + layerIdx * 150;
          const x2 = 100 + (layerIdx + 1) * 150;
          
          return Array.from({ length: neurons }).map((_, i) => {
            const y1 = 160 - (neurons - 1) * 14 + i * 28;
            return Array.from({ length: nextLayerNeurons }).map((_, j) => {
              const y2 = 160 - (nextLayerNeurons - 1) * 14 + j * 28;
              const isActive = isProcessing && Math.random() > 0.5;
              return (
                <line
                  key={`${layerIdx}-${i}-${j}`}
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke={isActive ? "#f59e0b" : "#10b981"}
                  strokeWidth={isActive ? 2 : 0.5}
                  opacity={isActive ? 1 : 0.3}
                  className={isActive ? "animate-pulse" : ""}
                />
              );
            });
          });
        })}
        
        {/* Neurons */}
        {layers.map((neurons, layerIdx) => {
          const x = 100 + layerIdx * 150;
          return Array.from({ length: neurons }).map((_, i) => {
            const y = 160 - (neurons - 1) * 14 + i * 28;
            const isActive = isProcessing && Math.random() > 0.3;
            return (
              <g key={`neuron-${layerIdx}-${i}`}>
                <circle
                  cx={x}
                  cy={y}
                  r={isActive ? 9 : 7}
                  fill={isActive ? "#f59e0b" : "#10b981"}
                  className={isActive ? "animate-pulse" : ""}
                  style={{
                    filter: isActive ? "drop-shadow(0 0 10px #f59e0b)" : "drop-shadow(0 0 5px #10b981)",
                    transition: "all 0.3s ease"
                  }}
                />
              </g>
            );
          });
        })}
        
        {/* Labels */}
        <text x="100" y="310" fill="#94a3b8" fontSize="10" textAnchor="middle">Input</text>
        <text x="250" y="310" fill="#94a3b8" fontSize="10" textAnchor="middle">Conv1</text>
        <text x="400" y="310" fill="#94a3b8" fontSize="10" textAnchor="middle">Conv2</text>
        <text x="550" y="310" fill="#94a3b8" fontSize="10" textAnchor="middle">Dense</text>
        <text x="700" y="310" fill="#94a3b8" fontSize="10" textAnchor="middle">Output</text>
      </svg>
    </div>
  );
};

// Stats Card Component
const StatCard = ({ number, label, icon }: { number: string; label: string; icon: string }) => (
  <div className="glass-card p-8 text-center card-3d">
    <div className="card-3d-inner">
      <div className="text-5xl mb-4">{icon}</div>
      <div className="stat-number">{number}</div>
      <div className="text-gray-400 text-sm mt-3 leading-relaxed">{label}</div>
    </div>
  </div>
);

// Feature Card Component
const FeatureCard = ({ icon, title, description }: { icon: string; title: string; description: string }) => (
  <div className="glass-card p-8 card-3d">
    <div className="card-3d-inner">
      <div className="text-5xl mb-5">{icon}</div>
      <h3 className="text-xl font-bold mb-3">{title}</h3>
      <p className="text-gray-400 text-sm leading-relaxed">{description}</p>
    </div>
  </div>
);

// Disease Card Component  
const DiseaseCard = ({ name, icon, color, description }: { name: string; icon: string; color: string; description: string }) => (
  <div className="glass-card p-6 hover:scale-105 transition-all duration-300 cursor-pointer group">
    <div className="flex items-center gap-4 mb-4">
      <div className={`w-16 h-16 rounded-xl flex items-center justify-center text-3xl ${color} group-hover:scale-110 transition-transform`}>
        {icon}
      </div>
      <div>
        <div className="font-bold text-lg">{name}</div>
        <div className="text-xs text-emerald-400 mt-1">Detección automática con IA</div>
      </div>
    </div>
    <p className="text-sm text-gray-400 leading-relaxed">{description}</p>
  </div>
);

// Deep Learning Concept Card
const DeepLearningCard = ({ icon, title, description }: { icon: string; title: string; description: string }) => (
  <div className="glass-card p-6 text-center hover:scale-105 transition-all">
    <div className="text-4xl mb-4">{icon}</div>
    <h4 className="font-bold text-lg mb-2">{title}</h4>
    <p className="text-sm text-gray-400 leading-relaxed">{description}</p>
  </div>
);

export default function Home() {
  const [isProcessing, setIsProcessing] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  
  useEffect(() => {
    const interval = setInterval(() => {
      setIsProcessing(prev => !prev);
    }, 3000);
    return () => clearInterval(interval);
  }, []);
  
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);
  
  return (
    <main className="min-h-screen relative">
      {/* Animated background */}
      <div 
        className="fixed inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(600px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(16, 185, 129, 0.12), transparent 40%)`
        }}
      />
      
      {/* Floating particles */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {Array.from({ length: 25 }).map((_, i) => (
          <div
            key={i}
            className="particle"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${5 + Math.random() * 5}s`,
              background: i % 3 === 0 ? '#f59e0b' : '#10b981'
            }}
          />
        ))}
      </div>
      
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass">
        <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <span className="text-3xl">🍌</span>
            <span className="font-bold text-xl gradient-text">BananaAI</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#about" className="text-gray-300 hover:text-white transition-colors">Sobre el Proyecto</a>
            <a href="#deep-learning" className="text-gray-300 hover:text-white transition-colors">Deep Learning</a>
            <a href="#diseases" className="text-gray-300 hover:text-white transition-colors">Enfermedades</a>
            <a href="#results" className="text-gray-300 hover:text-white transition-colors">Resultados</a>
          </div>
        </div>
      </nav>
      
      {/* Hero Section */}
      <section className="min-h-screen flex items-center pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left - Content */}
            <div className="fade-in-up">
              <div className="inline-block px-5 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm mb-8">
                🤖 Inteligencia Artificial para Agricultura
              </div>
              
              <h1 className="text-5xl lg:text-6xl font-bold mb-8 leading-tight">
                Detecta <span className="gradient-text">Enfermedades</span> del Banano
              </h1>
              
              <p className="text-gray-300 text-xl mb-10 leading-relaxed">
                Sistema de <strong>Deep Learning</strong> con Redes Neuronales Convolucionales 
                que analiza imágenes de hojas de banano con una precisión del{" "}
                <span className="text-emerald-400 font-bold text-2xl">100%</span>.
              </p>
              
              <div className="grid grid-cols-2 gap-6 mb-10">
                <div className="flex items-center gap-3">
                  <span className="text-emerald-400 text-xl">✓</span>
                  <span className="text-gray-300">44,000 imágenes</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-emerald-400 text-xl">✓</span>
                  <span className="text-gray-300">4 enfermedades</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-emerald-400 text-xl">✓</span>
                  <span className="text-gray-300">Transfer Learning</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-emerald-400 text-xl">✓</span>
                  <span className="text-gray-300">Análisis instantáneo</span>
                </div>
              </div>
              
              {/* Tech Stack */}
              <div className="flex flex-wrap gap-4">
                {['TensorFlow', 'Python', 'Keras', 'CNN', 'MobileNetV2'].map(tech => (
                  <span key={tech} className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-gray-400">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
            
            {/* Right - Neural Network + Button */}
            <div className="glass p-8 glow">
              <div className="text-center mb-6">
                <span className="text-xl font-bold gradient-text">Red Neuronal CNN</span>
                <p className="text-gray-400 text-sm mt-2">Arquitectura MobileNetV2</p>
              </div>
              
              <NeuralNetwork isProcessing={isProcessing} />
              
              <div className="text-center mt-6 mb-8">
                {isProcessing ? (
                  <span className="text-amber-400 animate-pulse text-lg">⚡ Procesando imagen...</span>
                ) : (
                  <span className="text-gray-400">🧠 Modelo listo para analizar</span>
                )}
              </div>
              
              {/* MAIN CTA BUTTON - Below neural network */}
              <Link href="/predict" className="btn-primary w-full text-xl justify-center py-5">
                🔍 Analizar Mi Imagen
              </Link>
            </div>
          </div>
        </div>
      </section>
      
      {/* Stats Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <StatCard number="100%" label="Precisión" icon="🎯" />
            <StatCard number="44K" label="Imágenes" icon="🖼️" />
            <StatCard number="4" label="Clases" icon="🔬" />
            <StatCard number="<1s" label="Análisis" icon="⚡" />
          </div>
        </div>
      </section>
      
      {/* Deep Learning Section */}
      <section id="deep-learning" className="py-24 bg-gradient-to-b from-transparent via-emerald-500/5 to-transparent">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6">
              🧠 <span className="gradient-text">¿Qué es Deep Learning?</span>
            </h2>
            <p className="text-gray-400 max-w-3xl mx-auto text-lg leading-relaxed">
              El Deep Learning es una rama de la Inteligencia Artificial que permite 
              a las computadoras aprender patrones complejos directamente de los datos, 
              similar a cómo funciona el cerebro humano.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-6 mb-16">
            <DeepLearningCard 
              icon="🔢"
              title="Entrada"
              description="La imagen se convierte en números (píxeles)"
            />
            <DeepLearningCard 
              icon="🔍"
              title="Convolución"
              description="Filtros detectan bordes, texturas y formas"
            />
            <DeepLearningCard 
              icon="📊"
              title="Pooling"
              description="Reduce dimensiones manteniendo lo importante"
            />
            <DeepLearningCard 
              icon="🧮"
              title="Dense"
              description="Capas densas aprenden a clasificar"
            />
            <DeepLearningCard 
              icon="🎯"
              title="Salida"
              description="Probabilidad de cada enfermedad"
            />
          </div>
          
          {/* CNN Architecture Diagram */}
          <div className="glass p-10">
            <h3 className="text-2xl font-bold text-center mb-8">
              📐 Arquitectura del Modelo CNN
            </h3>
            <div className="flex flex-wrap justify-center items-center gap-4 text-center">
              <div className="glass-card p-4 w-32">
                <div className="text-3xl mb-2">📷</div>
                <div className="text-sm font-bold">Input</div>
                <div className="text-xs text-gray-400 mt-1">224×224×3</div>
              </div>
              <div className="text-2xl text-emerald-400">→</div>
              <div className="glass-card p-4 w-32 bg-emerald-500/10">
                <div className="text-3xl mb-2">🌐</div>
                <div className="text-sm font-bold">MobileNetV2</div>
                <div className="text-xs text-gray-400 mt-1">2.2M params</div>
              </div>
              <div className="text-2xl text-emerald-400">→</div>
              <div className="glass-card p-4 w-32">
                <div className="text-3xl mb-2">📉</div>
                <div className="text-sm font-bold">GAP</div>
                <div className="text-xs text-gray-400 mt-1">Global Pool</div>
              </div>
              <div className="text-2xl text-emerald-400">→</div>
              <div className="glass-card p-4 w-32">
                <div className="text-3xl mb-2">🧮</div>
                <div className="text-sm font-bold">Dense</div>
                <div className="text-xs text-gray-400 mt-1">256 + 128</div>
              </div>
              <div className="text-2xl text-amber-400">→</div>
              <div className="glass-card p-4 w-32 bg-amber-500/10">
                <div className="text-3xl mb-2">🎯</div>
                <div className="text-sm font-bold">Softmax</div>
                <div className="text-xs text-gray-400 mt-1">4 clases</div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* About Section */}
      <section id="about" className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6">
              🍌 <span className="gradient-text">Sobre el Proyecto</span>
            </h2>
            <p className="text-gray-400 max-w-3xl mx-auto text-lg leading-relaxed">
              Ecuador es el mayor exportador de banano del mundo. Este sistema de IA 
              ayuda a los agricultores a detectar enfermedades de forma temprana.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard 
              icon="🧠"
              title="Deep Learning"
              description="Red neuronal CNN con MobileNetV2 y Transfer Learning, entrenada con 44,000 imágenes reales de hojas de banano"
            />
            <FeatureCard 
              icon="📱"
              title="Fácil de Usar"
              description="Solo toma una foto con tu celular, súbela y obtén un diagnóstico instantáneo con recomendaciones de tratamiento"
            />
            <FeatureCard 
              icon="💊"
              title="Recomendaciones"
              description="Cada diagnóstico incluye descripción de la enfermedad, síntomas, severidad y tratamiento recomendado"
            />
          </div>
        </div>
      </section>
      
      {/* Diseases Section */}
      <section id="diseases" className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6">
              🔬 <span className="gradient-text">Enfermedades Detectadas</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-lg leading-relaxed">
              El modelo identifica 4 condiciones diferentes en plantas de banano
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            <DiseaseCard 
              name="Planta Saludable" 
              icon="🟢" 
              color="bg-emerald-500/20"
              description="Hoja verde brillante sin signos de enfermedad. La planta está en óptimas condiciones de salud y desarrollo normal."
            />
            <DiseaseCard 
              name="Fusarium Wilt" 
              icon="🔴" 
              color="bg-red-500/20"
              description="Mal de Panamá causado por Fusarium oxysporum. Enfermedad grave que afecta el sistema vascular de la planta."
            />
            <DiseaseCard 
              name="Rhizome Root" 
              icon="🟠" 
              color="bg-orange-500/20"
              description="Problemas en el sistema radicular o rizoma. Puede causar debilitamiento general y mal anclaje de la planta."
            />
            <DiseaseCard 
              name="Natural Death Leaf" 
              icon="🟡" 
              color="bg-yellow-500/20"
              description="Proceso natural de senescencia foliar. Las hojas viejas amarillean y mueren como parte del ciclo normal."
            />
          </div>
        </div>
      </section>
      
      {/* Results Section */}
      <section id="results" className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6">
              📊 <span className="gradient-text">Resultados del Modelo</span>
            </h2>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12">
            <div className="glass p-8">
              <h3 className="text-xl font-bold mb-6 text-center">📈 Curvas de Aprendizaje</h3>
              <img 
                src="/training_history.png" 
                alt="Training History" 
                className="w-full max-w-md mx-auto h-auto rounded-lg"
              />
              <p className="text-sm text-gray-400 text-center mt-6 leading-relaxed">
                Accuracy y Loss durante 10 épocas de entrenamiento
              </p>
            </div>
            <div className="glass p-8">
              <h3 className="text-xl font-bold mb-6 text-center">🔢 Matriz de Confusión</h3>
              <img 
                src="/confusion_matrix.png" 
                alt="Confusion Matrix" 
                className="w-full max-w-md mx-auto h-auto rounded-lg"
              />
              <p className="text-sm text-gray-400 text-center mt-6 leading-relaxed">
                Diagonal perfecta: 0 errores en validación
              </p>
            </div>
          </div>
          
          {/* Metrics */}
          <div className="glass p-10 mt-12">
            <h3 className="text-xl font-bold text-center mb-8">📊 Métricas de Rendimiento</h3>
            <div className="grid md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-4xl font-bold text-emerald-400 mb-2">100%</div>
                <div className="text-gray-400">Accuracy</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-emerald-400 mb-2">1.0</div>
                <div className="text-gray-400">Precision</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-emerald-400 mb-2">1.0</div>
                <div className="text-gray-400">Recall</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-emerald-400 mb-2">1.0</div>
                <div className="text-gray-400">F1-Score</div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="glass p-16 glow-accent relative overflow-hidden">
            <h2 className="text-4xl font-bold mb-8">
              ¿Listo para <span className="gradient-text-accent">Proteger tus Cultivos</span>?
            </h2>
            <p className="text-gray-300 mb-10 text-xl leading-relaxed">
              Sube una foto de la hoja de banano y obtén un diagnóstico instantáneo
            </p>
            <Link href="/predict" className="btn-primary text-xl px-14 py-6">
              🍌 Analizar Mi Imagen
            </Link>
          </div>
        </div>
      </section>
      
      {/* Footer */}
      <footer className="py-16 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="flex items-center justify-center gap-3 mb-6">
            <span className="text-4xl">🍌</span>
            <span className="font-bold text-2xl">BananaAI</span>
          </div>
          <p className="text-gray-400 mb-4">
            Desarrollado por <span className="text-emerald-400 font-semibold">Erick R. Flores Zambrano</span>
          </p>
          <p className="text-gray-500 text-sm">
            Universidad Técnica de Manabí | Ecuador 🇪🇨 | 2026
          </p>
        </div>
      </footer>
    </main>
  );
}
