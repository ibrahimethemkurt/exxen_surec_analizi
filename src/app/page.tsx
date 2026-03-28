"use client";

import React, { useState, useRef, useCallback } from 'react';
import Image from 'next/image';

function highlightCodes(text: string) {
  const parts = text.split(/((?:S|W|O|T)\d+(?:\+(?:S|W|O|T)\d+)*)/);
  return parts.map((part, i) => {
    if (/^(?:S|W|O|T)\d+(?:\+(?:S|W|O|T)\d+)*$/.test(part)) {
      return <span key={i} className="text-[#FFCC04] font-bold">{part}</span>;
    }
    return part;
  });
}

export default function Home() {
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);
  const mainRef = useRef<HTMLDivElement>(null);

  const scrollToSection = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  }, []);

  const scrollToEnd = useCallback(() => {
    if (mainRef.current) {
      mainRef.current.scrollTo({ top: mainRef.current.scrollHeight, behavior: 'smooth' });
    }
  }, []);
  return (
    <main ref={mainRef} className="snap-y snap-mandatory h-screen w-full overflow-y-scroll overflow-x-hidden bg-[#231F20] selection:bg-[#FFCC04] selection:text-[#231F20] font-sans transition-all duration-700">

      {/* Global Animated Mesh Gradient Blobs */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div
          className="absolute rounded-full animate-blob-1"
          style={{
            width: '500px',
            height: '500px',
            background: 'radial-gradient(circle, rgba(255,204,4,0.246) 0%, rgba(255,180,0,0.106) 40%, transparent 70%)',
            filter: 'blur(121px)',
            top: '30%',
            left: '35%',
          }}
        />
        <div
          className="absolute rounded-full animate-blob-2"
          style={{
            width: '350px',
            height: '350px',
            background: 'radial-gradient(circle, rgba(255,204,4,0.176) 0%, rgba(255,170,0,0.07) 45%, transparent 70%)',
            filter: 'blur(107px)',
            top: '15%',
            right: '20%',
          }}
        />
        <div
          className="absolute rounded-full animate-blob-3"
          style={{
            width: '400px',
            height: '400px',
            background: 'radial-gradient(circle, rgba(255,204,4,0.14) 0%, rgba(255,190,0,0.056) 50%, transparent 70%)',
            filter: 'blur(133px)',
            bottom: '10%',
            left: '15%',
          }}
        />
        <div
          className="absolute rounded-full animate-blob-4"
          style={{
            width: '300px',
            height: '300px',
            background: 'radial-gradient(circle, rgba(255,190,0,0.123) 0%, rgba(200,150,0,0.042) 50%, transparent 70%)',
            filter: 'blur(96px)',
            top: '55%',
            right: '30%',
          }}
        />
      </div>

      {/* Global Grain / Noise Texture Layer */}
      <div className="fixed inset-0 pointer-events-none z-[1] opacity-[0.035]">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <filter id="heroGrain">
            <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="4" stitchTiles="stitch" />
            <feColorMatrix type="saturate" values="0" />
          </filter>
          <rect width="100%" height="100%" filter="url(#heroGrain)" />
        </svg>
      </div>

      {/* ------------------------------------------------------------------ */}
      {/* SCREEN 1: THE INTRO HERO */}
      {/* ------------------------------------------------------------------ */}
      <section className="h-screen w-full snap-start flex flex-col items-center justify-center relative p-8 overflow-hidden">

        <div className="flex flex-col items-center justify-center w-full max-w-5xl text-center z-10">

          {/* Logo */}
          <div className="group cursor-pointer">
            <Image
              src="/exxen-logo.png"
              alt="Exxen Resmi Logo"
              width={600}
              height={200}
              quality={100}
              className="w-[300px] md:w-[600px] h-auto object-contain mb-8 outline-none border-none ring-0 animate-logo-breathe transition-all duration-500 group-hover:drop-shadow-[0_0_24px_rgba(255,204,4,0.36)] group-hover:brightness-110"
              priority
            />
          </div>

          {/* Title */}
          <h1 className="text-4xl md:text-5xl font-extrabold text-exxen-white tracking-wider mt-4 uppercase shadow-none">
            {`S\u00dcRE\u00c7 ANAL\u0130Z\u0130`}
          </h1>

          {/* Detailed Narrative Description */}
          <p className="text-lg md:text-xl text-neutral-400 max-w-4xl text-center mt-8 leading-relaxed font-light shadow-none">
            {`Exxen, T\u00fcrkiye\u2019nin en b\u00fcy\u00fck dijital platformlar\u0131ndan biri olarak, `}<span className="text-exxen-gold font-medium">{`kullan\u0131c\u0131 deneyimini`}</span>{` ve `}<span className="text-exxen-gold font-medium">{`operasyonel verimlili\u011fini`}</span>{` art\u0131rmak amac\u0131yla kapsaml\u0131 bir s\u00fcre\u00e7 analizi ger\u00e7ekle\u015ftirmektedir. Bu \u00e7al\u0131\u015fma, `}<span className="text-exxen-gold font-medium">{`mevcut i\u015f ak\u0131\u015flar\u0131n\u0131`}</span>{` incelemeyi, `}<span className="text-exxen-gold font-medium">{`verimlili\u011fi art\u0131rmay\u0131`}</span>{` ve `}<span className="text-exxen-gold font-medium">{`m\u00fc\u015fteri memnuniyetini`}</span>{` maksimize etmeyi hedeflemektedir.`}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-row items-center gap-6 mt-10">
            <button
              onClick={() => scrollToSection('section-node-ps')}
              className="flex items-center gap-2.5 bg-[#FFCC04] text-[#231F20] font-bold text-base tracking-wide px-8 py-3.5 rounded-lg shadow-none hover:brightness-110 hover:scale-105 transition-all duration-300 cursor-pointer uppercase"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
              Biz Kimiz?
            </button>
            <button
              onClick={scrollToEnd}
              className="flex items-center gap-2.5 bg-transparent text-[#FFCC04] font-bold text-base tracking-wide px-8 py-3.5 rounded-lg border-2 border-[#FFCC04] shadow-none hover:bg-[#FFCC04]/10 hover:scale-105 transition-all duration-300 cursor-pointer uppercase"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M19 14l-7 7m0 0l-7-7m7 7V3" /></svg>
              {`Finale Ge\u00e7`}
            </button>
          </div>

        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* SCREEN 2: THE NODE PS REVEAL */}
      {/* ------------------------------------------------------------------ */}
      <section id="section-node-ps" className="min-h-screen w-full snap-start flex flex-col items-center justify-center relative border-t-[0.5px] border-exxen-gold/20 pt-24 pb-12 px-8">

        <h2 className="text-5xl md:text-7xl font-extrabold text-exxen-white tracking-wider mb-2 shadow-none">
          Node PS
        </h2>
        <h3 className="text-3xl font-semibold text-exxen-gold mt-4 mb-20 text-center tracking-tight shadow-none">
          {`EK\u0130P \u00dcYELER\u0130M\u0130Z`}
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 max-w-[1200px] mx-auto w-full pb-6">
          <TeamMemberCard name={`Yusuf Apayd\u0131n`} />
          <TeamMemberCard name="Emir Furkan Baykal" />
          <TeamMemberCard name={`Halil Emre O\u011fuz`} />
          <TeamMemberCard name={`Hatice G\u00fcrel Veli`} />
          <TeamMemberCard name={`\u0130brahim Ethem Kurt`} />
        </div>

        <div className="mt-16 xl:mt-20 flex flex-col items-center justify-center bg-transparent px-4 py-4 relative shadow-none">
          <p className="text-exxen-white/90 font-bold tracking-[0.15em] text-xs md:text-[0.9rem] text-center uppercase shadow-none mb-1">
            {`Band\u0131rma Onyedi Eyl\u00fcl \u00dcniversitesi`}
          </p>
          <div className="w-12 h-[1.5px] bg-[#FFCC04] my-3 rounded-full"></div>
          <p className="text-[#FFCC04] font-semibold tracking-[0.1em] text-[0.65rem] md:text-xs text-center shadow-none uppercase">
            {`\u0130\u015f S\u00fcre\u00e7leri Analizi Dersi`}
          </p>
        </div>

      </section>

      {/* ------------------------------------------------------------------ */}
      {/* SCREEN 2.5: COMPANY INTRODUCTION */}
      {/* ------------------------------------------------------------------ */}
      <section className="min-h-screen w-full snap-start flex flex-col items-center justify-center relative border-t-[0.5px] border-exxen-gold/20 pt-24 pb-32 px-8">

        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black text-[#FFCC04] tracking-widest shadow-none mb-4">
            {`\u015e\u0130RKET TANITIMI`}
          </h2>
          <p className="text-exxen-white/60 uppercase text-[0.85rem] md:text-[0.95rem] font-bold shadow-none tracking-[0.2em]">
            {`EXXEN HAKKINDA TEMEL B\u0130LG\u0130LER VE STRATEJ\u0130K DURUM ANAL\u0130Z\u0130`}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 max-w-[1200px] mx-auto w-full z-10">

          <div className="flex flex-col gap-6 w-full">

            <div className="bg-[#231F20] border-[0.5px] border-exxen-gold/30 rounded-[32px] p-8 flex flex-col justify-center shadow-none">
              <span className="text-exxen-white/50 text-xs lg:text-sm uppercase tracking-widest font-semibold mb-2 shadow-none">{`Sekt\u00f6r`}</span>
              <span className="text-exxen-white font-medium text-lg lg:text-xl leading-snug shadow-none">{`Dijital yay\u0131nc\u0131l\u0131k, medya teknolojileri ve OTT platformu.`}</span>
            </div>

            <div className="flex flex-col sm:flex-row gap-6">
              <div className="flex-[1] bg-[#231F20] border-[0.5px] border-exxen-gold/30 rounded-[32px] p-8 flex flex-col justify-center shadow-none">
                <span className="text-exxen-white/50 text-xs lg:text-sm uppercase tracking-widest font-semibold mb-2 shadow-none">{`Kurulu\u015f Y\u0131l\u0131`}</span>
                <span className="text-exxen-white font-medium text-xl lg:text-2xl shadow-none">2021</span>
              </div>
              <div className="flex-[2] bg-[#231F20] border-[0.5px] border-exxen-gold/30 rounded-[32px] p-8 flex flex-col justify-center shadow-none">
                <span className="text-exxen-white/50 text-xs lg:text-sm uppercase tracking-widest font-semibold mb-2 shadow-none">Merkez</span>
                <span className="text-exxen-white font-medium text-lg lg:text-xl shadow-none">
                  {`\u0130stanbul, T\u00fcrkiye`}
                </span>
                <span className="text-[#FFCC04] font-medium text-sm lg:text-[0.95rem] shadow-none tracking-wide mt-1">
                  (Acunmedya Ekosistemi)
                </span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-6">
              <div className="flex-[1] bg-[#231F20] border-[0.5px] border-exxen-gold/30 rounded-[32px] p-8 flex flex-col shadow-[0_0_20px_rgba(255,204,4,0.15)] relative overflow-hidden">
                <div className="w-14 h-14 rounded-full bg-[#FFCC04]/10 flex items-center justify-center mb-4 border-[0.5px] border-[#FFCC04]/30 shrink-0">
                  <span className="text-[#FFCC04] font-black text-2xl">%1</span>
                </div>
                <span className="text-[#FFCC04] font-bold text-lg tracking-widest shadow-none uppercase mb-2">{`Pazar Pay\u0131`}</span>
                <span className="text-exxen-white font-light text-base leading-relaxed shadow-none">{`Platformun mevcut pazar pay\u0131 seviyesi.`}</span>
              </div>

              <div className="flex-[1] bg-[#231F20] border-[0.5px] border-exxen-gold/30 rounded-[32px] p-8 flex flex-col shadow-[0_0_20px_rgba(255,204,4,0.15)] relative overflow-hidden">
                <div className="w-14 h-14 rounded-full bg-[#FFCC04]/10 flex items-center justify-center mb-4 border-[0.5px] border-[#FFCC04]/30 shrink-0">
                  <svg className="w-7 h-7 text-[#FFCC04]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
                </div>
                <span className="text-[#FFCC04] font-bold text-lg tracking-widest shadow-none uppercase mb-2">Zero-CAC</span>
                <span className="text-exxen-white font-light text-base leading-relaxed shadow-none">{`Acunmedya (TV8) a\u011f\u0131 sayesinde s\u0131f\u0131ra yak\u0131n m\u00fc\u015fteri edinme maliyeti.`}</span>
              </div>
            </div>

          </div>

          <div className="bg-[#231F20] border-[0.5px] border-exxen-gold/30 rounded-[32px] p-10 lg:p-14 flex flex-col justify-center gap-10 shadow-none h-full relative overflow-hidden">

            <div className="absolute top-0 right-0 w-[40%] h-[40%] bg-[radial-gradient(circle_at_100%_0%,rgba(255,204,4,0.03),transparent_70%)] pointer-events-none rounded-bl-full"></div>

            <p className="text-exxen-white text-lg leading-relaxed shadow-none font-light z-10 m-0">
              {`Exxen, Acunmedya ekosisteminin konvansiyonel medya g\u00fcc\u00fcn\u00fc dijital d\u00fcnyaya ta\u015f\u0131mak amac\u0131yla kurulan yerli bir `}<span className="text-[#FFCC04] font-semibold">OTT platformudur</span>{`. \u015eirket, abonelik temelli video ak\u0131\u015f modeliyle; yerel talk-showlar, diziler ve 'Core' i\u00e7erik olarak konumland\u0131r\u0131lan spor yay\u0131nlar\u0131n\u0131 kullan\u0131c\u0131lar\u0131na sunmaktad\u0131r.`}
            </p>

            <p className="text-exxen-white text-lg leading-relaxed shadow-none font-light z-10 m-0">
              {`Sekt\u00f6rdeki k\u00fcresel rakiplerine k\u0131yasla `}<span className="font-semibold text-white">{`yerel pazar kodlar\u0131na ve sosyal medya reflekslerine an\u0131nda yan\u0131t verebilme (\u00e7eviklik)`}</span>{` kabiliyeti sayesinde fark yaratmaktad\u0131r. Ancak g\u00fcncel analizler, platformun pazar pay\u0131n\u0131 koruyabilmesi i\u00e7in teknik altyap\u0131 yetersizliklerini gidermesi ve kullan\u0131c\u0131 deneyimindeki (UX) etik d\u0131\u015f\u0131 s\u00fcre\u00e7leri \u015feffafla\u015ft\u0131rmas\u0131 gerekti\u011fini g\u00f6stermektedir.`}
            </p>

          </div>

        </div>

      </section>

      {/* ------------------------------------------------------------------ */}
      {/* SCREEN 3: STRATEGIC VISION */}
      {/* ------------------------------------------------------------------ */}
      <section className="min-h-screen w-full snap-start flex flex-col items-center justify-center relative border-t-[0.5px] border-exxen-gold/20 pt-24 pb-32 px-8">

        <h2 className="text-4xl md:text-5xl font-extrabold text-[#FFCC04] tracking-widest mb-16 text-center shadow-none uppercase">
          {`STRATEJ\u0130K V\u0130ZYON`}
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 max-w-[1200px] mx-auto w-full">
          <StrategicCard
            type="mission"
            title={`M\u0130SYON`}
            points={[
              `T\u00fcrkiye merkezli i\u00e7erikleri \u00fcretmek ve dijital platform \u00fczerinden kullan\u0131c\u0131ya sunmak.`,
              `E\u011flence, yar\u0131\u015fma, dizi ve spor i\u00e7eriklerini geni\u015f kitlelere ula\u015ft\u0131rmak.`,
              `Kullan\u0131c\u0131lara kolay eri\u015filebilir ve farkl\u0131 i\u00e7erik deneyimi sa\u011flamak.`
            ]}
            summary={`\u0130\u00e7erik \u00fcretip dijitalde izleyiciye ula\u015ft\u0131rmak.`}
          />
          <StrategicCard
            type="vision"
            title={`V\u0130ZYON`}
            points={[
              `T\u00fcrkiye\u2019de ve globalde g\u00fc\u00e7l\u00fc bir dijital yay\u0131n platformu olmak.`,
              `Yerli i\u00e7eriklerle rekabet\u00e7i bir alternatif yaratmak.`,
              `Uluslararas\u0131 pazarda b\u00fcy\u00fcyen bir medya markas\u0131 haline gelmek.`
            ]}
            summary={`Global \u00f6l\u00e7ekte g\u00fc\u00e7l\u00fc bir dijital platform olmak.`}
          />
        </div>

      </section>

      {/* ------------------------------------------------------------------ */}
      {/* SCREEN 4: SWOT ANALYSIS */}
      {/* ------------------------------------------------------------------ */}
      <section className="min-h-screen w-full snap-start flex flex-col items-center justify-center relative border-t-[0.5px] border-exxen-gold/20 pt-24 pb-32 px-8">
        <h2 className="text-4xl md:text-5xl font-extrabold text-[#FFCC04] tracking-widest mb-16 text-center shadow-none uppercase">
          {`SWOT ANAL\u0130Z\u0130`}
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 max-w-[1400px] mx-auto w-full z-20" onMouseLeave={() => setHoveredCard(null)}>
          <SwotCard
            title="STRENGTHS"
            hoverColorClass="border-emerald-500"
            isHovered={hoveredCard === 'STRENGTHS'}
            isOtherHovered={hoveredCard !== null && hoveredCard !== 'STRENGTHS'}
            onMouseEnter={() => setHoveredCard('STRENGTHS')}
            onMouseLeave={() => setHoveredCard(null)}
            items={[
              `Acunmedya ekosisteminin g\u00fcc\u00fc`,
              `\u00c7evik Karar Mekanizmas\u0131`,
              `Yerellik RT\u00dcK`,
              `Haz\u0131r Pazar Pay\u0131 Olan Kitlenin Platforma \u00c7ekilmesi`
            ]}
          />
          <SwotCard
            title="WEAKNESS"
            hoverColorClass="border-red-600"
            isHovered={hoveredCard === 'WEAKNESS'}
            isOtherHovered={hoveredCard !== null && hoveredCard !== 'WEAKNESS'}
            onMouseEnter={() => setHoveredCard('WEAKNESS')}
            onMouseLeave={() => setHoveredCard(null)}
            items={[
              `Teknik Altyap\u0131 Yetersizli\u011fi`,
              `\u00d6deme Sistemi Hatalar\u0131`,
              `Fiyatland\u0131rma`,
              `\u0130\u00e7erik Kalitesinin Belli Bir Standarta Uymamas\u0131 ve \u0130\u00e7erik Yetersizli\u011fi`
            ]}
          />
          <SwotCard
            title="OPPORTUNITIES"
            hoverColorClass="border-blue-500"
            isHovered={hoveredCard === 'OPPORTUNITIES'}
            isOtherHovered={hoveredCard !== null && hoveredCard !== 'OPPORTUNITIES'}
            onMouseEnter={() => setHoveredCard('OPPORTUNITIES')}
            onMouseLeave={() => setHoveredCard(null)}
            items={[
              `Globalde dijital yay\u0131n platformlar\u0131na ge\u00e7i\u015f trendi`,
              `Ortado\u011fu ve Balkanlardaki T\u00fcrk i\u00e7eriklerine olan ilgi`,
              `Bulut Bili\u015fimde Esnek \u00d6l\u00e7eklendirme`,
              `T\u00fcrkiyede abonelikli dijital i\u00e7erik platformunun pazar pay\u0131ndaki b\u00fcy\u00fckl\u00fc\u011f\u00fc`,
              `Yapay zeka ile otonom s\u00fcre\u00e7lerinin basitlendirilmesi`
            ]}
          />
          <SwotCard
            title="THREATS"
            hoverColorClass="border-orange-500"
            isHovered={hoveredCard === 'THREATS'}
            isOtherHovered={hoveredCard !== null && hoveredCard !== 'THREATS'}
            onMouseEnter={() => setHoveredCard('THREATS')}
            onMouseLeave={() => setHoveredCard(null)}
            items={[
              `G\u00fc\u00e7l\u00fc Global Rakipler`,
              `Korsan Yay\u0131nlar`,
              `Kullan\u0131c\u0131 Sadakati Eksikli\u011fi`,
              `Ekonomik Dalgalanmalar`,
              `\u00c7ekirdek \u0130\u00e7erik Kayb\u0131`
            ]}
          />
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* SCREEN 5: TOWS MATRIX (2x2 GRID WITH HEADER LABELS) */}
      {/* ------------------------------------------------------------------ */}
      <section className="min-h-screen w-full snap-start flex flex-col items-center justify-center relative border-t-[0.5px] border-exxen-gold/20 pt-24 pb-32 px-8">

        <div className="flex flex-col items-center mb-16 relative z-20">
          <h2 className="text-[#FFCC04] text-4xl md:text-5xl font-black tracking-widest shadow-none">
            TOWS Matrisi
          </h2>
          <p className="text-exxen-white/60 text-[0.85rem] md:text-[0.95rem] mt-3 font-bold tracking-[0.1em] shadow-none">
            Stratejik hedef belirleme ve karar alma matrisi
          </p>
          <div className="w-10 h-1 bg-[#FFCC04] mt-5 rounded-full"></div>
        </div>

        {/* 2x2 TOWS Grid with full-card labels */}
        <div className="grid grid-cols-[60px_1fr_1fr] lg:grid-cols-[70px_1fr_1fr] gap-3 lg:gap-4 max-w-[1400px] mx-auto w-full z-20">

          {/* Row 0: corner + top header cards */}
          <div />
          <div className="bg-[#231F20] border-2 border-[#FFCC04] rounded-[16px] lg:rounded-[20px] flex items-center justify-center py-4">
            <span className="text-[#FFCC04] font-black text-sm lg:text-base tracking-[0.15em] uppercase">
              {`G\u00fc\u00e7l\u00fc Y\u00f6nler`}
            </span>
          </div>
          <div className="bg-[#231F20] border-2 border-[#FFCC04] rounded-[16px] lg:rounded-[20px] flex items-center justify-center py-4">
            <span className="text-[#FFCC04] font-black text-sm lg:text-base tracking-[0.15em] uppercase">
              {`Zay\u0131f Y\u00f6nler`}
            </span>
          </div>

          {/* Row 1: Firsatlar label + SO + WO */}
          <div className="bg-[#231F20] border-2 border-[#FFCC04] rounded-[16px] lg:rounded-[20px] flex items-center justify-center">
            <span className="text-[#FFCC04] font-black text-xs lg:text-sm tracking-[0.15em] uppercase [writing-mode:vertical-lr] rotate-180 whitespace-nowrap">
              {`F\u0131rsatlar`}
            </span>
          </div>
          <TowsCard
            title="SO"
            subtitle={`G\u00fc\u00e7l\u00fc + F\u0131rsat`}
            themeColorClass="border-emerald-500"
            themeBgClass="bg-emerald-500"
            themeGradientColor="rgba(16,185,129,0.04)"
            items={[
              { codes: "", lines: [`Acun medyan\u0131n g\u00fcc\u00fc S1 + globaldeki dijital yay\u0131n platformlar\u0131na olan ilgi O1`] },
              { codes: "", lines: [`Haz\u0131r Pazar Pay\u0131 Olan Kitle S4 + T\u00fcrkiye'deki Pazar Pay\u0131 B\u00fcy\u00fckl\u00fc\u011f\u00fc O3`] },
              { codes: "", lines: [`\u00c7evik Yap\u0131 S2 + Yapay Zeka O5`] }
            ]}
          />
          <TowsCard
            title="WO"
            subtitle={`Zay\u0131f + F\u0131rsat`}
            themeColorClass="border-orange-500"
            themeBgClass="bg-orange-500"
            themeGradientColor="rgba(249,115,22,0.06)"
            items={[
              { codes: "", lines: [`Teknik Altyap\u0131 Yetersizli\u011fi W1 + Bulut Bili\u015fimde Esnek \u00d6l\u00e7eklendirme O3`] },
              { codes: "", lines: [`\u0130\u00e7erik Kalitesinin Standart Olmamas\u0131 W4 + Balkanlar ve Orta Do\u011fu'da T\u00fcrk i\u00e7eriklerine olan ilgi O2`] },
              { codes: "", lines: [`Fiyatland\u0131rma Problemleri W3 + T\u00fcrkiye'deki b\u00fcy\u00fck pazar pay\u0131 O4`] },
              { codes: "", lines: [`Fiyatland\u0131rma Problemleri W3 + Balkanlar Ve Orta Do\u011fu'da T\u00fcrk \u0130\u00e7eriklerine Olan \u0130lgi O2`] }
            ]}
          />

          {/* Row 2: Tehditler label + ST + WT */}
          <div className="bg-[#231F20] border-2 border-[#FFCC04] rounded-[16px] lg:rounded-[20px] flex items-center justify-center">
            <span className="text-[#FFCC04] font-black text-xs lg:text-sm tracking-[0.15em] uppercase [writing-mode:vertical-lr] rotate-180 whitespace-nowrap">
              Tehditler
            </span>
          </div>
          <TowsCard
            title="ST"
            subtitle={`G\u00fc\u00e7l\u00fc + Tehdit`}
            themeColorClass="border-[#2563EB]"
            themeBgClass="bg-[#2563EB]"
            themeGradientColor="rgba(37,99,235,0.06)"
            items={[
              { codes: "", lines: [`Acunmedya Ekosistemi S1 + G\u00fc\u00e7l\u00fc global rakipler T1`] },
              { codes: "", lines: [`Yerellik, \u00c7eviklilik S3+S2 + Kullan\u0131c\u0131 sadakati eksikli\u011fi T3`] },
              { codes: "", lines: [`\u00c7evik Karar Mekanizmas\u0131 S2 + \u00c7ekirdek i\u00e7erik kayb\u0131 T5`] }
            ]}
          />
          <TowsCard
            title="WT"
            subtitle={`Zay\u0131f + Tehdit`}
            themeColorClass="border-[#DC2626]"
            themeBgClass="bg-[#DC2626]"
            themeGradientColor="rgba(220,38,38,0.06)"
            items={[
              { codes: "", lines: [`\u0130\u00e7erik Kalitesinin D\u00fc\u015f\u00fckl\u00fc\u011f\u00fc W4 + \u00c7ekirdek i\u00e7erik kayb\u0131 T5`] },
              { codes: "", lines: [`Fiyatland\u0131rma Problemleri W3 + Ekonomik dalgalanmalar T3`] },
              { codes: "", lines: [`Fiyatland\u0131rma, \u0130\u00e7erik Kalitesizli\u011fi, Teknik Altyap\u0131 Yetersizli\u011fi W1+W3+W4 + Korsan Yay\u0131nlar, G\u00fc\u00e7l\u00fc Global Rakipler T1+T2`] }
            ]}
          />
        </div>

      </section>

      {/* ------------------------------------------------------------------ */}
      {/* SCREEN 6: MOSCOW ANALYSIS */}
      {/* ------------------------------------------------------------------ */}
      <section className="min-h-screen w-full snap-start flex flex-col items-center justify-center relative border-t-[0.5px] border-exxen-gold/20 pt-24 pb-32 px-8">

        <div className="flex flex-col items-center mb-16 relative z-20">
          <h2 className="text-[#FFCC04] text-4xl md:text-5xl font-black tracking-widest shadow-none">
            MoSCoW Analizi
          </h2>
          <p className="text-exxen-white/60 text-[0.85rem] md:text-[0.95rem] mt-3 font-bold tracking-[0.1em] shadow-none">
            {`\u00d6nceliklendirme ve kaynak y\u00f6netimi matrisi`}
          </p>
          <div className="w-10 h-1 bg-[#FFCC04] mt-5 rounded-full"></div>
        </div>

        {/* 4-Column MoSCoW Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 lg:gap-8 max-w-[1400px] mx-auto w-full z-20">

          {/* MUST-HAVE Card */}
          <div className="group flex flex-col bg-[#231F20] border-[0.5px] border-[#DC2626]/50 rounded-[24px] overflow-hidden shadow-none transition-all duration-300 hover:-translate-y-2 hover:border-[#DC2626]">
            {/* Card Header — Big Letter */}
            <div className="relative flex flex-col items-center justify-center pt-8 pb-6 bg-gradient-to-b from-[#DC2626]/10 to-transparent">
              <div className="text-[5.5rem] md:text-[6.5rem] font-black leading-none text-[#DC2626] select-none tracking-tighter">
                M
              </div>
              <div className="text-white font-black text-xl tracking-[0.2em] uppercase mt-1">MUST</div>
              <div className="w-12 h-[2px] bg-[#DC2626] mt-4 rounded-full"></div>
            </div>
            {/* Card Content */}
            <div className="flex flex-col gap-4 px-6 pb-8 pt-2 flex-1">
              <MoscowItem text={`Teknik altyap\u0131 yetersizli\u011finin giderilmesi ve kronik sunucu \u00e7\u00f6kme sorunlar\u0131n\u0131n Otomatik \u00f6l\u00e7eklendirme sistemleri ile \u00e7\u00f6z\u00fclmesi.`} accentColor="#DC2626" />
              <MoscowItem text={`CHURN oran\u0131n\u0131 d\u00fc\u015f\u00fcrmek ad\u0131na sadakat programlar\u0131 (K\u0131dem \u0130ndirimi, Sad\u0131k kullan\u0131c\u0131lara \u00e7ekimlere kat\u0131lma bileti vs.)`} accentColor="#DC2626" />
              <MoscowItem text={`Psikolojik Eri\u015fim Sat\u0131n Alma Karar\u0131na Etkisi`} accentColor="#DC2626" />
            </div>
          </div>

          {/* SHOULD-HAVE Card */}
          <div className="group flex flex-col bg-[#231F20] border-[0.5px] border-[#FFCC04]/50 rounded-[24px] overflow-hidden shadow-none transition-all duration-300 hover:-translate-y-2 hover:border-[#FFCC04]">
            <div className="relative flex flex-col items-center justify-center pt-8 pb-6 bg-gradient-to-b from-[#FFCC04]/10 to-transparent">
              <div className="text-[5.5rem] md:text-[6.5rem] font-black leading-none text-[#FFCC04] select-none tracking-tighter">
                S
              </div>
              <div className="text-white font-black text-xl tracking-[0.2em] uppercase mt-1">SHOULD</div>
              <div className="w-12 h-[2px] bg-[#FFCC04] mt-4 rounded-full"></div>
            </div>
            <div className="flex flex-col gap-4 px-6 pb-8 pt-2 flex-1">
              <MoscowItem text={`Pazar pay\u0131n\u0131 uluslararas\u0131 d\u00fczlemde artt\u0131rmak i\u00e7in i\u00e7erik kalitesi sekt\u00f6r standartlar\u0131na \u00e7ekilmesi gerekmektedir.`} accentColor="#FFCC04" />
              <MoscowItem text={`Elde bulunan \u00e7ekirdek i\u00e7eriklerin kayb\u0131 sebebiyle m\u00fc\u015fterilerin platformda yerine koyacak i\u00e7erik bulamamas\u0131ndan \u00f6t\u00fcr\u00fc platformu terketmesi`} accentColor="#FFCC04" />
              <MoscowItem text={`Yapay zekan\u0131n her g\u00fcn tahmin edilemez \u015fekilde yeni \u00e7\u0131kan inovasyonlar\u0131n\u0131n Exxen\u2019in \u00e7evik yap\u0131s\u0131 sayesinde platforma entegre edilmesi`} accentColor="#FFCC04" />
              <MoscowItem text={`Haz\u0131r kitlesi olan i\u00e7eriklerin dijital yay\u0131n platformuna \u00e7ekilerek oradaki kitleye sunulmas\u0131`} accentColor="#FFCC04" />
              <MoscowItem text={`Kullan\u0131c\u0131 tipine g\u00f6re \u00f6zel paketler (bknz. \u00d6\u011frenci Paketi)`} accentColor="#FFCC04" />
            </div>
          </div>

          {/* COULD-HAVE Card */}
          <div className="group flex flex-col bg-[#231F20] border-[0.5px] border-[#4CAF50]/50 rounded-[24px] overflow-hidden shadow-none transition-all duration-300 hover:-translate-y-2 hover:border-[#4CAF50]">
            <div className="relative flex flex-col items-center justify-center pt-8 pb-6 bg-gradient-to-b from-[#4CAF50]/10 to-transparent">
              <div className="text-[5.5rem] md:text-[6.5rem] font-black leading-none text-[#4CAF50] select-none tracking-tighter">
                C
              </div>
              <div className="text-white font-black text-xl tracking-[0.2em] uppercase mt-1">COULD</div>
              <div className="w-12 h-[2px] bg-[#4CAF50] mt-4 rounded-full"></div>
            </div>
            <div className="flex flex-col gap-4 px-6 pb-8 pt-2 flex-1">
              <MoscowItem text={`Acunmedya Ekosistemi + G\u00fc\u00e7l\u00fc Global Rakipler`} accentColor="#4CAF50" />
              <MoscowItem text={`Yerellik, \u00c7eviklik + Kullan\u0131c\u0131 Sadakati Eksikli\u011fi`} accentColor="#4CAF50" />
              <MoscowItem text={`Acun Medyan\u0131n G\u00fcc\u00fc + Globalde Dijital Yay\u0131n Platformlar\u0131na Ge\u00e7i\u015f Trendi`} accentColor="#4CAF50" />
            </div>
          </div>

          {/* WON'T-HAVE Card */}
          <div className="group flex flex-col bg-[#231F20] border-[0.5px] border-neutral-500/50 rounded-[24px] overflow-hidden shadow-none transition-all duration-300 hover:-translate-y-2 hover:border-neutral-400">
            <div className="relative flex flex-col items-center justify-center pt-8 pb-6 bg-gradient-to-b from-neutral-500/10 to-transparent">
              <div className="text-[5.5rem] md:text-[6.5rem] font-black leading-none text-neutral-400 select-none tracking-tighter">
                W
              </div>
              <div className="text-white font-black text-xl tracking-[0.2em] uppercase mt-1">{`WON'T`}</div>
              <div className="w-12 h-[2px] bg-neutral-400 mt-4 rounded-full"></div>
            </div>
            <div className="flex flex-col gap-4 px-6 pb-8 pt-2 flex-1">
              <MoscowItem text={`\u00c7evik Karar Mekanizmas\u0131 + \u00c7ekirdek \u0130\u00e7erik Kayb\u0131`} accentColor="#9CA3AF" />
              <MoscowItem text={`Fiyatland\u0131rma Problemleri + Ekonomik dalgalanmalar`} accentColor="#9CA3AF" />
            </div>
          </div>

        </div>
      </section>

    </main>
  );
}

