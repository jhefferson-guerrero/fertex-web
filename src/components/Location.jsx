import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { PHONE_DISPLAY, PHONE_TEL } from '../config/contact';
import RevealTitle from './RevealTitle';

export default function Location() {
  // El mapa solo reacciona al mouse y al tacto después de hacer clic en él; así no "atrapa" el scroll de la página
  const [mapActive, setMapActive] = useState(false);
  const mapBoxRef = useRef(null);

  // Con el mouse se desactiva al salir (onMouseLeave); en pantallas táctiles no existe "salir",
  // así que también se desactiva al tocar cualquier punto fuera del mapa
  useEffect(() => {
    if (!mapActive) return;
    const handlePointerDown = (e) => {
      if (!mapBoxRef.current?.contains(e.target)) setMapActive(false);
    };
    document.addEventListener('pointerdown', handlePointerDown);
    return () => document.removeEventListener('pointerdown', handlePointerDown);
  }, [mapActive]);

  return (
    <section id="contact" className="w-full bg-zinc-50 border-b-8 border-zinc-950 py-24 lg:py-32 px-4 sm:px-6 lg:px-8">
      
      {/* Bento Dashboard Container - Centered clean card */}
      <motion.div 
        className="max-w-6xl mx-auto lg:min-h-[clamp(520px,68svh,760px)] border-8 border-zinc-950 flex flex-col lg:flex-row bg-white shadow-[12px_12px_0px_0px_rgba(24,24,27,1)] lg:shadow-[24px_24px_0px_0px_rgba(24,24,27,1)]"
        initial={{ opacity: 0, y: 100 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        
        {/* Left Info Box */}
        <div className="w-full lg:w-1/2 p-8 md:p-12 lg:p-16 flex flex-col justify-center border-b-8 lg:border-b-0 lg:border-r-8 border-zinc-950">
           <RevealTitle
             parts={[{ text: 'Fertex' }, { text: 'Villa Flores', className: 'text-fertex-red' }]}
             delay={0.35}
             className="font-display font-black text-5xl md:text-6xl uppercase text-zinc-950 tracking-tighter mb-10"
           />
           
           <div className="font-sans text-lg md:text-xl text-zinc-800 font-medium space-y-8">
             <div className="border-l-4 border-fertex-red pl-6">
               <p className="uppercase font-bold tracking-widest text-zinc-500 text-sm mb-2">Dirección</p>
               <p className="leading-relaxed">Av. los Jardines Este 609<br/>San Juan de Lurigancho 15431</p>
             </div>
             <div className="border-l-4 border-fertex-red pl-6">
               <p className="uppercase font-bold tracking-widest text-zinc-500 text-sm mb-2">Teléfono</p>
               <a href={`tel:${PHONE_TEL}`} className="leading-relaxed hover:text-fertex-red transition-colors block">{PHONE_DISPLAY}</a>
             </div>
           </div>
        </div>

        {/* Right Map Box */}
        <div
          ref={mapBoxRef}
          className="w-full lg:w-1/2 relative min-h-[400px] lg:min-h-full bg-zinc-200"
          onMouseLeave={() => setMapActive(false)}
        >
           <iframe 
             src="https://www.google.com/maps?q=Av.+los+Jardines+Este+609,+San+Juan+de+Lurigancho&z=17&output=embed" 
             className={`absolute inset-0 w-full h-full grayscale contrast-[1.1] opacity-90 mix-blend-luminosity ${mapActive ? '' : 'pointer-events-none'}`} 
             style={{ border: 0 }} 
             allowFullScreen="" 
             loading="lazy" 
             referrerPolicy="no-referrer-when-downgrade"
             title="Mapa de la Sede FERTEX"
           ></iframe>

           {!mapActive && (
             <button
               type="button"
               onClick={() => setMapActive(true)}
               aria-label="Activar el mapa para moverlo y hacer zoom"
               className="absolute inset-0 w-full h-full cursor-pointer group"
             >
               <span className="absolute bottom-0 left-0 bg-zinc-950 text-white font-sans font-bold text-xs sm:text-sm uppercase tracking-widest px-4 py-3 border-t-4 border-r-4 border-zinc-950 group-hover:bg-fertex-red transition-colors duration-200">
                 Toca para mover el mapa
               </span>
             </button>
           )}
        </div>

      </motion.div>
    </section>
  );
}
