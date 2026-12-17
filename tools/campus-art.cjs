// Package the approved illustrations without resizing or filtering the artwork.
const sharp = require("sharp");
const path = require("node:path");
const fs = require("node:fs");
const root = path.join(__dirname, "..");
const dest = path.join(root, "assets", "campus");
fs.mkdirSync(dest, { recursive: true });

async function build() {
  for (const name of ["college", "campus", "pavilion", "lab"]) {
    const source = path.join(root, "output", "campus-art", name + ".png");
    const info = await sharp(source).webp({ quality: 94, effort: 5, smartSubsample: true })
      .toFile(path.join(dest, name + ".webp"));
    console.log(name, info.width, info.height, info.size);
  }
}

build();
