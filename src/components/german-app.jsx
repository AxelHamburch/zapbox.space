import React from 'react';
import { useTabFromHash } from '@/hooks/use-tab-from-hash';
import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import Features from '@/components/Features';
import Products from '@/components/Products';
import Application from '@/components/Application';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export function GermanAppContent() {
  const [activeTab, setActiveTab] = useTabFromHash();

  return (
    <>
      <Navigation
        language="de"
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      <main>
        {activeTab === 'info' && (
          <>
            <Hero language="de" />
            <Features language="de" />
          </>
        )}
        {activeTab === 'products' && (
          <div id="portfolio">
            <Products language="de" />
          </div>
        )}
        {activeTab === 'application' && (
          <div id="application">
            <Application language="de" />
          </div>
        )}
      </main>

      <Footer language="de" />
    </>
  );
}

export function GermanContactPage() {
  return (
    <>
      <Navigation language="de" activeTab="contact" setActiveTab={() => {}} />
      <Contact language="de" />
      <Footer language="de" />
    </>
  );
}
