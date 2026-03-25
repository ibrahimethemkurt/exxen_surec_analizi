"use client";

import React, { useState, useRef, useCallback } from 'react';
import Image from 'next/image';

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
      
      {/* Global Animated Mesh Gradient Blobs — fixed across all sections */}
      <div className="fixed inset-0 pointer-events-none z-0">
        {/* Blob 1 — Large center-ish, warm gold */}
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
        {/* Blob 2 — Smaller, upper-right drift */}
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
        {/* Blob 3 — Bottom-left accent */}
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
        {/* Blob 4 — Subtle deep amber, slow orbit */}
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
          
          {/* Logo - Breathing Scale + Hover Glow */}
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
            SÜREÇ ANALİZİ
          </h1>
          
          {/* Detailed Narrative Description with Highlights */}
          <p className="text-lg md:text-xl text-neutral-400 max-w-4xl text-center mt-8 leading-relaxed font-light shadow-none">
            Exxen, Türkiye’nin en büyük dijital platformlarından biri olarak, <span className="text-exxen-gold font-medium">kullanıcı deneyimini</span> ve <span className="text-exxen-gold font-medium">operasyonel verimliliğini</span> artırmak amacıyla kapsamlı bir süreç analizi gerçekleştirmektedir. Bu çalışma, <span className="text-exxen-gold font-medium">mevcut iş akışlarını</span> incelemeyi, <span className="text-exxen-gold font-medium">verimliliği artırmayı</span> ve <span className="text-exxen-gold font-medium">müşteri memnuniyetini</span> maksimize etmeyi hedeflemektedir.
          </p>
          
          {/* CTA Buttons */}
          <div className="flex flex-row items-center gap-6 mt-10">
            {/* Biz kimiz? — Filled Yellow */}
            <button
              onClick={() => scrollToSection('section-node-ps')}
              className="flex items-center gap-2.5 bg-[#FFCC04] text-[#231F20] font-bold text-base tracking-wide px-8 py-3.5 rounded-lg shadow-none hover:brightness-110 hover:scale-105 transition-all duration-300 cursor-pointer uppercase"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
              Biz Kimiz?
            </button>
            {/* Finale Geç — Yellow Outline */}
            <button
              onClick={scrollToEnd}
              className="flex items-center gap-2.5 bg-transparent text-[#FFCC04] font-bold text-base tracking-wide px-8 py-3.5 rounded-lg border-2 border-[#FFCC04] shadow-none hover:bg-[#FFCC04]/10 hover:scale-105 transition-all duration-300 cursor-pointer uppercase"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M19 14l-7 7m0 0l-7-7m7 7V3" /></svg>
              Finale Geç
            </button>
          </div>
          
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* SCREEN 2: THE NODE PS REVEAL */}
      {/* ------------------------------------------------------------------ */}
      <section id="section-node-ps" className="min-h-screen w-full snap-start flex flex-col items-center justify-center relative border-t-[0.5px] border-exxen-gold/20 pt-24 pb-12 px-8">
        
        {/* Deep Header Identity */}
        <h2 className="text-5xl md:text-7xl font-extrabold text-exxen-white tracking-wider mb-2 shadow-none">
          Node PS
        </h2>
        <h3 className="text-3xl font-semibold text-exxen-gold mt-4 mb-20 text-center tracking-tight shadow-none">
          EKİP ÜYELERİMİZ
        </h3>

        {/* 5-Column High-Impact Team Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 max-w-[1200px] mx-auto w-full pb-6">
          <TeamMemberCard name="Yusuf Apaydın" />
          <TeamMemberCard name="Emir Furkan Baykal" />
          <TeamMemberCard name="Halil Emre Oğuz" />
          <TeamMemberCard name="Hatice Gürel Veli" />
          <TeamMemberCard name="İbrahim Ethem Kurt" />
        </div>
        
        {/* University & Course Block */}
        <div className="mt-16 xl:mt-20 flex flex-col items-center justify-center bg-transparent px-4 py-4 relative shadow-none">
          <p className="text-exxen-white/90 font-bold tracking-[0.15em] text-xs md:text-[0.9rem] text-center uppercase shadow-none mb-1">
            Bandırma Onyedi Eylül Üniversitesi
          </p>
          <div className="w-12 h-[1.5px] bg-[#FFCC04] my-3 rounded-full"></div>
          <p className="text-[#FFCC04] font-semibold tracking-[0.1em] text-[0.65rem] md:text-xs text-center shadow-none uppercase">
            İş Süreçleri Analizi Dersi
          </p>
        </div>
        
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* SCREEN 2.5: COMPANY INTRODUCTION */}
      {/* ------------------------------------------------------------------ */}
      <section className="min-h-screen w-full snap-start flex flex-col items-center justify-center relative border-t-[0.5px] border-exxen-gold/20 pt-24 pb-32 px-8">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black text-[#FFCC04] tracking-widest shadow-none mb-4">
            ŞİRKET TANITIMI
          </h2>
          <p className="text-exxen-white/60 uppercase text-[0.85rem] md:text-[0.95rem] font-bold shadow-none tracking-[0.2em]">
            EXXEN HAKKINDA TEMEL BİLGİLER VE STRATEJİK DURUM ANALİZİ
          </p>
        </div>

        {/* The Power Grid (2 Columns) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 max-w-[1200px] mx-auto w-full z-10">
          
          {/* Left Column: Quick Facts & Metrics */}
          <div className="flex flex-col gap-6 w-full">
            
            {/* 3 Minimalist Info Cards */}
            <div className="bg-[#231F20] border-[0.5px] border-exxen-gold/30 rounded-[32px] p-8 flex flex-col justify-center shadow-none">
              <span className="text-exxen-white/50 text-xs lg:text-sm uppercase tracking-widest font-semibold mb-2 shadow-none">Sektör</span>
              <span className="text-exxen-white font-medium text-lg lg:text-xl leading-snug shadow-none">Dijital yayıncılık, medya teknolojileri ve OTT platformu.</span>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-6">
              <div className="flex-[1] bg-[#231F20] border-[0.5px] border-exxen-gold/30 rounded-[32px] p-8 flex flex-col justify-center shadow-none">
                <span className="text-exxen-white/50 text-xs lg:text-sm uppercase tracking-widest font-semibold mb-2 shadow-none">Kuruluş Yılı</span>
                <span className="text-exxen-white font-medium text-xl lg:text-2xl shadow-none">2021</span>
              </div>
              <div className="flex-[2] bg-[#231F20] border-[0.5px] border-exxen-gold/30 rounded-[32px] p-8 flex flex-col justify-center shadow-none">
                <span className="text-exxen-white/50 text-xs lg:text-sm uppercase tracking-widest font-semibold mb-2 shadow-none">Merkez</span>
                <span className="text-exxen-white font-medium text-lg lg:text-xl shadow-none">
                  İstanbul, Türkiye
                </span>
                <span className="text-[#FFCC04] font-medium text-sm lg:text-[0.95rem] shadow-none tracking-wide mt-1">
                  (Acunmedya Ekosistemi)
                </span>
              </div>
            </div>

            {/* 2 Strategic Indicator Highlight Boxes (subtle gold glow) */}
            <div className="flex flex-col sm:flex-row gap-6">
              <div className="flex-[1] bg-[#231F20] border-[0.5px] border-exxen-gold/30 rounded-[32px] p-8 flex flex-col shadow-[0_0_20px_rgba(255,204,4,0.15)] relative overflow-hidden">
                <div className="w-14 h-14 rounded-full bg-[#FFCC04]/10 flex items-center justify-center mb-4 border-[0.5px] border-[#FFCC04]/30 shrink-0">
                  <span className="text-[#FFCC04] font-black text-2xl">%1</span>
                </div>
                <span className="text-[#FFCC04] font-bold text-lg tracking-widest shadow-none uppercase mb-2">Pazar Payı</span>
                <span className="text-exxen-white font-light text-base leading-relaxed shadow-none">Platformun mevcut pazar payı seviyesi.</span>
              </div>
              
              <div className="flex-[1] bg-[#231F20] border-[0.5px] border-exxen-gold/30 rounded-[32px] p-8 flex flex-col shadow-[0_0_20px_rgba(255,204,4,0.15)] relative overflow-hidden">
                <div className="w-14 h-14 rounded-full bg-[#FFCC04]/10 flex items-center justify-center mb-4 border-[0.5px] border-[#FFCC04]/30 shrink-0">
                  <svg className="w-7 h-7 text-[#FFCC04]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
                </div>
                <span className="text-[#FFCC04] font-bold text-lg tracking-widest shadow-none uppercase mb-2">Zero-CAC</span>
                <span className="text-exxen-white font-light text-base leading-relaxed shadow-none">Acunmedya (TV8) ağı sayesinde sıfıra yakın müşteri edinme maliyeti.</span>
              </div>
            </div>

          </div>

          {/* Right Column: Cinematic Analysis Text */}
          <div className="bg-[#231F20] border-[0.5px] border-exxen-gold/30 rounded-[32px] p-10 lg:p-14 flex flex-col justify-center gap-10 shadow-none h-full relative overflow-hidden">
            
            <div className="absolute top-0 right-0 w-[40%] h-[40%] bg-[radial-gradient(circle_at_100%_0%,rgba(255,204,4,0.03),transparent_70%)] pointer-events-none rounded-bl-full"></div>
            
            <p className="text-exxen-white text-lg leading-relaxed shadow-none font-light z-10 m-0">
              Exxen, Acunmedya ekosisteminin konvansiyonel medya gücünü dijital dünyaya taşımak amacıyla kurulan yerli bir <span className="text-[#FFCC04] font-semibold">OTT platformudur</span>. Şirket, abonelik temelli video akış modeliyle; yerel talk-showlar, diziler ve &apos;Core&apos; içerik olarak konumlandırılan spor yayınlarını kullanıcılarına sunmaktadır.
            </p>
            
            <p className="text-exxen-white text-lg leading-relaxed shadow-none font-light z-10 m-0">
              Sektördeki küresel rakiplerine kıyasla <span className="font-semibold text-white">yerel pazar kodlarına ve sosyal medya reflekslerine anında yanıt verebilme (çeviklik)</span> kabiliyeti sayesinde fark yaratmaktadır. Ancak güncel analizler, platformun pazar payını koruyabilmesi için teknik altyapı yetersizliklerini gidermesi ve kullanıcı deneyimindeki (UX) etik dışı süreçleri şeffaflaştırması gerektiğini göstermektedir.
            </p>

          </div>

        </div>

      </section>

      {/* ------------------------------------------------------------------ */}
      {/* SCREEN 3: STRATEGIC VISION */}
      {/* ------------------------------------------------------------------ */}
      <section className="min-h-screen w-full snap-start flex flex-col items-center justify-center relative border-t-[0.5px] border-exxen-gold/20 pt-24 pb-32 px-8">
        
        <h2 className="text-4xl md:text-5xl font-extrabold text-[#FFCC04] tracking-widest mb-16 text-center shadow-none uppercase">
          STRATEJİK VİZYON
        </h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 max-w-[1200px] mx-auto w-full">
          <StrategicCard 
            type="mission"
            title="MİSYON"
            points={[
              "Türkiye merkezli içerikleri üretmek ve dijital platform üzerinden kullanıcıya sunmak.",
              "Eğlence, yarışma, dizi ve spor içeriklerini geniş kitlelere ulaştırmak.",
              "Kullanıcılara kolay erişilebilir ve farklı içerik deneyimi sağlamak."
            ]}
            summary="İçerik üretip dijitalde izleyiciye ulaştırmak."
          />
          <StrategicCard 
            type="vision"
            title="VİZYON"
            points={[
              "Türkiye’de ve globalde güçlü bir dijital yayın platformu olmak.",
              "Yerli içeriklerle rekabetçi bir alternatif yaratmak.",
              "Uluslararası pazarda büyüyen bir medya markası haline gelmek."
            ]}
            summary="Global ölçekte güçlü bir dijital platform olmak."
          />
        </div>
        
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* SCREEN 4: SWOT ANALYSIS */}
      {/* ------------------------------------------------------------------ */}
      <section className="min-h-screen w-full snap-start flex flex-col items-center justify-center relative border-t-[0.5px] border-exxen-gold/20 pt-24 pb-32 px-8">
        <h2 className="text-4xl md:text-5xl font-extrabold text-[#FFCC04] tracking-widest mb-16 text-center shadow-none uppercase">
          SWOT ANALİZİ
        </h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 max-w-[1400px] mx-auto w-full z-20" onMouseLeave={() => setHoveredCard(null)}>
          <SwotCard 
            title="STRENGHTS"
            hoverColorClass="border-emerald-500"
            isHovered={hoveredCard === 'STRENGHTS'}
            isOtherHovered={hoveredCard !== null && hoveredCard !== 'STRENGHTS'}
            onMouseEnter={() => setHoveredCard('STRENGHTS')}
            onMouseLeave={() => setHoveredCard(null)}
            items={[
              "Acunmedya ekosisteminin gücü",
              "Çevik Karar Mekanizması",
              "Yerellik RTÜK",
              "Hazır Pazar Payı Olan Kitlenin Platforma Çekilmesi"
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
              "Teknik Altyapı Yetersizliği",
              "Ödeme Sistemi Hataları",
              "Fiyatlandırma",
              "İçerik Kalitesinin Belli Bir Standarta Uymaması ve İçerik Yetersizliği"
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
              "Globalde dijital yayın platformlarına geçiş trendi",
              "Ortadoğu ve Balkanlardaki Türk içeriklerine olan ilgi",
              "Bulut Bilişimde Esnek Ölçeklendirme",
              "Türkiyede abonelikli dijital içerik platformunun pazar payındaki büyüklüğü",
              "Yapay zeka ile otonom süreçlerinin basitlendirilmesi"
            ]}
          />
          <SwotCard 
            title="THREADS"
            hoverColorClass="border-orange-500"
            isHovered={hoveredCard === 'THREADS'}
            isOtherHovered={hoveredCard !== null && hoveredCard !== 'THREADS'}
            onMouseEnter={() => setHoveredCard('THREADS')}
            onMouseLeave={() => setHoveredCard(null)}
            items={[
              "Güçlü Global Rakipler",
              "Korsan Yayıncılık",
              "Türkiyedeki ekonomik dalgalanmalar",
              "Kullanıcı sadakat eksikliği",
              "Çekirdek içerik tekelinin kaybedilmesi"
            ]}
          />
        </div>

      </section>

      {/* ------------------------------------------------------------------ */}
      {/* SCREEN 5: TOWS MATRIX (NO BLUR, IMAGE REPLICA) */}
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
        
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 lg:gap-8 max-w-[1550px] mx-auto w-full z-20">
          <TowsCard 
            title="SO"
            subtitle="Güçlü Yönler + Fırsatlar"
            themeColorClass="border-emerald-500"
            themeBgClass="bg-emerald-500"
            items={[
              { codes: "(S1 + O1)", lines: ["Acunmedya ekosisteminin gücü", "Globaldeki dijital yayın platformlarına ilgi"] },
              { codes: "(S4 + O3)", lines: ["Hazır Pazar Payı Olan Kitle", "Türkiye’deki Pazar Payı Büyüklüğü"] },
              { codes: "(S2 + O5)", lines: ["Çevik karar mekanizması", "Yapay Zeka"] }
            ]}
          />
          <TowsCard 
            title="ST"
            subtitle="Güçlü Yönler + Tehditler"
            themeColorClass="border-[#2563EB]"
            themeBgClass="bg-[#2563EB]"
            items={[
              { codes: "(S1 + T1)", lines: ["Acunmedya ekosisteminin gücü", "Güçlü global rakipler"] },
              { codes: "(S3 + S2 + T3)", lines: ["Yerellik, Çevik karar mekanizması", "Kullanıcı sadakati eksikliği"] },
              { codes: "(S2 + T5)", lines: ["Çevik Karar Mekanizması", "Çekirdek içerik kaybı"] }
            ]}
          />
          <TowsCard 
            title="WO"
            subtitle="Zayıf Yönler + Fırsatlar"
            themeColorClass="border-orange-500"
            themeBgClass="bg-orange-500"
            items={[
               { codes: "(W1 + O3)", lines: ["Teknik altyapı yetersizliği", "Bulut bilişimde esnek ölçeklendirme"] },
               { codes: "(W4 + O2)", lines: ["İçerik kalitesinin standart olmaması", "Balkanlar ve Ortadoğu'da Türk içeriklerine olan ilgi"] },
               { codes: "(W3 + O4)", lines: ["Fiyatlandırma problemleri", "Türkiye'deki büyük pazar payı"] },
               { codes: "(W3 + O2)", lines: ["Fiyatlandırma problemleri", "Balkanlar ve Ortadoğu'da Türk içeriklerine olan ilgi"] }
            ]}
          />
          <TowsCard 
            title="WT"
            subtitle="Zayıf Yönler + Tehditler"
            themeColorClass="border-[#DC2626]"
            themeBgClass="bg-[#DC2626]"
            items={[
              { codes: "(W4 + T5)", lines: ["İçerik kalitesinin standart olmaması", "Çekirdek içerik kaybı"] },
              { codes: "(W3 + T3)", lines: ["Fiyatlandırma problemleri", "Ekonomik dalgalanmalar"] },
              { codes: "(W1 + W3 + W4 + T1 + T2)", lines: ["Fiyatlandırma problemleri, İçerik kalitesinin standart olmaması, Teknik altyapı yetersizliği", "Korsan yayınlar, Güçlü global rakipler"] }
            ]}
          />
        </div>

      </section>

    </main>
  );
}

