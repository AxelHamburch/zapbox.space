import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router';

const EnglishDatenschutz = () => {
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
        <h1 className="text-4xl font-bold text-white mb-8">Privacy Policy</h1>
        
        <div className="space-y-8 text-slate-300 leading-relaxed text-lg">
          <section>
            <h2 className="text-2xl font-semibold text-[#F7931A] mb-4">Responsible Party</h2>
            <p>
              The information about the responsible party according to the GDPR can be found in the <Link to="/imprint" className="text-[#F7931A] hover:underline">Imprint</Link> of this website.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-[#F7931A] mb-4">Principle</h2>
            <p>
              This website does not collect personal data, does not set cookies, and does not use tracking.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-[#F7931A] mb-4">Server-side Logging</h2>
            <p>
              When visiting this website, the web host automatically stores so-called server log files for technical reasons. These may include: IP address, date and time of access, URL accessed, and the browser used. These data are required exclusively for the secure technical operation of the server, are not evaluated, and are not merged with other data. The legal basis is Art. 6 para. 1 lit. f GDPR (legitimate interest).
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-[#F7931A] mb-4">Cookies</h2>
            <p>
              This website does not use cookies.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-[#F7931A] mb-4">Your Rights</h2>
            <p>
              You have the right to information, correction, deletion, and restriction of the processing of your data, as well as the right to data portability and the right to lodge a complaint with a data protection supervisory authority. If you have any questions, please contact the address provided in the imprint.
            </p>
          </section>
        </div>
      </div>
    </motion.div>
  );
};

export default EnglishDatenschutz;