/* ------------------------------------------------------------------ */
/* COMPONENT: MOSCOW ITEM */
/* ------------------------------------------------------------------ */
function MoscowItem({ text, accentColor }: { text: string; accentColor: string }) {
  return (
    <div className="flex items-start gap-3">
      <div
        className="w-2 h-2 rounded-full mt-[7px] shrink-0"
        style={{ backgroundColor: accentColor }}
      />
      <span className="text-exxen-white/85 text-[0.9rem] leading-relaxed font-light">
        {text}
      </span>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* COMPONENT: REFINED TEAM CARD */
/* ------------------------------------------------------------------ */
function TeamMemberCard({ name }: { name: string }) {
  return (
    <div className="group flex flex-col w-full h-[280px] lg:h-[330px] bg-exxen-black/40 backdrop-blur-md rounded-[24px] lg:rounded-[32px] border-[0.5px] border-exxen-gold/20 shadow-none transition-all duration-300 relative justify-between overflow-hidden hover:-translate-y-2">

      <div className="flex flex-col items-center justify-center flex-1 w-full bg-transparent relative z-10 transition-transform duration-300 pt-6 pb-4">
        <div className="w-32 h-32 lg:w-40 lg:h-40 shrink-0 rounded-full border-2 border-exxen-gold/50 bg-neutral-800 flex items-center justify-center relative shadow-none overflow-hidden z-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(255,204,4,0.2),transparent_70%)] opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
        </div>
      </div>

      <div className="flex items-center justify-center w-full bg-[#FFCC04] h-[20%] min-h-[50px] shrink-0 relative overflow-hidden z-0 mt-auto border-t border-[#FFCC04]/10">
        <h4 className="text-sm lg:text-[0.95rem] whitespace-nowrap tracking-tight text-[#231F20] font-bold px-3 text-center transition-transform duration-300 group-hover:scale-105">
          {name}
        </h4>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* COMPONENT: STRATEGIC CARD */
/* ------------------------------------------------------------------ */
function StrategicCard({ type, title, points, summary }: { type: 'mission' | 'vision', title: string, points: string[], summary: string }) {
  return (
    <div className="flex flex-col w-full bg-[#231F20] border-[0.5px] border-exxen-gold/30 rounded-[32px] backdrop-blur-md p-10 drop-shadow-[0_0_15px_rgba(255,204,4,0.15)] transition-transform duration-500 hover:-translate-y-2 relative overflow-hidden">

      <div className="w-16 h-16 rounded-full bg-[#FFCC04]/10 flex items-center justify-center mb-8 border-[0.5px] border-[#FFCC04]/30 shadow-none z-10">
        {type === 'mission' ? (
          <svg className="w-8 h-8 text-[#FFCC04]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="10" strokeWidth="1.5" />
            <circle cx="12" cy="12" r="6" strokeWidth="1.5" />
            <circle cx="12" cy="12" r="2" strokeWidth="1.5" fill="currentColor" />
          </svg>
        ) : (
          <svg className="w-8 h-8 text-[#FFCC04]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15.354 10.646L11 6.293 8.354 8.94a.5.5 0 00-.094.137l-2.052 4.103a.5.5 0 00.563.684l4.103-1.026a.5.5 0 00.138-.052l3.342-3.13z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M7 17l-3 3M17 7l3-3" />
          </svg>
        )}
      </div>

      <h3 className="text-3xl font-extrabold text-[#FFCC04] tracking-widest mb-8 uppercase z-10">
        {title}
      </h3>

      <ul className="flex flex-col gap-6 flex-1 mb-12 z-10">
        {points.map((point, index) => (
          <li key={index} className="flex items-start gap-4">
            <span className="text-[#FFCC04] mt-[5px] shrink-0">
              <svg className="w-5 h-5 shadow-none" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
            </span>
            <span className="text-[#ffffff] text-lg tracking-tight font-light leading-relaxed">
              {point}
            </span>
          </li>
        ))}
      </ul>

      <div className="mt-auto border-[0.5px] border-[#FFCC04]/60 bg-[#FFCC04]/5 rounded-xl p-4 text-center z-10 relative shadow-none">
        <p className="text-[#FFCC04] font-medium tracking-wide text-[0.95rem]">
          {summary}
        </p>
      </div>

    </div>
  );
}

/* ------------------------------------------------------------------ */
/* COMPONENT: SWOT CARD */
/* ------------------------------------------------------------------ */
function SwotCard({
  title,
  items,
  hoverColorClass,
  isHovered,
  isOtherHovered,
  onMouseEnter,
  onMouseLeave
}: {
  title: string;
  items: string[];
  hoverColorClass: string;
  isHovered: boolean;
  isOtherHovered: boolean;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
}) {
  return (
    <div
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      className={`flex flex-col w-full bg-[#231F20] border-[0.5px] rounded-[32px] backdrop-blur-md p-10 lg:p-14 shadow-none transition-all duration-300 ease-in-out relative overflow-hidden z-10 ${isHovered ? hoverColorClass + ' scale-[1.02] opacity-100 blur-none z-20' :
        isOtherHovered ? 'border-exxen-gold/20 scale-[0.98] opacity-60 blur-sm' :
          'border-exxen-gold/40 scale-100 opacity-100 blur-none'
        }`}
    >
      <h3 className="text-[#FFCC04] font-black text-3xl lg:text-4xl mb-12 tracking-widest uppercase shadow-none shrink-0 text-center w-full border-b-[0.5px] border-exxen-gold/20 pb-8 transition-colors duration-300">
        {title}
      </h3>
      <ul className="flex flex-col gap-6 flex-1 w-full list-none p-0 m-0 z-10">
        {items.map((item, index) => (
          <li key={index} className="flex items-start gap-5">
            <span className="text-[#FFCC04] mt-[6px] shrink-0 transition-colors duration-300">
              <svg className="w-5 h-5 shadow-none" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
            </span>
            <span className="text-exxen-white text-lg lg:text-xl leading-relaxed font-semibold shadow-none transition-all duration-300">
              {item}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* COMPONENT: TOWS CARD (STATIC TABULAR STYLE) */
/* ------------------------------------------------------------------ */
function TowsCard({
  title,
  subtitle,
  items,
  themeColorClass,
  themeBgClass,
  themeGradientColor,
}: {
  title: string;
  subtitle: string;
  items: { codes: string, lines: string[] }[];
  themeColorClass: string;
  themeBgClass: string;
  themeGradientColor: string;
}) {
  return (
    <div
      className={`flex flex-col w-full h-full bg-[#231F20] border-[0.5px] ${themeColorClass} rounded-[16px] lg:rounded-[20px] p-5 lg:p-6 shadow-none relative overflow-hidden z-10 transition-transform duration-300 hover:scale-[1.02] hover:z-30 cursor-default`}
    >
      {/* Top gradient glow */}
      <div className="absolute top-0 left-0 right-0 h-24 pointer-events-none" style={{ background: `linear-gradient(to bottom, ${themeGradientColor}, transparent)` }} />
      <div className="flex flex-col items-center mb-4">
        <div className={`w-11 h-11 rounded-full ${themeBgClass} flex items-center justify-center text-white font-black text-base tracking-tight mb-2 shadow-none`}>
          {title}
        </div>
        <span className="text-exxen-white/90 text-[0.75rem] md:text-xs font-bold tracking-wider uppercase text-center shadow-none">
          {subtitle}
        </span>
        <div className="w-full border-b-[0.5px] border-exxen-white/10 mt-3"></div>
      </div>

      <div className="flex flex-col justify-between flex-1 w-full z-10">
        {items.map((item, index) => {
          return (
            <div key={index} className={`flex flex-col gap-2 p-4 bg-[#231F20] border-[0.5px] ${themeColorClass} rounded-xl shadow-none hover:bg-[#2A2627] transition-colors duration-300`}>
              {item.codes && (
                <span className="text-[#FFCC04] drop-shadow-[0_0_8px_rgba(255,204,4,0.7)] text-[0.85rem] font-bold tracking-widest font-mono leading-none">
                  {item.codes}
                </span>
              )}
              <div className="flex flex-col gap-[6px]">
                {item.lines.map((line, idx) => (
                  <span key={idx} className="text-exxen-white/90 text-[1rem] leading-snug font-light shadow-none">
                    {highlightCodes(line)}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
