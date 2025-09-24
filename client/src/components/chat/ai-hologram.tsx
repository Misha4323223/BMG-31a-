import { useEffect, useState } from "react";
import { Bot } from "lucide-react";

interface AIHologramProps {
  isStreaming?: boolean;
  isListening?: boolean;
  chatType?: "general" | "private" | "design" | "wholesale";
}

export default function AIHologram({ 
  isStreaming = false, 
  isListening = false,
  chatType = "wholesale" 
}: AIHologramProps) {
  const [lipAnimation, setLipAnimation] = useState<"idle" | "speaking" | "listening">("idle");

  // Update animation state based on props
  useEffect(() => {
    if (isStreaming) {
      setLipAnimation("speaking");
    } else if (isListening) {
      setLipAnimation("listening");
    } else {
      setLipAnimation("idle");
    }
  }, [isStreaming, isListening]);

  // Get static classes for chat type
  const getThemeClasses = () => {
    switch (chatType) {
      case "wholesale":
        return "theme-wholesale";
      case "design":
        return "theme-design";
      case "private":
        return "theme-private";
      default:
        return "theme-general";
    }
  };

  const themeClass = getThemeClasses();

  return (
    <div className={`ai-hologram-container w-full h-full flex flex-col items-center justify-center p-4 ${themeClass}`}>
      {/* 3D Wireframe Human Head Hologram - без рамки и движущихся линий */}
      <div className="relative w-full h-full flex flex-col items-center justify-center">
        <div className="relative w-96 h-112 wireframe-3d-container">
          
          {/* Многослойная 3D Wireframe Head система */}
          <div className="wireframe-layers-container relative w-full h-full">
              
            {/* Front Layer - передний слой (яркий и объёмный) */}
            <svg 
              className="wireframe-layer-front absolute inset-0 w-full h-full"
              viewBox="0 0 400 500" 
              style={{filter: 'drop-shadow(0 0 25px rgba(0, 255, 255, 0.8))', zIndex: 3}}
            >
              <defs>
                <linearGradient id="frontGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" style={{stopColor: '#00FFFF', stopOpacity: 1}} />
                  <stop offset="50%" style={{stopColor: '#00CCFF', stopOpacity: 1}} />
                  <stop offset="100%" style={{stopColor: '#0099FF', stopOpacity: 0.9}} />
                </linearGradient>
              </defs>

              {/* Основной контур головы - более яркий */}
              <path 
                d="M200 50 Q240 60 270 90 Q290 120 295 160 Q290 200 270 240 Q240 270 200 280 Q160 270 130 240 Q110 200 105 160 Q110 120 130 90 Q160 60 200 50 Z" 
                fill="none" 
                stroke="url(#frontGradient)" 
                strokeWidth="2" 
                opacity="1"
              />

              {/* Детальная сетка лица */}
              <line x1="200" y1="50" x2="200" y2="280" stroke="url(#frontGradient)" strokeWidth="1.2" opacity="0.9" />
              <path d="M130 120 Q200 115 270 120" fill="none" stroke="url(#frontGradient)" strokeWidth="0.8" opacity="0.8" />
              <path d="M140 160 Q200 155 260 160" fill="none" stroke="url(#frontGradient)" strokeWidth="0.8" opacity="0.8" />
              <path d="M150 200 Q200 195 250 200" fill="none" stroke="url(#frontGradient)" strokeWidth="0.8" opacity="0.8" />
              <path d="M160 240 Q200 235 240 240" fill="none" stroke="url(#frontGradient)" strokeWidth="0.8" opacity="0.8" />
              
              {/* Вертикальные линии для объёма */}
              <line x1="160" y1="70" x2="170" y2="260" stroke="url(#frontGradient)" strokeWidth="0.6" opacity="0.7" />
              <line x1="240" y1="70" x2="230" y2="260" stroke="url(#frontGradient)" strokeWidth="0.6" opacity="0.7" />
              
              {/* Яркие глаза */}
              <ellipse cx="170" cy="140" rx="18" ry="10" fill="none" stroke="url(#frontGradient)" strokeWidth="1.5" opacity="1" />
              <ellipse cx="230" cy="140" rx="18" ry="10" fill="none" stroke="url(#frontGradient)" strokeWidth="1.5" opacity="1" />
              <circle cx="170" cy="140" r="4" fill="#00FFFF" opacity="1" />
              <circle cx="230" cy="140" r="4" fill="#00FFFF" opacity="1" />

              {/* Более детальный нос */}
              <path d="M200 150 L195 170 L200 175 L205 170 Z" fill="none" stroke="url(#frontGradient)" strokeWidth="1" opacity="0.9" />
              <line x1="200" y1="150" x2="200" y2="175" stroke="url(#frontGradient)" strokeWidth="0.7" opacity="0.8" />

              {/* Анимированный рот - более выразительный */}
              <g className={`mouth-wireframe transition-all duration-300 ${
                lipAnimation === 'speaking' ? 'mouth-speaking' : 
                lipAnimation === 'listening' ? 'mouth-listening' : 
                'mouth-idle'
              }`}>
                <path 
                  d={lipAnimation === 'speaking' 
                    ? "M180 200 Q200 215 220 200 Q200 225 180 200" 
                    : lipAnimation === 'listening'
                    ? "M185 205 Q200 210 215 205"
                    : "M185 205 Q200 212 215 205"
                  } 
                  fill="none" 
                  stroke="url(#frontGradient)" 
                  strokeWidth={lipAnimation === 'speaking' ? '2' : '1.2'} 
                  opacity="1"
                />
                
                {/* Звуковые волны при говорении */}
                {lipAnimation === 'speaking' && (
                  <g className="sound-waves">
                    <circle cx="150" cy="205" r="4" fill="none" stroke="#00FFFF" strokeWidth="0.8" opacity="0.8" className="animate-ping" />
                    <circle cx="250" cy="205" r="4" fill="none" stroke="#00FFFF" strokeWidth="0.8" opacity="0.8" className="animate-ping" style={{animationDelay: '0.3s'}} />
                  </g>
                )}
              </g>
            </svg>

            {/* Middle Layer - средний слой для глубины */}
            <svg 
              className="wireframe-layer-middle absolute inset-0 w-full h-full"
              viewBox="0 0 400 500" 
              style={{filter: 'drop-shadow(0 0 15px rgba(0, 150, 255, 0.4))', zIndex: 2}}
            >
              <defs>
                <linearGradient id="middleGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" style={{stopColor: '#0099FF', stopOpacity: 0.7}} />
                  <stop offset="100%" style={{stopColor: '#0066CC', stopOpacity: 0.5}} />
                </linearGradient>
              </defs>

              <path 
                d="M200 60 Q230 70 255 100 Q275 130 280 160 Q275 190 255 220 Q230 250 200 260 Q170 250 145 220 Q125 190 120 160 Q125 130 145 100 Q170 70 200 60 Z" 
                fill="none" 
                stroke="url(#middleGradient)" 
                strokeWidth="1.2" 
                opacity="0.8"
              />

              <path d="M145 120 Q200 115 255 120" fill="none" stroke="url(#middleGradient)" strokeWidth="0.7" opacity="0.6" />
              <path d="M150 200 Q200 195 250 200" fill="none" stroke="url(#middleGradient)" strokeWidth="0.7" opacity="0.6" />
              <line x1="180" y1="70" x2="185" y2="250" stroke="url(#middleGradient)" strokeWidth="0.5" opacity="0.5" />
              <line x1="220" y1="70" x2="215" y2="250" stroke="url(#middleGradient)" strokeWidth="0.5" opacity="0.5" />
            </svg>

            {/* Back Layer - задний слой */}
            <svg 
              className="wireframe-layer-back absolute inset-0 w-full h-full"
              viewBox="0 0 400 500" 
              style={{filter: 'drop-shadow(0 0 10px rgba(0, 100, 200, 0.3))', zIndex: 1}}
            >
              <defs>
                <linearGradient id="backGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" style={{stopColor: '#0066CC', stopOpacity: 0.4}} />
                  <stop offset="100%" style={{stopColor: '#003399', stopOpacity: 0.3}} />
                </linearGradient>
              </defs>

              <path 
                d="M200 70 Q215 80 225 110 Q235 140 230 160 Q235 180 225 210 Q215 240 200 250 Q185 240 175 210 Q165 180 170 160 Q165 140 175 110 Q185 80 200 70 Z" 
                fill="none" 
                stroke="url(#backGradient)" 
                strokeWidth="1" 
                opacity="0.5"
              />

              <line x1="200" y1="70" x2="200" y2="250" stroke="url(#backGradient)" strokeWidth="0.6" opacity="0.4" />
            </svg>

            {/* Шея и плечи */}
            <svg 
              className="wireframe-layer-neck absolute inset-0 w-full h-full"
              viewBox="0 0 400 500" 
              style={{zIndex: 2}}
            >
              <defs>
                <linearGradient id="neckGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" style={{stopColor: '#00FFFF', stopOpacity: 0.8}} />
                  <stop offset="100%" style={{stopColor: '#0099FF', stopOpacity: 0.6}} />
                </linearGradient>
              </defs>

              <path d="M170 280 Q200 290 230 280" fill="none" stroke="url(#neckGradient)" strokeWidth="1.5" opacity="0.8" />
              <line x1="200" y1="280" x2="200" y2="320" stroke="url(#neckGradient)" strokeWidth="1.2" opacity="0.7" />
              <path d="M150 320 Q200 315 250 320" fill="none" stroke="url(#neckGradient)" strokeWidth="1.8" opacity="0.9" />
            </svg>
          </div>

          {/* Status Indicator */}
          <div className="mt-6 flex items-center space-x-2">
            <Bot className={`h-4 w-4 holographic-icon ${isStreaming ? 'animate-pulse' : ''}`} />
            <span className="text-xs holographic-text font-mono">
              {isStreaming ? 'ГОВОРИТ' : isListening ? 'СЛУШАЕТ' : 'ГОТОВ'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}