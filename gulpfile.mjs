import gulp from "gulp";
import webp from "gulp-webp";
import fs from "node:fs";
import path from "node:path";

const EXTERNAL_PROJECTS_IMAGES = "C:/Users/Shirajal/Documents/myprojects/images";
const PUBLIC_IMAGES = "public/images";

/**
 * Helper to skip already-converted .webp files and gracefully skip any image
 * that exceeds WebP's 16,383px dimension limit without aborting the Gulp task.
 */
async function convertFileList(baseDir, filterFn, quality) {
  const files = [];
  const walk = (dir) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const fullPath = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(fullPath);
      else if (filterFn(fullPath)) files.push(fullPath);
    }
  };
  walk(baseDir);

  let converted = 0;
  let skipped = 0;
  const failed = [];

  for (const filePath of files) {
    const rel = path.relative(baseDir, filePath);
    const outPath = path.join(
      PUBLIC_IMAGES,
      rel.replace(/\.(png|jpe?g)$/i, ".webp")
    );
    if (fs.existsSync(outPath)) {
      skipped++;
      continue;
    }

    await new Promise((resolve) => {
      const stream = gulp
        .src(filePath, { base: baseDir, encoding: false })
        .pipe(webp({ quality, method: 4 }))
        .on("error", (err) => {
          failed.push({ file: rel, reason: err.message });
          resolve();
        })
        .pipe(gulp.dest(PUBLIC_IMAGES))
        .on("end", () => {
          converted++;
          resolve();
        })
        .on("error", (err) => {
          failed.push({ file: rel, reason: err.message });
          resolve();
        });
      stream.resume();
    });
  }

  console.log(
    `[gulp-webp] Converted: ${converted}, Already existed: ${skipped}, Failed/Skipped: ${failed.length}`
  );
  for (const f of failed) {
    console.warn(`  - ${f.file}: ${f.reason.split("\n")[0]}`);
  }
}

export function convertFullScreenshots() {
  return convertFileList(
    EXTERNAL_PROJECTS_IMAGES,
    (p) => /-full\.(png|jpe?g)$/i.test(p),
    72
  );
}

export function convertPublicImages() {
  return convertFileList(
    PUBLIC_IMAGES,
    (p) => /\.(png|jpe?g)$/i.test(p) && !/noimage\.png$/i.test(p),
    78
  );
}

export default gulp.series(convertFullScreenshots, convertPublicImages);
