import React, { useState, useRef, useCallback, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import useModal from '../hooks/useModal';
// Cada foto tiene dos versiones (carpeta assets/images/gallery): `-sm` (800 px) para el mosaico y como vista
// previa desenfocada, y `-lg` (1200 px) para el visor. Las originales de gran tamaño siguen en assets/images.
import capoeiraSm from '../assets/images/gallery/fertex-capoeira-entrenamiento-01-sm.webp';
import capoeiraLg from '../assets/images/gallery/fertex-capoeira-entrenamiento-01-lg.webp';
import claseSm from '../assets/images/gallery/fertex-taekwondo-entrenamiento-01-sm.webp';
import claseLg from '../assets/images/gallery/fertex-taekwondo-entrenamiento-01-lg.webp';
import muayThaiSm from '../assets/images/gallery/fertex-muaythai-entrenamiento-03-sm.webp';
import muayThaiLg from '../assets/images/gallery/fertex-muaythai-entrenamiento-03-lg.webp';
import muayThaiItfSm from '../assets/images/gallery/fertex-muaythai-entrenamiento-07-sm.webp';
import muayThaiItfLg from '../assets/images/gallery/fertex-muaythai-entrenamiento-07-lg.webp';
import podioSm from '../assets/images/gallery/fertex-taekwondo-medallas-alumnos-03-sm.webp';
import podioLg from '../assets/images/gallery/fertex-taekwondo-medallas-alumnos-03-lg.webp';
import combateSm from '../assets/images/gallery/fertex-taekwondo-competencia-01-sm.webp';
import combateLg from '../assets/images/gallery/fertex-taekwondo-competencia-01-lg.webp';

// Para cambiar, agregar o quitar fotos basta editar esta lista (el orden es el del mosaico y el del visor).
// `sm`/`lg`: versión pequeña (mosaico) y grande (visor); `tile`: tamaño del recuadro; `alt`: pie de foto del visor;
// `position` (opcional): qué parte se ve al recortar.
// Las primeras MAIN_COUNT fotos van junto al recuadro de texto (llenan la primera pantalla en escritorio);
// el resto va en una segunda fila debajo.
const MAIN_COUNT = 4;
const PHOTOS = [
  { sm: combateSm, lg: combateLg, alt: 'Combate de Taekwondo en competencia', tile: 'col-span-2 row-span-2 lg:col-span-1' },
  { sm: claseSm, lg: claseLg, alt: 'Clase de Taekwondo', tile: 'col-span-2', position: 'object-[50%_60%]' },
  { sm: capoeiraSm, lg: capoeiraLg, alt: 'Clase de Capoeira', tile: '' },
  { sm: muayThaiSm, lg: muayThaiLg, alt: 'Entrenamiento de Muay Thai', tile: '', position: 'object-[40%_center]' },
  { sm: muayThaiItfSm, lg: muayThaiItfLg, alt: 'Muay Thai en acción', tile: '', position: 'object-[50%_8%]' },
  { sm: podioSm, lg: podioLg, alt: 'Alumnos en el podio de una competencia', tile: '', position: 'object-[50%_38%]' },
];

/**
 * Foto del visor con "carga progresiva": mientras la versión grande no esté lista se ve la pequeña desenfocada
 * y, al terminar de cargar, la grande aparece encima con un fundido. Si la grande ya estaba lista (se precargó
 * en segundo plano), se muestra nítida de inmediato.
 */
function ViewerPhoto({ photo, isReady }) {
  const [needsPlaceholder, setNeedsPlaceholder] = useState(!isReady);
  const [placeholderFading, setPlaceholderFading] = useState(false);

  // Cuando la foto grande ya terminó su fundido, la versión desenfocada se retira: si se quedara detrás,
  // su borde difuminado se vería como un halo a los lados de las fotos verticales
  useEffect(() => {
    if (!isReady || !needsPlaceholder) return undefined;
    const startFade = setTimeout(() => setPlaceholderFading(true), 350);
    const remove = setTimeout(() => setNeedsPlaceholder(false), 700);
    return () => {
      clearTimeout(startFade);
      clearTimeout(remove);
    };
  }, [isReady, needsPlaceholder]);

  return (
    <div className="relative w-full aspect-square max-h-[calc(100svh-10rem)] overflow-hidden bg-zinc-950">
      {needsPlaceholder && (
        <img
          src={photo.sm}
          alt=""
          aria-hidden="true"
          className={`absolute inset-0 w-full h-full object-contain blur-md scale-105 transition-opacity duration-300 ${placeholderFading ? 'opacity-0' : ''}`}
        />
      )}
      {isReady && (
        <img
          src={photo.lg}
          alt={photo.alt}
          className={`absolute inset-0 w-full h-full object-contain ${needsPlaceholder ? 'fade-in' : ''}`}
        />
      )}
    </div>
  );
}

const controlBase = 'w-12 h-12 flex items-center justify-center text-white border-4 border-zinc-950 transition-colors';
const controlClasses = `${controlBase} bg-zinc-950 hover:bg-fertex-red`;
const closeClasses = `${controlBase} bg-fertex-red hover:bg-zinc-950`;

// Entrada del mosaico: el título y las fotos se revelan con un barrido, una tras otra.
// En escritorio una sola orquestación para toda la galería; en celular cada recuadro entra al llegar a la pantalla.
const EASE = [0.22, 1, 0.36, 1];
const GRID_ENTRANCE = { hidden: {}, visible: { transition: { staggerChildren: 0.12, delayChildren: 0.05 } } };
const wipe = (from) => ({
  hidden: { clipPath: from },
  visible: { clipPath: 'inset(0% 0% 0% 0%)', transition: { duration: 0.8, ease: EASE } },
});
const FADE = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { duration: 0.4 } } };
const ZOOM_SETTLE = { hidden: { scale: 1.3 }, visible: { scale: 1, transition: { duration: 1.1, ease: EASE } } };
const TEXT_RISE = { hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0, transition: { delay: 0.35, duration: 0.5, ease: EASE } } };
const WHEN_VISIBLE = { initial: 'hidden', whileInView: 'visible', viewport: { once: true, amount: 0.2 } };

