'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { useWartaData, WartaItem } from '@/lib/wartaData';

function CompactHorizontalCard({
  article,
  onSelect,
  showViews = false,
  actionLabel = 'Baca Warta',
}: {
  article: WartaItem;
  onSelect: (item: WartaItem) => void;
  showViews?: boolean;
  actionLabel?: string;
}) {
  return (
    <div
      onClick={() => onSelect(article)}
      className="rounded-[2.2rem] h-[260px] bg-white border border-indigo-100 shadow-xl shadow-indigo-950/5 overflow-hidden flex flex-col sm:flex-row group hover:border-indigo-300 transition-all duration-300 cursor-pointer shrink-0"
    >
      <div className="w-full sm:w-5/12 h-28 sm:h-full relative overflow-hidden bg-slate-100 shrink-0">
        <img
          src={article.src || '/gallery_2.jpg'}
          alt={article.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          onError={(e) => {
            (e.target as HTMLImageElement).src = '/gallery_2.jpg';
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent sm:hidden" />
        <div className="absolute top-3.5 left-3.5 px-2.5 py-0.5 rounded-full bg-indigo-600/90 backdrop-blur-md text-white text-[10px] font-mono font-bold uppercase tracking-wider shadow-sm">
          {article.category}
        </div>
        {showViews && (
          <div className="absolute bottom-3 right-3 px-2 py-0.5 rounded-md bg-black/60 backdrop-blur-md text-white text-[9px] font-mono hidden sm:block">
            👁️ {article.views || '1.2k'}
          </div>
        )}
      </div>

      <div className="w-full sm:w-7/12 p-5 sm:p-6 flex flex-col justify-between">
        <div>
          <div className="hidden sm:flex items-center justify-between text-[11px] font-mono text-slate-500 mb-2">
            <span className="text-indigo-600 font-bold bg-indigo-50 px-2.5 py-0.5 rounded-full border border-indigo-200">
              {article.category}
            </span>
            <span>{article.date}</span>
          </div>
          <h3 className="text-base sm:text-lg font-bold tracking-tight text-slate-900 group-hover:text-indigo-900 transition-colors line-clamp-2 leading-snug">
            {article.title}
          </h3>
          <p className="text-xs text-slate-600 font-normal line-clamp-2 mt-1.5 leading-relaxed">
            {article.excerpt || 'Klik untuk membaca laporan warta sekolah selengkapnya.'}
          </p>
        </div>

        <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-indigo-600 group-hover:text-indigo-700">
          <span>{actionLabel}</span>
          <span className="group-hover:translate-x-1 transition-transform">→</span>
        </div>
      </div>
    </div>
  );
}

function EditorialFeatureCard({
  article,
  onSelect,
  tallClass = 'h-auto lg:h-[520px]',
}: {
  article: WartaItem;
  onSelect: (item: WartaItem) => void;
  tallClass?: string;
}) {
  return (
    <div
      onClick={() => onSelect(article)}
      className={`rounded-[2.2rem] bg-white text-[#0f172a] shadow-xl shadow-black/15 border border-indigo-100/80 overflow-hidden flex flex-col justify-between ${tallClass} cursor-pointer group hover:border-indigo-300 transition-all duration-300`}
    >
      <div className="p-7 sm:p-8 flex flex-col justify-between flex-1">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-lg bg-black text-white flex items-center justify-center text-xs font-bold">
              1
            </div>
            <span className="text-sm font-semibold tracking-tight text-[#0f172a]">
              Warta Utama SMPN 3
            </span>
          </div>
          <span className="text-[11px] font-mono text-indigo-600 font-bold bg-indigo-50 px-2.5 py-0.5 rounded-full border border-indigo-200">
            {article.category}
          </span>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mt-auto">
          <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0f172a] leading-[1.15] max-w-sm group-hover:text-indigo-900 transition-colors">
            {article.title}
          </h3>
          <p className="text-xs text-stone-500 font-normal leading-relaxed max-w-[210px] sm:text-right line-clamp-3">
            {article.excerpt || 'Klik untuk membaca selengkapnya warta sekolah ini.'}
          </p>
        </div>
      </div>

      <div className="relative w-full h-[240px] lg:h-[260px] overflow-hidden rounded-b-[2.2rem] shrink-0 bg-slate-100">
        <img
          src={article.src || '/slide4.jpeg'}
          alt={article.title}
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
          onError={(e) => {
            (e.target as HTMLImageElement).src = '/slide4.jpeg';
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent pointer-events-none" />
        <div className="absolute bottom-3 right-4 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-white text-[10px] font-bold">
          {article.date}
        </div>
      </div>
    </div>
  );
}

function OverlayCard({
  article,
  onSelect,
  heightClass,
  compact = false,
}: {
  article: WartaItem;
  onSelect: (item: WartaItem) => void;
  heightClass: string;
  compact?: boolean;
}) {
  return (
    <div
      onClick={() => onSelect(article)}
      className={`rounded-[2.2rem] ${heightClass} relative overflow-hidden group shadow-xl shadow-black/25 border border-white/10 shrink-0 cursor-pointer`}
    >
      <img
        src={article.src || '/gallery_2.jpg'}
        alt={article.title}
        className="absolute inset-0 w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
        onError={(e) => {
          (e.target as HTMLImageElement).src = '/gallery_2.jpg';
        }}
      />
      <div className={`absolute inset-0 ${compact ? 'bg-gradient-to-t from-black/95 via-black/60 to-black/30' : 'bg-gradient-to-t from-black/90 via-black/40 to-black/10'}`} />

      <div className={`relative z-10 ${compact ? 'p-5' : 'p-5'} flex flex-col justify-between h-full`}>
        <div className="flex items-center justify-between">
          <span className="px-2.5 py-0.5 rounded-full bg-indigo-600/90 backdrop-blur-md text-white text-[10px] font-mono font-bold uppercase tracking-wider shadow-sm">
            {article.category}
          </span>
          <span className="text-[10px] text-stone-300 font-mono">
            {article.date}
          </span>
        </div>

        <div>
          <h4 className={`${compact ? 'text-sm' : 'text-lg sm:text-xl'} font-bold text-white tracking-tight line-clamp-2 leading-snug group-hover:text-indigo-200 transition-colors drop-shadow-sm`}>
            {article.title}
          </h4>
          {compact ? (
            <div className="flex items-center justify-between text-[10px] text-indigo-300 font-semibold pt-1.5 mt-1 border-t border-white/10">
              <span>Warta Terkini</span>
              <span className="group-hover:translate-x-0.5 transition-transform">Baca →</span>
            </div>
          ) : (
            <span className="text-[11px] text-stone-300/90 font-light tracking-wide block mt-1 line-clamp-2">
              {article.excerpt || 'Klik untuk membaca warta selengkapnya →'}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

function PhotoTopCard({
  article,
  onSelect,
  heightClass = 'h-[266px]',
}: {
  article: WartaItem;
  onSelect: (item: WartaItem) => void;
  heightClass?: string;
}) {
  return (
    <div
      onClick={() => onSelect(article)}
      className={`rounded-[2.2rem] ${heightClass} bg-white border border-slate-200 shadow-xl overflow-hidden flex flex-col justify-between group hover:border-indigo-300 transition-all duration-300 cursor-pointer shrink-0`}
    >
      <div className="relative w-full h-[125px] overflow-hidden bg-slate-100 shrink-0">
        <img
          src={article.src || '/slide1.jpeg'}
          alt={article.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          onError={(e) => {
            (e.target as HTMLImageElement).src = '/slide1.jpeg';
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
        <div className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-indigo-600/90 backdrop-blur-md text-white text-[10px] font-mono font-bold uppercase tracking-wider">
          {article.category}
        </div>
        <div className="absolute bottom-2.5 right-3 px-2 py-0.5 rounded-md bg-black/60 backdrop-blur-md text-white text-[9px] font-mono">
          {article.date}
        </div>
      </div>

      <div className="p-4 sm:p-5 flex flex-col justify-between flex-1">
        <div>
          <h4 className="text-sm sm:text-base font-bold text-slate-900 group-hover:text-indigo-600 transition-colors line-clamp-2 leading-snug">
            {article.title}
          </h4>
          <p className="text-[11px] text-slate-500 font-normal line-clamp-2 mt-1 leading-relaxed">
            {article.excerpt || 'Informasi agenda dan kegiatan resmi siswa SMP Negeri 3 Cihampelas.'}
          </p>
        </div>

        <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] font-bold text-indigo-600 group-hover:text-indigo-700">
          <span>Baca Warta</span>
          <span className="group-hover:translate-x-1 transition-transform">→</span>
        </div>
      </div>
    </div>
  );
}

export default function BentoNews() {
  const { wartaList } = useWartaData();
  const [selectedArticle, setSelectedArticle] = useState<WartaItem | null>(null);

  const publishedList = useMemo(() => {
    return wartaList.filter(item => item.status === 'Published');
  }, [wartaList]);

  const displayedArticles = useMemo(() => publishedList.slice(0, 7), [publishedList]);
  const count = displayedArticles.length;

  return (
    <section id="berita" className="relative w-full py-20 sm:py-28 bg-[#f8fafc] text-slate-900 overflow-hidden select-none border-b border-indigo-100/70">
      {/* Ambient Backdrop Studio Light */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-1/3 left-1/4 -translate-y-1/2 w-[700px] h-[500px] bg-indigo-100/40 rounded-full blur-[160px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[500px] bg-purple-100/30 rounded-full blur-[160px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8">

        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 sm:mb-14 gap-4">
          <div>
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1 rounded-full bg-indigo-50/80 border border-indigo-200/70 text-indigo-700 text-[11px] font-medium tracking-[0.15em] uppercase mb-3 shadow-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 shadow-[0_0_8px_#6366f1]" />
              <span>Warta &amp; Pengumuman Sekolah</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-light text-slate-900 tracking-tight leading-[1.12]">
              Informasi Terpadu <span className="font-semibold text-indigo-900">&amp; Prestasi Terkini</span>
            </h2>
          </div>

          <Link
            href="/warta"
            className="group inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-white hover:bg-indigo-50 border border-indigo-200/80 text-xs sm:text-sm font-medium text-slate-700 hover:text-indigo-700 transition-all duration-300 shadow-sm self-start md:self-end cursor-pointer"
          >
            <span>Lihat Semua Warta ({publishedList.length})</span>
            <span className="w-5 h-5 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center text-xs group-hover:translate-x-0.5 group-hover:bg-indigo-600 group-hover:text-white transition-all duration-300">
              →
            </span>
          </Link>
        </div>

        {/* ============================================================== */}
        {/* ADAPTIVE BENTO GRID (SESUAI JUMLAH ARTIKEL TERBIT SAAT INI)    */}
        {/* ============================================================== */}
        {count === 0 && (
          <div className="rounded-[2.2rem] bg-white border border-indigo-100 p-10 sm:p-14 text-center shadow-sm">
            <span className="text-4xl block mb-3">📰</span>
            <h3 className="text-lg font-bold text-slate-900 mb-1">Belum ada warta yang diterbitkan</h3>
            <p className="text-xs sm:text-sm text-slate-500 max-w-md mx-auto">
              Admin dapat menerbitkan berita atau pengumuman baru melalui Dashboard Admin pada tab Warta &amp; Berita.
            </p>
          </div>
        )}

        {count === 1 && (
          <EditorialFeatureCard
            article={displayedArticles[0]}
            onSelect={setSelectedArticle}
            tallClass="h-auto lg:h-[460px]"
          />
        )}

        {count === 2 && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
            <CompactHorizontalCard article={displayedArticles[0]} onSelect={setSelectedArticle} />
            <CompactHorizontalCard article={displayedArticles[1]} onSelect={setSelectedArticle} />
          </div>
        )}

        {count === 3 && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-6">
              <EditorialFeatureCard
                article={displayedArticles[0]}
                onSelect={setSelectedArticle}
                tallClass="h-auto lg:h-[544px]"
              />
            </div>
            <div className="lg:col-span-6 flex flex-col gap-6">
              <CompactHorizontalCard article={displayedArticles[1]} onSelect={setSelectedArticle} />
              <CompactHorizontalCard article={displayedArticles[2]} onSelect={setSelectedArticle} actionLabel="Baca Selengkapnya" />
            </div>
          </div>
        )}

        {count === 4 && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-6">
              <EditorialFeatureCard
                article={displayedArticles[0]}
                onSelect={setSelectedArticle}
                tallClass="h-auto lg:h-[544px]"
              />
            </div>
            <div className="lg:col-span-6 flex flex-col gap-6">
              <CompactHorizontalCard article={displayedArticles[1]} onSelect={setSelectedArticle} />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <OverlayCard article={displayedArticles[2]} onSelect={setSelectedArticle} heightClass="h-[260px]" compact />
                <OverlayCard article={displayedArticles[3]} onSelect={setSelectedArticle} heightClass="h-[260px]" compact />
              </div>
            </div>
          </div>
        )}

        {count === 5 && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-6 flex flex-col gap-6">
              <CompactHorizontalCard article={displayedArticles[1]} onSelect={setSelectedArticle} />
              <EditorialFeatureCard article={displayedArticles[0]} onSelect={setSelectedArticle} />
            </div>
            <div className="lg:col-span-6 flex flex-col gap-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <OverlayCard article={displayedArticles[2]} onSelect={setSelectedArticle} heightClass="h-[520px]" />
                <OverlayCard article={displayedArticles[3]} onSelect={setSelectedArticle} heightClass="h-[520px]" />
              </div>
              <CompactHorizontalCard article={displayedArticles[4]} onSelect={setSelectedArticle} showViews actionLabel="Baca Selengkapnya" />
            </div>
          </div>
        )}

        {count === 6 && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-6 flex flex-col gap-6">
              <CompactHorizontalCard article={displayedArticles[1]} onSelect={setSelectedArticle} />
              <EditorialFeatureCard article={displayedArticles[0]} onSelect={setSelectedArticle} />
            </div>
            <div className="lg:col-span-6 flex flex-col gap-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-stretch">
                <OverlayCard article={displayedArticles[2]} onSelect={setSelectedArticle} heightClass="h-[520px]" />
                <div className="flex flex-col gap-6">
                  <OverlayCard article={displayedArticles[3]} onSelect={setSelectedArticle} heightClass="h-[230px]" compact />
                  <PhotoTopCard article={displayedArticles[4]} onSelect={setSelectedArticle} heightClass="h-[266px]" />
                </div>
              </div>
              <CompactHorizontalCard article={displayedArticles[5]} onSelect={setSelectedArticle} showViews actionLabel="Baca Selengkapnya" />
            </div>
          </div>
        )}

        {count >= 7 && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* LEFT COLUMN: Card 1 (260px) + Gap (24px) + Card 2 Warta Utama #1 (520px) = 804px */}
            <div className="lg:col-span-6 flex flex-col gap-6">
              <CompactHorizontalCard article={displayedArticles[1]} onSelect={setSelectedArticle} />
              <EditorialFeatureCard article={displayedArticles[0]} onSelect={setSelectedArticle} />
            </div>

            {/* RIGHT COLUMN: Top Sub-Grid (520px) + Gap (24px) + Card 7 Wide (260px) = 804px */}
            <div className="lg:col-span-6 flex flex-col gap-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-stretch">
                <div className="flex flex-col gap-6">
                  <OverlayCard article={displayedArticles[2]} onSelect={setSelectedArticle} heightClass="h-[230px]" />
                  <PhotoTopCard article={displayedArticles[3]} onSelect={setSelectedArticle} heightClass="h-[266px]" />
                </div>
                <div className="flex flex-col gap-6">
                  <OverlayCard article={displayedArticles[4]} onSelect={setSelectedArticle} heightClass="h-[166px]" compact />
                  <OverlayCard article={displayedArticles[5]} onSelect={setSelectedArticle} heightClass="h-[330px]" />
                </div>
              </div>
              <CompactHorizontalCard article={displayedArticles[6]} onSelect={setSelectedArticle} showViews actionLabel="Baca Selengkapnya" />
            </div>
          </div>
        )}

      </div>

      {/* ============================================================== */}
      {/* MODAL PRATINJAU / DETAIL ARTIKEL WARTA                         */}
      {/* ============================================================== */}
      {selectedArticle && (
        <div
          data-lenis-prevent="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-[fadeIn_0.2s_ease-out]"
          onClick={() => setSelectedArticle(null)}
        >
          <div
            data-lenis-prevent="true"
            className="w-full max-w-2xl rounded-3xl bg-white border-2 border-slate-300 overflow-hidden shadow-2xl relative max-h-[90vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header / Cover */}
            <div className="relative w-full h-64 sm:h-80 bg-slate-100 shrink-0">
              <img
                src={selectedArticle.src || '/slide4.jpeg'}
                alt={selectedArticle.title}
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = '/slide4.jpeg';
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-transparent" />

              <button
                onClick={() => setSelectedArticle(null)}
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/60 hover:bg-black/90 text-white font-bold flex items-center justify-center cursor-pointer border border-white/20 transition-all z-20"
                title="Tutup"
              >
                ✕
              </button>

              <div className="absolute bottom-5 left-5 right-5 z-10 text-white">
                <div className="flex items-center gap-2 mb-2">
                  <span className="px-3 py-1 rounded-full bg-indigo-600 text-white text-[10px] font-mono font-black uppercase tracking-wider">
                    {selectedArticle.category}
                  </span>
                  <span className="text-xs text-slate-300 font-mono">
                    {selectedArticle.date}
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl font-black text-white leading-snug drop-shadow-md">
                  {selectedArticle.title}
                </h3>
              </div>
            </div>

            {/* Content Scroll Area */}
            <div className="p-6 sm:p-8 overflow-y-auto space-y-4 text-sm text-slate-800 leading-relaxed font-normal">
              <div className="p-4 rounded-2xl bg-indigo-50/70 border-2 border-indigo-100 text-indigo-950 font-bold text-sm">
                {selectedArticle.excerpt || selectedArticle.title}
              </div>

              <p className="text-slate-700 leading-relaxed whitespace-pre-line">
                {selectedArticle.content || (
                  <>
                    Warta ini diterbitkan secara resmi oleh Humas SMP Negeri 3 Cihampelas sebagai bagian dari keterbukaan informasi publik dan dokumentasi kegiatan pembelajaran, prestasi, serta program inovasi sekolah.
                  </>
                )}
              </p>

              <div className="pt-6 border-t-2 border-slate-100 flex items-center justify-between text-xs text-slate-500 font-bold">
                <span>Dipublikasikan oleh: <strong>Humas SMPN 3 Cihampelas</strong></span>
                <div className="flex items-center gap-2">
                  <Link
                    href="/warta"
                    className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold transition-colors"
                  >
                    Katalog Warta
                  </Link>
                  <button
                    type="button"
                    onClick={() => setSelectedArticle(null)}
                    className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-black cursor-pointer shadow-md transition-colors"
                  >
                    Tutup
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

    </section>
  );
}
