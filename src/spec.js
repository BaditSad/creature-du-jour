// DESSINS EN ABRÉGÉ : « base & signe+mesures & ... ». fish et shark par mesures, g à main levée, =nom à partir d'un autre dessin
const draft = (id, text) => {
  const o = {}, parts = [], eyes = [], all = text.split("&"), add = (k, v) => (o[k] = o[k] ?? []).push(v); let base = "f", z = [1, 1], face = false;
  const R = n => rows(Array.from({ length: n[2] }, (_, i) => n[0] + i * n[1]), Array.from({ length: n[5] }, (_, i) => n[3] + i * n[4]), n[6]);
  for (const tok of all) { const k = tok[0], v = tok.slice(1), n = v.split(",").map(Number), put = d => (base === "f" || base === "s" ? add("extra", d) : parts.push(...d));
    if (k === "s" && !v) base = "s"; else if (k === "g" && !v) base = "g"; else if (k === "=") base = v;
    else if ("habu".includes(k)) o[{ u: "x0" }[k] ?? k] = n[0]; else if ("pkv".includes(k)) o[{ p: "ped", k: "th", v: "x1" }[k]] = n[0]; else if (k === "t") o.tail = v; else if (k === "N") o.pec = false;
    else if (k === "F") add("fins", n); else if (k === "B") add("bars", n); else if (k === "L") add("lines", n); else if (k === "M") for (let i = 0; i < n[2]; i++) add("bars", [n[0] + i * n[1], n[3]]);
    else if (k === "R") { o.dots = [...(o.dots ?? []), ...R(n)]; } else if (k === "E") { eyes.push(n); o.eye = n; } else if (k === "Y") put(tag(disc(...n, true), "eye"));
    else if (k === "D") put(disc(...n, true)); else if (k === "V") put([...disc(...n, true), ...disc(100 - n[0], n[1], n[2], true)]);
    else if (k === "G") { face = true; put(half(v)); } else if (k === "X") put(solid(v)); else if (k === "O") put(hole(v)); else if (k === "T") put(tube(v)); else if (k === "Q") put(pair(loop, v)); else if (k === "U") put(pair(tube, v));
    else if (k === "*") { face = true; put(star(...n)); } else if (k === "Z") z = n; else put(tag(solid(v), { K: "mark", J: "body", W: "glow", I: "tooth" }[k])); }
  const from = SHAPES[base], zoom = d => d.map(q => Object.assign(q.map((v, i) => (i ? v * z[(i + 1) % 2] : v)), { k: q.k }));
  SHAPES[id] = () => zoom(base === "f" ? fish(o) : base === "s" ? shark(o) : [...(from ? from() : []), ...parts]);
  if (from || base === "g") EYES[id] = (from ? EYES[base] ?? [] : eyes.flatMap(e => (face ? [e, [100 - e[0], e[1], e[2]]] : [e]))).map(e => [e[0] * z[0], e[1] * z[1], e[2] * Math.sqrt(z[0] * z[1])]);
  if (from) PART[id] = i => PART[base]?.(i) ?? (i ? "fin" : "body");
  if (face || FACE.has(base)) FACE.add(id);
};
