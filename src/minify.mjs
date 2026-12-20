import fs from "fs";
import { transformSync } from "esbuild";
const r = transformSync(fs.readFileSync("ship.js", "utf8"), { minifyWhitespace: true, minifySyntax: true, minifyIdentifiers: true, charset: "utf8", format: "esm", treeShaking: true, target: "es2022", lineLimit: 400 });
fs.writeFileSync("../widget/widget.js", r.code);
