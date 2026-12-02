import React from 'react';
import { motion } from 'framer-motion';
import { PHONE_DISPLAY, PHONE_TEL } from '../config/contact';

export default function Footer() {
  return (
    <motion.footer
      className="w-full bg-zinc-950 border-t-8 border-fertex-red flex flex-col"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >

      {/* Grid Content */}
      <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 text-white bg-zinc-950">

        {/* Brand & Info Box */}
        <div className="px-6 py-9 md:p-12 border-b-4 md:border-b-0 md:border-r-4 border-zinc-800 flex flex-col justify-between">
          <div>
            <h2 className="font-display font-black text-5xl md:text-6xl lg:text-7xl leading-none tracking-tighter text-white uppercase mb-5 md:mb-6">
              FERTEX
            </h2>
            <p className="font-sans text-base md:text-xl font-medium leading-relaxed text-zinc-400">
              Formamos campeones en la vida y en el tatami. Únete a nuestra familia.
            </p>
          </div>
        </div>

        {/* Location Box */}
        <div className="px-6 py-9 md:p-12 border-b-4 lg:border-b-0 lg:border-r-4 border-zinc-800 flex flex-col gap-5 md:gap-6">
          <h3 className="font-display font-black text-3xl md:text-3xl uppercase tracking-tighter text-white">Fertex Villa Flores</h3>
          <div className="font-sans text-base md:text-base text-zinc-300 font-medium border-l-4 border-fertex-red pl-4">
            <p>Av. los Jardines Este 609</p>
            <p>San Juan de Lurigancho 15431</p>
          </div>
        </div>

        {/* Contact Box: teléfono y redes */}
        <div className="px-6 py-9 md:p-12 flex flex-col gap-5 md:gap-6">
          <h3 className="font-display font-black text-3xl md:text-3xl uppercase tracking-tighter text-white">Contáctanos</h3>
          <div>
            <p className="uppercase font-bold tracking-widest text-zinc-400 text-xs md:text-sm mb-2">Teléfono Directo</p>
            <a href={`tel:${PHONE_TEL}`} className="font-sans text-xl md:text-xl font-bold text-white hover:text-fertex-red transition-colors block">{PHONE_DISPLAY}</a>
          </div>
          <div className="mt-auto">
            <div className="flex gap-4">
              <a href="https://www.facebook.com/FertexVillaFloress/" target="_blank" rel="noopener noreferrer" className="bg-white border-4 border-zinc-950 p-2 md:p-3 shadow-[4px_4px_0px_0px_rgba(204,0,0,1)] transition-colors duration-200 [@media(hover:hover)]:hover:bg-zinc-950 [@media(hover:hover)]:hover:border-fertex-red group" aria-label="Facebook">
                <svg className="w-6 h-6 md:w-8 md:h-8 text-zinc-950 [@media(hover:hover)]:group-hover:text-fertex-red transition-colors" fill="currentColor" viewBox="0 0 24 24"><path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.325v-21.35c0-.732-.593-1.325-1.325-1.325z" /></svg>
              </a>
              <a href="https://www.instagram.com/fertexvillaflores/" target="_blank" rel="noopener noreferrer" className="bg-white border-4 border-zinc-950 p-2 md:p-3 shadow-[4px_4px_0px_0px_rgba(204,0,0,1)] transition-colors duration-200 [@media(hover:hover)]:hover:bg-zinc-950 [@media(hover:hover)]:hover:border-fertex-red group" aria-label="Instagram">
                <svg className="w-6 h-6 md:w-8 md:h-8 text-zinc-950 [@media(hover:hover)]:group-hover:text-fertex-red transition-colors" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" /></svg>
              </a>
            </div>
          </div>
        </div>

      </div>

      {/* Copyright Bar */}
      <div className="w-full bg-black border-t-4 border-zinc-800 px-6 pt-8 pb-[33px] md:p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <p className="text-zinc-400 font-sans font-bold uppercase tracking-widest text-xs">
          &copy; {new Date().getFullYear()} FERTEX ACADEMIA.
        </p>
        <p className="text-zinc-400 font-sans font-bold uppercase tracking-widest text-xs">
          SAN JUAN DE LURIGANCHO, LIMA
        </p>
      </div>

    </motion.footer>
  );
}
