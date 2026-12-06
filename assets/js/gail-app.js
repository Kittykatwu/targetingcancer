// Archery Rx — Gail model risk calculator page (UI). The math lives in gail.js.
// Runs entirely in the browser: no answers are stored, logged, or sent anywhere.
(function () {
  "use strict";

  var root = document.getElementById("gail-app");
  if (!root || !window.GAIL_I18N || !window.ArxGail) return;

  var lang = /^zh/i.test(document.documentElement.lang || "") ? "zh" : "en";
  var T = window.GAIL_I18N[lang];
  var checklistHref = root.getAttribute("data-checklist-href") || "../risk-assessment/";
  var answers = {};
  var formEl, resultsEl, stopEl, gatedEls = [];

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
  function pct(v) { return v < 0.05 ? "<0.1%" : v.toFixed(1) + "%"; }
  function allQs() { var out = []; T.sections.forEach(function (s) { out = out.concat(s.qs); }); return out; }
  function isVisible(q) { return !q.showIf || q.showIf[1].indexOf(answers[q.showIf[0]]) >= 0; }
  function stopped() { return answers.history === "yes" || answers.brca === "yes"; }

  function buildQuestion(q) {
    var id = "g-" + q.id, errId = id + "-err", hintId = q.hint ? id + "-hint" : null;
    var err = h("p", { class: "q-error", id: errId, hidden: true, role: "alert", text: T.ui.required });
    var described = [hintId, errId].filter(Boolean).join(" ");
    if (q.type === "age") {
      var sel = h("select", { id: id + "-input", name: q.id, "aria-describedby": described }, [h("option", { value: "", text: q.placeholder })]);
      for (var a = window.ArxGail.MIN_AGE; a <= window.ArxGail.MAX_AGE; a++) sel.appendChild(h("option", { value: String(a), text: fmt(T.ui.years, { n: a }) }));
      sel.addEventListener("change", function () { answers[q.id] = sel.value || undefined; err.hidden = true; });
      return h("div", { class: "q", id: id, "data-q": q.id }, [
        h("label", { for: id + "-input", text: q.label }),
        q.hint ? h("p", { class: "hint", id: hintId, text: q.hint }) : null,
        h("div", { class: "opts" }, [sel]), err
      ]);
    }
    var opts = h("div", { class: "opts" });
    q.options.forEach(function (o) {
      var r = h("input", { type: "radio", name: q.id, value: o[0] });
      r.addEventListener("change", function () { answers[q.id] = o[0]; err.hidden = true; refresh(); });
      opts.appendChild(h("label", { class: "opt" }, [r, h("span", { text: o[1] })]));
    });
    return h("fieldset", { class: "q", id: id, "data-q": q.id, "aria-describedby": described }, [
      h("legend", { text: q.label }),
      q.hint ? h("p", { class: "hint", id: hintId, text: q.hint }) : null,
      opts, err
    ]);
  }

  function refresh() {
    allQs().forEach(function (q) {
      var el = document.getElementById("g-" + q.id);
      if (!el) return;
      var vis = isVisible(q);
      el.hidden = !vis;
      if (!vis && answers[q.id] != null) {
        delete answers[q.id];
        Array.prototype.forEach.call(el.querySelectorAll("input[type=radio]"), function (r) { r.checked = false; });
      }
    });
    var stop = stopped();
    gatedEls.forEach(function (el) { el.hidden = stop; });
    stopEl.hidden = !stop;
    if (stop) {
      stopEl.querySelector("p").textContent = answers.history === "yes" ? T.ui.stopHistory : T.ui.stopBrca;
    }
  }

  function build() {
    root.innerHTML = "";
    formEl = h("form", { novalidate: true, "aria-label": T.results.title });
    T.sections.forEach(function (s, i) {
      var sec = h("section", { class: "gail-section", "data-section": i }, [h("h2", { class: "step-title", text: s.title })]);
      s.qs.forEach(function (q) { sec.appendChild(buildQuestion(q)); });
      formEl.appendChild(sec);
      if (i === 0) {
        stopEl = h("div", { class: "callout callout-alert", hidden: true, role: "status" }, [
          h("p", {}), h("p", {}, [h("a", { href: checklistHref, text: T.ui.checklistLink })])
        ]);
        formEl.appendChild(stopEl);
      } else gatedEls.push(sec);
    });
    var nav = h("div", { class: "step-nav" }, [h("span"), h("button", { type: "submit", class: "btn btn-primary", text: T.ui.calculate })]);
    gatedEls.push(nav);
    formEl.appendChild(nav);
    formEl.addEventListener("submit", function (e) { e.preventDefault(); if (!stopped() && validate()) showResults(); });

    resultsEl = h("div", { class: "results", hidden: true, "aria-live": "polite" });
    root.appendChild(formEl);
    root.appendChild(resultsEl);
    refresh();
  }

  function validate() {
    var first = null;
    allQs().forEach(function (q) {
      if (!isVisible(q)) return;
      var el = document.getElementById("g-" + q.id);
      var missing = answers[q.id] == null || answers[q.id] === "";
      el.querySelector(".q-error").hidden = !missing;
      if (missing && !first) first = el;
    });
    if (first) {
      first.scrollIntoView({ block: "center" });
      var f = first.querySelector("input, select");
      if (f) f.focus({ preventScroll: true });
      return false;
    }
    return true;
  }

  function engineInput() {
    var race = answers.race === "hispanic" ? answers.hisp
      : answers.race === "asian" ? answers.asian
      : (answers.race === "aian" || answers.race === "unknown") ? "other" : answers.race;
    return {
      age: Number(answers.age), race: race, biopsy: answers.biopsy, nBiopsies: answers.nBiopsies,
      hyperplasia: answers.hyperplasia, menarche: answers.menarche, firstBirth: answers.firstBirth, relatives: answers.relatives
    };
  }

  function showResults() {
    var input = engineInput();
    var r = window.ArxGail.compute(input);
    var R = T.results;
    resultsEl.innerHTML = "";

    var tiles = h("div", { class: "gail-tiles" });
    R.tiles.forEach(function (t) {
      tiles.appendChild(h("div", { class: "gail-tile" }, [
        h("p", { class: "gail-label", text: t.label }),
        h("p", { class: "gail-value", text: pct(r[t.key]) }),
        h("p", { class: "gail-sub", text: t.sub }),
        h("p", { class: "gail-avg", text: fmt(R.avgLabel, { v: pct(r[t.avg]) }) })
      ]));
    });

    var isAsian = ["chinese", "japanese", "filipino", "hawaiian", "pacific", "other_asian"].indexOf(input.race) >= 0;
    var caveat = null;
    if (lang === "zh") caveat = h("div", { class: "callout callout-warn result-block" }, [h("h3", { text: R.chinaTitle }), h("p", { text: R.china })]);
    else if (isAsian) caveat = h("div", { class: "callout callout-warn result-block" }, [h("h3", { text: R.asianTitle }), h("p", { text: R.asian })]);

    var answerList = h("ul", { class: "gail-answers" });
    allQs().forEach(function (q) {
      if (!isVisible(q) || q.id === "history" || q.id === "brca") return;
      var v = answers[q.id], shown = q.type === "age" ? fmt(T.ui.years, { n: v }) : (q.options.filter(function (o) { return o[0] === v; })[0] || [, v])[1];
      answerList.appendChild(h("li", {}, [h("span", { text: q.label }), h("b", { text: shown })]));
    });

    var printBtn = h("button", { type: "button", class: "btn btn-primary", text: R.print });
    printBtn.addEventListener("click", function () { window.print(); });
    var editBtn = h("button", { type: "button", class: "btn", text: R.edit });
    editBtn.addEventListener("click", function () { resultsEl.hidden = true; formEl.hidden = false; formEl.querySelector(".gail-section").scrollIntoView({ block: "start" }); });
    var restartBtn = h("button", { type: "button", class: "btn", text: R.restart });
    restartBtn.addEventListener("click", function () { answers = {}; gatedEls = []; build(); root.scrollIntoView({ block: "start" }); });

    [
      h("h2", { class: "step-title", tabindex: "-1", text: R.title }),
      tiles,
      h("p", { class: "result-block", text: fmt(R.summary, { five: pct(r.fiveYear), life: pct(r.lifetime), fiveAvg: pct(r.fiveYearAvg), lifeAvg: pct(r.lifetimeAvg) }) }),
      caveat,
      h("div", { class: "result-block" }, [h("h3", { text: R.nextTitle }), h("ul", {}, R.next.map(function (t) { return h("li", { text: t }); })),
        h("p", {}, [h("a", { class: "link-arrow", href: checklistHref, text: R.checklist })])]),
      h("div", { class: "result-block" }, [h("h3", { text: R.answersTitle }), answerList]),
      h("div", { class: "result-block" }, [h("h3", { text: R.notesTitle }), h("ul", { class: "small" }, R.notes.map(function (t) { return h("li", { text: t }); }))]),
      h("div", { class: "result-actions" }, [printBtn, editBtn, restartBtn])
    ].forEach(function (el) { if (el) resultsEl.appendChild(el); });

    formEl.hidden = true;
    resultsEl.hidden = false;
    var title = resultsEl.querySelector("h2");
    root.scrollIntoView({ block: "start" });
    title.focus({ preventScroll: true });
  }

  build();
})();
