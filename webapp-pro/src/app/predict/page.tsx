"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import Link from "next/link";

// Disease information
const DISEASE_INFO: Record<string, {
  nombre: string;
  icono: string;
  color: string;
  bgColor: string;
  descripcion: string;
  sintomas: string[];
  recomendacion: string;
  severidad: string;
}> = {
  fusarium_wilt: {
    nombre: "Fusarium Wilt (Mal de Panamá)",
    icono: "🔴",
    color: "text-red-400",
    bgColor: "bg-red-500/20",
    descripcion: "Enfermedad causada por el hongo Fusarium oxysporum. Afecta el sistema vascular de la planta, impidiendo el transporte de agua y nutrientes.",
    sintomas: ["Amarillamiento de hojas inferiores", "Marchitez progresiva", "Necrosis del pseudotallo", "Decoloración vascular interna"],
    recomendacion: "Remover plantas infectadas inmediatamente. Desinfectar herramientas de trabajo. No replantar en el mismo lugar por 3-5 años. Usar variedades resistentes.",
    severidad: "ALTA - Puede devastar plantaciones enteras"
  },
  healthy: {
    nombre: "Planta Saludable",
    icono: "🟢",
    color: "text-emerald-400",
    bgColor: "bg-emerald-500/20",
    descripcion: "La planta se encuentra en excelente estado de salud. No se detectan signos de enfermedad o estrés.",
    sintomas: ["Hojas verde brillante", "Crecimiento normal", "Sin manchas ni decoloración"],
    recomendacion: "Mantener las prácticas de cultivo actuales. Continuar con monitoreo regular preventivo.",
    severidad: "NINGUNA - Planta en óptimas condiciones"
  },
  natural_death_leaf: {
    nombre: "Muerte Natural de Hoja",
    icono: "🟡",
    color: "text-yellow-400",
    bgColor: "bg-yellow-500/20",
    descripcion: "Proceso natural de senescencia foliar. Las hojas más viejas amarillean y mueren como parte del ciclo normal de la planta.",
    sintomas: ["Amarillamiento gradual de hojas viejas", "Secado progresivo", "Afecta solo hojas inferiores"],
    recomendacion: "Remover hojas secas para mejorar circulación de aire y prevenir hongos. Proceso completamente normal.",
    severidad: "BAJA - Ciclo natural de la planta"
  },
  rhizome_root: {
    nombre: "Problema de Raíz/Rizoma",
    icono: "🟠",
    color: "text-orange-400",
    bgColor: "bg-orange-500/20",
    descripcion: "Afectación en el sistema radicular o rizoma de la planta. Puede ser causado por hongos, bacterias o condiciones de suelo inadecuadas.",
    sintomas: ["Debilitamiento general de la planta", "Pudrición visible en raíces", "Mal anclaje al suelo", "Desarrollo deficiente"],
    recomendacion: "Mejorar drenaje del suelo. Aplicar fungicida en raíces afectadas. Evitar exceso de riego. Revisar pH del suelo.",
    severidad: "MEDIA - Requiere atención oportuna"
  }
};

