/* ==========================================================================
   Toolnest 공통 스크립트
   테마 전환, 모바일 메뉴, 허브 검색과 필터, 숫자/날짜 유틸리티, 토스트
   ========================================================================== */
(function () {
  "use strict";

  var THEME_KEY = "toolnest:theme";

  /* ---------- 테마 ---------- */
  function currentTheme() {
    return document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
  }

  function applyTheme(theme) {
    if (theme === "dark") {
      document.documentElement.setAttribute("data-theme", "dark");
    } else {
      document.documentElement.removeAttribute("data-theme");
    }
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch (e) {
      /* 저장이 막힌 환경에서는 현재 화면에만 적용 */
    }
    document.querySelectorAll("[data-theme-toggle]").forEach(function (btn) {
      btn.setAttribute("aria-pressed", theme === "dark" ? "true" : "false");
      btn.setAttribute("aria-label", theme === "dark" ? "라이트 모드로 전환" : "다크 모드로 전환");
    });
  }

  document.querySelectorAll("[data-theme-toggle]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      applyTheme(currentTheme() === "dark" ? "light" : "dark");
    });
  });

  /* ---------- 모바일 메뉴 ---------- */
  var navToggle = document.querySelector("[data-nav-toggle]");
  var nav = document.querySelector("[data-nav]");
  if (navToggle && nav) {
    navToggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", open ? "true" : "false");
      navToggle.setAttribute("aria-label", open ? "메뉴 닫기" : "메뉴 열기");
    });
    nav.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        nav.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
    document.addEventListener("click", function (e) {
      if (!nav.contains(e.target) && !navToggle.contains(e.target)) {
        nav.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* ---------- 연도 ---------- */
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });

  /* ---------- 허브 검색과 카테고리 필터 ---------- */
  var searchInput = document.querySelector("[data-tool-search]");
  var chips = Array.prototype.slice.call(document.querySelectorAll("[data-filter]"));
  var cards = Array.prototype.slice.call(document.querySelectorAll("[data-tool-card]"));
  var emptyState = document.querySelector("[data-empty-state]");
  var countEl = document.querySelector("[data-tool-count]");
  var activeFilter = "all";

  function normalize(str) {
    return (str || "").toLowerCase().replace(/\s+/g, " ").trim();
  }

  function applyFilters() {
    var query = normalize(searchInput ? searchInput.value : "");
    var visible = 0;
    cards.forEach(function (card) {
      var text = normalize(card.getAttribute("data-keywords") + " " + card.textContent);
      var cat = card.getAttribute("data-category") || "";
      var matchCat = activeFilter === "all" || cat === activeFilter;
      var matchQuery = !query || text.indexOf(query) !== -1;
      var show = matchCat && matchQuery;
      card.style.display = show ? "" : "none";
      if (show) visible += 1;
    });
    if (emptyState) emptyState.classList.toggle("show", visible === 0);
    if (countEl) countEl.textContent = String(visible);
  }

  if (searchInput) {
    searchInput.addEventListener("input", applyFilters);
  }

  chips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      activeFilter = chip.getAttribute("data-filter") || "all";
      chips.forEach(function (c) {
        var on = c === chip;
        c.classList.toggle("active", on);
        c.setAttribute("aria-pressed", on ? "true" : "false");
      });
      applyFilters();
    });
  });

  if (cards.length) applyFilters();

  /* ---------- 토스트 ---------- */
  var toastEl = null;
  var toastTimer = null;

  function toast(message) {
    if (!toastEl) {
      toastEl = document.createElement("div");
      toastEl.className = "toast";
      toastEl.setAttribute("role", "status");
      toastEl.setAttribute("aria-live", "polite");
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = message;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.classList.remove("show");
    }, 2200);
  }

  /* ---------- 숫자와 날짜 유틸리티 ---------- */
  function toNumber(value) {
    if (typeof value === "number") return isFinite(value) ? value : 0;
    var cleaned = String(value == null ? "" : value)
      .replace(/,/g, "")
      .replace(/[^0-9.\-]/g, "");
    var n = parseFloat(cleaned);
    return isFinite(n) ? n : 0;
  }

  function fmt(value, digits) {
    var d = typeof digits === "number" ? digits : 0;
    var n = Number(value);
    if (!isFinite(n)) n = 0;
    return n.toLocaleString("en-US", {
      minimumFractionDigits: d,
      maximumFractionDigits: d
    });
  }

  function clamp(value, min, max) {
    return Math.min(max, Math.max(min, value));
  }

  /* 로컬 시간대 기준 YYYY-MM-DD */
  function todayISO() {
    var d = new Date();
    var y = d.getFullYear();
    var m = String(d.getMonth() + 1).padStart(2, "0");
    var day = String(d.getDate()).padStart(2, "0");
    return y + "-" + m + "-" + day;
  }

  /* YYYY-MM-DD 를 로컬 자정 Date 로 변환 */
  function parseDate(str) {
    if (!str || typeof str !== "string") return null;
    var parts = str.split("-").map(Number);
    if (parts.length !== 3 || parts.some(function (p) { return !isFinite(p); })) return null;
    var d = new Date(parts[0], parts[1] - 1, parts[2]);
    d.setHours(0, 0, 0, 0);
    return d;
  }

  function dayDiff(a, b) {
    return Math.round((b.getTime() - a.getTime()) / 86400000);
  }

  function formatISO(d) {
    var y = d.getFullYear();
    var m = String(d.getMonth() + 1).padStart(2, "0");
    var day = String(d.getDate()).padStart(2, "0");
    return y + "-" + m + "-" + day;
  }

  function addMonths(date, months) {
    var d = new Date(date.getTime());
    var day = d.getDate();
    d.setDate(1);
    d.setMonth(d.getMonth() + months);
    var lastDay = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate();
    d.setDate(Math.min(day, lastDay));
    return d;
  }

  function addYears(date, years) {
    return addMonths(date, years * 12);
  }

  function copyText(text, message) {
    var done = function () {
      toast(message || "복사했습니다.");
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(function () {
        fallbackCopy(text, done);
      });
    } else {
      fallbackCopy(text, done);
    }
  }

  function fallbackCopy(text, done) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      done();
    } catch (e) {
      toast("복사에 실패했습니다.");
    }
    document.body.removeChild(ta);
  }

  window.TN = {
    toNumber: toNumber,
    fmt: fmt,
    clamp: clamp,
    todayISO: todayISO,
    parseDate: parseDate,
    dayDiff: dayDiff,
    formatISO: formatISO,
    addMonths: addMonths,
    addYears: addYears,
    toast: toast,
    copyText: copyText
  };
})();
