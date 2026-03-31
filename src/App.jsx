import React, { useState, useEffect } from 'react';
import { Heart, Mail, Music, ExternalLink, CalendarDays, Sparkles, MapPin, Star, CreditCard, Wallet, Smartphone, Banknote, Coins, Box, Play, Pause, SkipForward, SkipBack, Truck, CheckCircle2, History, Wifi, BatteryMedium, SignalHigh } from 'lucide-react';
import jungwonLogo from './assets/jungwon.jpg';
import cinaImage from './assets/cina.webp';
import enhypenGif from './assets/enhypen.gif';
import taeGif from './assets/tae.gif';
import jungwonGif from './assets/jw2.gif';
import beomgyuGif from './assets/beomgyu.gif';

// CORRECCIÓN TÉCNICA: Se cambió globEager por glob con eager: true para evitar la pantalla en blanco
const isoImages = Object.entries(import.meta.glob('./assets/ISO/*', { eager: true })).
  map(([path, mod]) => ({ src: mod.default, name: path.split('/').pop() })).
  sort((a, b) => a.name.localeCompare(b.name, undefined, { sensitivity: 'base' }));

function App() {
  const [currentTime, setCurrentTime] = useState('');
  const [activeTab, setActiveTab] = useState('home');
  const [isPlaying, setIsPlaying] = useState(false);
  const [particles, setParticles] = useState([]); 
  const videoId = "2XfT00S70bU"; 
  
  const biasProfiles = [
    { n: 'Jungwon', g: 'Enha', e: '🩵', img: jungwonGif },
    { n: 'Beomgyu', g: 'Txt', e: '🩷', img: beomgyuGif },
    { n: 'Taehyun', g: 'Txt', e: '💙', img: taeGif },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      setCurrentTime(now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false }));
    }, 1000);

    const particleInterval = setInterval(() => {
      const id = Math.random().toString(36).substr(2, 9);
      const size = Math.random() * 8 + 2;
      const top = Math.random() * 100;
      const left = Math.random() * 100;
      const newParticle = { id, size, top, left };
      setParticles((prev) => [...prev.slice(-40), newParticle]);
    }, 200);

    return () => {
      clearInterval(timer);
      clearInterval(particleInterval);
    };
  }, []);

  return (
    <div className="min-h-screen relative flex items-center justify-center p-2 sm:p-10 font-['Comfortaa'] antialiased text-[#1e3a8a] overflow-x-hidden italic">
      
      <div className="hidden">
        <iframe width="1" height="1" src={`https://www.youtube.com/embed/${videoId}?enablejsapi=1&autoplay=${isPlaying ? 1 : 0}&mute=0&loop=1&playlist=${videoId}`} allow="autoplay" title="Audio"></iframe>
      </div>

      {/* FONDO DINÁMICO */}
      <div className="fixed inset-0 -z-10 bg-gradient-to-br from-[#fdf2f8] via-[#f0f9ff] to-[#fbcfe8] overflow-hidden">
        <div className="absolute top-[-5%] left-[-5%] w-[600px] h-[600px] bg-[#a5c9e1]/30 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-[-10%] right-[-5%] w-[500px] h-[500px] bg-[#fbcfe8]/40 rounded-full blur-[100px]"></div>
        
        {particles.map((p) => (
          <span
            key={p.id}
            className="absolute bg-white rounded-full pointer-events-none animate-particle"
            style={{
              width: `${p.size}px`,
              height: `${p.size}px`,
              top: `${p.top}%`,
              left: `${p.left}%`,
              filter: 'blur(1px) drop-shadow(0 0 5px white)',
            }}
          />
        ))}

        {[...Array(20)].map((_, i) => (
          <Sparkles 
            key={i} 
            className="absolute text-white opacity-20 animate-pulse"
            style={{ top: `${(i * 137) % 100}%`, left: `${(i * 54) % 100}%` }} 
            size={10} 
            fill="white" 
          />
        ))}
      </div>

      {/* CONTENEDOR PRINCIPAL */}
      <div className="w-full max-w-5xl bg-white/40 backdrop-blur-3xl border-2 border-pink-100 rounded-[30px] sm:rounded-[40px] shadow-[0_20px_60px_rgba(251,207,232,0.3)] overflow-hidden flex flex-row min-h-[550px] sm:min-h-[780px] origin-center scale-[0.95] sm:scale-100">
        
        {/* PANEL IZQUIERDO */}
        <div className="w-[38%] bg-white/30 p-3 sm:p-6 border-r-2 border-pink-50 flex flex-col items-center text-center overflow-hidden">
          <div className="relative mb-3 sm:mb-4">
            <div className="w-16 h-16 sm:w-32 sm:h-32 rounded-full border-4 sm:border-8 border-white shadow-xl overflow-hidden relative z-10 transition-transform hover:scale-105">
              <img src={jungwonLogo} alt="Jungwon" className="w-full h-full object-cover" />
            </div>
            <span className="absolute -top-2 -right-2 text-2xl sm:text-4xl z-20 animate-bounce drop-shadow-[0_0_5px_white]">🎀</span>
          </div>

          <div className="mb-3 sm:mb-5 flex flex-col items-center leading-tight">
            <h1 className="text-xl sm:text-4xl font-['Dancing_Script'] font-bold text-pink-400 mb-0 drop-shadow-sm">⋆. 𐙚˚࿔ Lynn 𝜗𝜚˚⋆</h1>
            <div className="w-20 h-16 sm:w-44 sm:h-36 flex justify-center items-center">
              <img src={cinaImage} alt="Cinnamoroll" className="w-full h-full object-contain drop-shadow-sm animate-float" />
            </div>
            
            <div className="space-y-1 mt-1 text-left sm:text-center">
              <div className="flex items-center justify-center gap-1 text-blue-400 font-['Outfit'] font-black text-[7px] sm:text-[10px] uppercase tracking-widest">
                <MapPin size={10} /> LARA ⊹ BARQUISIMETO
              </div>
              <div className="text-[7px] sm:text-[9px] font-bold text-pink-300 font-['Outfit'] uppercase">
                STAN: ENHA ⊹ TXT ⊹ BTS ⊹ ATEEZ
              </div>
              <div className="flex items-center justify-center gap-1 text-[6px] sm:text-[8px] font-black text-blue-300 font-['Outfit'] uppercase">
                <History size={10} /> Collector since 2023
              </div>
            </div>
            <p className="text-[7px] sm:text-[9px] font-black tracking-[0.2em] uppercase text-pink-200 mt-2 font-['Outfit'] border-t border-pink-50 pt-1">@lynncita_</p>
          </div>

          {/* REPRODUCTOR CON LÍNEA DE PROGRESO */}
          <div className="w-full bg-white/80 p-2 sm:p-4 rounded-2xl sm:rounded-[35px] border border-pink-50 shadow-inner space-y-2 sm:space-y-4 mt-auto">
            <div className="rounded-lg sm:rounded-2xl overflow-hidden shadow-md aspect-square border-2 border-white bg-white/80 max-w-[150px] mx-auto">
              <img src={enhypenGif} alt="EN-" className="w-full h-full object-cover" />
            </div>
            <div className="space-y-2">
              <div className="flex flex-col items-center leading-none">
                <span className="text-[8px] sm:text-[11px] font-bold text-blue-900 font-['Fredoka'] italic uppercase tracking-tighter leading-none mb-1">10 Months</span>
                <span className="text-[6px] sm:text-[8px] font-bold text-pink-300 uppercase italic">Enhypen</span>
              </div>
              
              <div className="w-full h-1 bg-pink-100 rounded-full overflow-hidden relative">
                <div className={`absolute top-0 left-0 h-full bg-pink-300 transition-all duration-300 ${isPlaying ? 'animate-progress' : 'w-1/3'}`}></div>
              </div>

              <button onClick={() => setIsPlaying(!isPlaying)} className="p-1.5 sm:p-2.5 bg-[#fef2f2] rounded-full shadow-md text-pink-400 mx-auto block border border-white transition-transform hover:scale-110 mt-1">
                {isPlaying ? <Pause size={14} fill="currentColor" /> : <Play size={14} fill="currentColor" className="ml-0.5" />}
              </button>
            </div>
          </div>
        </div>

        {/* PANEL DERECHO */}
        <div className="flex-1 flex flex-col bg-white/5">
          {/* BARRA SUPERIOR ESTILO TELÉFONO */}
          <div className="p-2 sm:p-4 border-b border-pink-50 flex justify-between items-center bg-white/10">
            <div className="flex gap-2 items-center">
               <SignalHigh size={12} className="text-blue-300" />
               <Wifi size={12} className="text-blue-300" />
               <span className="text-[9px] font-black text-blue-200 uppercase font-['Outfit'] tracking-widest hidden sm:inline">LTE</span>
            </div>
            
            <span className="text-[10px] sm:text-[12px] font-black text-blue-900/60 uppercase tracking-widest font-['Outfit'] bg-white/40 px-3 py-1 rounded-full border border-white shadow-sm">
              {currentTime}
            </span>

            <div className="flex gap-2 items-center">
               <span className="text-[9px] font-black text-blue-200 font-['Outfit']">85%</span>
               <BatteryMedium size={14} className="text-blue-300" />
            </div>
          </div>

          <div className="p-4 sm:p-8 flex-grow overflow-y-auto">
            <div className="flex flex-wrap gap-1.5 sm:gap-3 mb-6 sm:mb-10">
              {['home', 'trades', 'iso', 'pagos'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-3 sm:px-8 py-1.5 sm:py-2.5 rounded-full text-[8px] sm:text-[11px] font-black uppercase tracking-tighter sm:tracking-widest transition-all font-['Outfit'] ${
                    activeTab === tab ? 'bg-pink-200 text-white shadow-md scale-105' : 'bg-white/50 text-pink-300/60 hover:bg-white hover:text-pink-400'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            <div className="text-left font-['Fredoka']">
              {activeTab === 'home' && (
                <div className="animate-in fade-in duration-700 space-y-4">
                  <h2 className="text-2xl sm:text-6xl font-['Dancing_Script'] font-bold text-pink-300 mb-2 leading-none">Welcome! ˚.🎀༘⋆ </h2>
                  <div className="bg-white/30 p-4 sm:p-8 rounded-2xl sm:rounded-[40px] border border-pink-50 shadow-sm text-[10px] sm:text-[15px] text-blue-900/70 leading-relaxed font-medium italic text-left">
                    ¡Hola! Soy <span className="text-pink-300 font-bold underline decoration-pink-100 uppercase tracking-tighter">Lynn ˚˖𓍢ִ໋🦢˚ </span>, actualmente estoy estudiando dos carreras de Telemática e Informática por eso puedo tardar un poco en responder. 
                    Tengo 20 años. ⊹ ✨
                  </div>
                  
                  <div className="grid grid-cols-3 gap-2 sm:gap-4 mt-6">
                    {biasProfiles.map((bias, i) => (
                      <div key={i} className="flex flex-col bg-white/60 rounded-xl sm:rounded-[30px] border-2 border-pink-50 shadow-md p-2 sm:p-4">
                        <div className="aspect-[3/4] rounded-lg sm:rounded-2xl border-2 border-white overflow-hidden shadow-sm">
                          <img src={bias.img} alt={bias.n} className="w-full h-full object-cover" />
                        </div>
                        <div className="flex items-center gap-1.5 mt-3 p-1 sm:p-2 bg-white/50 rounded-xl border border-pink-50 justify-center shadow-inner">
                          <span className={`text-lg ${i===0 ? 'animate-bounce' : ''}`}>{bias.e}</span>
                          <p className="text-[9px] sm:text-[12px] font-bold text-blue-950 leading-none">{bias.n} <span className="text-pink-300 text-[7px] uppercase font-black font-['Outfit']">{bias.g}</span></p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'trades' && (
                <div className="animate-in fade-in duration-500 space-y-6 text-left">
                  <h3 className="text-xl sm:text-5xl font-['Dancing_Script'] font-bold text-pink-300 leading-none">Trading Details ⊹</h3>
                  <div className="space-y-4">
                    <div className="bg-white/60 p-5 sm:p-8 rounded-[30px] border-2 border-pink-50 shadow-sm text-left">
                      <h4 className="font-['Outfit'] font-black text-pink-300 uppercase text-[10px] mb-3 flex items-center gap-2 tracking-widest opacity-80 leading-none"><Box size={14}/> Packaging Process</h4>
                      <ul className="text-[11px] sm:text-[14px] text-blue-900/70 font-semibold space-y-3 italic leading-relaxed text-left list-none">
                        <li>⊹ Envío las pcs con <strong className="text-pink-300 underline decoration-pink-100 uppercase">SLEEVE</strong> de alta protección.</li>
                        <li>⊹ Uso <strong className="text-pink-300 underline decoration-pink-100 uppercase">TOPLOADERS</strong> rígidos para evitar dobleces.</li>
                        <li>⊹ Refuerzo extremo con cartón y burbujas protectoras.</li>
                        <li className="text-pink-400 font-black">⊹ ¡Siempre incluyo Freebies cute en cada envío! 🍬</li>
                      </ul>
                    </div>
                    <div className="bg-white/60 p-5 sm:p-8 rounded-[30px] border-2 border-pink-50 shadow-sm">
                      <h4 className="font-['Outfit'] font-black text-pink-300 uppercase text-[10px] mb-3 flex items-center gap-2 tracking-widest opacity-80 leading-none"><Truck size={14}/> Envíos</h4>
                      <p className="text-[11px] sm:text-[14px] text-blue-900/70 font-semibold italic">Únicamente por <strong>MRW</strong> bajo modalidad Cobro a Destino (COD). Envíos los lunes y jueves. 🚚</p>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'pagos' && (
                <div className="animate-in fade-in duration-500 space-y-6 text-left">
                  <h3 className="text-xl sm:text-5xl font-['Dancing_Script'] font-bold text-pink-300 italic leading-none">Payments ⊹</h3>
                  <div className="flex flex-col lg:flex-row gap-4">
                    <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="bg-white p-5 rounded-[25px] border-2 border-pink-50 shadow-sm">
                        <div className="flex items-center gap-2 mb-3 border-b border-pink-50 pb-2">
                          <Smartphone size={18} className="text-pink-300" /><p className="text-pink-300 text-[10px] uppercase font-black font-['Outfit'] tracking-widest">Pago Móvil</p>
                        </div>
                        <div className="text-[12px] sm:text-[14px] space-y-2 text-blue-900 font-['Outfit'] font-bold leading-none">
                          <p className="flex justify-between bg-pink-50/30 p-2 rounded-xl"><span className="opacity-40 text-[9px]">CI:</span> 32.023.260</p>
                          <p className="flex justify-between bg-pink-50/30 p-2 rounded-xl"><span className="opacity-40 text-[9px]">BANCO:</span> VENEZUELA</p>
                          <p className="flex justify-between bg-pink-50/30 p-2 rounded-xl"><span className="opacity-40 text-[9px]">TELF:</span> 0424-4532585</p>
                        </div>
                      </div>
                      <div className="bg-white p-5 rounded-[25px] border-2 border-pink-50 shadow-sm">
                        <div className="flex items-center gap-2 mb-3 border-b border-pink-50 pb-2">
                          <Coins size={18} className="text-pink-300" /><p className="text-pink-300 text-[10px] uppercase font-black font-['Outfit'] tracking-widest">Binance</p>
                        </div>
                        <p className="text-[11px] sm:text-[13px] font-['Outfit'] font-extrabold text-blue-900 bg-pink-50/30 p-3 rounded-xl border border-pink-50 break-all leading-none text-left">sararamoscms24@gmail.com</p>
                      </div>
                      <div className="bg-white p-5 rounded-[25px] border-2 border-pink-50 shadow-sm">
                        <div className="flex items-center gap-2 mb-3 border-b border-pink-50 pb-2">
                          <Wallet size={18} className="text-pink-300" /><p className="text-pink-300 text-[10px] uppercase font-black font-['Outfit'] tracking-widest">Zinli ⊹ Wally</p>
                        </div>
                        <p className="text-[11px] sm:text-[13px] font-['Outfit'] font-extrabold text-blue-900 bg-pink-50/30 p-3 rounded-xl border border-pink-50 break-all leading-none text-left">sararamoscms24@gmail.com</p>
                      </div>
                      <div className="bg-white p-5 rounded-[25px] border-2 border-pink-50 shadow-sm">
                        <div className="flex items-center gap-2 mb-3 border-b border-pink-50 pb-2">
                          <Banknote size={18} className="text-pink-300" /><p className="text-pink-300 text-[10px] uppercase font-black font-['Outfit'] tracking-widest">PayPal</p>
                        </div>
                        <p className="text-[11px] sm:text-[13px] font-['Outfit'] font-extrabold text-blue-900 bg-pink-50/30 p-3 rounded-xl border border-pink-50 break-all mb-2 leading-none text-left">sararamoscms24@gmail.com</p>
                        <p className="text-[8px] text-pink-500 font-black italic uppercase text-center bg-pink-50 py-1 rounded-lg">⚠️ Incluir comisión</p>
                      </div>
                    </div>
                    <div className="w-full lg:w-[140px] bg-white/40 rounded-[35px] border-2 border-dashed border-pink-100 flex flex-col items-center justify-center p-4 relative overflow-hidden">
                      <span className="text-4xl animate-bounce drop-shadow-[0_0_5px_rgba(251,207,232,1)] relative z-10">🎀</span>
                      <img src={cinaImage} alt="Deco" className="absolute inset-0 w-full h-full object-contain opacity-30 mt-2 pointer-events-none" />
                    </div>
                  </div>
                  <div className="p-4 bg-pink-400 text-white rounded-full flex items-center justify-center gap-2 text-[10px] font-black uppercase tracking-widest shadow-lg shadow-pink-200/50"><CheckCircle2 size={14} /> Consultar antes de realizar cualquier pago ⊹</div>
                </div>
              )}
              
              {activeTab === 'iso' && (
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2 sm:gap-3 animate-in fade-in duration-500">
                   {isoImages.map((image, i) => (
                     <div key={i} className="aspect-[2/3] overflow-hidden rounded-xl sm:rounded-2xl border border-pink-50 shadow-inner transition-all hover:scale-[1.02] hover:border-white">
                       <img src={image.src} alt={image.name} className="w-full h-full object-cover" />
                     </div>
                   ))}
                </div>
              )}
            </div>
          </div>

          {/* FOOTER */}
          <div className="p-4 sm:p-8 bg-white/20 flex flex-col sm:flex-row justify-between items-center border-t-2 border-pink-100/50 gap-4">
            <a 
              href="https://instagram.com/lynncita_" 
              target="_blank" 
              className="text-pink-400 font-black text-[12px] sm:text-[18px] uppercase tracking-[0.1em] font-['Outfit'] italic hover:text-blue-400 transition-all hover:scale-105 flex items-center gap-2 bg-white/50 px-6 py-2 rounded-full border border-white shadow-sm"
            >
              Visit my Instagram <ExternalLink size={20} />
            </a>
            <p className="text-[8px] sm:text-[11px] font-bold opacity-40 tracking-widest uppercase font-['Outfit'] text-center sm:text-right leading-relaxed">
              @CINNAWON_ ⊹ 2026<br/>
              TELEMATICS & IT STUDENT
            </p>
          </div>
        </div>
      </div>
      
      <style>{`
        @keyframes animateParticle {
          0% { transform: scale(0) translateX(0) rotate(0deg); opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { transform: scale(1) translateX(-2000%) rotate(360deg); opacity: 0; }
        }
        .animate-particle { animation: animateParticle 5s linear infinite; }
        @keyframes progress { 0% { width: 0%; } 100% { width: 100%; } }
        .animate-progress { animation: progress 60s linear infinite; }
      `}</style>
    </div>
  );
}

export default App;