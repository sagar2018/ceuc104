/* ============================================================================
   CEUC104 — Data-Driven Content Index Renderers
   ============================================================================ */

(function () {
  "use strict";

  var ui = window.CEUC104_UI;
  var data = window.CEUC104_DATA || {};
  var search = window.CEUC104_SEARCH;

  if (!ui) return;
  var esc = ui.esc;
  var rp = ui.resolvePath;
  var status = ui.renderStatus;

  function unitById(id) {
    var list = data.theoryUnits || [];
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === id) return list[i];
    }
    return null;
  }

  function practicalById(id) {
    var list = data.practicals || [];
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === id) return list[i];
    }
    return null;
  }

  /* ── HOME: Current / Next Scheduled Lab Activities ──────────────────── */
  function renderHomeActivities() {
    var host = document.getElementById("home-activities");
    if (!host || !data.labSchedule) return;

    var weekRanges = [
      { weekNo: 1, start: "2026-12-21", end: "2026-12-27" },
      { weekNo: 2, start: "2026-12-28", end: "2027-01-03" },
      { weekNo: 3, start: "2027-01-04", end: "2027-01-10" },
      { weekNo: 4, start: "2027-01-11", end: "2027-01-17" },
      { weekNo: 5, start: "2027-01-18", end: "2027-01-24" },
      { weekNo: 6, start: "2027-01-25", end: "2027-01-31" },
      { weekNo: 7, start: "2027-02-01", end: "2027-02-07" },
      { weekNo: 8, start: "2027-02-08", end: "2027-02-14" },
      { weekNo: 9, start: "2027-02-15", end: "2027-02-21" },
      { weekNo: 10, start: "2027-02-22", end: "2027-02-28" },
      { weekNo: 11, start: "2027-03-01", end: "2027-03-07" },
      { weekNo: 12, start: "2027-03-08", end: "2027-03-14" },
      { weekNo: 13, start: "2027-03-15", end: "2027-03-21" },
      { weekNo: 14, start: "2027-03-22", end: "2027-03-28" },
      { weekNo: 15, start: "2027-03-29", end: "2027-04-04" }
    ];

    var today = new Date();
    var iso = today.getFullYear() + "-" +
      String(today.getMonth() + 1).padStart(2, "0") + "-" +
      String(today.getDate()).padStart(2, "0");

    var currentIdx = 0;
    for (var i = 0; i < weekRanges.length; i++) {
      if (iso >= weekRanges[i].start && iso <= weekRanges[i].end) {
        currentIdx = i;
        break;
      }
      if (iso < weekRanges[i].start) {
        currentIdx = i;
        break;
      }
      currentIdx = weekRanges.length - 1;
    }

    var picks = currentIdx === data.labSchedule.length - 1
      ? [{ label: "Final Scheduled Week", row: data.labSchedule[currentIdx] }]
      : [
          { label: "Current Week", row: data.labSchedule[currentIdx] },
          { label: "Next Week", row: data.labSchedule[currentIdx + 1] }
        ];

    host.innerHTML = picks.map(function (item) {
      var r = item.row;
      var cpHtml = r.checkpoint ? ' <span class="status-label status-checkpoint">' + esc(r.checkpoint.label) + "</span>" : "";
      var problems = [];
      if (r.problemA) problems.push("A: " + r.problemA);
      if (r.problemB) problems.push("B: " + r.problemB);
      if (r.problemC) problems.push("C (optional): " + r.problemC);
      return (
        '<article class="card card-accent">' +
          '<div class="card-meta"><span>' + esc(item.label) + "</span><span>Week " + r.weekNo + " &middot; " + esc(r.dateRange) + "</span></div>" +
          '<h3><a href="' + esc(rp(r.lab1Ref)) + '">' + esc(r.lab1Label) + "</a>" + cpHtml + "</h3>" +
          "<p><strong>Lab 1 (2 hrs):</strong> " + (problems.length ? esc(problems.join(" | ")) : esc(r.lab1Label)) + "</p>" +
          '<p><strong>Lab 2 (2 hrs):</strong> <a href="' + esc(rp(r.lab2Ref)) + '">' + esc(r.lab2Label) + "</a></p>" +
        "</article>"
      );
    }).join("");
  }

  /* ── HOME: 5 Unit Cards ─────────────────────────────────────────────── */
  function renderHomeUnits() {
    var host = document.getElementById("home-units");
    if (!host || !data.theoryUnits) return;

    host.innerHTML = data.theoryUnits.map(function (u) {
      var topicCount = (data.theoryTopics || []).filter(function (t) { return t.unitId === u.id; }).length;
      return (
        '<article class="card card-teal">' +
          '<div class="card-meta"><span>Unit ' + u.number + "</span><span>" + u.hours + " hrs (" + u.weightPct + "%)</span></div>" +
          '<h3><a href="' + esc(rp(u.indexPath)) + '">' + esc(u.title) + "</a></h3>" +
          "<p>" + esc(u.summary) + "</p>" +
          '<div class="card-footer">' +
            '<span class="tag">' + esc(u.coIds.join(", ")) + "</span>" +
            '<a class="text-sm" href="' + esc(rp(u.indexPath)) + '">' + topicCount + " topics &rarr;</a>" +
          "</div>" +
        "</article>"
      );
    }).join("");
  }

  /* ── HOME: Key Reference Links ──────────────────────────────────────── */
  function renderHomeResources() {
    var host = document.getElementById("home-resources");
    if (!host || !data.resources) return;
    var featured = data.resources.filter(function (r) {
      return ["res-java25-api", "res-dev-java", "res-drive-course", "res-drive-practicals"].indexOf(r.id) !== -1;
    });
    host.innerHTML = featured.map(function (r) {
      return (
        "<li>" +
          '<span><a href="' + esc(r.verifiedUrl) + '" target="_blank" rel="noopener noreferrer">' + esc(r.title) + "</a></span>" +
          '<span class="text-xs text-muted">' + esc(r.type) + "</span>" +
        "</li>"
      );
    }).join("");
  }

  /* ── COURSE: Course Outcomes Table ──────────────────────────────────── */
  function renderCourseOutcomes() {
    var host = document.getElementById("co-table-body");
    if (!host || !data.course) return;
    host.innerHTML = data.course.courseOutcomes.map(function (co) {
      return (
        "<tr>" +
          '<th scope="row" class="nowrap">' + esc(co.id) + "</th>" +
          "<td><strong>" + esc(co.shortTitle) + "</strong></td>" +
          "<td>" + esc(co.description) + "</td>" +
          '<td class="nowrap">' + esc(co.unitRef) + "</td>" +
        "</tr>"
      );
    }).join("");
  }

  /* ── COURSE: Textbooks ──────────────────────────────────────────────── */
  function renderTextbooks() {
    var host = document.getElementById("textbooks-list");
    if (!host || !data.course) return;
    host.innerHTML = data.course.textbooks.map(function (b) {
      return (
        '<article class="card card-accent">' +
          '<div class="card-meta"><span>' + esc(b.id) + "</span><span>" + esc(b.edition) + "</span></div>" +
          "<h3>" + esc(b.title) + "</h3>" +
          "<p><strong>Authors:</strong> " + esc(b.authors) + "<br>" +
             "<strong>Publisher:</strong> " + esc(b.publisher) + " (" + esc(b.year) + ")<br>" +
             "<strong>ISBN-13:</strong> " + esc(b.isbn) + "</p>" +
          '<p class="text-xs text-muted">' + esc(b.note) + "</p>" +
        "</article>"
      );
    }).join("");
  }

  /* ── SHARED SINGLE-SOURCE EVALUATION TABLE ──────────────────────────── */
  function renderEvaluationSummary() {
    var targets = document.querySelectorAll("[data-eval-summary]");
    if (!targets.length || !data.course) return;
    var ev = data.course.evaluation;
    var pt = ev.practicalTrack;
    var pj = ev.projectTrack;

    var html =
      '<div class="table-wrap">' +
        '<table class="data-table">' +
          '<thead><tr><th>Component</th><th>Basis</th><th class="num">Marks</th></tr></thead>' +
          "<tbody>" +
            "<tr>" +
              "<td><strong>Theory (Units 1&ndash;5)</strong><br><span class=\"text-xs text-muted\">" + esc(ev.theorySplitNote) + "</span></td>" +
              "<td>3 hrs/week (45 hrs total)</td>" +
              '<td class="num">' + ev.theoryTotal + "</td>" +
            "</tr>" +
            "<tr>" +
              "<td><strong>" + esc(pt.label) + "</strong><br><span class=\"text-xs text-muted\">" + pt.count + " practicals &times; " + pt.rawPerPractical + " = " + pt.rawTotal + " raw marks, normalized to " + pt.normalizedMarks + ". " + esc(pt.optionalProblemPolicy) + "</span></td>" +
              "<td>18 mandatory (A/B) problems</td>" +
              '<td class="num">' + pt.normalizedMarks + "</td>" +
            "</tr>" +
            "<tr>" +
              "<td><strong>" + esc(pj.label) + "</strong><br><span class=\"text-xs text-muted\">Checkpoints: Week 4 (10), Week 9 (10), Week 14 (15), Final Week 15 (15).</span></td>" +
              "<td>9 milestones across 4 evaluations</td>" +
              '<td class="num">' + pj.totalMarks + "</td>" +
            "</tr>" +
          "</tbody>" +
          "<tfoot>" +
            '<tr><th colspan="2">Total Course Marks (100 Theory + 100 Practical)</th><td class="num">' + ev.totalMarks + "</td></tr>" +
          "</tfoot>" +
        "</table>" +
      "</div>";

    targets.forEach(function (el) { el.innerHTML = html; });
  }

  function renderCheckpointTables() {
    var targets = document.querySelectorAll("[data-checkpoint-table]");
    if (!targets.length || !data.course) return;
    var pj = data.course.evaluation.projectTrack;

    var rows = pj.checkpoints.map(function (c) {
      return (
        "<tr>" +
          '<th scope="row">' + esc(c.label) + "</th>" +
          "<td>Week " + c.week + "</td>" +
          '<td class="nowrap">' + esc(c.dateRange) + "</td>" +
          "<td>" + esc(c.milestones) + "</td>" +
          '<td class="num">' + c.marks + "</td>" +
        "</tr>"
      );
    }).join("");

    var html =
      '<div class="table-wrap">' +
        '<table class="data-table">' +
          '<thead><tr><th>Evaluation</th><th>Week</th><th>Dates</th><th>Scope</th><th class="num">Marks</th></tr></thead>' +
          "<tbody>" + rows + "</tbody>" +
          '<tfoot><tr><th colspan="4">Total Mini-Project (CECMS) Marks</th><td class="num">' + pj.totalMarks + "</td></tr></tfoot>" +
        "</table>" +
      "</div>";

    targets.forEach(function (el) { el.innerHTML = html; });
  }

  function renderPolicies() {
    var host = document.getElementById("evaluation-policies");
    if (!host || !data.course) return;
    host.innerHTML = data.course.evaluation.policies.map(function (p) {
      return (
        '<article class="card card-accent">' +
          "<h3>" + esc(p.title) + "</h3>" +
          "<p>" + esc(p.detail) + "</p>" +
        "</article>"
      );
    }).join("");
  }

  /* ── THEORY DIRECTORY PAGE ──────────────────────────────────────────── */
  function initTheoryPage() {
    var unitsHost = document.getElementById("theory-unit-cards");
    var topicsHost = document.getElementById("theory-topic-list");
    if (!unitsHost && !topicsHost) return;

    if (unitsHost && data.theoryUnits) {
      unitsHost.innerHTML = data.theoryUnits.map(function (u) {
        return (
          '<article class="card card-accent">' +
            '<div class="card-meta"><span>Unit ' + u.number + "</span><span>" + u.hours + " hrs &middot; " + u.weightPct + "%</span></div>" +
            '<h3><a href="' + esc(rp(u.indexPath)) + '">' + esc(u.title) + "</a></h3>" +
            "<p>" + esc(u.summary) + "</p>" +
            '<div class="card-footer">' +
              '<span class="tag">' + esc(u.coIds.join(", ")) + "</span>" +
              '<a class="btn btn-secondary btn-sm" href="' + esc(rp(u.indexPath)) + '">Open Unit ' + u.number + "</a>" +
            "</div>" +
          "</article>"
        );
      }).join("");
    }

    if (!topicsHost || !data.theoryTopics) return;

    function update() {
      var q = search.normalize((document.getElementById("theory-search") || {}).value);
      var unitFilter = (document.getElementById("theory-unit-filter") || {}).value || "";
      var filtered = data.theoryTopics.filter(function (t) {
        var matchU = !unitFilter || t.unitId === unitFilter;
        var hay = search.normalize([t.officialTitle, t.id, (t.searchTags || []).join(" "), (t.coIds || []).join(" "), (t.relatedPracticals || []).join(" ")].join(" "));
        return matchU && (!q || hay.indexOf(q) !== -1);
      });
      var st = document.getElementById("theory-status");
      if (st) st.textContent = "Showing " + filtered.length + " of " + data.theoryTopics.length + " syllabus topics.";

      if (!filtered.length) {
        topicsHost.innerHTML = '<div class="empty-state"><p class="mb-0">No topics match your search.</p></div>';
        return;
      }

      topicsHost.innerHTML =
        '<div class="table-wrap"><table class="data-table">' +
          "<thead><tr><th>Unit</th><th>Topic</th><th>CO</th><th>Related Labs</th><th>Materials</th></tr></thead>" +
          "<tbody>" +
          filtered.map(function (t) {
            var u = unitById(t.unitId);
            var labs = (t.relatedPracticals || []).map(function (pid) {
              var p = practicalById(pid);
              return p ? '<a href="' + esc(rp(p.pagePath)) + '">' + esc(pid) + "</a>" : esc(pid);
            }).join(", ") || "&mdash;";
            var resText = (t.resources && t.resources.length)
              ? t.resources.map(function (r) {
                  var href = r.localPath ? rp(r.localPath) : r.verifiedUrl;
                  return href ? '<a href="' + esc(href) + '">' + esc(r.title) + "</a>" : esc(r.title);
                }).join(", ")
              : '<span class="text-muted text-xs">&mdash;</span>';
            return (
              "<tr>" +
                '<td class="nowrap">Unit ' + (u ? u.number : "?") + "</td>" +
                '<td><a href="' + esc(rp(t.pagePath)) + '"><strong>' + esc(t.officialTitle) + "</strong></a></td>" +
                '<td class="nowrap">' + esc((t.coIds || []).join(", ")) + "</td>" +
                '<td class="nowrap">' + labs + "</td>" +
                "<td>" + resText + "</td>" +
              "</tr>"
            );
          }).join("") +
          "</tbody></table></div>";
    }

    search.bindFilterControls(["theory-search", "theory-unit-filter"], update);
  }

  /* ── SESSIONS PAGE ──────────────────────────────────────────────────── */
  function initSessionsPage() {
    var host = document.getElementById("sessions-table-body");
    if (!host || !data.sessions) return;

    function update() {
      var q = search.normalize((document.getElementById("session-search") || {}).value);
      var unitFilter = (document.getElementById("session-unit-filter") || {}).value || "";
      var filtered = data.sessions.filter(function (s) {
        var matchU = !unitFilter || s.unitId === unitFilter;
        var hay = search.normalize([s.sessionNo, s.title, s.weekNo].join(" "));
        return matchU && (!q || hay.indexOf(q) !== -1);
      });
      var st = document.getElementById("session-status");
      if (st) st.textContent = "Showing " + filtered.length + " session entries (45 theory hours total).";
      if (!filtered.length) {
        host.innerHTML = '<tr><td colspan="6" class="text-muted">No sessions match your filter.</td></tr>';
        return;
      }
      host.innerHTML = filtered.map(function (s) {
        var u = unitById(s.unitId);
        return (
          "<tr>" +
            '<th scope="row" class="nowrap">' + esc(s.sessionNo) + "</th>" +
            '<td class="nowrap">Week ' + esc(s.weekNo) + "</td>" +
            '<td class="nowrap">' + esc(s.date) + "</td>" +
            '<td class="nowrap">' + (u ? "Unit " + u.number : "&mdash;") + "</td>" +
            '<td><a href="' + esc(rp(s.pagePath)) + '">' + esc(s.title) + "</a></td>" +
            '<td class="num">' + esc(s.hours) + "</td>" +
          "</tr>"
        );
      }).join("");
    }

    search.bindFilterControls(["session-search", "session-unit-filter"], update);
  }

  /* ── PRACTICALS PAGE ────────────────────────────────────────────────── */
  function initPracticalsPage() {
    var tbody = document.getElementById("schedule-table-body");
    var cards = document.getElementById("schedule-mobile-cards");
    var indexBody = document.getElementById("problem-index-body");
    if (!tbody && !cards && !indexBody) return;

    function updateSchedule() {
      var q = search.normalize((document.getElementById("schedule-search") || {}).value);
      var typeFilter = (document.getElementById("schedule-type-filter") || {}).value || "";
      var filtered = (data.labSchedule || []).filter(function (w) {
        var matchT = !typeFilter || w.type === typeFilter;
        var hay = search.normalize([w.weekNo, w.dateRange, w.theoryAlignment, w.lab1Label, w.problemA, w.problemB, w.problemC, w.lab2Label, w.checkpoint ? w.checkpoint.label : ""].join(" "));
        return matchT && (!q || hay.indexOf(q) !== -1);
      });

      var st = document.getElementById("schedule-status");
      if (st) st.textContent = "Showing " + filtered.length + " of 15 weeks (2 hrs Lab 1 + 2 hrs Lab 2 per week = 60 lab hours total).";

      if (tbody) {
        tbody.innerHTML = filtered.map(function (w) {
          var rowCls = w.checkpoint ? "is-checkpoint" : (w.type === "reserve" ? "is-reserve" : "");
          var cp = w.checkpoint ? '<br><span class="status-label status-checkpoint mt-2">' + esc(w.checkpoint.label) + "</span>" : "";
          return (
            '<tr class="' + rowCls + '">' +
              '<th scope="row" class="nowrap">Week ' + w.weekNo + '<br><span class="text-xs text-muted" style="font-weight:400">' + esc(w.dateRange) + "</span></th>" +
              "<td>" + esc(w.theoryAlignment) + "</td>" +
              '<td><a href="' + esc(rp(w.lab1Ref)) + '"><strong>' + esc(w.lab1Label) + "</strong></a>" +
                (w.problemA ? "<br><span class=\"text-xs\"><strong>A:</strong> " + esc(w.problemA) + "</span>" : "") +
                '<br><span class="text-xs text-muted">2 hrs</span></td>' +
              "<td>" + (w.problemB ? esc(w.problemB) : "&mdash;") + "</td>" +
              "<td>" + (w.problemC ? esc(w.problemC) + ' <span class="tag tag-optional">Optional</span>' : "&mdash;") + "</td>" +
              '<td><a href="' + esc(rp(w.lab2Ref)) + '">' + esc(w.lab2Label) + '</a><br><span class="text-xs text-muted">2 hrs</span>' + cp + "</td>" +
            "</tr>"
          );
        }).join("") || '<tr><td colspan="6" class="text-muted">No weeks match the current filter.</td></tr>';
      }

      if (cards) {
        cards.innerHTML = filtered.map(function (w) {
          var cls = w.checkpoint ? "is-checkpoint" : (w.type === "reserve" ? "is-reserve" : "");
          var cp = w.checkpoint ? '<span class="status-label status-checkpoint">' + esc(w.checkpoint.label) + "</span>" : "";
          return (
            '<article class="week-card ' + cls + '">' +
              '<div class="week-card-head"><strong>Week ' + w.weekNo + '</strong><span class="text-xs text-muted">' + esc(w.dateRange) + "</span>" + cp + "</div>" +
              "<dl>" +
                "<dt>Theory alignment</dt><dd>" + esc(w.theoryAlignment) + "</dd>" +
                '<dt>Lab 1 (2 hrs)</dt><dd><a href="' + esc(rp(w.lab1Ref)) + '"><strong>' + esc(w.lab1Label) + "</strong></a></dd>" +
                (w.problemA ? "<dt>Problem A (mandatory)</dt><dd>" + esc(w.problemA) + "</dd>" : "") +
                (w.problemB ? "<dt>Problem B (mandatory)</dt><dd>" + esc(w.problemB) + "</dd>" : "") +
                (w.problemC ? "<dt>Problem C (optional)</dt><dd>" + esc(w.problemC) + "</dd>" : "") +
                '<dt>Lab 2 (2 hrs)</dt><dd><a href="' + esc(rp(w.lab2Ref)) + '">' + esc(w.lab2Label) + "</a></dd>" +
              "</dl>" +
            "</article>"
          );
        }).join("") || '<div class="empty-state"><p class="mb-0">No weeks match the current filter.</p></div>';
      }
    }

    if (indexBody && data.practicals) {
      indexBody.innerHTML = data.practicals.map(function (p) {
        var wkText = p.weeks.length > 1 ? "Weeks " + p.weeks.join(" &amp; ") : "Week " + p.weeks[0];
        var probList = p.problems.map(function (pr) {
          var anchor = rp(p.pagePath + "#" + pr.pageAnchor);
          var badge = pr.mandatory ? "" : ' <span class="tag tag-optional">Optional</span>';
          var ptNote = pr.part ? " (" + esc(pr.part) + ")" : "";
          return '<li><a href="' + esc(anchor) + '"><strong>' + esc(pr.label) + ":</strong> " + esc(pr.title) + "</a>" + ptNote + badge + "</li>";
        }).join("");
        return (
          "<tr>" +
            '<th scope="row" class="nowrap">' + esc(p.id) + "</th>" +
            '<td><a href="' + esc(rp(p.pagePath)) + '"><strong>' + esc(p.title) + '</strong></a><br><span class="text-xs text-muted">' + wkText + " &middot; Raw " + p.rawMarks + " marks</span></td>" +
            '<td><ul class="plain-list" style="margin:0">' + probList + "</ul></td>" +
            '<td class="nowrap"><a href="' + esc(rp("milestones/" + p.milestoneIds[0].toLowerCase().replace(/^m(\d)$/, "m0$1") + ".html")) + '">' + esc(p.milestoneIds.join(", ")) + "</a></td>" +
          "</tr>"
        );
      }).join("");
    }

    search.bindFilterControls(["schedule-search", "schedule-type-filter"], updateSchedule);
  }

  /* ── LAB MANUALS LIBRARY ────────────────────────────────────────────── */
  function initLabManualsPage() {
    var host = document.getElementById("manuals-table-body");
    var guidesHost = document.getElementById("guides-list");
    if (!host && !guidesHost) return;

    function update() {
      var q = search.normalize((document.getElementById("manual-search") || {}).value);
      var list = (data.practicals || []).filter(function (p) {
        var hay = search.normalize([p.id, p.title, p.problems.map(function (x) { return x.title; }).join(" ")].join(" "));
        return !q || hay.indexOf(q) !== -1;
      });
      var st = document.getElementById("manual-status");
      if (st) st.textContent = "Showing " + list.length + " of 9 practical manuals (P1–P9).";
      if (host) {
        host.innerHTML = list.map(function (p) {
          var wk = p.weeks.length > 1 ? "Weeks " + p.weeks.join(" &amp; ") : "Week " + p.weeks[0];
          var files = (p.manualResources && p.manualResources.length)
            ? p.manualResources.map(function (r) {
                var href = r.localPath ? rp(r.localPath) : r.verifiedUrl;
                return href ? '<a class="btn btn-secondary btn-sm" href="' + esc(href) + '">' + esc(r.title) + "</a>" : "";
              }).join(" ")
            : '<span class="text-xs text-muted">&mdash;</span>';
          return (
            "<tr>" +
              '<th scope="row" class="nowrap">' + esc(p.id) + "</th>" +
              '<td><a href="' + esc(rp(p.pagePath)) + '"><strong>' + esc(p.title) + '</strong></a><br><span class="text-xs text-muted">' + wk + " &middot; " + esc(p.summary) + "</span></td>" +
              '<td class="nowrap"><a class="btn btn-sm" href="' + esc(rp(p.pagePath)) + '">Open</a></td>' +
              "<td>" + files + "</td>" +
            "</tr>"
          );
        }).join("") || '<tr><td colspan="4" class="text-muted">No manuals match your search.</td></tr>';
      }
    }

    if (guidesHost && data.unnumberedGuides) {
      guidesHost.innerHTML = data.unnumberedGuides.map(function (g) {
        return (
          '<article class="card card-teal">' +
            '<div class="card-meta"><span>Weeks ' + esc(g.weeks.join(", ")) + "</span></div>" +
            '<h3><a href="' + esc(rp(g.pagePath)) + '">' + esc(g.title) + "</a></h3>" +
            "<p>" + esc(g.summary) + "</p>" +
            '<div class="card-footer"><a class="btn btn-sm" href="' + esc(rp(g.pagePath)) + '">Open guide</a></div>' +
          "</article>"
        );
      }).join("");
    }

    search.bindFilterControls(["manual-search"], update);
  }

  /* ── MINI-PROJECT PAGE ──────────────────────────────────────────────── */
  function initProjectPage() {
    var inHost = document.getElementById("cecms-in-scope");
    var outHost = document.getElementById("cecms-out-scope");
    var mBody = document.getElementById("milestones-table-body");
    if (!inHost && !outHost && !mBody) return;

    if (inHost && data.project) {
      inHost.innerHTML = data.project.inScope.map(function (i) { return "<li>" + esc(i) + "</li>"; }).join("");
    }
    if (outHost && data.project) {
      outHost.innerHTML = data.project.outOfScope.map(function (i) { return "<li>" + esc(i) + "</li>"; }).join("");
    }
    if (mBody && data.milestones) {
      mBody.innerHTML = data.milestones.map(function (m) {
        var wk = m.weeks.length > 1 ? "Weeks " + m.weeks.join(" &amp; ") : "Week " + m.weeks[0];
        var p = practicalById(m.alignedPractical);
        var cpMap = { CP1: "Checkpoint 1 (Wk 4)", CP2: "Checkpoint 2 (Wk 9)", CP3: "Checkpoint 3 (Wk 14)" };
        return (
          "<tr>" +
            '<th scope="row" class="nowrap">' + esc(m.id) + "</th>" +
            '<td><a href="' + esc(rp(m.pagePath)) + '"><strong>' + esc(m.title) + '</strong></a><br><span class="text-xs text-muted">' + esc(m.summary) + "</span></td>" +
            '<td class="nowrap">' + wk + '<br><span class="text-xs text-muted">' + esc(m.dateRange) + "</span></td>" +
            '<td class="nowrap">' + (p ? '<a href="' + esc(rp(p.pagePath)) + '">' + esc(m.alignedPractical) + "</a>" : esc(m.alignedPractical)) + "</td>" +
            '<td class="nowrap">' + esc(m.previousMilestone || "None") + "</td>" +
            '<td class="nowrap">' + esc(cpMap[m.checkpointId] || m.checkpointId) + "</td>" +
          "</tr>"
        );
      }).join("");
    }
  }

  /* ── RESOURCES PAGE ─────────────────────────────────────────────────── */
  function initResourcesPage() {
    var host = document.getElementById("resources-grid");
    if (!host || !data.resources) return;

    function update() {
      var q = search.normalize((document.getElementById("resource-search") || {}).value);
      var cat = (document.getElementById("resource-category") || {}).value || "";
      var filtered = data.resources.filter(function (r) {
        var matchC = !cat || r.category === cat;
        var hay = search.normalize([r.title, r.category, r.type, r.scope, r.version, r.description].join(" "));
        return matchC && (!q || hay.indexOf(q) !== -1);
      });
      var st = document.getElementById("resource-status");
      if (st) st.textContent = "Showing " + filtered.length + " of " + data.resources.length + " resources.";
      if (!filtered.length) {
        host.innerHTML = '<div class="empty-state"><p class="mb-0">No resources match your current filter.</p></div>';
        return;
      }
      host.innerHTML = '<div class="grid grid-2">' + filtered.map(function (r) {
        var href = r.localPath ? rp(r.localPath) : r.verifiedUrl;
        var action = href
          ? '<a class="btn btn-secondary btn-sm" href="' + esc(href) + '"' + (/^https?:/i.test(href) ? ' target="_blank" rel="noopener noreferrer"' : "") + ">Open &rarr;</a>"
          : '<span class="text-xs text-muted">Print textbook</span>';
        return (
          '<article class="card card-accent">' +
            '<div class="card-meta"><span>' + esc(r.category) + " &middot; " + esc(r.type) + "</span></div>" +
            "<h3>" + esc(r.title) + "</h3>" +
            "<p>" + esc(r.description) + "</p>" +
            '<p class="text-xs text-muted"><strong>Scope:</strong> ' + esc(r.scope) + " &middot; <strong>Version/ID:</strong> " + esc(r.version) + "</p>" +
            '<div class="card-footer">' + action + "</div>" +
          "</article>"
        );
      }).join("") + "</div>";
    }

    search.bindFilterControls(["resource-search", "resource-category"], update);
  }

  function init() {
    renderHomeActivities();
    renderHomeUnits();
    renderHomeResources();
    renderCourseOutcomes();
    renderTextbooks();
    renderEvaluationSummary();
    renderCheckpointTables();
    renderPolicies();
    initTheoryPage();
    initSessionsPage();
    initPracticalsPage();
    initLabManualsPage();
    initProjectPage();
    initResourcesPage();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
