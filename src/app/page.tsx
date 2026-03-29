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
              `Acunmedya Ekosisteminin G\u00fcc\u00fc`,
              `\u00c7evik Karar Mekanizmas\u0131`,
              `Yerellik RT\u00dcK`,
              `Haz\u0131r Pazar Pay\u0131 Olan Kitlenin Platforma \u00c7ekilmesi`
            ]}
            tooltips={{
              0: {
                countries: ['T\u00fcrkiye', 'Meksika', 'ABD', 'Dominik Cumhuriyeti', 'Hollanda', '\u00c7ekya', 'Slovenya', 'Slovakya', 'Macaristan', 'Romanya', 'Yunanistan', 'S\u0131rbistan', 'H\u0131rvatistan', 'Bulgaristan', 'Almanya'],
                source: 'https://www.acunmedya.com/tr'
              },
              3: {
                stats: [
                  { target: 4, suffix: '', label: 'K\u0131ta' },
                  { target: 15, suffix: '', label: '\u00dclke' },
                  { target: 150, suffix: 'M+', label: '\u0130zleyici' },
                  { target: 5000, suffix: '+', label: 'Y\u0131ll\u0131k Yay\u0131n Saati' },
                ],
                source: 'https://www.acunmedya.com/tr'
              }
            }}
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
            tooltips={{
              0: {
                image: '/sikeyetvar.png',
                title: 'Teknik Altyap\u0131 Yetersizli\u011fi',
                objectFit: 'contain',
                maxHeight: '340px',
                padding: '24px',
                source: 'https://www.sikayetvar.com/exxen'
              },
              1: {
                image: '/hata.png',
                title: '\u00d6deme Sistemi Hatalar\u0131',
                objectFit: 'contain',
                maxHeight: '340px',
                padding: '24px',
                source: 'https://www.sikayetvar.com/exxen'
              },
              2: {
                title: 'Ayl\u0131k Abonelik Fiyatlar\u0131 (TL)',
                pricing: [
                  { platform: 'Amazon Prime', plan: 'Ayl\u0131k', price: 39.00 },
                  { platform: 'BluTV', plan: 'Ayl\u0131k', price: 99.90 },
                  { platform: 'Gain', plan: 'Ayl\u0131k', price: 149.00 },
                  { platform: 'Netflix', plan: 'Temel', price: 149.99 },
                  { platform: 'Disney+', plan: 'Ayl\u0131k', price: 164.90 },
                  { platform: 'TV+', plan: 'Ayl\u0131k', price: 169.99 },
                  { platform: 'Exxen', plan: 'Reklaml\u0131', price: 193.00, isExxen: true },
                  { platform: 'Netflix', plan: 'Standart', price: 229.99 },
                  { platform: 'Exxen', plan: 'Reklams\u0131z', price: 268.50, isExxen: true },
                  { platform: 'Netflix', plan: 'Premium', price: 299.99 }
                ],
                source: 'https://pasajblog.turkcell.com.tr/dijital-platformlarin-guncel-uyelik-ucretleri-ocak-2025/'
              },
              3: {
                title: 'IMDB Puan Da\u011f\u0131l\u0131m\u0131 (Kalite Dengesizli\u011fi)',
                ratings: [
                  { name: 'Leyla ile Mecnun', score: 9.3 },
                  { name: 'Gibi', score: 9.0 },
                  { name: 'H\u00fck\u00fcms\u00fcz', score: 7.0 },
                  { name: '\u0130lgin\u00e7 Baz\u0131 Olaylar', score: 6.6 },
                  { name: 'A\u015fk Kumard\u0131r', score: 6.4 },
                  { name: '\u00d6l\u00fcm Zaman\u0131', score: 6.3 },
                  { name: 'Sadece Arkada\u015f\u0131z', score: 5.8 },
                  { name: 'Sizi Dinliyorum', score: 5.8 },
                  { name: '\u015eeref Bey', score: 5.6 },
                  { name: 'Ola\u011fan \u015e\u00fcpheliler', score: 5.4 },
                  { name: 'Bir Yeralt\u0131 Sit-Comu', score: 5.0 },
                  { name: 'Ad\u0131m Ba\u015f\u0131 Kafe', score: 5.0 },
                  { name: 'Vah\u015fi \u015eeyler', score: 5.0 },
                  { name: '\u00d6\u011frenci Evi', score: 3.5 },
                  { name: 'Yeti\u015f Zeynep', score: 2.2 },
                  { name: 'Sihirli Annem', score: 1.3 },
                  { name: '\u0130\u015fte Bu Benim Masal\u0131m', score: 1.2 }
                ],
                source: 'https://www.imdb.com/list/ls563282785/'
              }
            }}
            tooltipSide="left"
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
            tooltips={{
              0: {
                image: 'https://s3.mordorintelligence.com/production/over-the-top-market/market-snapshot.webp?embed=true',
                title: 'Global OTT Pazar Analizi (2026-2031)',
                source: 'https://www.mordorintelligence.com/industry-reports/over-the-top-market'
              },
              1: {
                title: 'K\u00fcresel Ba\u015far\u0131: T\u00fcrk Dizileri',
                text: [
                  "Avrupa'dan Orta Doğu'ya,, Latin Amerika'dan Asya'ya geniş bir izleyici kitlesi kazanan türk dizileri, televizyon ve dijital plattformlar aracılığıyla 150'yi aşkın ülkede 800 milyondan fazla izleyiciyle buluştu.",
                  "Türkiye İstatistik Kurumu verilerine göre; 2024 yılında dizi ve film sektöründen elde edilen ihracat rakamı 602 milyon dolara ulaştı."
                ],
                highlights: ['602 milyon', '150\'yi a\u015fk\u0131n', '800 milyondan'],
                source: 'https://www.ntv.com.tr/n-life/dizi-haber/turk-dizileri-sinirlari-asti-600-milyon-dolarlik-ihracat,uj7MW8_ykk2P2hRR-rqkYQ'
              },
              2: {
                image: '/bulut.png',
                title: 'Bulut Bili\u015fim Altyap\u0131s\u0131',
                objectFit: 'contain',
                maxHeight: '320px',
                padding: '24px',
                source: 'https://info.flexera.com/CM-REPORT-State-of-the-Cloud?lead_source=Organic%20Search#hybrid-cloud'
              },
              3: {
                image: '/turkiyepazari.png',
                title: 'T\u00fcrkiye Abonelikli Platform Pazar Pay\u0131',
                objectFit: 'contain',
                maxHeight: '320px',
                padding: '24px',
                source: 'https://www.kenresearch.com/turkey-ott-video-streaming-platforms-market'
              }
            }}
            tooltipSide="right"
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
            tooltips={{
              0: {
                image: '/gucluglobalrakipler.jpg',
                title: 'T\u00fcrkiye Pazar\u0131nda Ekosistem ve Rekabet',
                objectFit: 'contain',
                maxHeight: '340px',
                padding: '20px',
                source: 'https://www.cozumpark.com/justwatch-verileri-aciklandi-turkiyenin-en-cok-tercih-edilen-dijital-platformlari-belli-oldu/'
              },
              1: {
                title: "Korsan \u0130zleyici Oran\u0131 (1'e 2 Oran\u0131)",
                text: [
                  "T\u00fcrkiye'de \u015fifreli yay\u0131nc\u0131l\u0131kta her 1 yasal \u00fcyeye kar\u015f\u0131l\u0131k 1, hatta 2 ka\u00e7ak \u00fcye bulunmaktad\u0131r; bu da ka\u00e7ak izleyici say\u0131s\u0131n\u0131n yasal izleyici kar\u015f\u0131s\u0131nda %200 oran\u0131nda oldu\u011funu g\u00f6stermektedir.",
                  "Farkl\u0131 bir sekt\u00f6rel ara\u015ft\u0131rmaya g\u00f6re ise T\u00fcrk futbolunu takip eden her \u00fc\u00e7 ki\u015fiden ikisi korsan yay\u0131n\u0131 tercih etmektedir."
                ],
                highlights: ['1, hatta 2 ka\u00e7ak \u00fcye', '%200 oran\u0131nda', 'her \u00fc\u00e7 ki\u015fiden ikisi']
              },
              3: {
                title: 'EUR/TRY Y\u0131ll\u0131k Kur Ortalamas\u0131 (De\u011fer Kayb\u0131)',
                trend: [
                  { label: '2019', value: 6.36 },
                  { label: '2020', value: 8.04 },
                  { label: '2021', value: 10.48 },
                  { label: '2022', value: 17.38 },
                  { label: '2023', value: 25.78 },
                  { label: '2024', value: 35.59 },
                  { label: '2025 Sonu', value: 50.48 },
                  { label: 'G\u00fcncel', value: 51.13 }
                ],
                valueSuffix: '\u20BA',
                source: 'Tarihsel Kur Ortalamalar\u0131 Ara\u015ft\u0131rmas\u0131'
              },
              4: {
                image: '/konu\u015fanlar.png',
                title: '\u00c7ekirdek \u0130\u00e7erik Kayb\u0131 Riski',
                objectFit: 'contain',
                maxHeight: '340px',
                padding: '24px'
              }
            }}
            tooltipSide="left"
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

      {/* ------------------------------------------------------------------ */}
      {/* SCREEN 7: RICE PRIORITIZATION TABLE */}
      {/* ------------------------------------------------------------------ */}
      <section className="min-h-screen w-full snap-start flex flex-col items-center justify-center relative border-t-[0.5px] border-exxen-gold/20 pt-24 pb-32 px-8">

        <div className="flex flex-col items-center mb-16 relative z-20">
          <h2 className="text-[#FFCC04] text-4xl md:text-5xl font-black tracking-widest shadow-none">
            R.I.C.E Önceliklendirmesi
          </h2>
          <p className="text-exxen-white/60 text-[0.85rem] md:text-[0.95rem] mt-3 font-bold tracking-[0.1em] shadow-none">
            Reach · Impact · Confidence · Effort skoru ile stratejik öncelik sıralaması
          </p>
          <div className="w-10 h-1 bg-[#FFCC04] mt-5 rounded-full"></div>
        </div>

        <div className="w-full max-w-[1400px] mx-auto z-20 overflow-x-auto">
          {/* Formula Banner */}
          <div className="flex items-center justify-center gap-3 mb-8 flex-wrap">
            {[
              { label: 'R', desc: 'Reach / Ulaşım', color: '#FFCC04', sign: '×' },
              { label: 'I', desc: 'Impact / Etki', color: '#FFCC04', sign: '×' },
              { label: 'C', desc: 'Confidence / Güven', color: '#FFCC04', sign: '÷' },
              { label: 'E', desc: 'Effort / Efor', color: '#FFCC04', sign: '=' },
              { label: 'RICE', desc: 'Öncelik Skoru', color: '#FFCC04', sign: '' },
            ].map((f, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="flex flex-col items-center bg-[#231F20] border border-[#FFCC04]/30 rounded-xl px-4 py-2 min-w-[80px]">
                  <span className="text-[#FFCC04] font-black text-xl">{f.label}</span>
                  <span className="text-exxen-white/50 text-[0.6rem] tracking-wider uppercase text-center">{f.desc}</span>
                </div>
                {f.sign && (
                  <span className="text-[#FFCC04]/60 font-black text-2xl">{f.sign}</span>
                )}
              </div>
            ))}
          </div>

          {/* Table — wrapped in flex for outside priority column */}
          <div className="flex gap-3 w-full">

            {/* Outside priority column */}
            <div className="flex flex-col shrink-0 w-16">
              {/* Spacer matching header height */}
              <div className="h-[57px]" />
              {[
                { p: 1, top: true, glow: 'drop-shadow(0 0 8px rgba(249,115,22,0.95))' },
                { p: 2, top: true, glow: 'drop-shadow(0 0 5px rgba(249,115,22,0.55))' },
                { p: 3, top: true, glow: '' },
                { p: 4, top: false, glow: '' },
                { p: 5, top: false, glow: '' },
                { p: 6, top: false, glow: '' },
              ].map(({ p, top, glow }, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-center flex-1"
                  style={{ minHeight: '80px' }}
                >
                  <span
                    className="font-black text-2xl leading-none select-none"
                    style={{
                      color: top ? '#F97316' : '#4A4448',
                      filter: glow || undefined,
                    }}
                  >
                    {p}
                  </span>
                </div>
              ))}
            </div>

            {/* The actual table */}
            <div className="rounded-2xl border border-[#FFCC04]/20 overflow-hidden flex-1">
              {/* Table Header — no priority col */}
              <div className="grid grid-cols-[2fr_1fr_1fr_1fr_1fr_1.2fr] bg-[#FFCC04]/10 border-b border-[#FFCC04]/20">
                {[
                  { label: 'Strateji / Proje Adı', sub: '' },
                  { label: 'R', sub: 'Reach / Ulaşım' },
                  { label: 'I', sub: 'Impact / Etki' },
                  { label: 'C', sub: 'Confidence / Güven' },
                  { label: 'E', sub: 'Effort / Efor' },
                  { label: 'RICE', sub: 'Öncelik Skoru' },
                ].map((col, ci) => (
                  <div key={ci} className="flex flex-col items-center justify-center px-4 py-4 text-center">
                    <span className="text-[#FFCC04] font-black text-sm md:text-base tracking-widest uppercase">{col.label}</span>
                    {col.sub && <span className="text-exxen-white/40 text-[0.6rem] tracking-wider uppercase mt-0.5">{col.sub}</span>}
                  </div>
                ))}
              </div>

              {/* Table Rows */}
              {[
                {
                  priority: 1,
                  name: 'İptal Sürecini RPA ile Şeffaflaştırma',
                  tag: 'Must-Have',
                  tagColor: '#DC2626',
                  note: 'Etki alanı tüm pazardır, yeni müşteri kazanımının anahtarıdır',
                  reach: '10.000',
                  impact: 3,
                  confidence: '%80 (0.8)',
                  effort: 2,
                  score: '12.000',
                },
                {
                  priority: 2,
                  name: 'Özel Fiyatlandırma ve Paketler (Öğrenci vb.)',
                  tag: 'Should-Have',
                  tagColor: '#FFCC04',
                  note: "Türkiye'deki genç nüfus ve hazır pazar payı büyüklüğü",
                  reach: '6.000',
                  impact: 2,
                  confidence: '%80 (0.8)',
                  effort: 1,
                  score: '9.600',
                },
                {
                  priority: 3,
                  name: 'Otomatik Ölçeklendirme (Bulut Bilişim) Entegrasyonu',
                  tag: 'Must-Have',
                  tagColor: '#DC2626',
                  note: 'Kronik sunucu çökme sorunlarının giderilmesi',
                  reach: '8.000',
                  impact: 3,
                  confidence: '%100 (1.0)',
                  effort: 4,
                  score: '6.000',
                },
                {
                  priority: 4,
                  name: 'Sadakat Programları (Kıdem İndirimi vs.)',
                  tag: 'Must-Have',
                  tagColor: '#DC2626',
                  note: 'CHURN oranını düşürme ve sadakat sağlama',
                  reach: '5.000',
                  impact: 2,
                  confidence: '%80 (0.8)',
                  effort: 2,
                  score: '4.000',
                },
                {
                  priority: 5,
                  name: 'Yapay Zeka İnovasyonlarının Entegrasyonu',
                  tag: 'Should-Have',
                  tagColor: '#FFCC04',
                  note: 'Çevik yapı sayesinde kişiselleştirme ve CRM süreçleri',
                  reach: '8.000',
                  impact: 1,
                  confidence: '%80 (0.8)',
                  effort: 3,
                  score: '2.133',
                },
                {
                  priority: 6,
                  name: 'İçerik Kalitesini Sektör Standartlarına Çekme',
                  tag: 'Should-Have',
                  tagColor: '#FFCC04',
                  note: 'Çekirdek içerik kaybını önleme ve uluslararası pazara açılma',
                  reach: '7.000',
                  impact: 3,
                  confidence: '%50 (0.5)',
                  effort: 5,
                  score: '2.100',
                },
              ].map((row, i) => (
                <div
                  key={i}
                  className={`grid grid-cols-[2fr_1fr_1fr_1fr_1fr_1.2fr] border-b border-[#FFCC04]/10 transition-all duration-300 hover:bg-[#FFCC04]/5 group ${i % 2 === 0 ? 'bg-[#231F20]' : 'bg-[#2A2627]'}`}
                >
                  {/* Name + Tag */}
                  <div className="flex flex-col justify-center px-5 py-5 gap-1.5">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span
                        className="text-[0.55rem] font-black tracking-widest uppercase px-2 py-0.5 rounded-full border"
                        style={{ color: row.tagColor, borderColor: row.tagColor + '60', backgroundColor: row.tagColor + '15' }}
                      >
                        {row.tag}
                      </span>
                    </div>
                    <span className="text-exxen-white font-semibold text-[0.9rem] leading-snug group-hover:text-[#FFCC04] transition-colors duration-300">{row.name}</span>
                    <span className="text-exxen-white/40 text-[0.72rem] italic leading-relaxed">{row.note}</span>
                  </div>

                  {/* Reach */}
                  <div className="flex items-center justify-center px-3 py-5">
                    <div className="flex flex-col items-center bg-[#FFCC04]/8 border border-[#FFCC04]/20 rounded-xl px-3 py-2">
                      <span className="text-exxen-white font-bold text-base">{row.reach}</span>
                    </div>
                  </div>

                  {/* Impact — dot indicators */}
                  <div className="flex items-center justify-center px-3 py-5">
                    <div className="flex flex-col items-center gap-2">
                      <div className="flex gap-1.5">
                        {[1, 2, 3, 4, 5].map((dot) => (
                          <div
                            key={dot}
                            className="w-4 h-4 rounded-full border-2 transition-all duration-200"
                            style={{
                              backgroundColor: dot <= row.impact ? '#FFCC04' : 'transparent',
                              borderColor: dot <= row.impact ? '#FFCC04' : 'rgba(255,204,4,0.3)',
                            }}
                          />
                        ))}
                      </div>
                      <span className="text-exxen-white/60 text-xs font-bold">{row.impact}/5</span>
                    </div>
                  </div>

                  {/* Confidence — SVG pie chart (no glow, large) */}
                  <div className="flex items-center justify-center px-2 py-4">
                    {(() => {
                      const pct = parseFloat(row.confidence.replace('%', '').split(' ')[0]);
                      const r = 22;
                      const circ = 2 * Math.PI * r;
                      const filled = (pct / 100) * circ;
                      return (
                        <div className="relative w-20 h-20">
                          <svg viewBox="0 0 56 56" className="w-20 h-20 -rotate-90">
                            <circle cx="28" cy="28" r={r} fill="none" stroke="#4A4448" strokeWidth="9" />
                            <circle
                              cx="28" cy="28" r={r}
                              fill="none"
                              stroke="#FFCC04"
                              strokeWidth="9"
                              strokeLinecap="butt"
                              strokeDasharray={`${filled} ${circ}`}
                            />
                          </svg>
                          <span className="absolute inset-0 flex items-center justify-center text-[#FFCC04] font-black text-base leading-none">
                            {row.confidence.split(' ')[0]}
                          </span>
                        </div>
                      );
                    })()}
                  </div>

                  {/* Effort — dot indicators (green, large) */}
                  <div className="flex items-center justify-center px-3 py-5">
                    <div className="flex flex-col items-center gap-2">
                      <div className="flex gap-1.5">
                        {[1, 2, 3, 4, 5].map((dot) => (
                          <div
                            key={dot}
                            className="w-4 h-4 rounded-full border-2 transition-all duration-200"
                            style={{
                              backgroundColor: dot <= row.effort ? '#4CAF50' : 'transparent',
                              borderColor: dot <= row.effort ? '#4CAF50' : 'rgba(76,175,80,0.3)',
                            }}
                          />
                        ))}
                      </div>
                      <span className="text-exxen-white/60 text-xs font-bold">{row.effort}/5</span>
                    </div>
                  </div>

                  {/* RICE Score */}
                  <div className="flex items-center justify-center px-3 py-5">
                    <div
                      className="flex flex-col items-center rounded-xl px-4 py-2.5 border"
                      style={{
                        backgroundColor: i === 0 ? 'rgba(255,204,4,0.15)' : i === 1 ? 'rgba(255,204,4,0.1)' : 'rgba(255,204,4,0.05)',
                        borderColor: i < 2 ? 'rgba(255,204,4,0.5)' : 'rgba(255,204,4,0.2)',
                      }}
                    >
                      <span
                        className="font-black text-lg leading-none"
                        style={{ color: i === 0 ? '#FFCC04' : i === 1 ? '#FFD740' : '#ffffff' }}
                      >
                        {row.score}
                      </span>
                      {i === 0 && <span className="text-[#FFCC04] text-[0.55rem] tracking-widest uppercase mt-1">En Yüksek</span>}
                    </div>
                  </div>
                </div>
              ))}
            </div>

          </div>


          {/* Legend */}
          <div className="flex items-center justify-end gap-6 mt-6 flex-wrap">
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full bg-[#FFCC04]"></div>
              <span className="text-exxen-white/50 text-xs">Impact / Reach / Confidence göstergesi</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full bg-[#4CAF50]"></div>
              <span className="text-exxen-white/50 text-xs">Effort göstergesi (negatif faktör)</span>
            </div>
          </div>
        </div>

      </section>

      {/* ------------------------------------------------------------------ */}
      {/* SCREEN 8: SIPOC MODEL */}
      {/* ------------------------------------------------------------------ */}
      <section className="min-h-screen w-full snap-start flex flex-col items-center justify-center relative border-t-[0.5px] border-exxen-gold/20 pt-24 pb-32 px-4 md:px-8">
        <div className="flex flex-col items-center mb-24 relative z-20">
          <h2 className="text-[#FFCC04] text-4xl md:text-5xl font-black tracking-widest shadow-none">
            SIPOC Modeli
          </h2>
          <p className="text-exxen-white/60 text-[0.85rem] md:text-[0.95rem] mt-3 font-bold tracking-[0.1em] shadow-none uppercase">
            Yüksek Seviye Süreç Haritası
          </p>
          <div className="w-10 h-1 bg-[#FFCC04] mt-5 rounded-full"></div>
        </div>

        <style dangerouslySetInnerHTML={{
          __html: `
          @keyframes glowPulseProcess {
            0%, 100% {
              box-shadow: 0 0 15px #2563eb20, 0 0 25px #2563eb10;
            }
            50% {
              box-shadow: 0 0 30px #2563eb80, 0 0 50px #2563eb50;
            }
          }
        `}} />
        <div className="grid grid-cols-1 md:grid-cols-3 xl:grid-cols-5 gap-y-16 lg:gap-6 max-w-[1500px] mx-auto w-full z-20">
          {[
            {
              title: 'Tedarikçiler',
              subtitle: '(Suppliers)',
              color: '#FFCC04',
              icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" className="w-20 h-20">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 6.375c0 2.278-3.694 4.125-8.25 4.125S3.75 8.653 3.75 6.375m16.5 0c0-2.278-3.694-4.125-8.25-4.125S3.75 4.097 3.75 6.375m16.5 0v11.25c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125V6.375m16.5 0v3.75m-16.5-3.75v3.75m16.5 0v3.75C20.25 16.153 16.556 18 12 18s-8.25-1.847-8.25-4.125v-3.75m16.5 0c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125" />
                </svg>
              ),
              items: ['Müşteri / Kullanıcı', 'Mevcut Teknik Altyapı', 'Ödeme Altyapısı', 'Müşteri Hizmetleri']
            },
            {
              title: 'Girdiler',
              subtitle: '(Inputs)',
              color: '#DC2626',
              icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" className="w-20 h-20">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 002.25-2.25V6.75A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25v10.5A2.25 2.25 0 004.5 19.5z" />
                </svg>
              ),
              items: ['İptal Talebi', 'Kredi Kartı Verisi', 'Abonelik İptal Arayüzü']
            },
            {
              title: 'Süreç',
              subtitle: '(Process)',
              color: '#2563EB',
              icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" className="w-20 h-20">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M10.343 3.94c.09-.542.56-.94 1.11-.94h1.093c.55 0 1.02.398 1.11.94l.149.894c.07.424.384.764.78.93.398.164.855.142 1.205-.108l.737-.527a1.125 1.125 0 011.45.12l.773.774c.39.389.44 1.002.12 1.45l-.527.737c-.25.35-.272.806-.107 1.204.165.397.505.71.93.78l.893.15c.543.09.94.559.94 1.109v1.094c0 .55-.397 1.02-.94 1.11l-.894.149c-.424.07-.764.383-.929.78-.165.398-.143.854.107 1.204l.527.738c.32.447.269 1.06-.12 1.45l-.774.773a1.125 1.125 0 01-1.449.12l-.738-.527c-.35-.25-.806-.272-1.203-.107-.398.165-.71.505-.781.929l-.149.894c-.09.542-.56.94-1.11.94h-1.094c-.55 0-1.019-.398-1.11-.94l-.148-.894c-.071-.424-.384-.764-.781-.93-.398-.164-.854-.142-1.204.108l-.738.527c-.447.32-1.06.269-1.45-.12l-.773-.774a1.125 1.125 0 01-.12-1.45l.527-.737c.25-.35.272-.806.108-1.204-.165-.397-.506-.71-.93-.78l-.894-.15c-.542-.09-.94-.56-.94-1.109v-1.094c0-.55.398-1.02.94-1.11l.894-.149c.424-.07.765-.383.93-.78.165-.398.143-.854-.108-1.204l-.526-.738a1.125 1.125 0 01.12-1.45l.773-.773a1.125 1.125 0 011.45-.12l.737.527c.35.25.807.272 1.204.107.397-.165.71-.505.78-.929l.15-.894z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              ),
              items: ['Arayış', 'Sistem reddi', 'Zorunlu çıkış', 'Harici araştırma', 'Dolaylı giriş', 'Nihai iptal']
            },
            {
              title: 'Çıktılar',
              subtitle: '(Outputs)',
              color: '#4CAF50',
              icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" className="w-20 h-20">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 8.25h9m-9 3H12m-9.75 1.51c0 1.6 1.123 2.994 2.707 3.227 1.129.166 2.27.293 3.423.379.35.026.67.21.865.501L12 21l2.755-4.133a1.14 1.14 0 01.865-.501 48.172 48.172 0 003.423-.379c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0012 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018z" />
                </svg>
              ),
              items: ['Başarısız geribildirim', 'Negatif veri', 'Güven erozyonu']
            },
            {
              title: 'Müşteriler',
              subtitle: '(Customers)',
              color: '#9CA3AF',
              icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" className="w-20 h-20">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
                </svg>
              ),
              items: ['Mevcut Abone', 'Tüm Pazar (Potansiyel Müşteriler)']
            }
          ].map((col, idx) => (
            <div
              key={idx}
              className={`flex flex-col flex-1 relative min-h-[500px] rounded-[32px] overflow-hidden bg-[#231F20] border-[0.5px] transition-transform duration-300 p-6 lg:p-8 ${idx === 2 ? 'scale-[1.06] z-20 hover:scale-[1.08]' : 'hover:-translate-y-2 z-10'}`}
              style={{
                borderColor: col.color + '60',
                animation: idx === 2 ? 'glowPulseProcess 5s ease-in-out infinite' : 'none'
              }}
            >

              {/* Subtle top gradient aura matching Moscow */}
              <div
                className="absolute top-0 left-0 right-0 h-48 opacity-[0.08] pointer-events-none"
                style={{ background: `linear-gradient(to bottom, ${col.color}, transparent)` }}
              />

              {/* Top Section (M/S/C/W counterpart: Giant Icon + Texts) */}
              <div className="flex flex-col items-center justify-center mb-8 border-b pb-8 relative z-10" style={{ borderColor: col.color + '20' }}>
                <div className="flex items-center justify-center mb-6 drop-shadow-lg" style={{ color: col.color }}>
                  {col.icon}
                </div>
                <h3 className="font-extrabold text-[#ffffff] text-xl lg:text-2xl tracking-widest uppercase text-center mt-2">
                  {col.title}
                </h3>
                <span className="font-bold text-white/50 text-[0.65rem] lg:text-xs uppercase tracking-[0.2em] mt-3">
                  {col.subtitle}
                </span>
              </div>

              {/* Body Section */}
              <div className="w-full flex-1 flex flex-col gap-5 relative z-10">
                {col.items.map((item, i) => (
                  <div key={i} className="flex items-start gap-3.5">
                    <div
                      className="w-2.5 h-2.5 rounded-full mt-[5px] shrink-0"
                      style={{ backgroundColor: col.color }}
                    />
                    <span className="text-exxen-white/85 text-[0.85rem] leading-[1.6] font-bold">
                      {item}
                    </span>
                  </div>
                ))}
              </div>

            </div>
          ))}
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* SCREEN 8.5: BALIK KILÇIĞI (ISHIKAWA) DİYAGRAMI */}
      {/* ------------------------------------------------------------------ */}
      <section className="min-h-screen w-full snap-start flex flex-col items-center justify-center relative border-t-[0.5px] border-exxen-gold/20 pt-16 pb-12 px-4 md:px-8">

        <div className="flex flex-col items-center mb-8 relative z-20">
          <h2 className="text-[#FFCC04] text-4xl md:text-5xl font-black tracking-widest shadow-none">
            Balık Kılçığı Diyagramı
          </h2>
          <p className="text-exxen-white/60 text-[0.85rem] md:text-[0.95rem] mt-3 font-bold tracking-[0.1em] uppercase">
            Ishikawa · Kök Neden Kategori Analizi
          </p>
          <div className="w-10 h-1 bg-[#FFCC04] mt-5 rounded-full"></div>
        </div>

        <div className="w-full max-w-[1300px] mx-auto z-20">
          <FishboneDiagram />
        </div>

      </section>

      {/* ------------------------------------------------------------------ */}
      {/* SCREEN 9: 5 NEDEN ANALİZİ */}
      {/* ------------------------------------------------------------------ */}
      <section className="min-h-screen w-full snap-start flex flex-col items-center justify-start relative border-t-[0.5px] border-exxen-gold/20 pt-10 pb-10 px-4 md:px-8">

        <div className="flex flex-col items-center mb-5 relative z-20">
          <h2 className="text-[#FFCC04] text-4xl md:text-5xl font-black tracking-widest">
            5 Neden Analizi
          </h2>
          <p className="text-exxen-white/60 text-[0.85rem] mt-3 font-bold tracking-[0.1em] uppercase">
            Kök Neden Analizi · Root Cause Analysis
          </p>
          <div className="w-10 h-1 bg-[#FFCC04] mt-4 rounded-full"></div>
        </div>

        <div className="w-full max-w-[1200px] mx-auto mb-5 z-20">
          <div className="border border-[#FFCC04]/35 rounded-xl px-7 py-4 flex items-start gap-4">
            <svg className="w-5 h-5 text-[#FFCC04] mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" /></svg>
            <div>
              <span className="text-[#FFCC04] font-black text-xs uppercase tracking-widest mr-3">Problem Tanımı</span>
              <span className="text-exxen-white/80 text-sm font-light">Kullanıcı iptal süreci, teknik engeller ve yönlendirme hataları nedeniyle bir <span className="text-[#FFCC04] font-semibold">mağduriyet döngüsüne</span> dönüşüyor.</span>
            </div>
          </div>
        </div>

        <div className="w-full max-w-[1320px] mx-auto mt-14 z-20">
          <FiveWhysDiagram />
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
/* COMPONENT: BALIK KILÇIĞI (FISHBONE) DIAGRAM                       */
/* ------------------------------------------------------------------ */
function FishboneDiagram() {
  const bonesData = [
    {
      cat: "Strateji ve Dijital Etik", cx: 400, cy: 80, ex: 620, ey: 400, cw: 310, items: [
        { l: "Karanlık Tasarım", x: 455, y: 160 }, { l: "Şeffaflık Eksikliği", x: 510, y: 240 }, { l: "Maliyet Odaklılık", x: 565, y: 320 }
      ]
    },
    {
      cat: "Sistem ve Teknoloji", cx: 820, cy: 80, ex: 1040, ey: 400, cw: 300, items: [
        { l: "API Entegrasyon Kopukluğu", x: 875, y: 160 }, { l: "Hatalı Exception Yönetimi", x: 930, y: 240 }, { l: "Yazılımsal Kısıtlamalar", x: 985, y: 320 }
      ]
    },
    {
      cat: "Kullanıcı Deneyimi ve Arayüz", cx: 400, cy: 720, ex: 620, ey: 400, cw: 360, items: [
        { l: "Karanlık Tasarım Algısı", x: 455, y: 640 }, { l: "Yönlendirme Eksikliği", x: 510, y: 560 }, { l: "Bilişsel Yük", x: 565, y: 480 }
      ]
    },
    {
      cat: "İletişim ve Rehberlik", cx: 820, cy: 720, ex: 1040, ey: 400, cw: 300, items: [
        { l: "Mikro-Yönlendirme Eksikliği", x: 875, y: 640 }, { l: "Yalnız Bırakılma", x: 930, y: 560 }, { l: "Bilgi Asimetrisi", x: 985, y: 480 }
      ]
    }
  ];

  return (
    <div className="w-full relative">
      <svg viewBox="0 0 1440 800" className="w-full h-auto drop-shadow-[0_10px_20px_rgba(255,204,4,0.03)]">
        <defs>
          <filter id="fbGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="4" result="b" />
            <feComposite in="SourceGraphic" in2="b" operator="over" />
          </filter>
          <radialGradient id="fbGrad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFD740" />
            <stop offset="100%" stopColor="#FFCC04" />
          </radialGradient>
        </defs>

        {/* Tail - Larger swept chevron bending inward */}
        <polygon points="20,200 240,400 20,600 80,400" fill="url(#fbGrad)" filter="url(#fbGlow)" opacity="0.8" />

        {/* Spine - Split into 3 segments for exact gaps */}
        <rect x="180" y="388" width="200" height="24" rx="12" fill="url(#fbGrad)" filter="url(#fbGlow)" opacity="0.85" />
        <rect x="420" y="388" width="370" height="24" rx="12" fill="url(#fbGrad)" filter="url(#fbGlow)" opacity="0.85" />
        <rect x="830" y="388" width="210" height="24" rx="12" fill="url(#fbGrad)" filter="url(#fbGlow)" opacity="0.85" />

        {/* Head - Chevron shape, pushed right, leaving gap before spine */}
        <polygon points="1060,200 1430,400 1060,600 1130,400" fill="url(#fbGrad)" filter="url(#fbGlow)" />
        <text x="1228" y="406" textAnchor="middle" fill="#231F20" fontSize="30" fontWeight="900" fontFamily="Inter, sans-serif" letterSpacing="-0.02em">
          <tspan x="1228" dy="-38">Abonelik</tspan>
          <tspan x="1228" dy="38">İptal</tspan>
          <tspan x="1228" dy="38">Edilememesi</tspan>
        </text>

        {/* Categories & Bones */}
        {bonesData.map((b, i) => (
          <g key={i}>
            <line x1={b.cx} y1={b.cy} x2={b.ex} y2={b.ey} stroke="#FFCC04" strokeWidth="6" strokeLinecap="round" opacity="0.6" />
            <g transform={`translate(${b.cx}, ${b.cy})`}>
              <rect x={-(b.cw / 2)} y="-32" width={b.cw} height="64" rx="16" fill="url(#fbGrad)" filter="url(#fbGlow)" />
              <text x="0" y="7" textAnchor="middle" fill="#231F20" fontSize="21" fontWeight="900" fontFamily="Inter, sans-serif">{b.cat}</text>
              <g transform={`translate(0, ${i < 2 ? -32 : 32})`}>
                <circle cx="0" cy="0" r="22" fill="url(#fbGrad)" filter="url(#fbGlow)" />
                {i === 0 && (
                  <svg width="24" height="24" x="-12" y="-12" viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="9" fill="none" stroke="#231F20" strokeWidth="2.5" />
                    <circle cx="12" cy="12" r="3" fill="#231F20" />
                  </svg>
                )}
                {i === 1 && (
                  <svg width="24" height="24" x="-12" y="-12" viewBox="0 0 24 24">
                    <rect x="4" y="4" width="16" height="6" rx="1.5" fill="none" stroke="#231F20" strokeWidth="2.5" />
                    <rect x="4" y="14" width="16" height="6" rx="1.5" fill="none" stroke="#231F20" strokeWidth="2.5" />
                    <path d="M8 7H8.01M8 17H8.01" stroke="#231F20" strokeWidth="3" strokeLinecap="round" />
                  </svg>
                )}
                {i === 2 && (
                  <svg width="24" height="24" x="-12" y="-12" viewBox="0 0 24 24">
                    <rect x="6" y="3" width="12" height="18" rx="6" fill="none" stroke="#231F20" strokeWidth="2.5" />
                    <line x1="12" y1="7" x2="12" y2="10.5" stroke="#231F20" strokeWidth="2.5" strokeLinecap="round" />
                  </svg>
                )}
                {i === 3 && (
                  <svg width="24" height="24" x="-12" y="-12" viewBox="0 0 24 24">
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" fill="none" stroke="#231F20" strokeWidth="2.5" strokeLinejoin="round" />
                    <circle cx="9" cy="10" r="1.5" fill="#231F20" />
                    <circle cx="15" cy="10" r="1.5" fill="#231F20" />
                  </svg>
                )}
              </g>
            </g>
            {b.items.map((it, j) => (
              <g key={j}>
                <line x1={it.x} y1={it.y} x2={it.x - 10} y2={it.y} stroke="#FFCC04" strokeWidth="3" opacity="0.5" />
                <circle cx={it.x} cy={it.y} r="8" fill="#FFCC04" opacity="0.9" />
                <circle cx={it.x} cy={it.y} r="3" fill="#231F20" />
                <text x={it.x - 22} y={it.y + 7} textAnchor="end" fill="rgba(255,255,255,0.95)" fontSize="20" fontWeight="600" fontFamily="Inter, sans-serif">{it.l}</text>
              </g>
            ))}
          </g>
        ))}
      </svg>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* COMPONENT: 5 NEDEN (FIVE WHYS) DIAGRAM                              */
/* ------------------------------------------------------------------ */
function FiveWhysDiagram() {
  const COLORS = ['#F97316', '#DC2626', '#FFCC04', '#2563EB', '#4CAF50'];
  const ICON_COLOR = '#FFFFFF';
  const ICON_SCALE = 0.75;

  const whys = [
    {
      title: '1. NEDEN',
      q: 'Neden mağduriyet oluşuyor?',
      a1: 'Çünkü kullanıcı iptal işlemini platform içinde tamamlayamıyor',
      a2: 've sürecin sonunda hâlâ para çekimi devam edebiliyor.',
    },
    {
      title: '2. NEDEN',
      q: 'Neden işlem platform içinde tamamlanamıyor?',
      a1: 'Çünkü "İptal Et" butonu teknik hata vererek kullanıcıyı',
      a2: 'çözüm sunmadan ana sayfaya yönlendiriyor (Loop).',
    },
    {
      title: '3. NEDEN',
      q: 'Neden bu teknik hata bir "çıkmaz sokak" yaratıyor?',
      a1: 'Çünkü arayüzde devreye girecek Alternatif Çözüm Yolu',
      a2: '(Zotlo, canlı destek) veya şeffaf bilgilendirme metni bulunmuyor.',
    },
    {
      title: '4. NEDEN',
      q: 'Neden UI/UX ve bilgilendirme eksikliği giderilmiyor?',
      a1: "Çünkü abonelik yönetiminin Zotlo'ya devredilmesi UX'i parçalıyor;",
      a2: 'entegrasyon ve taraflar arası iletişim önceliklendirilmiyor.',
    },
    {
      title: '5. NEDEN',
      q: 'Neden entegrasyon ve süreç iyileştirmeleri önceliklendirilmiyor?',
      a1: "İşletmenin odağı tamamen Kullanıcı Kazanımı üzerine kurulu;",
      a2: 'teknik sürtünme yatırım değil, operasyonel maliyet olarak görülüyor.',
    },
  ];

  const FILLS = [
    'rgba(249,115,22,0.08)',
    'rgba(220,38,38,0.08)',
    'rgba(255,204,4,0.08)',
    'rgba(37,99,235,0.08)',
    'rgba(76,175,80,0.08)',
  ];

  const VW = 1240;
  const VH = 570;
  const FCX = 238;
  const HTOP = 228;
  const LH = 112;
  const SY = 6;
  const STEP = HTOP / 5;
  const TX = 530;

  function renderIcon(i: number, cx: number, cy: number) {
    const s = ICON_SCALE;
    if (i === 0) {
      return (
        <g transform={`translate(${cx},${cy}) scale(${s})`} filter="url(#iconGlow)">
          <circle cx="0" cy="-14" r="9" fill={ICON_COLOR} />
          <path d="M-14,4 Q-14,-6 0,-6 Q14,-6 14,4 L14,18 L-14,18 Z" fill={ICON_COLOR} />
        </g>
      );
    }
    if (i === 1) {
      return (
        <g transform={`translate(${cx},${cy}) scale(${s})`} filter="url(#iconGlow)">
          <line x1="-13" y1="-13" x2="13" y2="13" stroke={ICON_COLOR} strokeWidth="5.5" strokeLinecap="square" />
          <line x1="13" y1="-13" x2="-13" y2="13" stroke={ICON_COLOR} strokeWidth="5.5" strokeLinecap="square" />
        </g>
      );
    }
    if (i === 2) {
      return (
        <text x={cx} y={cy + 9} textAnchor="middle" fill={ICON_COLOR}
          fontSize="26" fontWeight="900" fontFamily="'Courier New', Courier, monospace" letterSpacing="3"
          filter="url(#iconGlow)">
          404
        </text>
      );
    }
    if (i === 3) {
      return (
        <g transform={`translate(${cx},${cy}) scale(${s})`} filter="url(#iconGlow)">
          <path d="M-15,-6 Q-17,-22 0,-22 Q17,-22 15,-6 L15,13 L-15,13 Z" fill={ICON_COLOR} />
          <rect x="-6" y="-26" width="12" height="8" rx="4" fill={ICON_COLOR} />
          <circle cx="0" cy="18" r="6.5" fill={ICON_COLOR} />
        </g>
      );
    }
    return (
      <g transform={`translate(${cx},${cy}) scale(${s})`} filter="url(#iconGlow)">
        <circle cx="0" cy="0" r="16" fill="transparent" stroke={ICON_COLOR} strokeWidth="3" />
        <text x="0" y="8" textAnchor="middle" fill={ICON_COLOR} fontSize="22" fontWeight="900" fontFamily="Inter,sans-serif">₺</text>
      </g>
    );
  }

  return (
    <div className="w-full">
      <svg viewBox={`0 0 ${VW} ${VH}`} className="w-full h-auto" style={{ background: 'transparent' }}>
        <defs>
          <filter id="iconGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feFlood floodColor="#FFFFFF" floodOpacity="0.55" result="color" />
            <feComposite in="color" in2="blur" operator="in" result="glow" />
            <feMerge>
              <feMergeNode in="glow" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        {whys.map((why, i) => {
          const tly = SY + i * LH;
          const bly = SY + (i + 1) * LH;
          const tlx = FCX - HTOP + i * STEP;
          const trx = FCX + HTOP - i * STEP;
          const isLast = i === 4;
          const blx = isLast ? FCX : tlx + STEP;
          const brx = isLast ? FCX : trx - STEP;
          const cy = (tly + bly) / 2;
          const connX = (trx + brx) / 2 + 3;
          const pts = isLast
            ? `${tlx},${tly} ${trx},${tly} ${FCX},${bly}`
            : `${tlx},${tly} ${trx},${tly} ${brx},${bly} ${blx},${bly}`;

          return (
            <g key={i}>
              <polygon points={pts} fill={FILLS[i]} stroke={COLORS[i]} strokeWidth="2.5" strokeLinejoin="round" />
              {renderIcon(i, FCX, cy)}
              <line x1={connX} y1={cy} x2={TX - 16} y2={cy} stroke={COLORS[i]} strokeWidth="1.8" opacity="0.75" strokeDasharray="5,3" />
              <circle cx={TX - 16} cy={cy} r="4" fill={COLORS[i]} opacity="0.95" />
              <text x={TX} y={tly + 22} fill={COLORS[i]} fontSize="16" fontWeight="900" fontFamily="Inter,sans-serif" letterSpacing="0.08em">{why.title}</text>
              <text x={TX} y={tly + 50} fill="rgba(255,255,255,0.97)" fontSize="19" fontWeight="700" fontFamily="Inter,sans-serif">{why.q}</text>
              <text x={TX} y={tly + 74} fill="rgba(255,255,255,0.68)" fontSize="16" fontFamily="Inter,sans-serif">{why.a1}</text>
              <text x={TX} y={tly + 94} fill="rgba(255,255,255,0.68)" fontSize="16" fontFamily="Inter,sans-serif">{why.a2}</text>
            </g>
          );
        })}
      </svg>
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
/* ------------------------------------------------------------------ */
/* COMPONENT: SWOT CARD */
/* ------------------------------------------------------------------ */
type CountryTooltipData = {
  countries: string[];
  source: string;
};
type StatsTooltipData = {
  stats: { target: number; suffix: string; label: string }[];
  source: string;
};
type ImageTooltipData = {
  image: string;
  title?: string;
  source?: string;
  objectFit?: 'cover' | 'contain';
  maxHeight?: string;
  padding?: string;
};
type PricingTooltipData = {
  pricing: { platform: string; plan: string; price: number; isExxen?: boolean }[];
  title?: string;
  source?: string;
};
type RatingTooltipData = {
  ratings: { name: string; score: number }[];
  title?: string;
  source?: string;
};
type TextTooltipData = {
  text: string[];
  title?: string;
  source?: string;
  highlights?: string[];
};
type TrendTooltipData = {
  trend: { label: string; value: number }[];
  title?: string;
  source?: string;
  valueSuffix?: string;
};
type SwotTooltipData = CountryTooltipData | StatsTooltipData | ImageTooltipData | PricingTooltipData | RatingTooltipData | TextTooltipData | TrendTooltipData;

function isStatsTooltip(d: SwotTooltipData): d is StatsTooltipData {
  return 'stats' in d;
}
function isImageTooltip(d: SwotTooltipData): d is ImageTooltipData {
  return 'image' in d;
}
function isPricingTooltip(d: SwotTooltipData): d is PricingTooltipData {
  return 'pricing' in d;
}
function isRatingTooltip(d: SwotTooltipData): d is RatingTooltipData {
  return 'ratings' in d;
}
function isTextTooltip(d: SwotTooltipData): d is TextTooltipData {
  return 'text' in d;
}
function isTrendTooltip(d: SwotTooltipData): d is TrendTooltipData {
  return 'trend' in d;
}

function Highlighter({ text, highlights }: { text: string; highlights?: string[] }) {
  if (!highlights || highlights.length === 0) return <>{text}</>;
  const escaped = highlights.map(h => h.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  const regex = new RegExp(`(${escaped.join('|')})`, 'gi');
  const parts = text.split(regex);
  return (
    <>
      {parts.map((part, i) => {
        const isHighlight = highlights.some(h => h.toLowerCase() === part.toLowerCase());
        return isHighlight ? (
          <span key={i} style={{ color: '#FFCC04', fontWeight: 600 }}>{part}</span>
        ) : (
          part
        );
      })}
    </>
  );
}

/* Animasyonlu sayaç sub-bileşeni */
function AnimatedCounter({ target, suffix, duration = 1200 }: { target: number; suffix: string; duration?: number }) {
  const [value, setValue] = React.useState(0);
  React.useEffect(() => {
    let start = 0;
    const step = Math.ceil(target / (duration / 16));
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setValue(target);
        clearInterval(timer);
      } else {
        setValue(start);
      }
    }, 16);
    return () => clearInterval(timer);
  }, [target, duration]);
  return <>{value.toLocaleString('tr-TR')}{suffix}</>;
}

/* Ortak kaynak link bileşeni */
function TooltipSource({ source }: { source?: string }) {
  if (!source) return null;
  const isLink = source.startsWith('http');
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', padding: '16px 32px 24px', borderTop: '1px solid rgba(255,204,4,0.1)', marginTop: 'auto' }}>
      <svg width="13" height="13" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ color: isLink ? '#FFCC04' : 'rgba(255,255,255,0.22)' }}>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isLink ? "M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" : "M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"} />
      </svg>
      {isLink ? (
        <a 
          href={source} 
          target="_blank" 
          rel="noopener noreferrer" 
          style={{ color: '#FFCC04', fontSize: '0.8rem', fontWeight: 600, letterSpacing: '0.05em', textDecoration: 'underline', textUnderlineOffset: '3px', pointerEvents: 'auto' }}
          onMouseEnter={(e) => (e.currentTarget.style.color = '#fff')}
          onMouseLeave={(e) => (e.currentTarget.style.color = '#FFCC04')}
        >
          {source.length > 40 ? 'Kayna\u011fa Git / Oku' : source}
        </a>
      ) : (
        <span style={{ color: 'rgba(255,255,255,0.25)', fontSize: '0.78rem', fontWeight: 300, letterSpacing: '0.05em' }}>
          {source}
        </span>
      )}
    </div>
  );
}

