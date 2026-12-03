import React from 'react';
import { motion } from 'framer-motion';

const EnglishContact = () => {
  return (
    <section className="py-20" id="contact">
      <div className="container mx-auto px-4">
        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          animate={{ opacity: 1, y: 0 }} 
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Contact Us
          </h2>
          <p className="text-xl text-slate-400">
            We look forward to connecting with you!
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-8 border border-slate-700 shadow-xl flex flex-col md:flex-row items-center gap-12">
          
          <div className="flex-1 space-y-6 text-slate-300 text-lg leading-relaxed">
            <p>
              To join our Telegram group, we use a Lightning-based ticketing system. You will need a Lightning Wallet to pay for the ticket and gain access.
            </p>
            <p>
              Scan the QR code on the right or click directly here for a{' '}
              <a 
                href="lightning:LNURL1DP68GURN8GHJ7MRWVF5HGUEWV4EX26T8DE5HX6R0WF5H5MMWWSH8S7T69AKXUATJD3CZ7DJN2935YMCM88YPH" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-[#F7931A] hover:underline font-semibold"
              >
                Ticket 🎟️
              </a>.
            </p>
            
            <p className="pt-4 font-semibold text-white border-t border-slate-700">
              Further helpful links:
            </p>
            <ul className="list-disc list-inside space-y-3 pl-4">
              <li>
                <a 
                  href="https://ereignishorizont.xyz/onboarding/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-[#F7931A] hover:underline"
                >
                  Onboarding (Get 21 Sats)
                </a>
              </li>
              <li>
                <a 
                  href="https://ereignishorizont.xyz/boltfaucet/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-[#F7931A] hover:underline"
                >
                  BoltFaucet (Get 21 Sats)
                </a>
              </li>
              <li>
                <a 
                  href="https://github.com/getAlby/lightning-browser-extension/issues/3348" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-[#F7931A] hover:underline"
                >
                  #3348 (Explanation of Alby Extension)
                </a>
              </li>
            </ul>
          </div>

          <div className="w-64 h-64 flex-shrink-0 bg-white p-4 rounded-xl shadow-lg">
            <img 
              src="/images/d1e46d91d4aedb1eb29d35ccabb4e308.png" 
              alt="QR code for Telegram group access" 
              className="w-full h-full object-contain rounded-lg"
            />
          </div>

        </div>
      </div>
    </section>
  );
};

export default EnglishContact;