// Neural Network Processing Animation
const NeuralNetworkProcess = ({ stage, isActive }: { stage: number; isActive: boolean }) => {
  const layers = [8, 12, 16, 12, 8, 4];
  
  return (
    <div className="w-full h-[300px] relative overflow-hidden">
      <svg className="w-full h-full" viewBox="0 0 600 280">
        {/* Layer labels */}
        <text x="50" y="20" fill="#94a3b8" fontSize="10" textAnchor="middle">Imagen</text>
        <text x="150" y="20" fill="#94a3b8" fontSize="10" textAnchor="middle">Conv1</text>
        <text x="250" y="20" fill="#94a3b8" fontSize="10" textAnchor="middle">Conv2</text>
        <text x="350" y="20" fill="#94a3b8" fontSize="10" textAnchor="middle">Dense1</text>
        <text x="450" y="20" fill="#94a3b8" fontSize="10" textAnchor="middle">Dense2</text>
        <text x="550" y="20" fill="#94a3b8" fontSize="10" textAnchor="middle">Output</text>
        
        {/* Connections */}
        {layers.map((neurons, layerIdx) => {
          if (layerIdx === layers.length - 1) return null;
          const nextNeurons = layers[layerIdx + 1];
          const x1 = 50 + layerIdx * 100;
          const x2 = 50 + (layerIdx + 1) * 100;
          const isLayerActive = isActive && stage >= layerIdx;
          
          return Array.from({ length: Math.min(neurons, 8) }).map((_, i) => {
            const y1 = 140 - (Math.min(neurons, 8) - 1) * 12 + i * 24;
            return Array.from({ length: Math.min(nextNeurons, 8) }).map((_, j) => {
              const y2 = 140 - (Math.min(nextNeurons, 8) - 1) * 12 + j * 24;
              const isConnActive = isLayerActive && stage === layerIdx;
              return (
                <line
                  key={`conn-${layerIdx}-${i}-${j}`}
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke={isConnActive ? "#f59e0b" : isLayerActive ? "#10b981" : "#374151"}
                  strokeWidth={isConnActive ? 2 : 0.5}
                  opacity={isConnActive ? 1 : isLayerActive ? 0.5 : 0.2}
                  style={{
                    transition: "all 0.3s ease"
                  }}
                />
              );
            });
          });
        })}
        
        {/* Neurons */}
        {layers.map((neurons, layerIdx) => {
          const x = 50 + layerIdx * 100;
          const isLayerActive = isActive && stage >= layerIdx;
          const isCurrentLayer = isActive && stage === layerIdx;
          
          return Array.from({ length: Math.min(neurons, 8) }).map((_, i) => {
            const y = 140 - (Math.min(neurons, 8) - 1) * 12 + i * 24;
            return (
              <g key={`neuron-${layerIdx}-${i}`}>
                <circle
                  cx={x}
                  cy={y}
                  r={isCurrentLayer ? 8 : 6}
                  fill={isCurrentLayer ? "#f59e0b" : isLayerActive ? "#10b981" : "#374151"}
                  style={{
                    filter: isCurrentLayer ? "drop-shadow(0 0 10px #f59e0b)" : 
                            isLayerActive ? "drop-shadow(0 0 5px #10b981)" : "none",
                    transition: "all 0.3s ease"
                  }}
                />
              </g>
            );
          });
        })}
        
        {/* Processing indicator */}
        {isActive && (
          <g>
            <rect
              x={40 + stage * 100}
              y={250}
              width="20"
              height="4"
              rx="2"
              fill="#f59e0b"
              className="animate-pulse"
            />
            <text
              x={50 + stage * 100}
              y={270}
              fill="#f59e0b"
              fontSize="8"
              textAnchor="middle"
            >
              Procesando...
            </text>
          </g>
        )}
      </svg>
    </div>
  );
};

