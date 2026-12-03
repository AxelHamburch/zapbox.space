import React from 'react';
import { useTabFromHash } from '@/hooks/use-tab-from-hash';
import EnglishNavigation from '@/components/EnglishNavigation';
import EnglishHero from '@/components/EnglishHero';
import EnglishFeatures from '@/components/EnglishFeatures';
import EnglishProducts from '@/components/EnglishProducts';
import EnglishApplication from '@/components/EnglishApplication';
import EnglishContact from '@/components/EnglishContact';
import EnglishFooter from '@/components/EnglishFooter';

export function EnglishAppContent() {
  const [activeTab, setActiveTab] = useTabFromHash();

  return (
    <>
      <EnglishNavigation
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      <main>
        {activeTab === 'info' && (
          <>
            <EnglishHero />
            <EnglishFeatures />
          </>
        )}
        {activeTab === 'products' && <EnglishProducts />}
        {activeTab === 'application' && <EnglishApplication />}
        {activeTab === 'contact' && <EnglishContact />}
      </main>

      <EnglishFooter />
    </>
  );
}

export function EnglishContactPage() {
  return (
    <>
      <EnglishNavigation activeTab="contact" setActiveTab={() => {}} />
      <EnglishContact />
      <EnglishFooter />
    </>
  );
}