{/* ------------------------------------------------------------------ */}
{/* COMPONENT: REFINED TEAM CARD */}
{/* ------------------------------------------------------------------ */}
function TeamMemberCard({ name }: { name: string }) {
  return (
    <div className="group flex flex-col w-full h-[280px] lg:h-[330px] bg-exxen-black/40 backdrop-blur-md rounded-[24px] lg:rounded-[32px] border-[0.5px] border-exxen-gold/20 shadow-none transition-all duration-300 relative justify-between overflow-hidden hover:-translate-y-2">
      
      {/* Top/Main Section: Scaled Circular Photo */}
      <div className="flex flex-col items-center justify-center flex-1 w-full bg-transparent relative z-10 transition-transform duration-300 pt-6 pb-4">
        <div className="w-32 h-32 lg:w-40 lg:h-40 shrink-0 rounded-full border-2 border-exxen-gold/50 bg-neutral-800 flex items-center justify-center relative shadow-none overflow-hidden z-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(255,204,4,0.2),transparent_70%)] opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
        </div>
      </div>
      
      {/* Lower Section (Yellow Block): Compact Name Calibrations */}
      <div className="flex items-center justify-center w-full bg-[#FFCC04] h-[20%] min-h-[50px] shrink-0 relative overflow-hidden z-0 mt-auto border-t border-[#FFCC04]/10">
        <h4 className="text-sm lg:text-[0.95rem] whitespace-nowrap tracking-tight text-[#231F20] font-bold px-3 text-center transition-transform duration-300 group-hover:scale-105">
          {name}
        </h4>
      </div>
    </div>
  );
}