function SwotCard({
  title,
  items,
  hoverColorClass,
  isHovered,
  isOtherHovered,
  onMouseEnter,
  onMouseLeave,
  tooltips,
  tooltipSide = 'auto'
}: {
  title: string;
  items: string[];
  hoverColorClass: string;
  isHovered: boolean;
  isOtherHovered: boolean;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
  tooltips?: Record<number, SwotTooltipData>;
  tooltipSide?: 'left' | 'right' | 'auto';
}) {
  const [activeTooltip, setActiveTooltip] = React.useState<number | null>(null);
  const cardRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const handleClickOutside = () => {
      setActiveTooltip(null);
    };

    if (activeTooltip !== null) {
      document.addEventListener('click', handleClickOutside);
    }
    return () => {
      document.removeEventListener('click', handleClickOutside);
    };
  }, [activeTooltip]);

  const handleItemClick = (index: number, hasTooltip: boolean, event: React.MouseEvent) => {
    event.stopPropagation();
    if (!hasTooltip) {
      setActiveTooltip(null);
      return;
    }
    setActiveTooltip(activeTooltip === index ? null : index);
  };

  const activeData = activeTooltip !== null ? tooltips?.[activeTooltip] : undefined;

  return (
    <div
      ref={cardRef}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      className={`flex flex-col w-full bg-[#231F20] border-[0.5px] rounded-[32px] backdrop-blur-md p-10 lg:p-14 shadow-none transition-all duration-300 ease-in-out relative z-10 ${(isHovered || activeTooltip !== null) ? hoverColorClass + ' scale-[1.02] opacity-100 blur-none z-30' :
        isOtherHovered ? 'border-exxen-gold/20 scale-[0.98] opacity-60 blur-sm' :
          'border-exxen-gold/40 scale-100 opacity-100 blur-none'
        }`}
    >
      <h3 className="text-[#FFCC04] font-black text-3xl lg:text-4xl mb-12 tracking-widest uppercase shadow-none shrink-0 text-center w-full border-b-[0.5px] border-exxen-gold/20 pb-8 transition-colors duration-300">
        {title}
      </h3>
      <ul className="flex flex-col gap-6 flex-1 w-full list-none p-0 m-0 z-10">
        {items.map((item, index) => {
          const tooltip = tooltips?.[index];
          return (
            <li
              key={index}
              className="flex items-start gap-5 cursor-pointer"
              onClick={(e) => handleItemClick(index, !!tooltip, e)}
            >
              <span className="text-[#FFCC04] mt-[6px] shrink-0 transition-colors duration-300">
                <svg className="w-5 h-5 shadow-none" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
              </span>
              <span
                className={`text-exxen-white text-lg lg:text-xl leading-relaxed font-semibold shadow-none transition-all duration-300 ${tooltip ? 'cursor-pointer underline decoration-dotted decoration-[#FFCC04]/50 underline-offset-4' : ''}`}
              >
                {item}
                {tooltip && (
                  <span className="ml-2 inline-flex items-center align-middle">
                    <svg className="w-4 h-4 text-[#FFCC04]/70" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <circle cx="12" cy="12" r="10" strokeWidth="1.5" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 16v-4M12 8h.01" />
                    </svg>
                  </span>
                )}
              </span>
            </li>
          );
        })}
      </ul>

      {/* ABSOLUTE TOOLTIP — Kartın bulunduğu yere (relative) tam hizalı açılır */}
      {activeData && (
        <div
          className="animate-fade-in hidden lg:block"
          style={{
            position: 'absolute',
            ...(tooltipSide === 'left' ? { right: 'calc(100% + 48px)' } : { left: 'calc(100% + 48px)' }),
            top: '0px',
            width: '100%',
            zIndex: 9999,
            pointerEvents: 'none',
          }}
        >
          <div
            style={{
              pointerEvents: 'auto',
              background: '#1A1718',
              border: '1px solid rgba(255,204,4,0.35)',
              borderRadius: '16px',
              overflow: 'hidden',
              boxShadow: '0 24px 80px rgba(0,0,0,0.92), 0 0 0 0.5px rgba(255,204,4,0.12)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {isStatsTooltip(activeData) ? (
              /* ── STATS TOOLTIP ── */
              <>
                {/* Header */}
                <div style={{ textAlign: 'center', padding: '28px 32px 18px', borderBottom: '1px solid rgba(255,204,4,0.2)' }}>
                  <span style={{ color: '#FFCC04', fontSize: '1rem', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.28em', display: 'block' }}>
                    Acunmedya Ekosistemin G&uuml;c&uuml;
                  </span>
                </div>

                {/* Stats Grid — 2x2 */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2px', padding: '24px 32px 20px' }}>
                  {activeData.stats.map((stat, si) => (
                    <div
                      key={si}
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        padding: '20px 16px',
                        borderRadius: '12px',
                        background: 'rgba(255,204,4,0.04)',
                        margin: '4px',
                      }}
                    >
                      <span style={{
                        color: '#FFCC04',
                        fontSize: '2.8rem',
                        fontWeight: 900,
                        lineHeight: 1,
                        letterSpacing: '-0.02em',
                      }}>
                        <AnimatedCounter target={stat.target} suffix={stat.suffix} />
                      </span>
                      <div style={{ width: '32px', height: '2px', background: 'rgba(255,204,4,0.4)', borderRadius: '2px', margin: '10px 0 8px' }} />
                      <span style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.85rem', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.12em', textAlign: 'center' }}>
                        {stat.label}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Source */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', padding: '0 32px 20px', borderTop: '1px solid rgba(255,204,4,0.1)', paddingTop: '14px' }}>
                  <svg width="13" height="13" fill="none" stroke="rgba(255,255,255,0.22)" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                  <a
                    href={activeData.source}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: 'rgba(255,255,255,0.25)', fontSize: '0.78rem', fontWeight: 300, letterSpacing: '0.05em', textDecoration: 'none' }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = 'rgba(255,204,4,0.6)')}
                    onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(255,255,255,0.25)')}
                  >
                    {activeData.source}
                  </a>
                </div>
              </>
            ) : isImageTooltip(activeData) ? (
              /* ── IMAGE TOOLTIP ── */
              <>
                {/* Header */}
                {activeData.title && (
                  <div style={{ textAlign: 'center', padding: '20px 28px 14px', borderBottom: '1px solid rgba(255,204,4,0.2)' }}>
                    <span style={{ color: '#FFCC04', fontSize: '0.9rem', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.22em', display: 'block' }}>
                      {activeData.title}
                    </span>
                  </div>
                )}

                {/* Image */}
                <div style={{ padding: activeData.padding || '0', lineHeight: 0, display: 'flex', justifyContent: 'center' }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={activeData.image}
                    alt={activeData.title ?? 'Tooltip görseli'}
                    style={{
                      width: activeData.padding ? 'auto' : '100%',
                      maxWidth: '100%',
                      height: 'auto',
                      maxHeight: activeData.maxHeight || 'none',
                      display: 'block',
                      objectFit: activeData.objectFit || 'cover',
                      borderRadius: (activeData.source || activeData.padding) ? '0' : '0 0 16px 16px',
                    }}
                  />
                </div>

                {/* Source */}
                <TooltipSource source={activeData.source} />
              </>
            ) : isPricingTooltip(activeData) ? (
              /* ── PRICING CHART TOOLTIP ── */
              <>
                {/* Header */}
                <div style={{ textAlign: 'center', padding: '24px 32px 18px', borderBottom: '1px solid rgba(255,204,4,0.2)' }}>
                  <span style={{ color: '#FFCC04', fontSize: '1rem', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.28em', display: 'block' }}>
                    {activeData.title || 'Fiyat Kar\u015f\u0131la\u015ft\u0131rmas\u0131'}
                  </span>
                </div>

                {/* Chart Area */}
                <div style={{ padding: '24px 32px 12px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {activeData.pricing.map((item, i) => {
                    const maxPrice = Math.max(...activeData.pricing.map(p => p.price));
                    const widthPercent = (item.price / maxPrice) * 100;
                    return (
                      <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                        {/* Label (Platform + Plan) */}
                        <div style={{ width: '130px', flexShrink: 0, textAlign: 'right', lineHeight: 1.1 }}>
                          <span style={{ display: 'block', color: item.isExxen ? '#FFCC04' : 'rgba(255,255,255,0.9)', fontSize: '0.85rem', fontWeight: item.isExxen ? 800 : 600 }}>
                            {item.platform}
                          </span>
                          <span style={{ display: 'block', color: 'rgba(255,255,255,0.4)', fontSize: '0.7rem', marginTop: '2px' }}>
                            {item.plan}
                          </span>
                        </div>

                        {/* Bar */}
                        <div style={{ flex: 1, height: '24px', background: 'rgba(255,255,255,0.05)', borderRadius: '4px', position: 'relative', overflow: 'hidden' }}>
                          <div
                            style={{
                              position: 'absolute',
                              left: 0,
                              top: 0,
                              height: '100%',
                              width: `${widthPercent}%`,
                              background: item.isExxen ? 'linear-gradient(90deg, #FF9900 0%, #FFCC04 100%)' : 'rgba(255,255,255,0.2)',
                              borderRadius: '4px',
                              transition: 'width 1s cubic-bezier(0.22, 1, 0.36, 1)'
                            }}
                          />
                        </div>

                        {/* Price Value */}
                        <div style={{ width: '60px', flexShrink: 0, color: item.isExxen ? '#FFCC04' : 'rgba(255,255,255,0.8)', fontSize: '0.9rem', fontWeight: 700, fontVariantNumeric: 'tabular-nums' }}>
                          {item.price.toFixed(2)} TL
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Source */}
                <TooltipSource source={activeData.source} />
              </>
            ) : isRatingTooltip(activeData) ? (
              /* ── RATINGS CHART TOOLTIP ── */
              <>
                {/* Header */}
                <div style={{ textAlign: 'center', padding: '20px 32px 12px', borderBottom: '1px solid rgba(255,204,4,0.2)' }}>
                  <span style={{ color: '#FFCC04', fontSize: '1rem', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.28em', display: 'block' }}>
                    {activeData.title || 'IMDB Puanlar\u0131'}
                  </span>
                </div>

                {/* Chart Area */}
                <div style={{ padding: '16px 32px', display: 'flex', flexDirection: 'column', gap: '8px', maxHeight: '420px', overflowY: 'auto' }}>
                  {activeData.ratings.map((item, i) => {
                    const widthPercent = (item.score / 10) * 100;

                    // Kalite g\u00f6stergesi renk kodu
                    let barColor = 'rgba(255,255,255,0.2)'; // Varsay\u0131lan orta (5-7 aras\u0131)
                    let textColor = 'rgba(255,255,255,0.7)';

                    if (item.score >= 7.0) {
                      barColor = 'linear-gradient(90deg, #FF9900 0%, #FFCC04 100%)';
                      textColor = '#FFCC04';
                    } else if (item.score < 5.0) {
                      barColor = 'linear-gradient(90deg, #991b1b 0%, #dc2626 100%)';
                      textColor = '#ef4444';
                    }

                    return (
                      <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                        {/* Label (Show Name) */}
                        <div style={{ width: '150px', flexShrink: 0, textAlign: 'right', lineHeight: 1.1 }}>
                          <span style={{ display: 'block', color: 'rgba(255,255,255,0.9)', fontSize: '0.8rem', fontWeight: 500, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                            {item.name}
                          </span>
                        </div>

                        {/* Bar */}
                        <div style={{ flex: 1, height: '14px', background: 'rgba(255,255,255,0.05)', borderRadius: '3px', position: 'relative', overflow: 'hidden' }}>
                          <div
                            style={{
                              position: 'absolute',
                              left: 0,
                              top: 0,
                              height: '100%',
                              width: `${widthPercent}%`,
                              background: barColor,
                              borderRadius: '3px',
                              transition: 'width 1s cubic-bezier(0.22, 1, 0.36, 1)'
                            }}
                          />
                        </div>

                        {/* Score Value */}
                        <div style={{ width: '35px', flexShrink: 0, color: textColor, fontSize: '0.85rem', fontWeight: 700, fontVariantNumeric: 'tabular-nums' }}>
                          {item.score.toFixed(1)}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Source */}
                <TooltipSource source={activeData.source} />
              </>
            ) : isTextTooltip(activeData) ? (
              /* ── TEXT TOOLTIP ── */
              <>
                {/* Header */}
                {activeData.title && (
                  <div style={{ textAlign: 'center', padding: '24px 32px 18px', borderBottom: '1px solid rgba(255,204,4,0.2)' }}>
                    <span style={{ color: '#FFCC04', fontSize: '1.05rem', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.22em', display: 'block' }}>
                      {activeData.title}
                    </span>
                  </div>
                )}

                {/* Text Area */}
                <div style={{ padding: '28px 36px 20px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  {activeData.text.map((paragraph, i) => (
                    <p key={i} style={{ color: 'rgba(255,255,255,0.9)', fontSize: '1rem', lineHeight: 1.7, margin: 0, fontWeight: 300, textAlign: 'justify' }}>
                      <Highlighter text={paragraph} highlights={activeData.highlights} />
                    </p>
                  ))}
                </div>

                {/* Source */}
                <TooltipSource source={activeData.source} />
              </>
            ) : isTrendTooltip(activeData) ? (
              /* ── TREND CHART TOOLTIP ── */
              <>
                {/* Header */}
                <div style={{ textAlign: 'center', padding: '24px 32px 18px', borderBottom: '1px solid rgba(255,204,4,0.2)' }}>
                  <span style={{ color: '#FFCC04', fontSize: '1.05rem', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.22em', display: 'block' }}>
                    {activeData.title || 'Trend Analizi'}
                  </span>
                </div>

                <div style={{ padding: '32px 32px 16px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <svg viewBox="0 0 500 220" style={{ width: '100%', height: 'auto', overflow: 'visible' }}>
                    {(() => {
                      const data = activeData.trend;
                      const w = 500, h = 180;
                      const xPad = 30, yPad = 15;
                      const maxVal = Math.max(...data.map(d => d.value)) * 1.15;
                      const getY = (val: number) => h - yPad - (val / maxVal) * (h - yPad * 2);
                      const getX = (i: number) => xPad + (i / (data.length - 1)) * (w - xPad * 2);

                      const points = data.map((d, i) => `${getX(i)},${getY(d.value)}`).join(' L ');
                      const pathData = `M ${points}`;
                      const areaPath = `M ${getX(0)},${h - yPad} L ${points} L ${getX(data.length - 1)},${h - yPad} Z`;

                      return (
                        <>
                          <defs>
                            <linearGradient id="trendGradient" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="0%" stopColor="rgba(255, 204, 4, 0.4)" />
                              <stop offset="100%" stopColor="rgba(255, 204, 4, 0.0)" />
                            </linearGradient>
                          </defs>

                          {/* Grid Lines */}
                          {[0, 0.25, 0.5, 0.75, 1].map(pct => {
                            const y = h - yPad - (pct * (h - yPad * 2));
                            const val = (maxVal * pct).toFixed(1);
                            return (
                              <g key={pct}>
                                <line x1={xPad} y1={y} x2={w - xPad} y2={y} stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
                                <text x={xPad - 8} y={y + 3} fill="rgba(255,255,255,0.3)" fontSize="10" textAnchor="end" fontWeight="500">{val}{activeData.valueSuffix}</text>
                              </g>
                            )
                          })}

                          {/* Area Fill */}
                          <path d={areaPath} fill="url(#trendGradient)" />

                          {/* Line */}
                          <path d={pathData} fill="none" stroke="#FFCC04" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />

                          {/* Points & Labels */}
                          {data.map((d, i) => (
                            <g key={i}>
                              <circle cx={getX(i)} cy={getY(d.value)} r="5" fill="#121212" stroke="#FFCC04" strokeWidth="2.5" />
                              <text x={getX(i)} y={h + 16} fill="rgba(255,255,255,0.7)" fontSize="12" textAnchor="middle" fontWeight="600">{d.label}</text>

                              <text x={getX(i)} y={getY(d.value) - 14} fill="#FFCC04" fontSize="13" textAnchor="middle" fontWeight="800">{d.value}{activeData.valueSuffix}</text>
                            </g>
                          ))}
                        </>
                      );
                    })()}
                  </svg>
                </div>

                {/* Source */}
                <TooltipSource source={activeData.source} />
              </>
            ) : (
              /* ── COUNTRIES TOOLTIP ── */
              <>
                {/* Header */}
                <div style={{ textAlign: 'center', padding: '28px 32px 18px', borderBottom: '1px solid rgba(255,204,4,0.2)' }}>
                  <span style={{ color: '#FFCC04', fontSize: '1rem', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.28em', display: 'block' }}>
                    Faaliyet G&ouml;sterilen &Uuml;lkeler
                  </span>
                </div>

                {/* Country Grid — 3 columns */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '16px 24px', padding: '24px 32px' }}>
                  {(activeData as CountryTooltipData).countries.map((country, ci) => (
                    <div key={ci} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <span style={{ width: '7px', height: '7px', borderRadius: '50%', backgroundColor: 'rgba(255,204,4,0.7)', flexShrink: 0 }} />
                      <span style={{ color: 'rgba(255,255,255,0.92)', fontSize: '1.1rem', fontWeight: 500, lineHeight: 1.3 }}>{country}</span>
                    </div>
                  ))}
                </div>

                {/* Summary */}
                <div style={{ borderTop: '1px solid rgba(255,204,4,0.15)', padding: '18px 32px', textAlign: 'center' }}>
                  <p style={{ color: '#FFCC04', fontSize: '1.1rem', fontWeight: 600, margin: 0, letterSpacing: '0.02em' }}>
                    Acunmedya <strong style={{ fontWeight: 900, fontSize: '1.15rem' }}>15 &Uuml;lkede</strong> faaliyet g&ouml;stermektedir.
                  </p>
                </div>

                {/* Source */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', padding: '0 32px 24px' }}>
                  <svg width="14" height="14" fill="none" stroke="rgba(255,255,255,0.25)" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                  <a
                    href={(activeData as CountryTooltipData).source}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: 'rgba(255,255,255,0.28)', fontSize: '0.8rem', fontWeight: 300, letterSpacing: '0.06em', textDecoration: 'none' }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = 'rgba(255,204,4,0.6)')}
                    onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(255,255,255,0.28)')}
                  >
                    {(activeData as CountryTooltipData).source}
                  </a>
                </div>
              </>
            )}
          </div>
        </div>
      )}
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
