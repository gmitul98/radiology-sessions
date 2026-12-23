// Question bank mode for Practice Questions pages.
// Turns "## Question N" sections (a [!question] callout + a [!success] answer callout) into
// one-question-at-a-time cards: pick an answer, Submit, see right/wrong and the explanation.
// Results are saved in this browser (localStorage) and summarised on every bank and on the
// Practice Questions Home page.
;(function () {
  var STORE = "qbank:v1"

  function load() {
    try { return JSON.parse(localStorage.getItem(STORE) || "{}") } catch (e) { return {} }
  }
  function save(db) {
    try { localStorage.setItem(STORE, JSON.stringify(db)) } catch (e) {}
  }
  function pageKey(path) {
    return decodeURIComponent(path || location.pathname).replace(/\.html$/, "").replace(/\/+$/, "").replace(/\/index$/, "")
  }
  function el(tag, cls, text) {
    var e = document.createElement(tag)
    if (cls) e.className = cls
    if (text != null) e.textContent = text
    return e
  }
  function sameSet(a, b) {
    if (a.length !== b.length) return false
    var s = a.slice().sort().join(""), t = b.slice().sort().join("")
    return s === t
  }
  function bankSummary(rec) {
    var ids = Object.keys(rec || {}), right = 0
    ids.forEach(function (k) { if (rec[k].correct) right++ })
    return { answered: ids.length, right: right }
  }

  // ---------- question bank pages ----------
  function buildBank(article) {
    var heads = Array.prototype.filter.call(article.querySelectorAll("h2"), function (h) {
      return /^Question\s+\d+/i.test(h.textContent.trim())
    })
    if (!heads.length || article.dataset.qbank === "1") return
    article.dataset.qbank = "1"

    var key = pageKey()
    var db = load()
    db[key] = db[key] || {}
    var items = []

    heads.forEach(function (h, i) {
      // gather nodes from this heading until the next question heading
      var nodes = [], n = h.nextSibling, stop = heads[i + 1] || null
      while (n && n !== stop) { nodes.push(n); n = n.nextSibling }
      var wrap = el("div", "qb-item")
      h.parentNode.insertBefore(wrap, h)
      wrap.appendChild(h)
      nodes.forEach(function (x) { wrap.appendChild(x) })
      Array.prototype.forEach.call(wrap.querySelectorAll("hr"), function (x) { x.remove() })
      Array.prototype.forEach.call(wrap.querySelectorAll(".contains-task-list"), function (x) { x.remove() })

      var q = wrap.querySelector('.callout[data-callout="question"]')
      var a = wrap.querySelector('.callout[data-callout="success"]')
      if (!q || !a) { items.push({ wrap: wrap, broken: true }); return }

      var idEl = q.querySelector(".callout-title-inner")
      var id = (idEl ? idEl.textContent.trim() : "") || h.textContent.trim()

      // correct answer(s) from "Answer: F." / "Answer: A, C"
      var m = a.querySelector(".callout-content").textContent.match(/Answer:?\s*([A-H](?:\s*(?:,|and|&|\/)\s*[A-H])*)\b/)
      var correct = m ? m[1].match(/[A-H]/g) : []

      // choices: bullet list "**A.** text", or a bare "A. B. C. D." line under image choices
      var choices = []
      var content = q.querySelector(".callout-content")
      var lis = content.querySelectorAll("li")
      Array.prototype.forEach.call(lis, function (li) {
        var mm = li.textContent.trim().match(/^([A-H])[.)]\s*/)
        if (mm) choices.push({ letter: mm[1], node: li })
      })
      if (!choices.length) {
        Array.prototype.forEach.call(content.querySelectorAll("p"), function (p) {
          if (choices.length) return
          if (/^\s*([A-H][.)]\s*)+$/.test(p.textContent)) {
            p.textContent.match(/[A-H]/g).forEach(function (L) { choices.push({ letter: L, node: null }) })
            p.remove()
          } else {
            // letters tacked onto the end of the question: "...which structure? A. B. C. D."
            var tail = p.textContent.match(/(\s[A-H][.)]){2,}\s*$/)
            var last = p.lastChild
            if (tail && last && last.nodeType === 3 && last.textContent.length >= tail[0].length) {
              tail[0].match(/[A-H]/g).forEach(function (L) { choices.push({ letter: L, node: null }) })
              last.textContent = last.textContent.slice(0, last.textContent.length - tail[0].length)
            }
          }
        })
      }

      // answer panel: hide until submitted, and open it (no folding)
      a.classList.add("qb-answer")
      a.classList.remove("is-collapsed")
      var t = a.querySelector(".callout-title-inner")
      if (t) t.textContent = "Explanation"

      var bar = el("div", "qb-actions")
      var submit = el("button", "qb-btn qb-submit", "Submit")
      var verdict = el("span", "qb-verdict")
      bar.appendChild(submit); bar.appendChild(verdict)
      q.after(bar)

      var item = { wrap: wrap, id: id, correct: correct, choices: choices, picked: [], answer: a, submit: submit, verdict: verdict, multi: correct.length > 1 }

      // render choices as buttons
      if (choices.length) {
        var list = el("div", "qb-choices")
        choices.forEach(function (c) {
          var b = el("button", "qb-choice")
          b.type = "button"
          b.dataset.letter = c.letter
          if (c.node) {
            b.innerHTML = c.node.innerHTML
          } else {
            b.textContent = c.letter
            b.classList.add("qb-letter-only")
          }
          b.addEventListener("click", function () { pick(item, c.letter) })
          c.button = b
          list.appendChild(b)
        })
        var ul = lis.length ? lis[0].closest("ul,ol") : null
        if (ul && choices[0].node) ul.replaceWith(list)
        else content.appendChild(list)
        if (item.multi) bar.insertBefore(el("span", "qb-hint", "Choose " + correct.length), verdict)
      }
      if (!choices.length || !correct.length) {
        submit.textContent = "Show answer"
      }
      submit.addEventListener("click", function () { doSubmit(item) })
      items.push(item)

      // restore a previous attempt
      var prev = db[key][id]
      if (prev) { item.picked = prev.picked || []; reveal(item, prev, false) }
    })

    function pick(item, L) {
      if (item.done) return
      if (item.multi) {
        var i = item.picked.indexOf(L)
        if (i >= 0) item.picked.splice(i, 1); else item.picked.push(L)
      } else item.picked = [L]
      item.choices.forEach(function (c) { c.button.classList.toggle("qb-picked", item.picked.indexOf(c.button.dataset.letter) >= 0) })
    }

    function doSubmit(item) {
      if (item.done) return
      if (item.choices.length && item.correct.length) {
        if (!item.picked.length) { item.verdict.textContent = "Pick an answer first"; return }
        var ok = sameSet(item.picked, item.correct)
        record(item, { picked: item.picked.slice(), correct: ok })
        reveal(item, { correct: ok }, true)
      } else {
        // no answer key found: show the answer and let the reader grade themselves
        item.answer.classList.add("qb-show")
        item.verdict.innerHTML = ""
        var y = el("button", "qb-btn qb-self-right", "I got it right"), n = el("button", "qb-btn qb-self-wrong", "I got it wrong")
        y.onclick = function () { record(item, { picked: [], correct: true, self: true }); reveal(item, { correct: true }, true) }
        n.onclick = function () { record(item, { picked: [], correct: false, self: true }); reveal(item, { correct: false }, true) }
        item.verdict.appendChild(y); item.verdict.appendChild(n)
        item.submit.style.display = "none"
      }
    }

    function record(item, r) {
      var db2 = load(); db2[key] = db2[key] || {}
      var old = db2[key][item.id]
      r.attempts = (old && old.attempts || 0) + 1
      r.at = Date.now()
      db2[key][item.id] = r
      save(db2)
      db = db2
      updateHeader()
    }

    function reveal(item, r, scroll) {
      item.done = true
      item.wrap.classList.add(r.correct ? "qb-right" : "qb-wrong")
      item.wrap.classList.remove(r.correct ? "qb-wrong" : "qb-right")
      item.answer.classList.add("qb-show")
      item.submit.style.display = "none"
      item.choices.forEach(function (c) {
        var L = c.button.dataset.letter
        c.button.disabled = true
        c.button.classList.toggle("qb-picked", item.picked.indexOf(L) >= 0)
        if (item.correct.indexOf(L) >= 0) c.button.classList.add("qb-is-correct")
        else if (item.picked.indexOf(L) >= 0) c.button.classList.add("qb-is-wrong")
      })
      item.verdict.textContent = r.correct ? "✓ Correct" : (item.correct.length ? "✗ Incorrect · answer " + item.correct.join(", ") : "✗ Marked wrong")
      item.verdict.className = "qb-verdict " + (r.correct ? "ok" : "bad")
      if (scroll) item.answer.scrollIntoView({ behavior: "smooth", block: "nearest" })
      paintDots()
    }

    function resetItem(item) {
      item.done = false; item.picked = []
      item.wrap.classList.remove("qb-right", "qb-wrong")
      item.answer.classList.remove("qb-show")
      item.submit.style.display = ""
      item.verdict.textContent = ""; item.verdict.className = "qb-verdict"
      item.choices.forEach(function (c) { c.button.disabled = false; c.button.className = "qb-choice" + (c.node ? "" : " qb-letter-only") })
    }

    // ---------- toolbar: progress, navigation, filters ----------
    var good = null
    good = items.filter(function (x) { return !x.broken })
    var first = good.length ? good[0].wrap : heads[0]
    var panel = el("div", "qb-panel")
    var stats = el("div", "qb-stats")
    var dots = el("div", "qb-dots")
    var nav = el("div", "qb-nav")
    var prevB = el("button", "qb-btn", "← Previous"), pos = el("span", "qb-pos"), nextB = el("button", "qb-btn", "Next →")
    nav.appendChild(prevB); nav.appendChild(pos); nav.appendChild(nextB)
    var tools = el("div", "qb-tools")
    var modeSel = el("select", "qb-mode")
    ;[["all", "All questions"], ["unanswered", "Unanswered"], ["wrong", "Incorrect only"]].forEach(function (o) {
      var op = el("option", null, o[1]); op.value = o[0]; modeSel.appendChild(op)
    })
    var listB = el("button", "qb-btn qb-ghost", "Show all on one page")
    var retryB = el("button", "qb-btn qb-ghost", "Retry this question")
    var resetB = el("button", "qb-btn qb-ghost", "Reset bank")
    tools.appendChild(modeSel); tools.appendChild(retryB); tools.appendChild(listB); tools.appendChild(resetB)
    panel.appendChild(stats); panel.appendChild(dots); panel.appendChild(tools)
    first.parentNode.insertBefore(panel, first)
    var bottomNav = nav
    var lastItem = good[good.length - 1]
    ;(lastItem ? lastItem.wrap : first).after(bottomNav)

    var cur = 0, single = true, mode = "all"
    good.forEach(function (it, i) {
      var d = el("button", "qb-dot", String(i + 1))
      d.title = it.id
      d.onclick = function () { mode = "all"; modeSel.value = "all"; show(i) }
      it.dot = d; dots.appendChild(d)
    })

    function visibleIdx() {
      return good.map(function (it, i) { return i }).filter(function (i) {
        var r = db[key][good[i].id]
        if (mode === "unanswered") return !r
        if (mode === "wrong") return r && !r.correct
        return true
      })
    }
    function show(i, noScroll) {
      if (!good.length) return
      cur = Math.max(0, Math.min(good.length - 1, i))
      good.forEach(function (it, j) { it.wrap.style.display = !single || j === cur ? "" : "none" })
      var vis = visibleIdx(), k = vis.indexOf(cur)
      pos.textContent = single ? "Question " + (cur + 1) + " of " + good.length + (mode !== "all" ? " · " + (k + 1) + "/" + vis.length + " in filter" : "") : good.length + " questions"
      prevB.disabled = !single || (mode === "all" ? cur === 0 : k <= 0)
      nextB.disabled = !single || (mode === "all" ? cur === good.length - 1 : k === -1 || k >= vis.length - 1)
      paintDots()
      if (single && !noScroll) panel.scrollIntoView({ block: "start" })
    }
    function step(dir) {
      if (mode === "all") return show(cur + dir)
      var vis = visibleIdx(), k = vis.indexOf(cur)
      if (k === -1) { var nxt = vis.filter(function (i) { return dir > 0 ? i > cur : i < cur }); if (nxt.length) show(dir > 0 ? nxt[0] : nxt[nxt.length - 1]); return }
      if (vis[k + dir] != null) show(vis[k + dir])
    }
    function paintDots() {
      if (!good) return
      good.forEach(function (it, j) {
        if (!it.dot) return
        var r = db[key][it.id]
        it.dot.className = "qb-dot" + (r ? (r.correct ? " ok" : " bad") : "") + (single && j === cur ? " cur" : "")
      })
    }
    function updateHeader() {
      var s = bankSummary(db[key])
      var pct = s.answered ? Math.round(100 * s.right / s.answered) : 0
      stats.innerHTML = ""
      stats.appendChild(el("strong", null, s.answered + " / " + good.length + " answered"))
      stats.appendChild(el("span", null, s.answered ? " · " + s.right + " correct (" + pct + "%)" : " · not started"))
      var bar = el("div", "qb-progress"), fill = el("div", "qb-fill")
      fill.style.width = (good.length ? 100 * s.answered / good.length : 0) + "%"
      bar.appendChild(fill); stats.appendChild(bar)
    }

    prevB.onclick = function () { step(-1) }
    nextB.onclick = function () { step(1) }
    modeSel.onchange = function () {
      mode = modeSel.value
      var vis = visibleIdx()
      if (!vis.length) { pos.textContent = mode === "wrong" ? "No incorrect questions 🎉" : "All questions answered"; good.forEach(function (it) { it.wrap.style.display = "none" }); return }
      single = true; listB.textContent = "Show all on one page"
      show(vis[0])
    }
    listB.onclick = function () { single = !single; listB.textContent = single ? "Show all on one page" : "One at a time"; show(cur) }
    retryB.onclick = function () { var it = good[cur]; if (it) resetItem(it) }
    resetB.onclick = function () {
      if (!confirmReset()) return
      var db2 = load(); delete db2[key]; save(db2); db = load(); db[key] = {}
      good.forEach(resetItem); updateHeader(); show(0)
    }
    function confirmReset() {
      if (resetB.dataset.armed) { delete resetB.dataset.armed; resetB.textContent = "Reset bank"; return true }
      resetB.dataset.armed = "1"; resetB.textContent = "Click again to erase this bank's results"
      setTimeout(function () { delete resetB.dataset.armed; resetB.textContent = "Reset bank" }, 4000)
      return false
    }

    // keyboard: A–H pick, Enter submit, ←/→ move
    article._qbKeys && document.removeEventListener("keydown", article._qbKeys)
    article._qbKeys = function (e) {
      if (!document.body.contains(article) || /INPUT|TEXTAREA|SELECT/.test((e.target || {}).tagName || "")) return
      if (document.querySelector(".search-container.active, .search.active")) return
      var it = good[cur]; if (!it || !single) return
      var k = e.key
      if (/^[a-hA-H]$/.test(k) && it.choices.some(function (c) { return c.button.dataset.letter === k.toUpperCase() })) { pick(it, k.toUpperCase()); e.preventDefault() }
      else if (k === "Enter") { if (!it.done) doSubmit(it); else step(1); e.preventDefault() }
      else if (k === "ArrowRight") { step(1) }
      else if (k === "ArrowLeft") { step(-1) }
    }
    document.addEventListener("keydown", article._qbKeys)

    updateHeader()
    paintDots()
    // start at the first unanswered question
    var start = good.findIndex(function (it) { return !db[key][it.id] })
    show(start === -1 ? 0 : start, true)
  }

  // ---------- links to banks anywhere (home page, textbook): show your score ----------
  function decorateLinks(root) {
    var db = load()
    Array.prototype.forEach.call(root.querySelectorAll("a.internal"), function (a) {
      if (a.dataset.qbScore) return
      var href = a.getAttribute("href") || ""
      if (!/questions/i.test(href)) return
      var k
      try { k = pageKey(new URL(a.href, location.href).pathname) } catch (e) { return }
      var rec = db[k]; if (!rec) return
      var s = bankSummary(rec); if (!s.answered) return
      a.dataset.qbScore = "1"
      var tag = el("span", "qb-score", s.right + "/" + s.answered + " correct")
      tag.classList.add(s.right / s.answered >= 0.7 ? "ok" : "bad")
      a.after(tag)
    })
  }

  function init() {
    var article = document.querySelector("article")
    if (!article) return
    buildBank(article)
    decorateLinks(article)
  }

  document.addEventListener("nav", init)
  if (document.readyState !== "loading") init()
  else document.addEventListener("DOMContentLoaded", init)
})()
