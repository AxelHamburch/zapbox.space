import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Zap, X, ZoomIn, Code2, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Tooltip from '@/components/Tooltip';

const Hero = ({ language }) => {
  const startImageUrl = "/images/cb42c9cf772e0140f9707aea92c1c597.webp";
  const rawProductImages = [
    startImageUrl,
    "/images/0d41461d634c47542387ec4d838493c2.webp",
    "/images/13586d51d1ead806114a9e0e77de8a60.webp",
    "/images/27fd33ec363114cab696b72df2f16997.webp",
    "/images/292485f73cb844b9b984d2f9e45cf3bd.webp",
    "/images/35fe3223d877a5f945d13a4f54d09582.webp",
    "/images/364c8c208618cd25197f7f87ef5fddda.webp",
    "/images/9fbfcf83233a6de12ffa1bef08b0b8e2.webp",
    "/images/a9cef5498c0fb202abbd8d18dbb4cea1.webp",
    "/images/c05a95b14c509ad12284916b2c1ce7df.webp",
    "/images/d33a8b94dd74ccc3a760282f3afa2518.webp",
    "/images/b770f322934cea8f7f2d968ad4d839c3.webp",
    "/images/aaf54360ba4978fbd6b56fe02b0281c5.webp",
  ];
  // Sort all images (including the start image) by full filename, ascending,
  // case-sensitive — so no image ever appears out of order.
  const productImages = [...rawProductImages].sort((a, b) => {
    const nameA = a.split('/').pop();
    const nameB = b.split('/').pop();
    if (nameA < nameB) return -1;
    if (nameA > nameB) return 1;
    return 0;
  });

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    if (isModalOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isModalOpen]);

  useEffect(() => {
    if (isModalOpen) return undefined;
    const intervalId = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % productImages.length);
    }, 5000);
    return () => clearInterval(intervalId);
  }, [isModalOpen, productImages.length]);

  const translations = {
    de: {
      title: 'ZapBox',
      topBadge: 'Bewegt die Welt',
      subtitle: 'Der kompromisslos einfache Weg',
      description: 'Keine Banken. Keine Apps. Keine Zwischenhändler. Nur Bitcoin⚡Lightning und deine Idee.',
      cta: 'Mehr erfahren',
      specs: 'Technische Spezifikationen',
      tooltips: {
        lightning: 'Ein "Second-Layer"-Zahlungsprotokoll, das auf der Bitcoin-Blockchain aufbaut. Es dient dazu, Bitcoin (BTC) schneller, günstiger und skalierbarer zu machen.',
        opensource: 'Der Quellcode, der Schaltplan, die Gehäusezeichnungen und die 3D-Druckdateien sind öffentlich auf GitHub. Jeder darf es nutzen, verändert oder weiterverbreitet.',
        sovereign: 'Frei von Intermediäre, Zwischenhändler oder Erlaubnisanforderungen. Seine nicht nur deine eigenen Bank, sei deine eigener Technologie-Hub.'
      }
    },
    en: {
      title: 'ZapBox',
      topBadge: 'Moves the world',
      subtitle: 'The uncompromisingly simple way',
      description: 'No banks. No apps. No middlemen. Just Bitcoin⚡Lightning and your idea.',
      cta: 'Learn More',
      specs: 'Technical Specifications',
      tooltips: {
        lightning: 'A "Second-Layer" payment protocol built on the Bitcoin blockchain. It serves to make Bitcoin (BTC) faster, cheaper, and more scalable.',
        opensource: 'The source code, schematics, case drawings, and 3D print files are public on GitHub. Anyone can use, modify, or redistribute it.',
        sovereign: 'Free from intermediaries, middlemen, or permission requirements. Be not just your own bank, be your own technology hub.'
      }
    }
  };

  const t = translations[language];
  const productImageUrl = productImages[currentImageIndex];

  return (
    <section className="relative py-20 overflow-visible">
      <div className="absolute inset-0 bg-gradient-to-br from-[#F7931A]/10 via-transparent to-transparent pointer-events-none"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-block mb-4 px-4 py-2 bg-[#F7931A]/10 border border-[#F7931A]/20 rounded-full">
              <span className="text-[#F7931A] text-sm font-semibold">{t.topBadge}</span>
            </div>
            
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-4 leading-tight">
              {t.title}
            </h1>
            
            <p className="text-xl text-[#F7931A] mb-6 font-semibold">
              {t.subtitle}
            </p>
            
            <p className="text-lg text-slate-300 mb-8 leading-relaxed">
              {t.description}
            </p>

            <div className="flex flex-wrap gap-4">
              <a 
                href="https://ereignishorizont.xyz/zapbox/" 
                target="_blank" 
                rel="noopener noreferrer"
              >
                <Button className="bg-[#F7931A] hover:bg-orange-600 text-white px-8 py-6 text-lg shadow-lg shadow-orange-500/20 transition-all duration-300 hover:shadow-orange-500/40">
                  {t.cta}
                </Button>
              </a>
              <a 
                href="https://github.com/AxelHamburch/ZapBox" 
                target="_blank" 
                rel="noopener noreferrer"
              >
                <Button variant="outline" className="border-slate-700 text-white hover:bg-slate-800 px-8 py-6 text-lg">
                  {t.specs}
                </Button>
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="relative bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-4 sm:p-8 border border-slate-700 shadow-2xl">
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-[#F7931A] rounded-full blur-3xl opacity-20 pointer-events-none"></div>
              <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-orange-600 rounded-full blur-3xl opacity-20 pointer-events-none"></div>
              
              <div 
                className="relative group cursor-zoom-in overflow-hidden rounded-lg w-full flex justify-center aspect-[4/3] bg-slate-950/40"
                onClick={() => setIsModalOpen(true)}
              >
                <div className="relative w-full h-full">
                  {productImages.map((src, index) => (
                    <img
                      key={src}
                      src={src}
                      alt={index === currentImageIndex ? "ZapBox product showcase with multiple devices displaying Bitcoin Lightning switch hardware" : ""}
                      aria-hidden={index !== currentImageIndex}
                      className={`absolute inset-0 w-full h-full object-contain rounded-lg shadow-xl transition-opacity duration-700 ease-in-out group-hover:scale-105 ${
                        index === currentImageIndex ? "opacity-100" : "opacity-0"
                      }`}
                      loading={index === 0 ? "eager" : "lazy"}
                    />
                  ))}
                </div>
                
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center pointer-events-none">
                   <ZoomIn className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 w-12 h-12 drop-shadow-lg" />
                </div>
              </div>
              
              <div className="grid grid-cols-3 gap-2 sm:gap-4 mt-6 relative z-20">
                <Tooltip text={t.tooltips.lightning}>
                  <div className="bg-slate-950 rounded-lg p-2 sm:p-4 text-center border border-slate-700 h-full hover:border-[#F7931A]/50 transition-colors duration-300 flex flex-col items-center justify-center">
                    <Zap className="w-5 h-5 sm:w-6 sm:h-6 text-[#F7931A] mb-1 sm:mb-2" />
                    <p className="text-[10px] sm:text-xs text-slate-400">Lightning</p>
                  </div>
                </Tooltip>

                <Tooltip text={t.tooltips.opensource}>
                  <div className="bg-slate-950 rounded-lg p-2 sm:p-4 text-center border border-slate-700 h-full hover:border-[#F7931A]/50 transition-colors duration-300 flex flex-col items-center justify-center">
                    <Code2 className="w-5 h-5 sm:w-6 sm:h-6 text-[#F7931A] mb-1 sm:mb-2" />
                    <p className="text-[10px] sm:text-xs text-slate-400">Open Source</p>
                  </div>
                </Tooltip>

                <Tooltip text={t.tooltips.sovereign}>
                  <div className="bg-slate-950 rounded-lg p-2 sm:p-4 text-center border border-slate-700 h-full hover:border-[#F7931A]/50 transition-colors duration-300 flex flex-col items-center justify-center">
                    <ShieldCheck className="w-5 h-5 sm:w-6 sm:h-6 text-[#F7931A] mb-1 sm:mb-2" />
                    <p className="text-[10px] sm:text-xs text-slate-400">Souverän</p>
                  </div>
                </Tooltip>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-sm p-4"
            onClick={() => setIsModalOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative max-w-6xl w-full max-h-[90vh] flex flex-col items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setIsModalOpen(false)}
                className="absolute -top-12 right-0 md:right-4 text-slate-400 hover:text-white transition-colors p-2 rounded-full hover:bg-white/10"
                aria-label="Close modal"
              >
                <X size={32} />
              </button>
              
              <picture className="w-full flex justify-center">
                <img 
                  src={productImageUrl} 
                  alt="Enlarged view of ZapBox product showcase"
                  className="w-auto h-auto max-w-full max-h-[85vh] object-contain rounded-lg shadow-2xl"
                  key={productImageUrl}
                  loading="lazy"
                />
              </picture>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Hero;