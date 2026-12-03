// Turns every folder in `galleries/` into a gallery page.
//
//   galleries/<slug>/*.jpg|png|webp   photos, shown sorted by file name
//   galleries/<slug>/gallery.json     optional: title, description, cover, order
//
// Writes web-sized images to `public/galleries/<slug>/` (max 2000 px) with
// thumbnails in `thumbs/` (400 px), and the list of galleries to
// `src/data/galleries.json`, which the gallery routes, the prerender list and
// the sitemap read. Images that are already up to date are skipped.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const sourceDir = path.join(root, 'galleries');
const outputDir = path.join(root, 'public', 'galleries');
const dataFile = path.join(root, 'src', 'data', 'galleries.json');

const FULL_SIZE = 2000;
const THUMB_SIZE = 400;
const IMAGE_EXT = /\.(jpe?g|png|webp)$/i;
const SLUG = /^[a-z0-9]+(-[a-z0-9]+)*$/;

const isFresh = (target, source) =>
	fs.existsSync(target) && fs.statSync(target).mtimeMs >= fs.statSync(source).mtimeMs;

async function resize(source, target, size) {
	if (isFresh(target, source)) return false;
	fs.mkdirSync(path.dirname(target), { recursive: true });
	// A WebP that is already small enough is copied as is: re-encoding would only make it worse.
	const { format, width, height, orientation } = await sharp(source).metadata();
	if (format === 'webp' && !orientation && Math.max(width, height) <= size) {
		fs.copyFileSync(source, target);
		return true;
	}
	await sharp(source)
		.rotate() // apply EXIF orientation from phone photos
		.resize(size, size, { fit: 'inside', withoutEnlargement: true })
		.webp({ quality: size === THUMB_SIZE ? 75 : 82 })
		.toFile(target);
	// Heavily compressed WebPs can come out bigger after resizing: keep the original then.
	if (format === 'webp' && !orientation && fs.statSync(source).size < fs.statSync(target).size) {
		fs.copyFileSync(source, target);
	}
	return true;
}

function readMeta(dir, slug) {
	const file = path.join(dir, 'gallery.json');
	if (!fs.existsSync(file)) return {};
	try {
		return JSON.parse(fs.readFileSync(file, 'utf8'));
	} catch (error) {
		throw new Error(`galleries/${slug}/gallery.json is not valid JSON: ${error.message}`);
	}
}

const localized = (value, fallback) => {
	if (typeof value === 'string') return { en: value, de: value };
	return { en: value?.en ?? value?.de ?? fallback, de: value?.de ?? value?.en ?? fallback };
};

const titleFromSlug = slug => slug.split('-').map(w => w[0].toUpperCase() + w.slice(1)).join(' ');

async function main() {
	fs.mkdirSync(sourceDir, { recursive: true });
	const galleries = [];
	const keepSlugs = new Set();
	let written = 0;

	const folders = fs
		.readdirSync(sourceDir, { withFileTypes: true })
		.filter(entry => entry.isDirectory() && !entry.name.startsWith('_') && !entry.name.startsWith('.'));

	for (const { name: slug } of folders) {
		if (!SLUG.test(slug)) {
			throw new Error(`galleries/${slug}: folder names may only use a-z, 0-9 and dashes (e.g. "messe-2026")`);
		}
		const dir = path.join(sourceDir, slug);
		const files = fs
			.readdirSync(dir)
			.filter(file => IMAGE_EXT.test(file))
			.sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
		if (files.length === 0) continue;

		const meta = readMeta(dir, slug);
		const images = [];
		const keepFiles = new Set();

		for (const file of files) {
			const source = path.join(dir, file);
			const base = path.parse(file).name.toLowerCase().replace(/[^a-z0-9-]+/g, '-');
			const full = path.join(outputDir, slug, `${base}.webp`);
			const thumb = path.join(outputDir, slug, 'thumbs', `${base}.webp`);
			if (await resize(source, full, FULL_SIZE)) written++;
			if (await resize(source, thumb, THUMB_SIZE)) written++;
			keepFiles.add(`${base}.webp`);

			const { width, height } = await sharp(full).metadata();
			images.push({
				file,
				src: `/galleries/${slug}/${base}.webp`,
				thumb: `/galleries/${slug}/thumbs/${base}.webp`,
				width,
				height,
			});
		}

		// Remove outputs of photos that were deleted from the source folder.
		for (const sub of ['', 'thumbs']) {
			const out = path.join(outputDir, slug, sub);
			for (const file of fs.existsSync(out) ? fs.readdirSync(out) : []) {
				if (file.endsWith('.webp') && !keepFiles.has(file)) fs.rmSync(path.join(out, file));
			}
		}

		const cover = images.find(image => image.file === meta.cover) ?? images[0];
		galleries.push({
			slug,
			order: meta.order ?? 1000,
			title: localized(meta.title, titleFromSlug(slug)),
			description: localized(meta.description, ''),
			cover: { src: cover.src, thumb: cover.thumb, width: cover.width, height: cover.height },
			images: images.map(({ file, ...image }) => image),
		});
		keepSlugs.add(slug);
	}

	// Remove galleries whose source folder is gone.
	for (const slug of fs.existsSync(outputDir) ? fs.readdirSync(outputDir) : []) {
		if (!keepSlugs.has(slug)) fs.rmSync(path.join(outputDir, slug), { recursive: true, force: true });
	}

	galleries.sort((a, b) => a.order - b.order || a.slug.localeCompare(b.slug));
	const json = `${JSON.stringify(galleries.map(({ order, ...g }) => g), null, '\t')}\n`;
	fs.mkdirSync(path.dirname(dataFile), { recursive: true });
	if (!fs.existsSync(dataFile) || fs.readFileSync(dataFile, 'utf8') !== json) fs.writeFileSync(dataFile, json);

	const count = galleries.reduce((sum, g) => sum + g.images.length, 0);
	console.log(`galleries: ${galleries.length} galleries, ${count} images, ${written} files resized`);
}

main().catch(error => {
	console.error(error.message);
	process.exit(1);
});
