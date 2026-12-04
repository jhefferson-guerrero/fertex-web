import React from 'react';
import { motion } from 'framer-motion';
import { FACEBOOK_URL, INSTAGRAM_URL } from '../config/contact';
import RevealTitle from './RevealTitle';
import { FacebookIcon, InstagramIcon } from './SocialIcons';

// Para agregar otra red (por ejemplo TikTok): sumar su enlace en config/contact.js, su ícono en SocialIcons.jsx
// y un elemento más a esta lista. La rejilla de abajo pasa a 3 columnas con `md:grid-cols-3`.
const NETWORKS = [
  {
    name: 'Facebook',
    handle: '/FertexVillaFloress',
    description: 'Novedades, eventos y fotos de la familia FERTEX.',
    url: FACEBOOK_URL,
    Icon: FacebookIcon,
    borders: 'border-b-4 md:border-b-0 md:border-r-4',
  },
  {
    name: 'Instagram',
    handle: '@fertexvillaflores',
    description: 'El día a día en el tatami: clases, torneos y logros.',
    url: INSTAGRAM_URL,
    Icon: InstagramIcon,
    borders: '',
  },
];

// En pantallas táctiles no existe "pasar el mouse": los efectos de hover solo se activan con mouse,
// así la celda no se queda roja después de tocarla.
export default function SocialLinks() {
  return (
    <section id="social" aria-labelledby="social-title" className="w-full bg-zinc-950 md:flex md:flex-col md:min-h-[min(calc(100svh_-_var(--header-h)),860px)]">

      {/* Franja de título */}
      <div className="w-full border-b-8 border-fertex-red px-8 py-12 md:py-[clamp(1.25rem,calc(12svh_-_2.75rem),4rem)] lg:px-12 flex flex-col md:flex-row justify-between items-start md:items-end gap-6 md:gap-8">
        <div>
          <motion.p
            className="uppercase font-bold tracking-widest text-zinc-400 text-sm mb-4 md:mb-[clamp(0.5rem,1.5svh,1rem)] border-l-4 border-fertex-red pl-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          >
            Comunidad FERTEX
          </motion.p>
          <RevealTitle
            id="social-title"
            parts={[{ text: 'Síguenos' }, { text: 'en Redes', className: 'text-fertex-red' }]}
            breakAt="always"
            delay={0.1}
            className="font-display font-black text-5xl md:text-[clamp(2rem,min(6vw,9svh),4.5rem)] uppercase text-white tracking-tighter leading-none"
          />
        </div>
        <motion.p
          className="font-sans text-lg lg:text-xl text-zinc-300 font-medium max-w-sm md:text-right"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.5, delay: 0.35, ease: 'easeOut' }}
        >
          Entérate de cada clase, torneo y logro antes que nadie.
        </motion.p>
      </div>

      {/* Una celda grande por red: toda la celda es el enlace */}
      <div className="grid grid-cols-1 md:grid-cols-2 md:flex-1">
        {NETWORKS.map(({ name, handle, description, url, Icon, borders }, index) => (
          <motion.a
            key={name}
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Seguir a FERTEX en ${name}`}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: 'easeOut', delay: index * 0.15 }}
            className={`group relative flex flex-col justify-between gap-10 md:gap-[clamp(0.75rem,3svh,3.5rem)] px-8 py-12 sm:px-10 sm:py-14 md:py-[clamp(1.25rem,calc(12svh_-_2.75rem),4rem)] lg:px-14 bg-zinc-50 text-zinc-950 border-zinc-950 transition-colors duration-200 active:bg-zinc-200 [@media(hover:hover)]:hover:bg-zinc-950 focus-visible:[outline-offset:-12px] ${borders}`}
          >
            {/* Fila superior: ícono de la red y flecha de salida */}
            <div className="flex items-start justify-between">
              <span className="flex h-16 w-16 md:h-[clamp(2.75rem,8svh,4rem)] md:w-[clamp(2.75rem,8svh,4rem)] items-center justify-center border-4 border-zinc-950 bg-white text-zinc-950 shadow-[4px_4px_0px_0px_rgba(24,24,27,1)] transition-colors duration-200 [@media(hover:hover)]:group-hover:bg-zinc-950 [@media(hover:hover)]:group-hover:border-fertex-red [@media(hover:hover)]:group-hover:text-fertex-red [@media(hover:hover)]:group-hover:shadow-[4px_4px_0px_0px_rgba(204,0,0,1)]">
                <Icon className="h-8 w-8 md:h-1/2 md:w-1/2" />
              </span>
              <svg
                aria-hidden="true"
                className="h-10 w-10 md:h-[clamp(1.75rem,5svh,2.5rem)] md:w-[clamp(1.75rem,5svh,2.5rem)] transition-transform duration-200 [@media(hover:hover)]:group-hover:-translate-y-1 [@media(hover:hover)]:group-hover:translate-x-1 [@media(hover:hover)]:group-hover:text-fertex-red"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="square" strokeLinejoin="miter" strokeWidth="3" d="M7 17L17 7M8 7h9v9" />
              </svg>
            </div>

            {/* Nombre de la red en letras de contorno que se rellenan al pasar el mouse, como el "24" del inicio */}
            <div>
              <span className="text-outline block font-display font-black uppercase tracking-tighter leading-[0.9] text-[clamp(3rem,15vw,5rem)] md:text-[clamp(2.25rem,min(6.6vw,12svh),7.5rem)] transition-colors duration-200 [@media(hover:hover)]:group-hover:text-white">
                {name}
              </span>
              <div className="mt-8 md:mt-[clamp(0.5rem,2.5svh,2rem)] border-l-4 border-fertex-red pl-4">
                <p className="font-sans font-bold text-lg uppercase tracking-widest transition-colors duration-200 [@media(hover:hover)]:group-hover:text-white">
                  {handle}
                </p>
                <p className="mt-1 font-sans font-medium text-base lg:text-lg text-zinc-700 transition-colors duration-200 [@media(hover:hover)]:group-hover:text-zinc-300">
                  {description}
                </p>
              </div>
            </div>
          </motion.a>
        ))}
      </div>

    </section>
  );
}