const useIsDesktop = () => {
  const query = '(min-width: 1024px)';
  const [isDesktop, setIsDesktop] = useState(() => typeof window !== 'undefined' && window.matchMedia(query).matches);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const update = () => setIsDesktop(mq.matches);
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);
  return isDesktop;
};

export default function Gallery() {
  const [activeIndex, setActiveIndex] = useState(null);
  const isDesktop = useIsDesktop();
  const reduceMotion = useReducedMotion();
  const tileVariants = reduceMotion ? FADE : wipe('inset(100% 0% 0% 0%)');
  const textCellVariants = reduceMotion ? FADE : wipe('inset(0% 100% 0% 0%)');
  const own = isDesktop ? {} : WHEN_VISIBLE; // en celular cada recuadro anima por su cuenta
  const dialogRef = useRef(null);
  const triggerRef = useRef(null);
  // Fotos grandes ya descargadas y decodificadas (se llena en segundo plano al abrir el visor)
  const [readyLarge, setReadyLarge] = useState(() => new Set());

  const open =(index, e) => {
    triggerRef.current = e.currentTarget;
    setActiveIndex(index);
  };
  const close = useCallback(() => setActiveIndex(null), []);
  const showNext = useCallback(() => setActiveIndex((i) => (i + 1) % PHOTOS.length), []);
  const showPrev = useCallback(() => setActiveIndex((i) => (i - 1 + PHOTOS.length) % PHOTOS.length), []);

  useModal({
    isOpen: activeIndex !== null,
    onClose: close,
    onKey: (e) => {
      if (e.key === 'ArrowRight') showNext();
      if (e.key === 'ArrowLeft') showPrev();
    },
    dialogRef,
    triggerRef,
  });

  // Carga de las fotos grandes: primero la que se está viendo, luego la siguiente y la anterior y después el resto,
  // una a la vez para no competir entre sí. Si se cambia de foto, el orden se recalcula desde la nueva.
  useEffect(() => {
    if (activeIndex === null) return;
    let cancelled = false;
    const total = PHOTOS.length;
    const order = [0, 1, total - 1, ...Array.from({ length: total }, (_, i) => i)]
      .map((offset) => (activeIndex + offset) % total)
      .filter((index, pos, list) => list.indexOf(index) === pos);

    (async () => {
      for (const index of order) {
        if (cancelled) return;
        const img = new Image();
        img.src = PHOTOS[index].lg;
        try {
          await img.decode(); // espera la descarga y deja la imagen lista para pintarse sin tirones
        } catch {
          // Si falla, se marca igual: la etiqueta <img> mostrará su propio error y no se bloquea el visor
        }
        if (cancelled) return;
        setReadyLarge((prev) => (prev.has(index) ? prev : new Set(prev).add(index)));
      }
    })();

    return () => { cancelled = true; };
  }, [activeIndex]);

  const active = activeIndex !== null ? PHOTOS[activeIndex] : null;

  // Un recuadro de foto del mosaico (el botón es lo que se observa; el barrido de recorte se aplica a la capa interior)
  const renderTile = (photo, index) => (
    <motion.button
      key={photo.sm}
      type="button"
      onClick={(e) => open(index, e)}
      aria-label={`Ampliar foto: ${photo.alt}`}
      aria-haspopup="dialog"
      {...own}
      className={`group relative overflow-hidden bg-zinc-950 cursor-pointer ${photo.tile ?? ''}`}
    >
      {/* El botón es lo que se observa; el barrido de recorte se aplica a esta capa interior */}
      <motion.span variants={tileVariants} className="absolute inset-0 block overflow-hidden bg-zinc-900">
        <motion.span variants={reduceMotion ? undefined : ZOOM_SETTLE} className="absolute inset-0 block">
          <img
            src={photo.sm}
            alt=""
            loading="lazy"
            decoding="async"
            className={`w-full h-full object-cover ${photo.position ?? ''} group-hover:scale-105 transition-transform duration-700`}
          />
        </motion.span>
        <span className="absolute inset-0 bg-zinc-950/20 group-hover:bg-transparent transition-colors duration-500" />
        {/* Indicador de ampliar: siempre visible en pantallas táctiles, al hacer hover en escritorio */}
        <span
          aria-hidden="true"
          className="absolute bottom-0 right-0 w-8 h-8 md:w-11 md:h-11 flex items-center justify-center bg-fertex-red text-white border-t-[3px] border-l-[3px] md:border-t-4 md:border-l-4 border-zinc-950 [@media(hover:hover)]:opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-200"
        >
          <svg className="w-3.5 h-3.5 md:w-5 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="square" strokeLinejoin="miter" strokeWidth="3" d="M12 5v14M5 12h14" />
          </svg>
        </span>
      </motion.span>
    </motion.button>
  );

  return (
    <section id="gallery" className="bg-zinc-950 border-b-8 border-zinc-950">

      {/* Mosaico: los espacios entre recuadros son el fondo negro, como líneas gruesas */}
      {/* En escritorio y laptop la galería ocupa exactamente la pantalla visible (alto de la ventana menos el menú),
          con 2 filas iguales; en celular las filas se ajustan al contenido y se hace scroll. */}
      <motion.div
        variants={GRID_ENTRANCE}
        {...(isDesktop ? WHEN_VISIBLE : {})}
        className="grid grid-cols-2 lg:grid-cols-4 gap-[8px] bg-zinc-950 auto-rows-[minmax(60vw,auto)] lg:auto-rows-auto lg:grid-rows-2 lg:h-[calc(100svh-var(--header-h)-8px)] lg:min-h-[472px]"
      >

        {/* Presentación: la caja exterior es la que se observa; el barrido de recorte se aplica a la interior */}
        <motion.div {...own} className="col-span-2 lg:col-span-1 lg:row-span-2 overflow-hidden">
          <motion.div
            variants={textCellVariants}
            className="h-full bg-zinc-950 p-8 lg:p-[clamp(1.25rem,3.5svh,2.5rem)] flex flex-col justify-center overflow-hidden"
          >
            <motion.h2 variants={TEXT_RISE} className="font-display font-black text-5xl lg:text-[length:clamp(2rem,min(8svh,4vw),4.25rem)] uppercase text-white tracking-tighter leading-none mb-5 lg:mb-[clamp(0.75rem,3svh,1.75rem)]">
              Futuros <br />
              <span className="text-fertex-red">Campeones</span>
            </motion.h2>
            <motion.p variants={TEXT_RISE} className="font-sans text-lg lg:text-[length:clamp(0.95rem,2.9svh,1.35rem)] text-zinc-300 leading-relaxed font-medium">
              Cada clase es el inicio de un camino. Desde los primeros pasos, el respeto y la constancia se demuestran en el tatami, no se prometen.
            </motion.p>
          </motion.div>
        </motion.div>

        {PHOTOS.slice(0, MAIN_COUNT).map(renderTile)}
      </motion.div>

      {/* Segunda fila: las fotos restantes, debajo de la primera pantalla */}
      {PHOTOS.length > MAIN_COUNT && (
        <motion.div
          variants={GRID_ENTRANCE}
          {...(isDesktop ? WHEN_VISIBLE : {})}
          className="mt-[8px] grid grid-cols-2 gap-[8px] bg-zinc-950 auto-rows-[minmax(60vw,auto)] lg:auto-rows-auto lg:grid-rows-1 lg:h-[clamp(360px,74svh,700px)]"
        >
          {PHOTOS.slice(MAIN_COUNT).map((photo, i) => renderTile(photo, MAIN_COUNT + i))}
        </motion.div>
      )}

      {/* Visor de fotos */}
      <AnimatePresence>
        {active && (
          <div data-lenis-prevent="true" className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-zinc-950/90"
              onClick={close}
              aria-hidden="true"
            />

            <motion.div
              ref={dialogRef}
              tabIndex={-1}
              role="dialog"
              aria-modal="true"
              aria-label="Galería de fotos"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 40 }}
              transition={{ type: 'spring', stiffness: 400, damping: 30 }}
              className="relative w-full max-w-4xl outline-none bg-white p-2 [backface-visibility:hidden]"
            >
              {/* Solo se monta la foto activa; las demás se descargan en segundo plano (ver el efecto de arriba) */}
              <ViewerPhoto key={active.lg} photo={active} isReady={readyLarge.has(activeIndex)} />

              <div className="flex flex-wrap sm:flex-nowrap items-center justify-end gap-3 px-2 pt-5 pb-3 sm:px-3">
                <p className="basis-full sm:basis-0 sm:flex-1 min-w-0 font-sans font-bold text-sm sm:text-base text-zinc-950 leading-snug">
                  <span className="font-display font-black text-xl text-fertex-red mr-3 tabular-nums">
                    {activeIndex + 1}/{PHOTOS.length}
                  </span>
                  {active.alt}
                </p>
                <button type="button" onClick={showPrev} aria-label="Foto anterior" className={controlClasses}>
                  <svg aria-hidden="true" className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="square" strokeLinejoin="miter" strokeWidth="3" d="M15 5l-7 7 7 7" />
                  </svg>
                </button>
                <button type="button" onClick={showNext} aria-label="Foto siguiente" className={controlClasses}>
                  <svg aria-hidden="true" className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="square" strokeLinejoin="miter" strokeWidth="3" d="M9 5l7 7-7 7" />
                  </svg>
                </button>
                <button type="button" onClick={close} aria-label="Cerrar" className={closeClasses}>
                  <svg aria-hidden="true" className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="square" strokeLinejoin="miter" strokeWidth="3" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
}