export default function PredictPage() {
  const [image, setImage] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [processStage, setProcessStage] = useState(0);
  const [result, setResult] = useState<{
    class: string;
    confidence: number;
    probabilities: Record<string, number>;
  } | null>(null);
  
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  // Simulate model prediction
  const simulatePrediction = useCallback(() => {
    setIsProcessing(true);
    setProcessStage(0);
    setResult(null);
    
    // Animate through neural network layers
    let stage = 0;
    const stageInterval = setInterval(() => {
      stage++;
      setProcessStage(stage);
      if (stage >= 5) {
        clearInterval(stageInterval);
        
        // Generate random prediction (in real app, this would call the API)
        setTimeout(() => {
          const classes = ['healthy', 'fusarium_wilt', 'natural_death_leaf', 'rhizome_root'];
          const randomClass = classes[Math.floor(Math.random() * classes.length)];
          const confidence = 0.85 + Math.random() * 0.15;
          
          const probabilities: Record<string, number> = {};
          let remaining = 1 - confidence;
          classes.forEach(c => {
            if (c === randomClass) {
              probabilities[c] = confidence;
            } else {
              const prob = remaining * Math.random();
              probabilities[c] = prob;
              remaining -= prob;
            }
          });
          
          // Normalize
          const total = Object.values(probabilities).reduce((a, b) => a + b, 0);
          Object.keys(probabilities).forEach(k => {
            probabilities[k] = probabilities[k] / total;
          });
          
          setResult({
            class: randomClass,
            confidence,
            probabilities
          });
          setIsProcessing(false);
        }, 500);
      }
    }, 400);
  }, []);
  
  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setImage(e.target?.result as string);
        setResult(null);
      };
      reader.readAsDataURL(file);
    }
  }, []);
  
  const handleFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setImage(e.target?.result as string);
        setResult(null);
      };
      reader.readAsDataURL(file);
    }
  }, []);
  
  const getColorForClass = (className: string) => {
    const colors: Record<string, string> = {
      healthy: 'progress-green',
      fusarium_wilt: 'progress-red',
      natural_death_leaf: 'progress-yellow',
      rhizome_root: 'progress-orange'
    };
    return colors[className] || 'progress-green';
  };
  
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <Link href="/" className="flex items-center gap-3">
            <span className="text-3xl">🍌</span>
            <span className="font-bold text-xl gradient-text">BananaAI</span>
          </Link>
          <div className="flex items-center gap-6">
            <Link href="/" className="text-gray-300 hover:text-white transition-colors">
              ← Volver al Inicio
            </Link>
          </div>
        </div>
      </nav>
      
      <div className="pt-24 pb-12 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold mb-4">
              🔬 <span className="gradient-text">Análisis de Imagen</span>
            </h1>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Sube una foto de la hoja de banano y observa cómo la red neuronal procesa la imagen en tiempo real
            </p>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Left Column - Upload & Image */}
            <div className="space-y-6">
              {/* Upload Area */}
              <div 
                className={`upload-area ${isDragging ? 'dragover' : ''} ${image ? 'p-4' : ''}`}
                onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleFileSelect}
                />
                
                {image ? (
                  <div className="relative">
                    <img 
                      src={image} 
                      alt="Uploaded leaf" 
                      className="w-full h-auto rounded-lg max-h-[400px] object-contain mx-auto"
                    />
                    <button
                      onClick={(e) => { e.stopPropagation(); setImage(null); setResult(null); }}
                      className="absolute top-2 right-2 bg-red-500/80 hover:bg-red-500 text-white w-8 h-8 rounded-full flex items-center justify-center transition-colors"
                    >
                      ✕
                    </button>
                  </div>
                ) : (
                  <div className="text-center">
                    <div className="text-6xl mb-4">📤</div>
                    <div className="text-xl font-semibold mb-2">Arrastra una imagen aquí</div>
                    <div className="text-gray-400 text-sm mb-4">o haz clic para seleccionar</div>
                    <div className="text-xs text-gray-500">Formatos: JPG, PNG, WEBP</div>
                  </div>
                )}
              </div>
              
              {/* Analyze Button */}
              {image && !isProcessing && (
                <button
                  onClick={simulatePrediction}
                  className="btn-primary w-full text-lg justify-center"
                >
                  🧠 Analizar con IA
                </button>
              )}
            </div>
            
            {/* Right Column - Neural Network & Results */}
            <div className="space-y-6">
              {/* Neural Network Visualization */}
              <div className="glass p-6">
                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <span>🧠</span> Red Neuronal CNN
                  {isProcessing && <span className="text-amber-400 text-sm animate-pulse">Procesando...</span>}
                </h3>
                <NeuralNetworkProcess stage={processStage} isActive={isProcessing} />
                
                {/* Processing stages legend */}
                <div className="flex flex-wrap gap-2 mt-4 justify-center">
                  {['Entrada', 'Conv1', 'Conv2', 'Dense1', 'Dense2', 'Clasificación'].map((stage, i) => (
                    <div 
                      key={stage}
                      className={`text-xs px-3 py-1 rounded-full transition-all ${
                        isProcessing && processStage >= i 
                          ? 'bg-emerald-500/20 text-emerald-400' 
                          : 'bg-gray-700/50 text-gray-500'
                      }`}
                    >
                      {stage}
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Results */}
              {result && (
                <div className={`glass p-6 fade-in-up ${result.class === 'healthy' ? 'result-healthy' : 'result-disease'}`}>
                  <div className="flex items-center gap-4 mb-6">
                    <div className={`w-16 h-16 rounded-2xl ${DISEASE_INFO[result.class].bgColor} flex items-center justify-center text-3xl`}>
                      {DISEASE_INFO[result.class].icono}
                    </div>
                    <div>
                      <div className={`text-2xl font-bold ${DISEASE_INFO[result.class].color}`}>
                        {DISEASE_INFO[result.class].nombre}
                      </div>
                      <div className="text-gray-400">
                        Confianza: <span className="text-white font-bold">{(result.confidence * 100).toFixed(1)}%</span>
                      </div>
                    </div>
                  </div>
                  
                  {/* Description */}
                  <div className="mb-6">
                    <h4 className="font-semibold mb-2">📋 Descripción</h4>
                    <p className="text-gray-300 text-sm">{DISEASE_INFO[result.class].descripcion}</p>
                  </div>
                  
                  {/* Symptoms */}
                  <div className="mb-6">
                    <h4 className="font-semibold mb-2">🔍 Síntomas</h4>
                    <ul className="text-sm text-gray-300 space-y-1">
                      {DISEASE_INFO[result.class].sintomas.map((s, i) => (
                        <li key={i} className="flex items-center gap-2">
                          <span className="text-emerald-400">•</span> {s}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  {/* Recommendation */}
                  <div className="mb-6">
                    <h4 className="font-semibold mb-2">💊 Recomendación</h4>
                    <p className="text-gray-300 text-sm">{DISEASE_INFO[result.class].recomendacion}</p>
                  </div>
                  
                  {/* Severity */}
                  <div className={`px-4 py-2 rounded-lg ${DISEASE_INFO[result.class].bgColor} inline-block`}>
                    <span className="font-semibold">⚠️ Severidad:</span> {DISEASE_INFO[result.class].severidad}
                  </div>
                  
                  {/* Probabilities */}
                  <div className="mt-6 pt-6 border-t border-white/10">
                    <h4 className="font-semibold mb-4">📊 Probabilidades por Clase</h4>
                    <div className="space-y-3">
                      {Object.entries(result.probabilities)
                        .sort((a, b) => b[1] - a[1])
                        .map(([cls, prob]) => (
                          <div key={cls}>
                            <div className="flex justify-between text-sm mb-1">
                              <span className="capitalize">{cls.replace('_', ' ')}</span>
                              <span className={prob === Math.max(...Object.values(result.probabilities)) ? 'text-emerald-400 font-bold' : 'text-gray-400'}>
                                {(prob * 100).toFixed(1)}%
                              </span>
                            </div>
                            <div className="progress-bar">
                              <div 
                                className={`progress-fill ${getColorForClass(cls)}`}
                                style={{ width: `${prob * 100}%` }}
                              />
                            </div>
                          </div>
                        ))
                      }
                    </div>
                  </div>
                </div>
              )}
              
              {/* Placeholder when no result */}
              {!result && !isProcessing && (
                <div className="glass p-12 text-center">
                  <div className="text-6xl mb-4">🍃</div>
                  <div className="text-xl font-semibold mb-2">Esperando imagen</div>
                  <div className="text-gray-400 text-sm">
                    Sube una foto de la hoja de banano para comenzar el análisis
                  </div>
                </div>
              )}
            </div>
          </div>
          
          {/* Info Cards */}
          <div className="grid md:grid-cols-4 gap-4 mt-12">
            {Object.entries(DISEASE_INFO).map(([key, info]) => (
              <div key={key} className="glass-card p-4">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-2xl">{info.icono}</span>
                  <span className={`font-semibold ${info.color}`}>{info.nombre.split(' ')[0]}</span>
                </div>
                <p className="text-xs text-gray-400 line-clamp-2">{info.descripcion}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
