'use client';

import { useState, useEffect } from 'react';
import { useSettingsData } from '@/lib/settingsData';

const DEFAULT_HERO_SLIDES = [
  '/slideheroes/slide1.jpeg',
  '/slideheroes/slide2.jpeg',
  '/slideheroes/slide3.jpeg',
  '/slideheroes/slide4.jpeg',
  '/slideheroes/slide5.jpeg',
  '/slideheroes/slide6.jpeg',
  '/slideheroes/slide7.jpeg',
  '/slideheroes/slide8.jpeg',
  '/slideheroes/slide9.jpeg',
  '/slideheroes/slide10.jpeg',
];

const SLIDE_INTERVAL_MS = 5000;

interface HeroProps {
  slides?: string[];
}

export default function Hero({ slides }: HeroProps) {
  const { identity } = useSettingsData();
  const activeSlides = slides && slides.length > 0 ? slides : DEFAULT_HERO_SLIDES;
  const [currentIndex, setCurrentIndex] = useState(0);

  const totalSlides = activeSlides.length;

  useEffect(() => {
    if (totalSlides <= 1) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % totalSlides);
    }, SLIDE_INTERVAL_MS);
    return () => clearInterval(timer);
  }, [totalSlides]);

  // Catatan: Versi Hero 3D Scroll disimpan aman di '@/components/Hero3DScroll' untuk diaktifkan kembali nanti.
  return (
    <section
      id="hero"
      className="relative w-full h-[100dvh] min-h-[600px] max-h-[960px] overflow-hidden flex flex-col justify-end bg-slate-950 selection:bg-indigo-500/25 selection:text-indigo-200"
    >
      {/* 1. Full-screen Slideshow Background Otomatis dari folder /public/slideheroes */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        {activeSlides.map((src, idx) => {
          const isActive = idx === currentIndex;
          return (
            <div
              key={src}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                isActive ? 'opacity-100 z-10' : 'opacity-0 z-0'
              }`}
            >
              <img
                src={src}
                alt={`Dokumentasi ${identity.schoolName || 'SMP Negeri 3 Cihampelas'} ${idx + 1}`}
                loading={idx < 2 ? 'eager' : 'lazy'}
                className={`w-full h-full object-cover object-center transition-transform duration-[6000ms] ease-out ${
                  isActive ? 'scale-[1.04]' : 'scale-100'
                }`}
              />
            </div>
          );
        })}

        {/* Scrim Kontras Atas (untuk Navbar) & Bawah-Kiri (untuk Tipografi Hero) */}
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-slate-950/55 via-slate-950/20 to-transparent z-20" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/35 to-transparent z-20" />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/60 via-slate-950/20 to-transparent z-20" />
      </div>

      {/* 2. Hero Editorial Content */}
      <div className="relative z-30 w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pb-12 sm:pb-16 lg:pb-20 pt-32 sm:pt-40 flex flex-col items-start">
        <div className="max-w-md sm:max-w-lg lg:max-w-xl flex flex-col items-start animate-[fadeIn_0.8s_ease-out]">
          <h1 className="font-sans text-2xl sm:text-3xl md:text-4xl lg:text-[2.65rem] xl:text-[2.85rem] tracking-tight leading-[1.15] mb-3.5 sm:mb-4 drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)]">
            <span className="font-light text-slate-200 block drop-shadow-md">
              {identity.schoolName || 'SMPN 3 Cihampelas'}
            </span>
            <span className="font-bold text-white block drop-shadow-lg">
              Mencetak Generasi Unggul
            </span>
          </h1>

          <p className="text-xs sm:text-sm md:text-[15px] text-white/95 font-medium leading-relaxed max-w-sm sm:max-w-md mb-6 sm:mb-7 tracking-wide drop-shadow-[0_2px_8px_rgba(0,0,0,0.95)]">
            Membina integritas, menguasai teknologi masa depan, dan mencetak pemimpin berwawasan global dalam ekosistem belajar modern.
          </p>

          <div className="flex flex-wrap items-center gap-3 sm:gap-4 w-full sm:w-auto">
            <a
              href="https://ppdb.jabarprov.go.id"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-between sm:justify-start gap-4 px-6 sm:px-7 py-3 sm:py-3.5 rounded-full bg-white text-black font-semibold text-xs sm:text-sm tracking-wide uppercase hover:bg-stone-200 hover:scale-[1.01] active:scale-95 transition-all duration-300 shadow-xl shadow-black/40"
            >
              <span>Daftar PPDB 2026</span>
              <span className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-black text-white flex items-center justify-center text-xs font-normal group-hover:rotate-45 transition-transform duration-300 shrink-0">
                ↗
              </span>
            </a>

            <a
              href="#profil"
              className="inline-flex items-center justify-center px-6 sm:px-7 py-3 sm:py-3.5 rounded-full border border-white/40 bg-white/20 hover:bg-white/35 hover:border-white text-white font-semibold text-xs sm:text-sm tracking-wide uppercase transition-all duration-300 active:scale-95 backdrop-blur-xl shadow-lg shadow-black/20"
            >
              <span>Jelajahi Profil</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
