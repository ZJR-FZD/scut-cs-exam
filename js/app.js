/* 华工计院 · 课程考试资料库 —— 交互脚本（无依赖） */
(function () {
  "use strict";

  var data = window.SITE_DATA;
  if (!data) return;

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  function esc(str) {
    return String(str == null ? "" : str).replace(/[&<>"']/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
    });
  }
  function pad(n) { return n < 10 ? "0" + n : String(n); }
  // 给资源链接附加缓存版本号，文件内容变化（bytes 变化）时 URL 随之变化，避免浏览器沿用旧缓存
  function withVersion(url, v) {
    if (!url || !v) return url;
    return url + (url.indexOf("?") === -1 ? "?" : "&") + "v=" + encodeURIComponent(v);
  }
  function icon(name, cls) {
    return '<svg class="ico ' + (cls || "") + '" aria-hidden="true"><use href="#' + name + '"></use></svg>';
  }
  function fmtMB(bytes) {
    var mb = bytes / 1048576;
    return (mb >= 10 ? Math.round(mb) : mb.toFixed(1)) + " MB";
  }

  /* ------------------------------------------------------------------
   * 1. 数据整理
   * ------------------------------------------------------------------ */
  var materials = []; // 按页面展示顺序扁平化

  // 资料类型中文名，便于用“回忆卷 / 重点 / 往年试卷”等词直接搜索
  var typeLabels = {};
  (data.types || []).forEach(function (t) { typeLabels[t.key] = t.label; });

  data.courses.forEach(function (course) {
    course._materials = course.materials.map(function (raw) {
      var m = Object.assign({}, raw, {
        courseId: course.id,
        courseName: course.name,
        courseShort: course.short || course.name,
        accent: course.accent,
        no: materials.length + 1
      });
      // 搜索索引：课程名 / 英文名 / 课程关键词（仅用于搜索，不在页面展示） / 资料标题 / 徽标 / 类型名
      m._search = [
        course.name, course.short, course.en,
        (course.keywords || []).join(" "),
        m.title, m.badge,
        (m.cats || []).map(function (k) { return typeLabels[k] || ""; }).join(" ")
      ].join(" ").toLowerCase();
      materials.push(m);
      return m;
    });
  });

  var totals = {
    courses: data.courses.length,
    materials: materials.length,
    bytes: materials.reduce(function (sum, m) { return sum + (m.bytes || 0); }, 0)
  };

  var state = { course: "all", q: "" };

  /* ------------------------------------------------------------------
   * 2. 渲染：首屏统计 & 目录卡片
   * ------------------------------------------------------------------ */
  function renderHero() {
    var lead = $("#heroLead");
    if (lead) {
      lead.textContent = "把各门课程的复习资料收进同一间资料室：回忆卷、知识点、复习重点与历年真题，全部整理成可在线预览的格式，点开即读，也可以一键下载离线复习。";
    }

    $("#heroStats").innerHTML = [
      { num: totals.courses, unit: "门课程" },
      { num: totals.materials, unit: "份资料" },
      { num: fmtMB(totals.bytes), unit: "总体积" }
    ].map(function (s) {
      return '<div class="stat"><strong>' + esc(s.num) + "</strong><span>" + esc(s.unit) + "</span></div>";
    }).join("");

    $("#catalogList").innerHTML = data.courses.map(function (c) {
      return '<li class="catalog-item theme-' + c.accent + '">' +
        '<a href="#course-' + c.id + '" data-course-jump="' + c.id + '">' +
          '<span class="cat-no">' + esc(c.no) + "</span>" +
          '<span class="cat-name">' + esc(c.name) + "</span>" +
          '<span class="cat-count">' + c._materials.length + " 份</span>" +
          icon("i-arrow-right", "cat-arrow") +
        "</a></li>";
    }).join("");

    $("#catalogFootLeft").textContent = "共 " + totals.courses + " 门课程";
    $("#catalogFootRight").textContent = totals.materials + " 份资料 · " + fmtMB(totals.bytes);
  }

  /* ------------------------------------------------------------------
   * 3. 渲染：筛选芯片
   * ------------------------------------------------------------------ */
  function renderChips() {
    var courseHTML = '<button class="chip" type="button" data-kind="course" data-value="all" aria-pressed="true">全部课程<span class="count">' + totals.materials + "</span></button>";
    courseHTML += data.courses.map(function (c) {
      return '<button class="chip" type="button" data-kind="course" data-value="' + c.id + '" aria-pressed="false">' +
        esc(c.short || c.name) + '<span class="count">' + c._materials.length + "</span></button>";
    }).join("");
    $("#courseChips").innerHTML = courseHTML;
  }

  /* ------------------------------------------------------------------
   * 4. 渲染：课程与资料卡片
   * ------------------------------------------------------------------ */
  function materialHTML(m) {
    var isHtml = m.fileType === "html";
    var meta = "<span>" + (isHtml ? "HTML" : "PDF") + "</span>";
    meta += "<span>" + esc(m.size) + "</span>";
    if (m.convertedFrom) {
      meta += '<span class="is-converted">由 ' + esc(m.convertedFrom) + " 转换</span>";
    }

    var actions =
      '<button class="btn btn-primary" type="button" data-action="preview" data-id="' + m.id + '">' +
        icon("i-eye") + "在线预览</button>" +
      '<a class="btn btn-ghost" href="' + esc(withVersion(m.pdf, m.bytes)) + '" download="' + esc(m.downloadName || m.pdf.split("/").pop()) + '">' +
        icon("i-download") + (isHtml ? "下载 HTML" : "下载 PDF") + "</a>";

    var originals = m.originals || (m.original ? [m.original] : []);
    originals.forEach(function (o) {
      actions += '<a class="btn btn-link" href="' + esc(withVersion(o.href, m.bytes)) + '" download="' +
        esc(o.name || o.href.split("/").pop()) + '">下载' + esc(o.kind || "原卷") + " " + esc(o.label) + "</a>";
    });

    return '<article class="material" data-id="' + m.id + '" data-course="' + m.courseId + '">' +
      '<div class="material-top">' +
        '<span class="badge">' + esc(m.badge) + "</span>" +
        '<span class="material-code">NO.' + pad(m.no) + "</span>" +
      "</div>" +
      '<h3 class="material-title">' + esc(m.title) + "</h3>" +
      '<div class="material-meta">' + meta + "</div>" +
      '<div class="material-foot">' + actions + "</div>" +
    "</article>";
  }

  function courseHTML(c) {
    var extras = "";
    if (c.extras && c.extras.length) {
      extras = '<div class="extras"><p class="extras-title">配套网课 · BILIBILI</p>' +
        c.extras.map(function (e) {
          return '<a class="extra-link" href="' + esc(e.url) + '" target="_blank" rel="noopener">' +
            "<strong>" + esc(e.label) + icon("i-external") + "</strong>" +
            "<span>" + esc(e.note) + "</span></a>";
        }).join("") + "</div>";
    }

    return '<section class="course theme-' + c.accent + ' reveal" id="course-' + c.id + '" data-course="' + c.id + '" aria-labelledby="cname-' + c.id + '">' +
      '<aside class="course-aside">' +
        '<div class="course-no" aria-hidden="true">' + esc(c.no) + "</div>" +
        '<h2 class="course-name" id="cname-' + c.id + '">' + esc(c.name) + "</h2>" +
        '<p class="course-en">' + esc(c.en) + "</p>" +
        '<p class="course-summary" data-total="' + c._materials.length + '"></p>' +
        extras +
      "</aside>" +
      '<div class="course-main">' + c._materials.map(materialHTML).join("") + "</div>" +
    "</section>";
  }

  function renderCourses() {
    $("#courseList").innerHTML = data.courses.map(courseHTML).join("");
  }

  /* ------------------------------------------------------------------
   * 5. 筛选与搜索
   * ------------------------------------------------------------------ */
  function matchQuery(m, q) {
    if (!q) return true;
    // 多个关键词用空格分隔，需同时命中（匹配范围见 m._search：含考点标签与类型名）
    return q.toLowerCase().split(/\s+/).filter(Boolean).every(function (word) {
      return m._search.indexOf(word) !== -1;
    });
  }

  function courseById(id) {
    for (var i = 0; i < data.courses.length; i++) {
      if (data.courses[i].id === id) return data.courses[i];
    }
    return null;
  }

  function updateSearchHint(q, shownCount, courseFiltered) {
    var hint = $("#searchHint");
    if (!hint) return;
    if (!q) { hint.hidden = true; return; }
    hint.hidden = false;
    var go = $("#searchHintGo");
    if (shownCount > 0) {
      var scope = courseFiltered ? "（仅" + courseById(state.course).short + "）" : "";
      $("#searchHintText").innerHTML = "找到 <strong>" + shownCount + "</strong> 份相关资料" + esc(scope);
      go.hidden = false;
    } else {
      $("#searchHintText").textContent = "没有找到相关资料，换个关键词试试（如：银行家算法、Snort、UML）";
      go.hidden = true;
    }
  }

  function applyFilters() {
    var q = state.q.trim();
    var shownCount = 0;
    var courseFiltered = state.course !== "all";
    var filtered = courseFiltered || q !== "";

    // 不受课程筛选影响的总命中数，用于提示“其他课程里还有结果”
    var anyMatch = 0;
    materials.forEach(function (m) { if (matchQuery(m, q)) anyMatch += 1; });

    data.courses.forEach(function (c) {
      var section = document.getElementById("course-" + c.id);
      if (!section) return;

      var courseOk = state.course === "all" || state.course === c.id;
      var shown = 0;

      c._materials.forEach(function (m) {
        var ok = courseOk && matchQuery(m, q);
        var card = section.querySelector('.material[data-id="' + m.id + '"]');
        if (card) card.hidden = !ok;
        if (ok) shown += 1;
      });

      var visible = shown > 0;
      section.hidden = !visible;

      var summary = section.querySelector(".course-summary");
      var total = c._materials.length;
      if (summary) {
        var countPart = shown === total
          ? "<strong>" + shown + "</strong> 份资料"
          : "<strong>" + shown + "</strong> / " + total + " 份资料";
        summary.innerHTML = countPart;
      }

      if (visible) {
        shownCount += shown;
        if (!section.classList.contains("in")) {
          var rect = section.getBoundingClientRect();
          if (rect.top < window.innerHeight) section.classList.add("in");
        }
      }
    });

    var resultLine = $("#resultLine");
    if (!filtered) {
      resultLine.innerHTML = "共收录 <strong>" + totals.materials + "</strong> 份资料 · " + totals.courses + " 门课程";
    } else {
      resultLine.innerHTML = "找到 <strong>" + shownCount + "</strong> 份资料";
    }

    var empty = $("#emptyState");
    empty.hidden = shownCount > 0;
    var resetBtn = $("#resetFilters");
    if (shownCount === 0) {
      if (q && courseFiltered && anyMatch > 0) {
        var cur = courseById(state.course);
        $("#emptyHint").textContent = "「" + (cur ? cur.short : "") + "」里没有匹配“" + q + "”的资料，其他课程还有 " + anyMatch + " 份相关内容。";
        resetBtn.textContent = "在全部课程中查看 " + anyMatch + " 份结果";
        resetBtn.dataset.resetMode = "course";
      } else if (q) {
        $("#emptyHint").textContent = "没有找到与“" + q + "”相关的资料，换个关键词试试，或清除筛选查看全部。";
        resetBtn.textContent = "清除全部筛选";
        resetBtn.dataset.resetMode = "all";
      } else {
        $("#emptyHint").textContent = "当前筛选条件下没有资料，清除筛选查看全部吧。";
        resetBtn.textContent = "清除全部筛选";
        resetBtn.dataset.resetMode = "all";
      }
    } else {
      resetBtn.textContent = "清除全部筛选";
    }

    updateSearchHint(q, shownCount, courseFiltered);

    $$(".chip").forEach(function (chip) {
      var value = chip.getAttribute("data-value");
      chip.setAttribute("aria-pressed", value === state.course ? "true" : "false");
    });

    var clearBtn = $("#searchClear");
    if (clearBtn) clearBtn.hidden = state.q === "";
  }

  function resetFilters() {
    state.course = "all";
    state.q = "";
    var input = $("#searchInput");
    if (input) input.value = "";
    applyFilters();
  }

  // 跳到第一块有结果的课程（供搜索提示里的“查看结果”和回车使用）
  function scrollToResults() {
    var target = null;
    for (var i = 0; i < data.courses.length; i++) {
      var section = document.getElementById("course-" + data.courses[i].id);
      if (section && !section.hidden) { target = section; break; }
    }
    if (!target) return;
    target.classList.add("in");
    var top = target.getBoundingClientRect().top + (window.pageYOffset || 0) - 78;
    window.scrollTo({ top: top, behavior: "smooth" });
  }

  /* ------------------------------------------------------------------
   * 6. PDF 预览器
   * ------------------------------------------------------------------ */
  var viewer = $("#viewer");
  var frame = $("#viewerFrame");
  var loading = $("#viewerLoading");
  var currentId = null;
  var lastFocus = null;
  var loadTimer = null;

  function findMaterial(id) {
    for (var i = 0; i < materials.length; i++) {
      if (materials[i].id === id) return materials[i];
    }
    return null;
  }

  function buildViewerUrl(id) {
    var url = new URL(location.href);
    if (id) url.searchParams.set("view", id);
    else url.searchParams.delete("view");
    url.hash = "";
    return url;
  }

  function showViewer(m) {
    currentId = m.id;

    $("#viewerCourse").textContent = "NO." + pad(m.no) + " · " + m.courseName + " · " + m.badge;
    $("#viewerTitle").textContent = m.title;
    $("#viewerCount").textContent = pad(m.no) + " / " + pad(totals.materials);
    $("#viewerPrev").disabled = m.no <= 1;
    $("#viewerNext").disabled = m.no >= totals.materials;

    var fileUrl = withVersion(m.pdf, m.bytes);
    var open = $("#viewerOpen");
    open.href = fileUrl;
    var download = $("#viewerDownload");
    download.href = fileUrl;
    download.setAttribute("download", m.downloadName || m.pdf.split("/").pop());
    var loadText = $("#viewerLoadingText");
    if (loadText) loadText.textContent = m.fileType === "html" ? "正在载入网页预览…" : "正在载入 PDF…";

    loading.classList.remove("is-hidden");
    clearTimeout(loadTimer);
    loadTimer = setTimeout(function () { loading.classList.add("is-hidden"); }, 12000);

    frame.setAttribute("title", m.title + (m.fileType === "html" ? " — 网页预览" : " — PDF 在线预览"));
    frame.src = fileUrl + (m.fileType === "html" ? "" : "#view=FitH&navpanes=0");
  }

  function openViewer(id, source) {
    var m = findMaterial(id);
    if (!m) return;
    source = source || "user";

    if (viewer.hidden) {
      lastFocus = document.activeElement;
      viewer.hidden = false;
      document.documentElement.classList.add("no-scroll");
    }

    showViewer(m);

    // 说明：iframe 加载 PDF 会向浏览器“联合历史记录”追加条目，
    // 因此这里不用 history.back() 来撤销，关闭时统一用 replaceState 去掉 ?view。
    if (source === "user") {
      history.pushState({ view: id }, "", buildViewerUrl(id));
      try { $("#viewerClose").focus({ preventScroll: true }); } catch (e) { $("#viewerClose").focus(); }
    } else if (source === "nav") {
      history.replaceState({ view: id }, "", buildViewerUrl(id));
    }
  }

  function hideViewer() {
    if (viewer.hidden) return;
    viewer.hidden = true;
    document.documentElement.classList.remove("no-scroll");
    currentId = null;
    clearTimeout(loadTimer);
    frame.src = "about:blank";
    loading.classList.remove("is-hidden");
    if (lastFocus && typeof lastFocus.focus === "function") {
      try { lastFocus.focus({ preventScroll: true }); } catch (e) { /* 忽略 */ }
    }
    lastFocus = null;
  }

  function requestCloseViewer() {
    if (new URL(location.href).searchParams.has("view")) {
      history.replaceState({}, "", buildViewerUrl(null));
    }
    hideViewer();
  }

  function stepViewer(delta) {
    if (viewer.hidden || !currentId) return;
    var cur = findMaterial(currentId);
    if (!cur) return;
    var target = materials[cur.no - 1 + delta];
    if (!target) return;
    openViewer(target.id, "nav");
  }

  frame.addEventListener("load", function () {
    if (currentId) {
      clearTimeout(loadTimer);
      loading.classList.add("is-hidden");
    }
  });

  viewer.addEventListener("click", function (e) {
    if (e.target.closest("[data-close]")) {
      requestCloseViewer();
    }
  });

  $("#viewerPrev").addEventListener("click", function () { stepViewer(-1); });
  $("#viewerNext").addEventListener("click", function () { stepViewer(1); });

  $("#viewerCopy").addEventListener("click", function () {
    if (!currentId) return;
    var url = location.origin + location.pathname + "?view=" + encodeURIComponent(currentId);
    copyText(url).then(function () {
      toast("链接已复制，发给同学即可直达这份资料");
    }).catch(function () {
      toast("复制失败，请直接在地址栏复制链接");
    });
  });

  window.addEventListener("popstate", function () {
    var id = new URL(location.href).searchParams.get("view");
    if (id && findMaterial(id)) {
      openViewer(id, "pop");
    } else {
      hideViewer();
    }
  });

  /* ------------------------------------------------------------------
   * 7. 主题切换 / 提示 / 复制
   * ------------------------------------------------------------------ */
  var toastTimer = null;
  function toast(msg) {
    var el = $("#toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove("show"); }, 2400);
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.top = "-999px";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy") ? resolve() : reject(new Error("copy failed"));
      } catch (err) {
        reject(err);
      }
      document.body.removeChild(ta);
    });
  }

  var PALETTE_COLORS = {
    blue:   { light: "#EAF3FC", dark: "#0B1726" },
    purple: { light: "#F4F0FC", dark: "#120D1F" },
    amber:  { light: "#FBF6E4", dark: "#191508" }
  };
  var PALETTE_ORDER = ["amber", "blue", "purple"];

  function currentPalette() {
    var p = document.documentElement.dataset.palette;
    return PALETTE_COLORS[p] ? p : "blue";
  }

  function syncMetaTheme() {
    var meta = document.querySelector('meta[name="theme-color"]');
    if (!meta) return;
    var colors = PALETTE_COLORS[currentPalette()];
    meta.setAttribute("content", document.documentElement.dataset.theme === "dark" ? colors.dark : colors.light);
  }

  function syncPaletteButtons(palette) {
    document.querySelectorAll("#paletteSwitch .palette-dot").forEach(function (btn) {
      var on = btn.dataset.palette === palette;
      btn.setAttribute("aria-checked", on ? "true" : "false");
      btn.tabIndex = on ? 0 : -1;
    });
  }

  function applyPalette(palette, persist) {
    if (!PALETTE_COLORS[palette]) palette = "blue";
    document.documentElement.dataset.palette = palette;
    syncPaletteButtons(palette);
    syncMetaTheme();
    if (persist) {
      try { localStorage.setItem("scut-palette", palette); } catch (e) { /* 忽略 */ }
    }
  }

  function applyTheme(theme, persist) {
    document.documentElement.dataset.theme = theme;
    syncMetaTheme();
    if (persist) {
      try { localStorage.setItem("scut-theme", theme); } catch (e) { /* 忽略 */ }
    }
  }

  $("#themeToggle").addEventListener("click", function () {
    var next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    applyTheme(next, true);
  });

  var paletteSwitch = $("#paletteSwitch");
  if (paletteSwitch) {
    paletteSwitch.addEventListener("click", function (e) {
      var btn = e.target.closest(".palette-dot");
      if (btn) applyPalette(btn.dataset.palette, true);
    });
    paletteSwitch.addEventListener("keydown", function (e) {
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight" && e.key !== "ArrowUp" && e.key !== "ArrowDown") return;
      var idx = PALETTE_ORDER.indexOf(currentPalette());
      var step = (e.key === "ArrowRight" || e.key === "ArrowDown") ? 1 : -1;
      var next = PALETTE_ORDER[(idx + step + PALETTE_ORDER.length) % PALETTE_ORDER.length];
      e.preventDefault();
      applyPalette(next, true);
      var target = paletteSwitch.querySelector('.palette-dot[data-palette="' + next + '"]');
      if (target) target.focus();
    });
  }

  /* ------------------------------------------------------------------
   * 8. 交互绑定
   * ------------------------------------------------------------------ */
  function bindEvents() {
    // 课程卡片：点击卡片或“在线预览”按钮
    $("#courseList").addEventListener("click", function (e) {
      if (e.target.closest("a")) return; // 下载与外部链接交给浏览器
      var previewBtn = e.target.closest('[data-action="preview"]');
      if (previewBtn) {
        openViewer(previewBtn.getAttribute("data-id"), "user");
        return;
      }
      // 正在划选文字（比如复制考点）时不触发预览
      var selection = window.getSelection ? String(window.getSelection()) : "";
      if (selection.length > 0) return;
      var card = e.target.closest(".material");
      if (card) openViewer(card.getAttribute("data-id"), "user");
    });

    // 筛选芯片（仅按课程）
    $(".filters").addEventListener("click", function (e) {
      var chip = e.target.closest(".chip");
      if (!chip) return;
      state.course = chip.getAttribute("data-value");
      applyFilters();
    });

    // 搜索
    var input = $("#searchInput");
    var composing = false;
    input.addEventListener("compositionstart", function () { composing = true; });
    input.addEventListener("compositionend", function () {
      composing = false;
      state.q = input.value;
      applyFilters();
    });
    input.addEventListener("input", function () {
      if (composing) return; // 中文输入法拼写过程中不触发筛选，等上屏后再筛
      state.q = input.value;
      applyFilters();
    });
    input.addEventListener("keydown", function (e) {
      if (e.key === "Enter") {
        e.preventDefault();
        if (state.q.trim()) scrollToResults();
      } else if (e.key === "Escape" && input.value) {
        input.value = "";
        state.q = "";
        applyFilters();
      }
    });
    $("#searchClear").addEventListener("click", function () {
      input.value = "";
      state.q = "";
      applyFilters();
      input.focus();
    });
    var hintGo = $("#searchHintGo");
    if (hintGo) hintGo.addEventListener("click", scrollToResults);

    // 空状态重置：若只是被课程筛选挡住，则保留关键词、切回全部课程
    $("#resetFilters").addEventListener("click", function () {
      if (this.dataset.resetMode === "course") {
        state.course = "all";
        applyFilters();
      } else {
        resetFilters();
      }
    });

    // 目录卡片跳转：若目标课程被筛选隐藏，先重置筛选
    $("#catalogList").addEventListener("click", function (e) {
      var link = e.target.closest("a[data-course-jump]");
      if (!link) return;
      var id = link.getAttribute("data-course-jump");
      var section = document.getElementById("course-" + id);
      if (!section) return;
      if (section.hidden) {
        resetFilters();
        section.classList.add("in");
      }
    });

    // 顶部导航：若目标区域被筛选影响，无需处理（关于区不受影响）
    // 全局快捷键
    document.addEventListener("keydown", function (e) {
      var tag = (e.target && e.target.tagName || "").toLowerCase();
      var typing = tag === "input" || tag === "textarea" || (e.target && e.target.isContentEditable);

      if (e.key === "/" && !typing && !e.ctrlKey && !e.metaKey && !e.altKey) {
        e.preventDefault();
        input.focus();
        input.select();
        return;
      }
      if (!viewer.hidden) {
        if (e.key === "Escape") {
          e.preventDefault();
          requestCloseViewer();
        } else if (e.key === "ArrowLeft" && !typing) {
          stepViewer(-1);
        } else if (e.key === "ArrowRight" && !typing) {
          stepViewer(1);
        }
      }
    });

    // 滚动：顶栏阴影 + 回到顶部
    var header = $(".site-header");
    var toTop = $("#toTop");
    var ticking = false;
    function onScroll() {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(function () {
        var y = window.pageYOffset || document.documentElement.scrollTop;
        header.classList.toggle("scrolled", y > 8);
        toTop.classList.toggle("show", y > 640);
        ticking = false;
      });
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    toTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* ------------------------------------------------------------------
   * 9. 滚动显现
   * ------------------------------------------------------------------ */
  function initReveal() {
    var els = $$(".reveal");
    if (!("IntersectionObserver" in window)) {
      els.forEach(function (el) { el.classList.add("in"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -6% 0px", threshold: 0.04 });
    els.forEach(function (el) { io.observe(el); });
  }

  /* ------------------------------------------------------------------
   * 10. 初始化
   * ------------------------------------------------------------------ */
  function initMeta() {
    var meta = data.meta || {};
    $$("[id='repoLink'], #aboutRepo").forEach(function (a) {
      if (meta.repo) a.href = meta.repo;
    });
    // 关于区块的统计数字统一从 SITE_DATA 实时计算，避免在 HTML 里重复维护
    var aboutCourses = $("#aboutCourseCount");
    if (aboutCourses) aboutCourses.textContent = String(totals.courses);
    var aboutMaterials = $("#aboutMaterialCount");
    if (aboutMaterials) aboutMaterials.textContent = String(totals.materials);
    if (meta.updated) {
      var time = $("#updatedAt");
      if (time) {
        time.textContent = meta.updated;
        time.setAttribute("datetime", meta.updated);
      }
      var aboutUpdated = $("#aboutUpdated");
      if (aboutUpdated) aboutUpdated.textContent = meta.updated;
    }
  }

  function init() {
    applyTheme(document.documentElement.dataset.theme === "dark" ? "dark" : "light", false);
    applyPalette(currentPalette(), false);
    initMeta();
    renderHero();
    renderChips();
    renderCourses();
    bindEvents();
    applyFilters();
    initReveal();

    // 支持 ?view=<id> 直达预览
    var params = new URLSearchParams(location.search);
    var viewId = params.get("view");
    if (viewId && findMaterial(viewId)) {
      window.requestAnimationFrame(function () { openViewer(viewId, "init"); });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
