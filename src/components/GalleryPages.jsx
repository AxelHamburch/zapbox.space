import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Images } from 'lucide-react';
import { Link } from 'react-router';
import Navigation from '@/components/Navigation';
import EnglishNavigation from '@/components/EnglishNavigation';
import Footer from '@/components/Footer';
import GalleryModal from '@/components/GalleryModal';
import { galleries, galleryPath } from '@/lib/galleries';

const translations = {
  de: {
    title: 'Galerie',
    subtitle: 'Bilder rund um die ZapBox',
    images: count => `${count} ${count === 1 ? 'Bild' : 'Bilder'}`,
    back: 'Alle Galerien',
    empty: 'Noch keine Galerien vorhanden.',
    notFound: 'Diese Galerie gibt es nicht.',
    open: index => `Bild ${index + 1} öffnen`,
  },
  en: {
    title: 'Gallery',
    subtitle: 'Pictures around the ZapBox',
    images: count => `${count} ${count === 1 ? 'image' : 'images'}`,
    back: 'All galleries',
    empty: 'No galleries yet.',
    notFound: 'This gallery does not exist.',
    open: index => `Open image ${index + 1}`,
  },
};

function Layout({ language, children }) {
  return (
    <>
      {language === 'de' ? (
        <Navigation language="de" activeTab="gallery" setActiveTab={() => {}} />
      ) : (
        <EnglishNavigation activeTab="gallery" setActiveTab={() => {}} />
      )}
      <main className="container mx-auto px-4 py-16 md:py-20 min-h-[60vh]">{children}</main>
      <Footer language={language} />
    </>
  );
}

export function GalleryOverview({ language }) {
  const t = translations[language];

  return (
    <Layout language={language}>
      <header className="text-center mb-12 md:mb-16">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">{t.title}</h1>
        <p className="text-lg text-slate-400">{t.subtitle}</p>
      </header>

      {galleries.length === 0 ? (
        <p className="text-center text-slate-400">{t.empty}</p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {galleries.map((gallery, i) => (
            <motion.div
              key={gallery.slug}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: Math.min(i * 0.05, 0.4) }}
            >
              <Link
                to={galleryPath(language, gallery.slug)}
                className="group block bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden hover:border-[#F7931A]/60 transition-colors"
              >
                <div className="aspect-[4/3] overflow-hidden bg-slate-800">
                  <img
                    src={gallery.cover.thumb}
                    alt={gallery.title[language]}
                    width={gallery.cover.width}
                    height={gallery.cover.height}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <h2 className="text-xl font-bold text-white group-hover:text-[#F7931A] transition-colors">
                    {gallery.title[language]}
                  </h2>
                  {gallery.description[language] && (
                    <p className="text-slate-400 mt-1 line-clamp-2">{gallery.description[language]}</p>
                  )}
                  <p className="text-sm text-slate-500 mt-3 flex items-center gap-2">
                    <Images className="w-4 h-4" /> {t.images(gallery.images.length)}
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      )}
    </Layout>
  );
}

export function GalleryDetail({ language, gallery }) {
  const t = translations[language];
  const [isOpen, setIsOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const backLink = (
    <Link
      to={galleryPath(language)}
      className="inline-flex items-center gap-2 text-slate-400 hover:text-[#F7931A] transition-colors mb-8"
    >
      <ArrowLeft className="w-4 h-4" /> {t.back}
    </Link>
  );

  if (!gallery) {
    return (
      <Layout language={language}>
        {backLink}
        <p className="text-slate-400">{t.notFound}</p>
      </Layout>
    );
  }

  const open = index => {
    setCurrentIndex(index);
    setIsOpen(true);
  };

  return (
    <Layout language={language}>
      {backLink}
      <header className="mb-10">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-3">{gallery.title[language]}</h1>
        {gallery.description[language] && (
          <p className="text-lg text-slate-400 max-w-3xl">{gallery.description[language]}</p>
        )}
      </header>

      <div className="grid gap-3 md:gap-4 grid-cols-2 sm:grid-cols-3 lg:grid-cols-4">
        {gallery.images.map((image, index) => (
          <button
            key={image.src}
            type="button"
            onClick={() => open(index)}
            aria-label={t.open(index)}
            className="group aspect-square overflow-hidden rounded-xl bg-slate-800 border border-slate-800 hover:border-[#F7931A]/60 transition-colors"
          >
            <img
              src={image.thumb}
              alt={`${gallery.title[language]} ${index + 1}`}
              width={image.width}
              height={image.height}
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </button>
        ))}
      </div>

      <GalleryModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        images={gallery.images.map(image => image.src)}
        thumbs={gallery.images.map(image => image.thumb)}
        currentIndex={currentIndex}
        setCurrentIndex={setCurrentIndex}
        title={gallery.title[language]}
      />
    </Layout>
  );
}
