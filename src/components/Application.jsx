import React from 'react';
import { motion } from 'framer-motion';
import { Store, Wifi, Home, Factory, Coffee, Car, HardHat, ExternalLink } from 'lucide-react';

const Application = ({ language }) => {
  const translations = {
    de: {
      title: 'Anwendungsbereiche',
      subtitle: 'ZapBox eröffnet neue Möglichkeiten für Lightning-basierte Zahlungen',
      underConstruction: '🚧 Dieser Bereich befindet sich noch im Aufbau. Weitere Inhalte folgen in Kürze!',
      lightboxPreview: 'Habe eine Vorschau - Lightbox Galerien',
      lightboxLink: 'Lightbox Gallerie',
      retail: 'Einzelhandel',
      retailDesc: 'Automatische Produktausgabe bei Lightning-Zahlung. Perfekt für Automaten und Point-of-Sale Systeme.',
      iot: 'IoT & Smart Home',
      iotDesc: 'Integration in Smart Home Systeme. Steuern Sie Geräte basierend auf Lightning-Zahlungen.',
      hospitality: 'Gastronomie',
      hospitalityDesc: 'Kaffeemaschinen, Getränkeautomaten und mehr mit Bitcoin-Zahlungen monetarisieren.',
      parking: 'Parkplätze & Laden',
      parkingDesc: 'E-Bike und E-Auto Ladestationen mit Lightning-Payment Integration.',
      factory: 'Industrie',
      factoryDesc: 'Maschinen-Nutzung und Werkzeugausgabe über Lightning-Micropayments abrechnen.',
      community: 'Community Spaces',
      communityDesc: 'Makerspaces, Coworking und gemeinschaftliche Ressourcen einfach teilen und abrechnen.'
    },
    en: {
      title: 'Applications',
      subtitle: 'ZapBox opens new possibilities for Lightning-based payments',
      underConstruction: '🚧 This section is currently under construction. More content coming soon!',
      lightboxPreview: 'Have a preview - Lightbox Galleries',
      lightboxLink: 'Lightbox Gallery',
      retail: 'Retail',
      retailDesc: 'Automatic product dispensing with Lightning payment. Perfect for vending machines and point-of-sale systems.',
      iot: 'IoT & Smart Home',
      iotDesc: 'Integration into smart home systems. Control devices based on Lightning payments.',
      hospitality: 'Hospitality',
      hospitalityDesc: 'Monetize coffee machines, beverage dispensers and more with Bitcoin payments.',
      parking: 'Parking & Charging',
      parkingDesc: 'E-bike and e-car charging stations with Lightning payment integration.',
      factory: 'Industry',
      factoryDesc: 'Bill machine usage and tool distribution via Lightning micropayments.',
      community: 'Community Spaces',
      communityDesc: 'Easily share and bill makerspaces, coworking and community resources.'
    }
  };

  const t = translations[language];

  const applications = [
    {
      icon: Store,
      title: t.retail,
      description: t.retailDesc,
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: Wifi,
      title: t.iot,
      description: t.iotDesc,
      color: 'from-purple-500 to-purple-600'
    },
    {
      icon: Coffee,
      title: t.hospitality,
      description: t.hospitalityDesc,
      color: 'from-amber-500 to-amber-600'
    },
    {
      icon: Car,
      title: t.parking,
      description: t.parkingDesc,
      color: 'from-green-500 to-green-600'
    },
    {
      icon: Factory,
      title: t.factory,
      description: t.factoryDesc,
      color: 'from-red-500 to-red-600'
    },
    {
      icon: Home,
      title: t.community,
      description: t.communityDesc,
      color: 'from-[#F7931A] to-orange-600'
    }
  ];

  return (
    <section className="py-20 bg-slate-900/50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            {t.title}
          </h2>
          <p className="text-xl text-slate-400 max-w-3xl mx-auto mb-8">
            {t.subtitle}
          </p>
          
          <div className="flex flex-col items-center gap-6">
            <div className="inline-flex items-center gap-2 bg-amber-500/10 text-amber-500 px-6 py-3 rounded-full border border-amber-500/20">
              <HardHat className="w-5 h-5" />
              <span className="font-medium">{t.underConstruction}</span>
            </div>

            <div className="flex flex-col items-center gap-2 bg-blue-500/5 p-6 rounded-2xl border border-blue-500/10">
              <span className="text-slate-300 font-medium">{t.lightboxPreview}</span>
              <a 
                href="https://lightbox.zapbox.space/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 underline underline-offset-4 decoration-blue-400/50 hover:decoration-blue-300 transition-all cursor-pointer font-semibold text-lg"
              >
                {t.lightboxLink}
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {applications.map((app, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="group relative"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#F7931A]/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              
              <div className="relative bg-slate-800 rounded-2xl p-8 border border-slate-700 hover:border-[#F7931A]/50 transition-all duration-300 h-full">
                <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${app.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <app.icon className="w-8 h-8 text-white" />
                </div>

                <h3 className="text-2xl font-bold text-white mb-4">
                  {app.title}
                </h3>
                
                <p className="text-slate-400 leading-relaxed">
                  {app.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-16 text-center"
        >
          <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-12 border border-slate-700 max-w-4xl mx-auto">
            <img 
              alt="ZapBox integration examples showing various use cases" 
              className="w-full h-64 object-cover rounded-lg mb-8" 
              src="/images/photo-1658222645815-63222983068e.jpg" 
            />
            
            <h3 className="text-2xl font-bold text-white mb-4">
              {language === 'de' ? 'Ihre Anwendung nicht dabei?' : 'Your application not listed?'}
            </h3>
            <p className="text-slate-400 text-lg">
              {language === 'de' 
                ? 'Kontaktieren Sie uns für maßgeschneiderte Lösungen und individuelle Integrationen.' 
                : 'Contact us for custom solutions and individual integrations.'}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Application;