const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "assets");
const ok = /\.(jpe?g|png|webp|gif|avif|svg)$/i;
const out = {};

for (const d of fs.readdirSync(root, { withFileTypes: true })) {
  if (!d.isDirectory()) continue;
  out[d.name] = fs
    .readdirSync(path.join(root, d.name))
    .filter((f) => ok.test(f))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
}

fs.writeFileSync(path.join(root, "assets.json"), JSON.stringify(out, null, 1));

for (const k in out) console.log(k.padEnd(20), out[k].length);