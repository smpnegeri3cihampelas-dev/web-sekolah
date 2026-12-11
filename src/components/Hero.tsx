'use client';

import { useState, useEffect, useCallback } from 'react';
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

const SLIDE_INTERVAL_MS = 5500;

interface HeroProps {
  slides?: string[];
}

export default function Hero({ slides }: HeroProps) {
  const { identity } = useSettingsData();
  const activeSlides = slides && slides.length > 0 ? slides : DEFAULT_HERO_SLIDES;
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const totalSlides = activeSlides.length;

  const goToNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % totalSlides);
  }, [totalSlides]);

  const goToPrev = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  }, [totalSlides]);

  useEffect(() => {
    if (totalSlides <= 1 || isPaused) return;
    const timer = setInterval(goToNext, SLIDE_INTERVAL_MS);
    return () => clearInterval(timer);
  }, [totalSlides, isPaused, goToNext]);

  // Catatan: Versi Hero 3D Scroll disimpan aman di '@/components/Hero3DScroll' untuk diaktifkan kembali nanti.
  return (
    <section
      id="hero"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative w-full h-[100dvh] min-h-[600px] max-h-[960px] overflow-hidden flex flex-col justify-end bg-slate-950 selection:bg-indigo-500/25 selection:text-indigo-200"
    >
      {/* 1. Full-screen Slideshow Background dari folder /public/slideheroes */}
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
                className={`w-full h-full object-cover object-center transition-transform duration-[6500ms] ease-out ${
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

      {/* 2. Hero Editorial Content + Kontrol Slide Minimalis */}
      <div className="relative z-30 w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pb-10 sm:pb-14 lg:pb-16 pt-28 sm:pt-36 flex flex-col md:flex-row md:items-end justify-between gap-6">
        {/* Headline + Subtext + 2 CTA Buttons */}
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

        {/* Kontrol Navigasi Slideshow Kanan Bawah */}
        {totalSlides > 1 && (
          <div className="flex items-center gap-3 self-start md:self-end bg-black/35 backdrop-blur-xl border border-white/20 rounded-full px-3 py-2 shadow-lg">
            <button
              type="button"
              onClick={goToPrev}
              aria-label="Slide sebelumnya"
              className="w-7 h-7 rounded-full bg-white/15 hover:bg-white/30 text-white flex items-center justify-center text-xs transition-colors cursor-pointer"
            >
              ←
            </button>

            <div className="flex items-center gap-1.5">
              {activeSlides.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setCurrentIndex(idx)}
                  aria-label={`Tampilkan foto ${idx + 1}`}
                  className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                    idx === currentIndex
                      ? 'w-6 bg-white shadow-[0_0_8px_rgba(255,255,255,0.8)]'
                      : 'w-1.5 bg-white/40 hover:bg-white/75'
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={goToNext}
              aria-label="Slide berikutnya"
              className="w-7 h-7 rounded-full bg-white/15 hover:bg-white/30 text-white flex items-center justify-center text-xs transition-colors cursor-pointer"
            >
              →
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
