import React from 'react';
import { motion } from 'framer-motion';
import { Zap } from 'lucide-react';
import { Link, useNavigate } from 'react-router';

const Navigation = ({ language, activeTab, setActiveTab }) => {
  const navigate = useNavigate();

  const tabs = [
    { id: 'info', label: 'Info', path: '/de' },
    { id: 'products', label: 'Portfolio', path: '/de#portfolio' },
    { id: 'application', label: 'Anwendung', path: '/de#application' },
    { id: 'gallery', label: 'Galerie', path: '/de/galerie/' },
    { id: 'contact', label: 'Kontakte', path: '/de/kontakte' }
  ];

  const handleTabClick = (tabId, path) => {
    navigate(path);
    if (setActiveTab) setActiveTab(tabId);
  };

  const handleLogoClick = () => {
    navigate('/de');
    if (setActiveTab) setActiveTab('info');
  };

  return (
    <nav className="sticky top-0 z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-800">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-3 cursor-pointer"
            onClick={handleLogoClick}
          >
            <div className="w-10 h-10 bg-gradient-to-br from-[#F7931A] to-orange-600 rounded-lg flex items-center justify-center">
              <Zap className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold text-white">ZapBox</span>
          </motion.div>

          <div className="flex items-center gap-8">
            <div className="hidden md:flex items-center gap-2 bg-slate-900 rounded-lg p-1">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => handleTabClick(tab.id, tab.path)}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-all duration-300 ${
                    activeTab === tab.id
                      ? 'bg-[#F7931A] text-white shadow-lg shadow-orange-500/20'
                      : 'text-slate-400 hover:text-white hover:bg-slate-800'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2 bg-slate-900 rounded-lg p-1">
              <button
                className="px-3 py-1.5 rounded-md text-sm font-medium transition-all duration-300 bg-[#F7931A] text-white"
              >
                DE
              </button>
              <Link
                to="/"
                className="px-3 py-1.5 rounded-md text-sm font-medium transition-all duration-300 text-slate-400 hover:text-white"
              >
                EN
              </Link>
            </div>
          </div>
        </div>

        <div className="md:hidden pb-4">
          <div className="flex flex-wrap gap-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => handleTabClick(tab.id, tab.path)}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-all duration-300 ${
                  activeTab === tab.id
                    ? 'bg-[#F7931A] text-white shadow-lg shadow-orange-500/20'
                    : 'bg-slate-900 text-slate-400 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;