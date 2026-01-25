'use client';

import React from 'react';
import Image from 'next/image';
import { ArrowRight, Check, MapPin, Phone, Instagram, Facebook, Calendar, Clock, ShieldCheck, PenTool } from 'lucide-react';

export default function PinkUpHome() {

  return (
    <div className="min-h-screen relative overflow-x-hidden selection:bg-pinkup-ink selection:text-white">

      {/* Promo Bar */}
      <div className="promo-bar">
        <div className="promo-desktop">
          <span>Concept demo • Conținut orientativ • Dezvoltat de sky.ro • <a href="mailto:dan.trifan@sky.ro">dan.trifan@sky.ro</a> • <a href="tel:+40720088880">+4 0720 088 880</a></span>
          <a className="btn btn-promo" href="https://wa.me/40720088880">WhatsApp</a>
        </div>
        <div className="promo-mobile">
          <div className="promo-left">Concept demo</div>
          <div className="promo-center">Dezvoltat de sky.ro</div>
          <div className="promo-right"><a href="tel:+40720088880">+4 0720 088 880</a></div>
        </div>
      </div>

      {/* Background Technical Grid (Subtle) */}
      <div className="fixed inset-0 bg-grid-pattern bg-[size:40px_40px] pointer-events-none z-0 opacity-30"></div>

      {/* --- NAVIGATION --- */}
      <nav className="fixed w-full z-50 bg-pinkup-base/90 backdrop-blur-md border-b border-pinkup-line" style={{top: 'calc(var(--promo-height) + env(safe-area-inset-top))'}}>
        <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">
          <div className="text-2xl font-heading font-light tracking-widest uppercase">
            Pink Up <span className="font-medium text-pinkup-ink">Studio</span>
          </div>

          <div className="hidden md:flex gap-8 text-xs font-bold tracking-[0.2em] uppercase text-gray-500">
            <a href="#concept" className="hover:text-pinkup-ink transition">Concept</a>
            <a href="#servicii" className="hover:text-pinkup-ink transition">Servicii</a>
            <a href="#galerie" className="hover:text-pinkup-ink transition">Galerie</a>
            <a href="#contact" className="hover:text-pinkup-ink transition">Contact</a>
          </div>

          <a href="#contact" className="px-6 py-2 border border-pinkup-charcoal text-xs font-bold uppercase tracking-widest hover:bg-pinkup-charcoal hover:text-white transition duration-300">
            Programează-te
          </a>
        </div>
      </nav>

      {/* --- 1. HERO SECTION (Clinical/Precise) --- */}
      <header className="relative pt-32 pb-20 px-6 max-w-7xl mx-auto z-10">
        <div className="grid md:grid-cols-12 gap-12 items-center">

          {/* Left: Manifesto */}
          <div className="md:col-span-5 space-y-8">
            <div className="inline-block border-b border-pinkup-ink pb-1">
               <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-pinkup-ink">București • Micropigmentare</span>
            </div>

            <h1 className="font-heading text-5xl md:text-6xl font-light leading-[1.1] text-pinkup-charcoal">
              Arta trăsăturilor <br/>
              <span className="italic font-normal text-pinkup-ink">perfecte.</span>
            </h1>

            <p className="text-gray-600 font-light text-lg leading-relaxed border-l-2 border-pinkup-line pl-6">
              Sprâncene definite, buze conturate și privire evidențiată, zi de zi. Precizie, simetrie și vindecare 100% naturală.
            </p>

            {/* --- MOBILE IMAGE STACK (Visible only on mobile) --- */}
            <div className="md:hidden relative h-[280px] w-full my-8">
               {/* Image 1: Before (Back) */}
               <div className="absolute top-0 left-0 w-48 shadow-lg bg-white p-1.5 z-10">
                  <div className="relative h-28 w-full overflow-hidden">
                     <Image src="/images/image7.jpg" alt="Inainte" fill className="object-cover" />
                  </div>
                  <div className="text-[8px] uppercase tracking-widest font-bold text-gray-400 mt-1">01. Înainte</div>
               </div>

               {/* Image 2: Fresh (Middle) */}
               <div className="absolute top-16 right-4 w-48 shadow-lg bg-white p-1.5 z-20">
                  <div className="relative h-28 w-full overflow-hidden">
                     <Image src="/images/image8.jpg" alt="Fresh" fill className="object-cover" />
                  </div>
                  <div className="flex justify-between mt-1">
                     <span className="text-[8px] uppercase tracking-widest font-bold text-pinkup-ink">02. Fresh</span>
                  </div>
               </div>

               {/* Image 3: Healed (Front) */}
               <div className="absolute top-36 left-8 w-48 shadow-lg bg-white p-1.5 z-30 border border-pinkup-ink/30">
                  <div className="relative h-28 w-full overflow-hidden">
                     <Image src="/images/image9.jpg" alt="Vindecat" fill className="object-cover" />
                  </div>
                  <div className="flex justify-between mt-1">
                     <span className="text-[8px] uppercase tracking-widest font-bold text-gray-600">03. Vindecat</span>
                  </div>
               </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <a href="#contact" className="bg-pinkup-ink text-white px-8 py-4 text-xs font-bold uppercase tracking-widest hover:bg-pinkup-inkDark transition shadow-lg shadow-pinkup-ink/20 text-center">
                Programează-te
              </a>
              <a href="#galerie" className="flex items-center justify-center gap-2 px-8 py-4 border border-pinkup-line text-xs font-bold uppercase tracking-widest hover:border-pinkup-charcoal transition text-pinkup-charcoal">
                Vezi transformările <ArrowRight size={14} />
              </a>
            </div>
          </div>

          {/* Right: The "3 Stages" Stacked Visual */}
          <div className="md:col-span-7 relative h-[600px] hidden md:block">
             {/* Background Element */}
             <div className="absolute right-0 top-0 w-[80%] h-full -z-10">
               <Image src="/images/image13.jpg" alt="Background" fill className="object-cover" />
             </div>

             {/* Image 1: Before (Top Left) */}
             <div className="absolute top-10 left-0 w-64 shadow-xl bg-white p-2 z-30">
               <div className="relative h-40 w-full overflow-hidden grayscale hover:grayscale-0 transition duration-500">
                 <Image src="/images/image1.jpg" alt="Inainte" fill className="object-cover" />
               </div>
               <div className="flex justify-between items-center mt-2 px-1">
                 <span className="text-[9px] uppercase tracking-widest font-bold text-gray-400">01. Înainte</span>
               </div>
             </div>

             {/* Image 2: Fresh (Middle) */}
             <div className="absolute top-40 left-32 w-64 shadow-xl bg-white p-2 z-20">
               <div className="relative h-40 w-full overflow-hidden">
                 <Image src="/images/image2.jpg" alt="Imediat dupa" fill className="object-cover" />
               </div>
               <div className="flex justify-between items-center mt-2 px-1">
                 <span className="text-[9px] uppercase tracking-widest font-bold text-pinkup-ink">02. Fresh</span>
                 <span className="font-accent text-lg text-pinkup-ink">Imediat după</span>
               </div>
             </div>

             {/* Image 3: Healed (Bottom Right) */}
             <div className="absolute top-72 left-64 w-64 shadow-xl bg-white p-2 z-10 border border-pinkup-ink/30">
               <div className="relative h-40 w-full overflow-hidden">
                 <Image src="/images/image3.jpg" alt="Vindecat" fill className="object-cover" />
               </div>
               <div className="flex justify-between items-center mt-2 px-1">
                 <span className="text-[9px] uppercase tracking-widest font-bold text-gray-600">03. Vindecat</span>
                 <span className="font-accent text-lg text-gray-600">Rezultat final</span>
               </div>
             </div>
          </div>
        </div>
      </header>

      {/* --- 2. WHY PINK UP (Technical Icons) --- */}
      <section id="concept" className="py-24 bg-white border-y border-pinkup-line relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-12">
            <div className="space-y-4">
              <div className="w-10 h-10 border border-pinkup-charcoal flex items-center justify-center text-pinkup-ink">
                <PenTool size={20} strokeWidth={1} />
              </div>
              <h3 className="font-heading text-xl">Tehnici Moderne</h3>
              <p className="text-sm text-gray-500 font-light leading-relaxed">
                Powder brows, fir cu fir și lami brow. Folosim tehnici non-invazive care păstrează integritatea pielii.
              </p>
            </div>
            <div className="space-y-4">
              <div className="w-10 h-10 border border-pinkup-charcoal flex items-center justify-center text-pinkup-ink">
                <ShieldCheck size={20} strokeWidth={1} />
              </div>
              <h3 className="font-heading text-xl">Aspect Natural</h3>
              <p className="text-sm text-gray-500 font-light leading-relaxed">
                Fără efect de "tatuaj bloc". Pigmenți premium care se vindecă în nuanțe reci și neutre, nu roșiatice.
              </p>
            </div>
            <div className="space-y-4">
              <div className="w-10 h-10 border border-pinkup-charcoal flex items-center justify-center text-pinkup-ink">
                <MapPin size={20} strokeWidth={1} />
              </div>
              <h3 className="font-heading text-xl">Locație Centrală</h3>
              <p className="text-sm text-gray-500 font-light leading-relaxed">
                Studio accesibil în zona Piața Romană / Universitate. Ambient relaxat și steril.
              </p>
            </div>
            <div className="space-y-4">
              <div className="w-10 h-10 border border-pinkup-charcoal flex items-center justify-center text-pinkup-ink">
                <Phone size={20} strokeWidth={1} />
              </div>
              <h3 className="font-heading text-xl">Consultanță</h3>
              <p className="text-sm text-gray-500 font-light leading-relaxed">
                Discutăm forma și culoarea înainte de procedură. Tu validezi schița finală.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* --- 3. SERVICES (Asymmetric "Technical Sheet" Layout) --- */}
      <section id="servicii" className="py-24 max-w-7xl mx-auto px-6 space-y-24">

        {/* Service 1: Brows */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <div className="absolute -top-4 -left-4 w-full h-full border border-pinkup-ink/30 -z-10"></div>
            <div className="relative w-full h-[500px]">
               <Image src="/images/image4.jpg" alt="Sprancene" fill className="object-cover" />
            </div>
            <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur p-4 border border-pinkup-line max-w-[200px]">
               <h4 className="text-[10px] font-bold uppercase tracking-widest mb-2 border-b border-gray-200 pb-2">Fișă Tehnică</h4>
               <ul className="text-xs space-y-1 text-gray-600 font-mono">
                 <li>Durată: 2h 30min</li>
                 <li>Vindecare: 7-10 zile</li>
                 <li>Retuș: 1 lună</li>
               </ul>
            </div>
          </div>
          <div className="md:pl-12">
            <span className="text-pinkup-ink font-accent text-3xl">Architectura feței</span>
            <h2 className="font-heading text-4xl mt-2 mb-6 text-pinkup-charcoal">Sprâncene (Powder & Fir cu Fir)</h2>
            <p className="text-gray-600 font-light mb-8 leading-relaxed">
              Sprâncenele dau caracter chipului. Fie că îți dorești un efect pudrat (Powder) pentru un look de machiaj zilnic, sau definire fir cu fir pentru realism, adaptăm tehnica la tipul tău de piele. Include și laminare (Lami Brow).
            </p>
            <ul className="space-y-3">
              {['Corecție asimetrii', 'Umplere goluri', 'Efect de lifting vizual'].map(item => (
                <li key={item} className="flex items-center gap-3 text-sm font-bold text-gray-500 uppercase tracking-wider">
                  <span className="w-1.5 h-1.5 bg-pinkup-ink rounded-full"></span> {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Service 2: Lips (Reversed) */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="md:order-2 relative">
            <div className="absolute -bottom-4 -right-4 w-full h-full border border-pinkup-ink/30 -z-10"></div>
            <div className="relative w-full h-[500px]">
              <Image src="/images/image5.jpg" alt="Buze" fill className="object-cover" />
            </div>
            <div className="absolute top-4 left-4 bg-white/90 backdrop-blur p-4 border border-pinkup-line max-w-[200px]">
               <h4 className="text-[10px] font-bold uppercase tracking-widest mb-2 border-b border-gray-200 pb-2">Fișă Tehnică</h4>
               <ul className="text-xs space-y-1 text-gray-600 font-mono">
                 <li>Durată: 2h</li>
                 <li>Anestezie: Cremă</li>
                 <li>Rezultat: 1-2 ani</li>
               </ul>
            </div>
          </div>
          <div className="md:order-1 md:pr-12 text-right md:text-left">
            <span className="text-pinkup-ink font-accent text-3xl">Volum & Culoare</span>
            <h2 className="font-heading text-4xl mt-2 mb-6 text-pinkup-charcoal">Micropigmentare Buze</h2>
            <p className="text-gray-600 font-light mb-8 leading-relaxed">
              Aquarelle Lips sau efect de ruj. Redăm conturul pierdut, corectăm micile imperfecțiuni și oferim o nuanță sănătoasă buzelor palide. Disponibil și Hyaluron Pen pentru volum subtil fără ace.
            </p>
            <ul className="space-y-3 flex flex-col items-end md:items-start">
              {['Contur definit', 'Neutralizare nuanțe reci', 'Efect de volum optic'].map(item => (
                <li key={item} className="flex items-center gap-3 text-sm font-bold text-gray-500 uppercase tracking-wider flex-row-reverse md:flex-row">
                  <span className="w-1.5 h-1.5 bg-pinkup-ink rounded-full"></span> {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Service 3: Eyes & Extra */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <div className="absolute -top-4 -left-4 w-full h-full border border-pinkup-ink/30 -z-10"></div>
            <div className="relative w-full h-[500px]">
              <Image src="/images/image6.jpg" alt="Eyeliner" fill className="object-cover" />
            </div>
          </div>
          <div className="md:pl-12">
            <span className="text-pinkup-ink font-accent text-3xl">Intensitate</span>
            <h2 className="font-heading text-4xl mt-2 mb-6 text-pinkup-charcoal">Eyeliner & Laser</h2>
            <p className="text-gray-600 font-light mb-8 leading-relaxed">
              Eyeliner discret între gene pentru profunzime sau codiță clasică. De asemenea, oferim servicii de **îndepărtare tatuaje** vechi cu Laser sau soluții chimice, pentru un "canvas" curat.
            </p>
            <a href="#contact" className="text-pinkup-ink border-b border-pinkup-ink pb-1 uppercase text-xs font-bold tracking-widest hover:text-pinkup-charcoal hover:border-pinkup-charcoal transition">
              Vezi lista de prețuri
            </a>
          </div>
        </div>

      </section>

      {/* --- 4. GALLERY 3 STAGES (Side-by-Side Layout) --- */}
      <section id="galerie" className="py-12 md:py-24 bg-pinkup-base relative">
        <div className="max-w-7xl mx-auto px-6 mb-8 md:mb-16 text-center">
           <h2 className="font-heading text-3xl md:text-4xl text-pinkup-charcoal">Evoluția rezultatului</h2>
           <p className="font-accent text-xl md:text-2xl text-pinkup-ink mt-2">Procesul de vindecare explicat vizual</p>
        </div>

        {/* Container: Changed to Grid with 2 Columns on Desktop */}
        <div className="max-w-7xl mx-auto px-6 md:pb-12">
           <div className="grid grid-cols-1 gap-12 lg:gap-24 items-start">

              {/* Case 1: BROWS (Left Side) */}
              <div className="w-full">
                 <div className="flex justify-between mb-6 border-b border-pinkup-line pb-2">
                    <span className="text-sm font-bold uppercase tracking-widest text-gray-500">Caz 01: Powder Brows</span>
                    <span className="text-xs font-mono text-gray-400 bg-white px-2 py-1 border border-pinkup-line">Ten gras / Fire rare</span>
                 </div>

                 {/* Images Grid */}
                 <div className="grid grid-cols-3 gap-2 md:gap-4">
                    <div className="relative h-[180px] md:h-[250px]">
                       <Image src="/images/image7.jpg" alt="Before" fill className="object-cover" />
                       <span className="absolute bottom-2 left-2 bg-white px-2 py-1 text-[9px] uppercase font-bold tracking-wider shadow-sm">Înainte</span>
                    </div>
                    <div className="relative h-[180px] md:h-[250px]">
                       <Image src="/images/image8.jpg" alt="After" fill className="object-cover" />
                       <span className="absolute bottom-2 left-2 bg-pinkup-ink text-white px-2 py-1 text-[9px] uppercase font-bold tracking-wider shadow-sm">Imediat</span>
                    </div>
                    <div className="relative h-[180px] md:h-[250px]">
                       <Image src="/images/image9.jpg" alt="Healed" fill className="object-cover" />
                       <span className="absolute bottom-2 left-2 bg-pinkup-charcoal text-white px-2 py-1 text-[9px] uppercase font-bold tracking-wider shadow-sm">Vindecat</span>
                       <div className="absolute -top-3 -right-3 font-accent text-xl text-pinkup-ink bg-white rounded-full w-8 h-8 flex items-center justify-center shadow-md border border-pinkup-line">Ok</div>
                    </div>
                 </div>

                 <p className="mt-6 text-sm text-gray-500 font-light italic border-l-2 border-pinkup-ink pl-4">
                    "Obiectiv: Umplere naturală și definire formă, fără efect de contur dur."
                 </p>
              </div>

              {/* Case 2: LIPS (Right Side) */}
              <div className="w-full">
                 <div className="flex justify-between mb-6 border-b border-pinkup-line pb-2">
                    <span className="text-sm font-bold uppercase tracking-widest text-gray-500">Caz 02: Aquarelle Lips</span>
                    <span className="text-xs font-mono text-gray-400 bg-white px-2 py-1 border border-pinkup-line">Asimetrie ușoară</span>
                 </div>

                 {/* Images Grid */}
                 <div className="grid grid-cols-3 gap-2 md:gap-4">
                    <div className="relative h-[180px] md:h-[250px]">
                       <Image src="/images/image10.jpg" alt="Before" fill className="object-cover" />
                       <span className="absolute bottom-2 left-2 bg-white px-2 py-1 text-[9px] uppercase font-bold tracking-wider shadow-sm">Înainte</span>
                    </div>
                    <div className="relative h-[180px] md:h-[250px]">
                       <Image src="/images/image11.jpg" alt="After" fill className="object-cover" />
                       <span className="absolute bottom-2 left-2 bg-pinkup-ink text-white px-2 py-1 text-[9px] uppercase font-bold tracking-wider shadow-sm">Imediat</span>
                    </div>
                    <div className="relative h-[180px] md:h-[250px]">
                       <Image src="/images/image12.jpg" alt="Healed" fill className="object-cover" />
                       <span className="absolute bottom-2 left-2 bg-pinkup-charcoal text-white px-2 py-1 text-[9px] uppercase font-bold tracking-wider shadow-sm">Vindecat</span>
                       <div className="absolute -top-3 -right-3 font-accent text-xl text-pinkup-ink bg-white rounded-full w-8 h-8 flex items-center justify-center shadow-md border border-pinkup-line">Ok</div>
                    </div>
                 </div>

                 <p className="mt-3 md:mt-6 text-sm text-gray-500 font-light italic border-l-2 border-pinkup-ink pl-4">
                    "Obiectiv: Nuanță 'Dusty Rose' și corecție contur."
                 </p>
              </div>

           </div>
        </div>
      </section>

      {/* --- 5. Q&A and BOOKING INFO --- */}
      <section className="py-12 md:py-24 px-6 max-w-7xl mx-auto">
         <div className="grid md:grid-cols-2 gap-12 md:gap-16">

            {/* FAQ */}
            <div>
               <h2 className="font-heading text-3xl mb-8">Întrebări Frecvente</h2>
               <div className="space-y-6">
                  <div className="border-b border-pinkup-line pb-4">
                     <h4 className="font-bold text-sm uppercase tracking-wider mb-2">Cât durează rezultatul?</h4>
                     <p className="text-gray-600 font-light text-sm">Între 1 și 2 ani, în funcție de tipul de ten și stilul de viață. Tenul gras elimină pigmentul mai repede.</p>
                  </div>
                  <div className="border-b border-pinkup-line pb-4">
                     <h4 className="font-bold text-sm uppercase tracking-wider mb-2">Este dureros?</h4>
                     <p className="text-gray-600 font-light text-sm">Folosim anestezic extern (cremă) foarte eficient. Majoritatea clientelor simt doar o ușoară vibrație.</p>
                  </div>
                  <div className="border-b border-pinkup-line pb-4">
                     <h4 className="font-bold text-sm uppercase tracking-wider mb-2">Cum arăt imediat după?</h4>
                     <p className="text-gray-600 font-light text-sm">Zona va fi ușor roșie și culoarea mai intensă cu 30-40%. După vindecare (7 zile), culoarea se 'așează' și devine naturală.</p>
                  </div>
               </div>
            </div>

            {/* "Before You Book" Card */}
            <div className="bg-pinkup-ink p-6 md:p-8 border border-pinkup-line relative mt-8 md:mt-0">
               <div className="absolute top-0 right-0 w-16 h-16 border-t-2 border-r-2 border-white"></div>
               <h3 className="font-heading text-2xl mb-6 text-white">Înainte de programare</h3>
               <ul className="space-y-4 text-sm font-light text-white">
                  <li className="flex items-start gap-3">
                     <Check size={16} className="text-white mt-1 shrink-0" />
                     Nu consuma cafea/alcool cu 24h înainte.
                  </li>
                  <li className="flex items-start gap-3">
                     <Check size={16} className="text-white mt-1 shrink-0" />
                     Nu te expune la soare/solar cu 7 zile înainte.
                  </li>
                  <li className="flex items-start gap-3">
                     <Check size={16} className="text-white mt-1 shrink-0" />
                     Dacă ai avut herpes recent (pt. buze), urmează tratament antiviral preventiv.
                  </li>
                  <li className="flex items-start gap-3">
                     <Check size={16} className="text-white mt-1 shrink-0" />
                     Informează-ne dacă ești însărcinată sau alăptezi (contraindicație temporară).
                  </li>
               </ul>
            </div>
         </div>
      </section>

      {/* --- 6. TESTIMONIALS --- */}
      <section className="py-20 bg-white text-center border-y border-pinkup-line">
         <div className="max-w-4xl mx-auto px-6">
            <span className="text-pinkup-ink text-4xl font-serif">"</span>
            <p className="text-xl md:text-2xl font-light text-pinkup-charcoal italic mb-6 leading-relaxed">
               Mi-a fost foarte frică să nu iasă prea închis sau 'desenat', dar rezultatul este incredibil de fin. Mă trezesc dimineața și sunt gata de plecare. Mulțumesc pentru răbdare!
            </p>
            <div className="text-xs font-bold uppercase tracking-widest text-gray-400">— Clientă</div>

            <div className="mt-12 flex justify-center gap-8">
               <a href="https://instagram.com/pink_up_studio" target="_blank" className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest hover:text-pinkup-ink transition">
                  <Instagram size={16} /> Instagram
               </a>
               <a href="https://facebook.com/pinkupstudio" target="_blank" className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest hover:text-pinkup-ink transition">
                  <Facebook size={16} /> Facebook
               </a>
            </div>
         </div>
      </section>

      {/* --- 7. BOOKING & FOOTER --- */}
      <footer id="contact" className="bg-pinkup-charcoal text-pinkup-base pt-24 pb-12 px-6">
         <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-20 mb-20">

            {/* Contact Details */}
            <div className="space-y-8">
               <h2 className="font-heading text-4xl text-white">Programări</h2>
               <p className="text-gray-400 font-light max-w-sm">
                  Completează formularul sau sună-ne direct. Programările se confirmă telefonic.
               </p>

               <div className="space-y-4 pt-4">
                  <div className="flex items-center gap-4">
                     <Phone className="text-pinkup-ink" size={20} />
                     <span className="text-xl tracking-wide">0753 022 090</span>
                  </div>
                  <div className="flex items-center gap-4">
                     <MapPin className="text-pinkup-ink" size={20} />
                     <span className="text-sm text-gray-400">Piața Romană / Piața Unirii<br/>București, Sector 1/3</span>
                  </div>
                  <div className="flex items-center gap-4">
                     <Clock className="text-pinkup-ink" size={20} />
                     <span className="text-sm text-gray-400">Luni - Vineri: 10:00 - 19:00</span>
                  </div>
               </div>
            </div>

            {/* Simple Form */}
            <div>
               <form className="space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                     <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-widest text-gray-500">Nume</label>
                        <input type="text" className="w-full bg-transparent border-b border-gray-600 py-2 focus:border-pinkup-ink outline-none transition text-white" />
                     </div>
                     <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-widest text-gray-500">Telefon</label>
                        <input type="tel" className="w-full bg-transparent border-b border-gray-600 py-2 focus:border-pinkup-ink outline-none transition text-white" />
                     </div>
                  </div>
                  <div className="space-y-2">
                     <label className="text-[10px] uppercase tracking-widest text-gray-500">Serviciu Dorit</label>
                     <select className="w-full bg-transparent border-b border-gray-600 py-2 focus:border-pinkup-ink outline-none transition text-white">
                        <option className="bg-pinkup-charcoal">Sprâncene (Powder/Fir cu Fir)</option>
                        <option className="bg-pinkup-charcoal">Buze (Micropigmentare/Hyaluron)</option>
                        <option className="bg-pinkup-charcoal">Eyeliner</option>
                        <option className="bg-pinkup-charcoal">Îndepărtare Tatuaj</option>
                     </select>
                  </div>
                  <button className="w-full bg-white text-pinkup-charcoal py-4 text-xs font-bold uppercase tracking-widest hover:bg-pinkup-ink hover:text-white transition duration-300 mt-4" suppressHydrationWarning={true}>
                     Trimite Solicitarea
                  </button>
               </form>
            </div>
         </div>

         {/* Bottom Footer */}
         <div className="border-t border-gray-800 pt-10 flex flex-col md:flex-row justify-center items-center text-center text-xs uppercase tracking-widest text-white">
            <p>© 2026 Pink Up Studio.</p>
            <p className="flex items-center gap-2"><a href="https://sky.ro" className="flex items-center gap-2 hover:text-pinkup-ink transition">CRAFTED IN THE CLOUDS BY <Image src="/images/skyro.png" alt="Skyro" width={40} height={40} /></a></p>
         </div>
      </footer>

      {/* --- WHATSAPP FLOATING BUTTON (SVG Version - No Font Needed) --- */}
      <a
        href="https://wa.me/40720088880"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 bg-[#25D366] text-white rounded-full shadow-2xl hover:bg-[#20bd5a] hover:scale-110 transition-all duration-300"
      >
        {/* Official WhatsApp SVG Icon */}
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a11.825 11.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
        </svg>
      </a>

    </div>
  );
}