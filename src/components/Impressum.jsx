import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router';

const Impressum = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="container mx-auto px-4 py-20 min-h-screen"
    >
      <div className="max-w-4xl mx-auto bg-slate-900 rounded-2xl p-8 md:p-12 border border-slate-800 shadow-2xl">
        <h1 className="text-4xl font-bold text-white mb-8">Impressum</h1>
        
        <div className="space-y-8 text-slate-300 leading-relaxed text-lg whitespace-pre-wrap">
          <section>
            <h2 className="text-2xl font-semibold text-[#F7931A] mb-4">Inhalte gemäß §5 DDG</h2>
            <p>
              Axel Schlautmann<br />
              c/o IP-Management #8947<br />
              Ludwig-Erhard-Straße 18<br />
              20459 Hamburg
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-[#F7931A] mb-4">Kontaktdaten</h2>
            <p>
              E-Mail: info [at] zapbox [dot] space
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-[#F7931A] mb-4">Weitere Informationen</h2>
            <p>
              Weitere rechtliche Informationen finden Sie in unserer <Link to="/de/datenschutz" className="text-[#F7931A] hover:underline">Datenschutzerklärung</Link>.
            </p>
          </section>
        </div>
      </div>
    </motion.div>
  );
};

export default Impressum;