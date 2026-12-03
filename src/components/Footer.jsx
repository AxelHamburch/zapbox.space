import React from 'react';
import { Zap, Github } from 'lucide-react';
import { Link, useNavigate } from 'react-router';

const Footer = ({ language }) => {
  const navigate = useNavigate();

  const handleTabClick = (tabId) => {
    navigate(t.paths[tabId]);
  };

  const translations = {
    de: {
      about: 'Über ZapBox',
      aboutText: 'ZapBox revolutioniert die Art und Weise, wie Lightning-Zahlungen in physische Geräte integriert werden.',
      quickLinks: 'Quick Links',
      legal: 'Rechtliches',
      privacy: 'Datenschutzerklärung',
      imprint: 'Impressum',
      rights: 'Alle Rechte vorbehalten.',
      followUs: 'Folgen Sie uns',
      paths: {
        info: '/de',
        products: '/de#portfolio',
        application: '/de#application',
        contact: '/de/kontakte',
        privacy: '/de/datenschutz',
        imprint: '/de/impressum'
      }
    },
    en: {
      about: 'About ZapBox',
      aboutText: 'ZapBox revolutionizes how Lightning payments are integrated into physical devices.',
      quickLinks: 'Quick Links',
      legal: 'Legal',
      privacy: 'Privacy Policy',
      imprint: 'Imprint',
      rights: 'All rights reserved.',
      followUs: 'Follow Us',
      paths: {
        info: '/',
        products: '/#portfolio',
        application: '/#application',
        contact: '/contact',
        privacy: '/privacy-policy',
        imprint: '/imprint'
      }
    }
  };

  const t = translations[language];

  return (
    <footer className="bg-slate-950 border-t border-slate-800 py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-[#F7931A] to-orange-600 rounded-lg flex items-center justify-center">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold text-white">ZapBox</span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
              {t.aboutText}
            </p>
          </div>

          <div>
            <h3 className="text-white font-bold mb-4">{t.quickLinks}</h3>
            <ul className="space-y-2">
              <li>
                <button onClick={() => handleTabClick('info')} className="text-slate-400 hover:text-[#F7931A] transition-colors duration-300 text-sm">
                  {language === 'de' ? 'Info' : 'Info'}
                </button>
              </li>
              <li>
                <button onClick={() => handleTabClick('products')} className="text-slate-400 hover:text-[#F7931A] transition-colors duration-300 text-sm">
                  {language === 'de' ? 'Familie' : 'Portfolio'}
                </button>
              </li>
              <li>
                <button onClick={() => handleTabClick('application')} className="text-slate-400 hover:text-[#F7931A] transition-colors duration-300 text-sm">
                  {language === 'de' ? 'Anwendung' : 'Application'}
                </button>
              </li>
              <li>
                <button onClick={() => handleTabClick('contact')} className="text-slate-400 hover:text-[#F7931A] transition-colors duration-300 text-sm">
                  {language === 'de' ? 'Kontakte' : 'Contact'}
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold mb-4">{t.legal}</h3>
            <ul className="space-y-2">
              <li>
                <Link 
                  to={t.paths.privacy}
                  className="text-slate-400 hover:text-[#F7931A] transition-colors duration-300 text-sm"
                >
                  {t.privacy}
                </Link>
              </li>
              <li>
                <Link 
                  to={t.paths.imprint} 
                  className="text-slate-400 hover:text-[#F7931A] transition-colors duration-300 text-sm"
                >
                  {t.imprint}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold mb-4">
              {t.followUs}
            </h3>
            <div className="flex gap-3">
              <a href="https://github.com/AxelHamburch/ZapBox" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-slate-800 hover:bg-[#F7931A] rounded-lg flex items-center justify-center transition-all duration-300 group">
                <Github className="w-5 h-5 text-slate-400 group-hover:text-white" />
              </a>
              <a href="https://nostr.com/npub1cklvh6ausrwy9gngjwwzgt455wcazfnu87lepn33ty4592lrfx0sqcpwjl" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-slate-800 hover:bg-[#F7931A] rounded-lg flex items-center justify-center transition-all duration-300 group p-2">
                <img 
                  src="/images/a1b34062a57e68b1f6d34a49651701fc.png" 
                  alt="Nostr" 
                  className="w-full h-full object-contain brightness-75 group-hover:brightness-100 transition-all"
                />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
          <p className="text-slate-400 text-sm">
            © {new Date().getFullYear()} ZapBox. {t.rights}
          </p>
          <div className="flex items-center gap-6">
            <Link to={t.paths.imprint} className="text-slate-400 hover:text-[#F7931A] transition-colors duration-300 text-sm">
              {t.imprint}
            </Link>
            <Link to={t.paths.privacy} className="text-slate-400 hover:text-[#F7931A] transition-colors duration-300 text-sm">
              {t.privacy}
            </Link>
            <div className="flex items-center gap-2 border-l border-slate-800 pl-6">
              <Link to="/" className={`text-sm transition-colors duration-300 ${language === 'en' ? 'text-[#F7931A]' : 'text-slate-400 hover:text-white'}`}>EN</Link>
              <span className="text-slate-600">|</span>
              <Link to="/de" className={`text-sm transition-colors duration-300 ${language === 'de' ? 'text-[#F7931A]' : 'text-slate-400 hover:text-white'}`}>DE</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;