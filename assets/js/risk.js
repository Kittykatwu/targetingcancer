// Archery Rx — breast cancer risk checklist engine.
// Runs entirely in the browser: no answers are stored, logged, or sent anywhere.
// Text comes from risk-i18n.js; the page's <html lang> picks English or Chinese.
(function () {
  "use strict";

  var HIGH_KEYS = ["atypia", "radiation", "mutation_self", "mutation_relative", "fdr2", "fdr_young", "same_side", "ovarian", "male_bc", "panc_pros", "ashkenazi_fh"];
  var MODIFIABLE = ["hrt", "overweight", "alcohol", "activity"];
  var NOTABLE_ADD = ["fdr1", "dense", "benign_biopsy", "hrt", "ashkenazi"];

  // Pure scoring function (exported for testing as window.ArxRisk.compute).
  function compute(a) {
    var high = [], add = [], unsure = [];
    var hasFdr = a.fdr === "1" || a.fdr === "2";
    var post = a.meno === "yes";

    if (a.biopsy === "atypia") high.push("atypia");
    if (a.radiation === "yes") high.push("radiation");
    if (a.mutation === "self") high.push("mutation_self");
    if (a.mutation === "relative") high.push("mutation_relative");
    if (a.fdr === "2") high.push("fdr2");
    if (hasFdr && a.fdr_young === "yes") high.push("fdr_young");
    if (a.same_side === "yes") high.push("same_side");
    if (a.ovarian === "yes") high.push("ovarian");
    if (a.male_bc === "yes") high.push("male_bc");
    if (a.panc_pros === "yes") high.push("panc_pros");
    var familyHistory = hasFdr || a.same_side === "yes" || a.ovarian === "yes" || a.male_bc === "yes";
    if (a.ashkenazi === "yes") (familyHistory ? high : add).push(familyHistory ? "ashkenazi_fh" : "ashkenazi");

    if (a.fdr === "1" && a.fdr_young !== "yes") add.push("fdr1");
    if (a.dense === "yes") add.push("dense");
    if (a.biopsy === "benign") add.push("benign_biopsy");
    if (a.menarche === "lt12") add.push("menarche");
    if (a.births === "none") add.push("births_none");
    if (a.births === "ge30") add.push("births_late");
    if (post && a.late_meno === "yes") add.push("late_meno");
    if (post && a.hrt === "recent") add.push("hrt");
    if (post && a.overweight === "yes") add.push("overweight");
    if (a.alcohol === "7+") add.push("alcohol");
    if (a.activity === "lt150") add.push("activity");

    if (a.radiation === "unsure") unsure.push("radiation");
    if (a.mutation === "unsure") unsure.push("mutation");
    if (hasFdr && a.fdr_young === "unsure") unsure.push("fdr_young");
    if (["same_side", "ovarian", "male_bc", "panc_pros"].some(function (k) { return a[k] === "unsure"; })) unsure.push("family");
    if (a.biopsy === "unsure") unsure.push("biopsy");
    if (a.dense === "unsure") unsure.push("dense");
    if (post && a.hrt === "unsure") unsure.push("hrt");

    var tier;
    if (a.prior_bc === "yes") tier = "survivor";
    else if (high.length) tier = "high";
    else if (add.some(function (k) { return NOTABLE_ADD.indexOf(k) >= 0; }) || add.length >= 3) tier = "some";
    else tier = "routine";

    return {
      tier: tier,
      high: high,
      add: add.filter(function (k) { return MODIFIABLE.indexOf(k) < 0; }),
      modifiable: add.filter(function (k) { return MODIFIABLE.indexOf(k) >= 0; }),
      unsure: unsure,
      age: Number(a.age)
    };
  }
  window.ArxRisk = { compute: compute, HIGH_KEYS: HIGH_KEYS };

  var root = document.getElementById("risk-app");
  if (!root || !window.RISK_I18N) return;

  var lang = /^zh/i.test(document.documentElement.lang || "") ? "zh" : "en";
  var T = window.RISK_I18N[lang];
  var programHref = root.getAttribute("data-program-href") || "../program/";
  var answers = {};
  var stepIdx = 0;
  var stepEls = [];
  var formEl, resultsEl;

  function h(tag, attrs, kids) {
    var el = document.createElement(tag);
    if (attrs) for (var k in attrs) {
      if (!Object.prototype.hasOwnProperty.call(attrs, k) || attrs[k] == null || attrs[k] === false) continue;
      if (k === "text") el.textContent = attrs[k];
      else if (k === "class") el.className = attrs[k];
      else el.setAttribute(k, attrs[k] === true ? "" : attrs[k]);
    }
    (kids || []).forEach(function (c) { if (c) el.appendChild(typeof c === "string" ? document.createTextNode(c) : c); });
    return el;
  }
  function fmt(s, o) { return String(s).replace(/\{(\w+)\}/g, function (m, k) { return o[k] != null ? o[k] : m; }); }
  function isVisible(q) { return !q.showIf || q.showIf[1].indexOf(answers[q.showIf[0]]) >= 0; }

  function buildQuestion(q) {
    var wrapId = "q-" + q.id;
    var hintId = q.hint ? wrapId + "-hint" : null;
    var errId = wrapId + "-err";
    var err = h("p", { class: "q-error", id: errId, hidden: true, role: "alert" });
    var box;

    if (q.type === "number") {
      var input = h("input", { type: "number", id: wrapId + "-input", name: q.id, min: q.min, max: q.max, inputmode: "numeric", autocomplete: "off", "aria-describedby": [hintId, errId].filter(Boolean).join(" ") });
      input.addEventListener("input", function () { answers[q.id] = input.value; err.hidden = true; });
      box = h("div", { class: "q", id: wrapId, "data-q": q.id }, [
        h("label", { for: wrapId + "-input", text: q.label }),
        q.hint ? h("p", { class: "hint", id: hintId, text: q.hint }) : null,
        h("div", { class: "opts" }, [input, h("span", { class: "muted", style: "align-self:center", text: T.ui.years })]),
        err
      ]);
      return box;
    }

    var opts = h("div", { class: "opts" });
    q.options.forEach(function (o) {
      var r = h("input", { type: "radio", name: q.id, value: o[0] });
      r.addEventListener("change", function () { answers[q.id] = o[0]; err.hidden = true; refreshVisibility(); });
      opts.appendChild(h("label", { class: "opt" }, [r, h("span", { text: o[1] })]));
    });
    box = h("fieldset", { class: "q", id: wrapId, "data-q": q.id, "aria-describedby": [hintId, errId].filter(Boolean).join(" ") }, [
      h("legend", { text: q.label }),
      q.hint ? h("p", { class: "hint", id: hintId, text: q.hint }) : null,
      opts,
      q.type === "bmi" ? buildBmiHelper() : null,
      err
    ]);
    return box;
  }

  function buildBmiHelper() {
    var B = T.bmi;
    var out = h("p", { class: "bmi-out", "aria-live": "polite" });
    var inputs = [];
    var row = h("div", { class: "bmi-row" });
    var fieldsNeeded = B.units === "imperial" ? [0, 1, 2] : [0, 2];
    fieldsNeeded.forEach(function (i) {
      var inp = h("input", { type: "number", min: "0", step: "any", inputmode: "decimal" });
      inputs[i] = inp;
      inp.addEventListener("input", calc);
      row.appendChild(h("label", null, [B.labels[i] || " ", inp]));
    });
    function calc() {
      var bmi = null;
      if (B.units === "imperial") {
        var inches = (Number(inputs[0].value) || 0) * 12 + (Number(inputs[1].value) || 0);
        var lb = Number(inputs[2].value) || 0;
        if (inches > 30 && lb > 50) bmi = 703 * lb / (inches * inches);
      } else {
        var m = (Number(inputs[0].value) || 0) / 100;
        var kg = Number(inputs[2].value) || 0;
        if (m > 0.8 && kg > 20) bmi = kg / (m * m);
      }
      out.textContent = bmi ? fmt(B.result, { bmi: bmi.toFixed(1) }) : "";
    }
    return h("details", { class: "bmi-helper" }, [h("summary", { text: B.summary }), row, out]);
  }

  function refreshVisibility() {
    T.steps.forEach(function (s) {
      s.qs.forEach(function (q) {
        var el = document.getElementById("q-" + q.id);
        if (!el) return;
        var vis = isVisible(q);
        el.hidden = !vis;
        if (!vis) {
          delete answers[q.id];
          Array.prototype.forEach.call(el.querySelectorAll("input[type=radio]"), function (r) { r.checked = false; });
        }
      });
    });
  }

  function build() {
    root.innerHTML = "";
    var progress = h("div", { class: "progress", "aria-hidden": "true" });
    T.steps.forEach(function () { progress.appendChild(h("span")); });
    formEl = h("form", { novalidate: true, "aria-label": T.steps[0].title });
    formEl.appendChild(progress);

    T.steps.forEach(function (s, i) {
      var sec = h("section", { class: "step", hidden: i !== 0, "data-step": i }, [
        h("p", { class: "step-count", text: fmt(T.ui.step, { n: i + 1, total: T.steps.length }) }),
        h("h2", { class: "step-title", tabindex: "-1", text: s.title }),
        s.intro ? h("p", { class: "muted", text: s.intro }) : null
      ]);
      s.qs.forEach(function (q) { sec.appendChild(buildQuestion(q)); });
      var back = h("button", { type: "button", class: "btn", text: T.ui.back });
      var next = h("button", { type: "submit", class: "btn btn-primary", text: i === T.steps.length - 1 ? T.ui.see : T.ui.next });
      if (i === 0) back.style.visibility = "hidden";
      back.addEventListener("click", function () { go(i - 1); });
      sec.appendChild(h("div", { class: "step-nav" }, [back, next]));
      stepEls.push(sec);
      formEl.appendChild(sec);
    });

    formEl.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!validate(stepIdx)) return;
      if (stepIdx < T.steps.length - 1) go(stepIdx + 1);
      else showResults();
    });

    resultsEl = h("div", { class: "results", hidden: true, "aria-live": "polite" });
    root.appendChild(formEl);
    root.appendChild(resultsEl);
    refreshVisibility();
    updateProgress();
  }

  function updateProgress() {
    var bars = formEl.querySelectorAll(".progress span");
    for (var i = 0; i < bars.length; i++) bars[i].className = i <= stepIdx ? "is-done" : "";
  }

  function go(i) {
    stepEls[stepIdx].hidden = true;
    stepIdx = Math.max(0, Math.min(i, stepEls.length - 1));
    stepEls[stepIdx].hidden = false;
    updateProgress();
    var title = stepEls[stepIdx].querySelector(".step-title");
    root.scrollIntoView({ behavior: "smooth", block: "start" });
    if (title) title.focus({ preventScroll: true });
  }

  function validate(i) {
    var firstBad = null;
    T.steps[i].qs.forEach(function (q) {
      if (!isVisible(q)) return;
      var box = document.getElementById("q-" + q.id);
      var err = box.querySelector(".q-error");
      var msg = null;
      if (q.type === "number") {
        var v = Number(answers[q.id]);
        if (answers[q.id] === undefined || answers[q.id] === "" || isNaN(v)) msg = T.ui.ageRange;
        else if (v < 18) msg = T.ui.under18;
        else if (v > (q.max || 110)) msg = T.ui.ageRange;
      } else if (!answers[q.id]) {
        msg = T.ui.required;
      }
      err.hidden = !msg;
      err.textContent = msg || "";
      if (msg && !firstBad) firstBad = box;
    });
    if (firstBad) {
      firstBad.scrollIntoView({ behavior: "smooth", block: "center" });
      var f = firstBad.querySelector("input");
      if (f) f.focus({ preventScroll: true });
      return false;
    }
    return true;
  }

  function factorList(keys, withTip) {
    var ul = h("ul", { class: "factor-list" });
    keys.forEach(function (k) {
      var f = T.factors[k];
      if (!f) return;
      ul.appendChild(h("li", null, [h("b", { text: f.t }), h("span", { text: withTip && f.tip ? f.d + " " + f.tip : f.d })]));
    });
    return ul;
  }

  function block(title, content) {
    return h("section", { class: "result-block" }, [h("h3", { text: title })].concat(content));
  }

  function showResults() {
    var r = compute(answers);
    var H = T.headings;
    var tier = T.tiers[r.tier];
    resultsEl.innerHTML = "";

    var heading = h("h2", { tabindex: "-1", text: tier.t });
    resultsEl.appendChild(h("div", { class: "result-tier tier-" + r.tier }, [heading, h("p", { text: tier.d })]));

    var nextUl = h("ul");
    T.next[r.tier].forEach(function (t) { nextUl.appendChild(h("li", { text: t })); });
    var nextKids = [nextUl];
    if (r.tier === "survivor") nextKids.push(h("p", null, [h("a", { class: "link-arrow", href: programHref, text: T.programLink })]));
    resultsEl.appendChild(block(H.next, nextKids));

    if (r.high.length) resultsEl.appendChild(block(H.high, [factorList(r.high)]));
    if (r.add.length) resultsEl.appendChild(block(H.add, [factorList(r.add)]));
    if (r.modifiable.length) resultsEl.appendChild(block(H.mod, [factorList(r.modifiable, true)]));
    if (r.unsure.length) {
      var uu = h("ul");
      r.unsure.forEach(function (k) { uu.appendChild(h("li", { text: T.unsure[k] })); });
      resultsEl.appendChild(block(H.unsure, [uu]));
    }

    if (r.tier !== "survivor") {
      var S = T.screening;
      var scr = [h("p", { text: r.age < 40 ? S.under40 : r.age <= 74 ? S.mid : S.over74 })];
      if (r.tier === "high") scr.push(h("p", { text: S.high }));
      if (S.local) scr.push(h("p", { text: S.local }));
      resultsEl.appendChild(block(H.screening, scr));
    }

    resultsEl.appendChild(h("div", { class: "callout callout-alert result-block" }, [h("h3", { text: H.symptoms }), h("p", { text: T.symptoms })]));

    if (r.tier === "routine" || r.tier === "some") {
      resultsEl.appendChild(h("div", { class: "callout result-block" }, [
        h("h3", { text: H.number }),
        h("p", { text: T.number.text }),
        h("p", null, [h("a", { class: "link-arrow print-url", href: T.number.href, target: "_blank", rel: "noopener", text: T.number.link })])
      ]));
    }

    resultsEl.appendChild(block(H.about, [h("p", { class: "muted", text: T.about })]));

    var printBtn = h("button", { type: "button", class: "btn btn-primary", text: T.ui.print });
    printBtn.addEventListener("click", function () { window.print(); });
    var restartBtn = h("button", { type: "button", class: "btn", text: T.ui.restart });
    restartBtn.addEventListener("click", function () {
      answers = {}; stepIdx = 0; stepEls = [];
      build();
      root.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    resultsEl.appendChild(h("div", { class: "result-actions" }, [printBtn, restartBtn]));

    formEl.hidden = true;
    resultsEl.hidden = false;
    root.scrollIntoView({ behavior: "smooth", block: "start" });
    heading.focus({ preventScroll: true });
  }

  build();
})();
