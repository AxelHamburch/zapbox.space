import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router';

const Datenschutz = () => {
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
        <h1 className="text-4xl font-bold text-white mb-8">Datenschutzerklärung</h1>
        
        <div className="space-y-8 text-slate-300 leading-relaxed text-lg">
          <section>
            <h2 className="text-2xl font-semibold text-[#F7931A] mb-4">Verantwortlicher</h2>
            <p>
              Die Angaben zum Verantwortlichen im Sinne der DSGVO finden Sie im <Link to="/de/impressum" className="text-[#F7931A] hover:underline">Impressum</Link> dieser Website.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-[#F7931A] mb-4">Grundsatz</h2>
            <p>
              Diese Website erhebt keine personenbezogenen Daten, setzt keine Cookies und verwendet kein Tracking.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-[#F7931A] mb-4">Serverseitige Protokollierung</h2>
            <p>
              Beim Aufruf dieser Website speichert der Webhoster technisch bedingt automatisch sogenannte Server-Logfiles. Diese können enthalten: IP-Adresse, Datum und Uhrzeit des Abrufs, aufgerufene URL sowie den verwendeten Browser. Diese Daten werden ausschließlich für den sicheren technischen Betrieb des Servers benötigt, nicht ausgewertet und nicht mit anderen Daten zusammengeführt. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse).
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-[#F7931A] mb-4">Cookies</h2>
            <p>
              Diese Website verwendet keine Cookies.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-[#F7931A] mb-4">Ihre Rechte</h2>
            <p>
              Sie haben das Recht auf Auskunft, Berichtigung, Löschung und Einschränkung der Verarbeitung Ihrer Daten sowie das Recht auf Datenübertragbarkeit und das Recht, sich bei einer Datenschutzaufsichtsbehörde zu beschweren. Bei Fragen wenden Sie sich an die im Impressum angegebene Kontaktadresse.
            </p>
          </section>
        </div>
      </div>
    </motion.div>
  );
};

export default Datenschutz;