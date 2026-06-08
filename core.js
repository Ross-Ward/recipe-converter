/* FOUNDRY-BUILT · Recipe — shared core engine (pure, zero dependencies).
   Scale by servings and convert cooking units, including volume<->weight via
   per-ingredient density. UMD: window.RecipeCore / require. */
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.RecipeCore = factory();
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";
  // volume units in millilitres
  const VOL = { tsp: 4.92892, tbsp: 14.7868, floz: 29.5735, cup: 236.588, ml: 1, l: 1000, pint: 473.176, quart: 946.353 };
  // weight units in grams
  const WT = { g: 1, kg: 1000, oz: 28.3495, lb: 453.592 };
  // density g/ml for common ingredients (default 1 = water)
  const DENSITY = {
    water: 1, milk: 1.03, flour: 0.53, "bread flour": 0.55, sugar: 0.85, "brown sugar": 0.93,
    "powdered sugar": 0.56, butter: 0.911, oil: 0.92, honey: 1.42, salt: 1.2, rice: 0.85,
    cocoa: 0.41, oats: 0.41, cornstarch: 0.54, "baking soda": 2.2
  };
  const density = name => {
    if (!name) return 1;
    const k = name.toLowerCase().trim();
    if (DENSITY[k] != null) return DENSITY[k];
    for (const d in DENSITY) if (k.includes(d)) return DENSITY[d];
    return 1;
  };

  const kind = u => VOL[u] != null ? "vol" : WT[u] != null ? "wt" : null;

  function convert(qty, from, to, ingredient) {
    const kf = kind(from), kt = kind(to);
    if (!kf || !kt) throw new Error("Unknown unit: " + (!kf ? from : to));
    if (kf === kt) {
      const tbl = kf === "vol" ? VOL : WT;
      return qty * tbl[from] / tbl[to];
    }
    const d = density(ingredient); // g per ml
    if (kf === "vol") { const ml = qty * VOL[from]; const g = ml * d; return g / WT[to]; }
    const g = qty * WT[from]; const ml = g / d; return ml / VOL[to];
  }

  const scale = (qty, fromServings, toServings) => qty * (toServings / fromServings);

  // nice fraction-ish rounding for display
  function pretty(n) {
    if (!isFinite(n)) return "—";
    const rounded = Math.round(n * 100) / 100;
    return (rounded % 1 === 0) ? String(rounded) : rounded.toFixed(2).replace(/0$/, "");
  }

  return { convert, scale, pretty, units: { VOL, WT }, DENSITY };
});
