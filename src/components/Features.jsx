import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, Monitor, Globe, Plug, Touchpad } from 'lucide-react';

const Features = ({ language }) => {
  const translations = {
    de: {
      title: 'Die ZapBox Familie',
      subtitle: 'Das aktuelle Portfolio',
      tDisplayTitle: 'ZapBox T-Display-S3',
      tDisplayDesc: 'Various ZapBox models with a 1.9" display. Compact with a practical display and buttons. Optionally available with an LED button, NFC modules, or an I/O expander.',
      headlessTitle: 'ZapBox Headless',
      headlessDesc: 'The minimalist version with LED feedback. Optionally expandable with NFC modules.',
      touchTitle: 'ZapBox Touch 3.5',
      touchDesc: 'The flagship model with a 3.5" touchscreen. Available in various configurations. Expandable with NFC modules or I/O expanders.',
      
      // Technical features
      microTitle: 'ESP32 Mikrocontroller',
      microDesc: 'Bewährte Technik die kostengünstig, funktional und erweiterbar ist. In Kombination mit Lightning und entsprechender Hardware: Die Zukunft',
      appTitle: 'Anwendungen',
      appDesc: 'Unbegrenzt. Du entscheidest was, wie und wo geschaltet wird. Aus dem fernen Übersee per Webcam, vor Ort am Automaten, auf dem Hof die Schranke,..',
      connTitle: 'Anschlussoptionen',
      connDesc: 'Einfache Versorgung per USB-C und variable Ausgangsoptionen. Vom einfacher USB-Schaltausgang bis zum 30 A Leistungsklemmen.',
      displayTitle: 'Display-Informationen',
      displayDesc: 'Farbiges LCD-Display zeigt Produktinformationen, Status- und Verbindungsinformationen in Echtzeit.'
    },
    en: {
      title: 'The ZapBox Family',
      subtitle: 'The current Portfolio',
      tDisplayTitle: 'ZapBox T-Display-S3',
      tDisplayDesc: 'Various ZapBox models with a 1.9" display. Compact with a practical display and buttons. Optionally available with an LED button, NFC modules, or an I/O expander.',
      headlessTitle: 'ZapBox Headless',
      headlessDesc: 'The minimalist version with LED feedback. Optionally expandable with NFC modules.',
      touchTitle: 'ZapBox Touch 3.5',
      touchDesc: 'The flagship model with a 3.5" touchscreen. Available in various configurations. Expandable with NFC modules or I/O expanders.',
      
      // Technical features
      microTitle: 'ESP32 Microcontroller',
      microDesc: 'Proven technology that is cost-effective, functional and expandable. In combination with Lightning and corresponding hardware: The Future',
      appTitle: 'Applications',
      appDesc: 'Unlimited. You decide what, how and where to switch. From overseas via webcam, on-site at the vending machine, the barrier in the yard,..',
      connTitle: 'Connection Options',
      connDesc: 'Simple power supply via USB-C and variable output options. From simple USB switching output to 30 A power terminals.',
      displayTitle: 'Display Information',
      displayDesc: 'Color LCD display shows product information, status and connection info in real-time.'
    }
  };

  const t = translations[language];

  const zapBoxVariants = [
    {
      icon: Monitor,
      title: t.tDisplayTitle,
      description: t.tDisplayDesc,
      color: 'from-orange-400 to-orange-600'
    },
    {
      icon: Cpu,
      title: t.headlessTitle,
      description: t.headlessDesc,
      color: 'from-slate-600 to-slate-800'
    },
    {
      icon: Touchpad,
      title: t.touchTitle,
      description: t.touchDesc,
      color: 'from-blue-500 to-blue-700'
    }
  ];

  // Reordered technical features: ESP32 | Display | Anschluss | Anwendungen
  const technicalFeatures = [
    {
      icon: Cpu,
      title: t.microTitle,
      description: t.microDesc
    },
    {
      icon: Monitor,
      title: t.displayTitle,
      description: t.displayDesc
    },
    {
      icon: Plug,
      title: t.connTitle,
      description: t.connDesc
    },
    {
      icon: Globe,
      title: t.appTitle,
      description: t.appDesc
    }
  ];

  return (
    <section className="py-20 bg-slate-900/50">
      <div className="container mx-auto px-4">
        
        {/* Technical Features Grid - Moved to top */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {technicalFeatures.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl p-6 border border-slate-700 hover:border-[#F7931A]/50 transition-all duration-300 group"
            >
              <div className="w-12 h-12 rounded-lg bg-[#F7931A]/10 flex items-center justify-center mb-4 group-hover:bg-[#F7931A]/20 transition-colors duration-300">
                <feature.icon className="w-6 h-6 text-[#F7931A]" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">
                {feature.title}
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed whitespace-pre-line">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Title and Subtitle - Moved below features */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            {t.title}
          </h2>
          <p className="text-xl text-slate-400">
            {t.subtitle}
          </p>
        </motion.div>

        {/* ZapBox Variants Grid - Moved below title */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {zapBoxVariants.map((variant, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative group h-full"
            >
              <div className="bg-slate-800 rounded-2xl p-8 border border-slate-700 hover:border-[#F7931A]/50 transition-all duration-300 h-full flex flex-col">
                <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${variant.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shrink-0`}>
                  <variant.icon className="w-8 h-8 text-white" />
                </div>
                
                <h3 className="text-xl font-bold text-white mb-3">
                  {variant.title}
                </h3>
                <p className="text-slate-400 leading-relaxed">
                  {variant.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Features;