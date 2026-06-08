#!/usr/bin/env node
/* FOUNDRY-BUILT · Recipe — terminal surface. Zero deps.
     node cli.js 2 cup g flour      # convert 2 cups of flour to grams
     node cli.js 250 g oz           # 250 g -> oz
     node cli.js --scale 200 4 6    # scale 200 (units) from 4 servings to 6 */
const core = require("./core.js");
const a = process.argv.slice(2);
try {
  if (a[0] === "--scale") {
    const [qty, from, to] = [parseFloat(a[1]), parseFloat(a[2]), parseFloat(a[3])];
    console.log(core.pretty(core.scale(qty, from, to)));
  } else {
    const [qty, from, to, ...ing] = a;
    console.log(core.pretty(core.convert(parseFloat(qty), from, to, ing.join(" "))) + " " + to);
  }
} catch (e) { console.error("Error:", e.message); process.exit(1); }
