// Syncs the static site from React Router's build folder into `dist/`.
//
// Only files whose content changed are written, so unchanged files keep their
// modification time. The SFTP sync in VS Code ("Sync Local -> Remote") then
// uploads just what really changed instead of the whole site.
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const source = path.join(root, 'build', 'client');
const dist = path.join(root, 'dist');

const hash = file => crypto.createHash('sha1').update(fs.readFileSync(file)).digest('hex');

function listFiles(dir, base = dir) {
	if (!fs.existsSync(dir)) return [];
	return fs.readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
		const full = path.join(dir, entry.name);
		return entry.isDirectory() ? listFiles(full, base) : [path.relative(base, full)];
	});
}

const sourceFiles = listFiles(source);
const wanted = new Set(sourceFiles);
let added = 0;
let changed = 0;
let removed = 0;

for (const rel of sourceFiles) {
	const from = path.join(source, rel);
	const to = path.join(dist, rel);
	if (fs.existsSync(to)) {
		if (fs.statSync(from).size === fs.statSync(to).size && hash(from) === hash(to)) continue;
		changed++;
	} else {
		added++;
		fs.mkdirSync(path.dirname(to), { recursive: true });
	}
	fs.copyFileSync(from, to);
}

for (const rel of listFiles(dist)) {
	if (!wanted.has(rel)) {
		fs.rmSync(path.join(dist, rel));
		removed++;
	}
}

// Drop folders left empty by removed files.
function pruneEmpty(dir) {
	for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
		if (entry.isDirectory()) pruneEmpty(path.join(dir, entry.name));
	}
	if (dir !== dist && fs.readdirSync(dir).length === 0) fs.rmdirSync(dir);
}
if (fs.existsSync(dist)) pruneEmpty(dist);

console.log(`dist/ is ready for upload: ${added} new, ${changed} changed, ${removed} removed, ${sourceFiles.length - added - changed} unchanged`);
