/**
 * The photo galleries, generated from the folders in `galleries/` by
 * `scripts/build-galleries.mjs` (runs before `dev`, `build` and `typecheck`).
 * To add a gallery, add a folder there — nothing in this file needs to change.
 */
import data from '@/data/galleries.json';

export type Language = 'en' | 'de';

export type GalleryImage = {
	src: string;
	thumb: string;
	width: number;
	height: number;
};

export type Gallery = {
	slug: string;
	title: Record<Language, string>;
	description: Record<Language, string>;
	cover: GalleryImage;
	images: GalleryImage[];
};

export const galleries = data as Gallery[];

export const findGallery = (slug: string | undefined) => galleries.find(gallery => gallery.slug === slug);

/** Overview page of each language; a gallery lives at `<base><slug>/`. */
export const galleryBase: Record<Language, string> = {
	en: '/gallery/',
	de: '/de/galerie/',
};

export const galleryPath = (language: Language, slug?: string) =>
	slug ? `${galleryBase[language]}${slug}/` : galleryBase[language];
