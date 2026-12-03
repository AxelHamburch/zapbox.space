# Galerien

Jeder Ordner hier wird zu einer Galerie-Seite:
`/gallery/<ordnername>/` (EN) und `/de/galerie/<ordnername>/` (DE).

1. Ordner anlegen, Name nur aus `a-z`, `0-9` und `-` (z.B. `messe-2026`).
2. Fotos hineinlegen (`.jpg`, `.png`, `.webp`). Reihenfolge = Dateiname,
   also am besten `01-…`, `02-…`. Originalgröße ist ok, verkleinert wird beim Build.
3. Optional `gallery.json`:

   ```json
   {
   	"title": { "de": "Messe 2026", "en": "Trade fair 2026" },
   	"description": { "de": "Unser Stand …", "en": "Our booth …" },
   	"cover": "03-stand.jpg",
   	"order": 20
   }
   ```

   Ohne Datei wird der Titel aus dem Ordnernamen gebildet. `order`: kleiner = weiter vorne.
4. `npm run build`, dann in VS Code `SFTP: Sync Local -> Remote`.

Ordner, die mit `_` beginnen, werden ignoriert (z.B. für Entwürfe).
