/* FOUNDRY-BUILT · Recipe Converter — Foundry Tools (web). Uses RecipeCore.
   Scale a recipe by servings + convert cooking units (volume<->weight by ingredient). */
(function () {
  "use strict";
  const { el } = RW;
  const app = document.getElementById("app");
  const VOL = Object.keys(RecipeCore.units.VOL), WT = Object.keys(RecipeCore.units.WT);

  function sel(id, opts, val) { const s = el("select", { id }); opts.forEach(u => s.append(el("option", { value: u, selected: u === val ? "" : null }, u))); return s; }

  function render() {
    app.replaceChildren(
      el("div.rw-card", null,
        el("h3", { style: { marginTop: 0 } }, "Scale by servings"),
        el("div.rw-grid.cols-2", null,
          el("div.rw-field", { style: { margin: 0 } }, el("label.rw-label", null, "Original servings"),
            el("input", { id: "from", type: "number", value: "4", min: "1", oninput: scale })),
          el("div.rw-field", { style: { margin: 0 } }, el("label.rw-label", null, "Desired servings"),
            el("input", { id: "to", type: "number", value: "6", min: "1", oninput: scale }))),
        el("p.rw-note", null, "Enter one ingredient amount per line (e.g. “200 flour”). Numbers are scaled."),
        el("textarea", { id: "ing", style: { minHeight: "120px" }, oninput: scale }),
        el("div", { id: "scaled", style: { marginTop: ".6rem" } })),
      el("div.rw-card", null,
        el("h3", { style: { marginTop: 0 } }, "Convert units"),
        el("div.rw-row", null,
          el("input", { id: "cq", type: "number", value: "2", step: "any", style: { maxWidth: "110px" }, oninput: conv }),
          sel("cf", [...VOL, ...WT], "cup"), el("span", null, "→"), sel("ct", [...VOL, ...WT], "g"),
          el("input", { id: "cing", type: "text", placeholder: "ingredient (e.g. flour)", oninput: conv, style: { maxWidth: "180px" } })),
        el("p", { id: "cout", style: { marginTop: ".7rem", fontSize: "1.15rem" } })));
    document.getElementById("rw-year").textContent = new Date().getFullYear();
    document.getElementById("ing").value = "200 flour\n100 sugar\n2 eggs";
    document.getElementById("cf").addEventListener("change", conv);
    document.getElementById("ct").addEventListener("change", conv);
    scale(); conv();
  }

  function scale() {
    const f = +document.getElementById("from").value || 1, t = +document.getElementById("to").value || 1;
    const lines = document.getElementById("ing").value.split("\n");
    const out = lines.filter(l => l.trim()).map(l => {
      const m = l.match(/^\s*([\d.]+)\s*(.*)$/);
      if (!m) return l;
      return RecipeCore.pretty(RecipeCore.scale(parseFloat(m[1]), f, t)) + " " + m[2];
    });
    document.getElementById("scaled").replaceChildren(
      el("label.rw-label", null, `Scaled (×${RecipeCore.pretty(t / f)})`),
      el("div.rw-out", { style: { padding: ".7rem", border: "1px solid var(--rw-line)", borderRadius: "9px", whiteSpace: "pre-wrap", fontFamily: "var(--rw-sans)" } }, out.join("\n")));
  }

  function conv() {
    const q = parseFloat(document.getElementById("cq").value);
    const from = document.getElementById("cf").value, to = document.getElementById("ct").value;
    const ing = document.getElementById("cing").value;
    const out = document.getElementById("cout");
    if (isNaN(q)) { out.textContent = ""; return; }
    try { out.innerHTML = `<b>${q} ${from}</b> = <b>${RecipeCore.pretty(RecipeCore.convert(q, from, to, ing))} ${to}</b>`; }
    catch (e) { out.innerHTML = `<span class="rw-err">${e.message}</span>`; }
  }

  render();
})();