{/* ------------------------------------------------------------------ */}
{/* COMPONENT: STRATEGIC CARD */}
{/* ------------------------------------------------------------------ */}
function StrategicCard({ type, title, points, summary }: { type: 'mission' | 'vision', title: string, points: string[], summary: string }) {
  return (
    <div className="flex flex-col w-full bg-[#231F20] border-[0.5px] border-exxen-gold/30 rounded-[32px] backdrop-blur-md p-10 drop-shadow-[0_0_15px_rgba(255,204,4,0.15)] transition-transform duration-500 hover:-translate-y-2 relative overflow-hidden">
      
      {/* Icon Area */}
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

      {/* Title */}
      <h3 className="text-3xl font-extrabold text-[#FFCC04] tracking-widest mb-8 uppercase z-10">
        {title}
      </h3>

      {/* Points List */}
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

      {/* Summary Box */}
      <div className="mt-auto border-[0.5px] border-[#FFCC04]/60 bg-[#FFCC04]/5 rounded-xl p-4 text-center z-10 relative shadow-none">
        <p className="text-[#FFCC04] font-medium tracking-wide text-[0.95rem]">
          {summary}
        </p>
      </div>

    </div>
  );
}

{/* ------------------------------------------------------------------ */}
{/* COMPONENT: SWOT CARD */}
{/* ------------------------------------------------------------------ */}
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
      className={`flex flex-col w-full bg-[#231F20] border-[0.5px] rounded-[32px] backdrop-blur-md p-10 lg:p-14 shadow-none transition-all duration-300 ease-in-out relative overflow-hidden z-10 ${
        isHovered ? hoverColorClass + ' scale-[1.02] opacity-100 blur-none z-20' : 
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

{/* ------------------------------------------------------------------ */}
{/* COMPONENT: TOWS CARD (STATIC TABULAR STYLE) */}
{/* ------------------------------------------------------------------ */}
function TowsCard({ 
  title, 
  subtitle,
  items, 
  themeColorClass,
  themeBgClass,
}: { 
  title: string; 
  subtitle: string;
  items: { codes: string, lines: string[] }[]; 
  themeColorClass: string;
  themeBgClass: string;
}) {
  return (
    <div 
      className={`flex flex-col w-full h-full min-h-[460px] bg-[#231F20] border-[0.5px] ${themeColorClass} rounded-[24px] lg:rounded-[32px] p-7 lg:p-9 shadow-none relative overflow-hidden z-10 transition-transform duration-300 hover:scale-[1.03] hover:-translate-y-2 hover:z-30 cursor-default`}
    >
      <div className="flex flex-col items-center mb-8">
        <div className={`w-16 h-16 rounded-full ${themeBgClass} flex items-center justify-center text-white font-black text-2xl tracking-tight mb-5 shadow-none`}>
          {title}
        </div>
        <span className="text-exxen-white/90 text-[0.95rem] md:text-base font-bold tracking-wider uppercase text-center shadow-none mb-1">
          {subtitle}
        </span>
        <div className="w-full border-b-[0.5px] border-exxen-white/10 mt-6"></div>
      </div>

      <div className="flex flex-col gap-5 flex-1 w-full z-10">
        {items.map((item, index) => {
          return (
            <div key={index} className={`flex flex-col gap-3 p-6 bg-[#231F20] border-[0.5px] ${themeColorClass} rounded-2xl shadow-none hover:bg-[#2A2627] transition-colors duration-300`}>
              {item.codes && (
                <span className="text-[#FFCC04] drop-shadow-[0_0_8px_rgba(255,204,4,0.7)] text-[0.85rem] font-bold tracking-widest font-mono leading-none">
                  {item.codes}
                </span>
              )}
              <div className="flex flex-col gap-[6px]">
                {item.lines.map((line, idx) => (
                  <span key={idx} className="text-exxen-white/90 text-[1rem] leading-snug font-light shadow-none">
                    {line}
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
