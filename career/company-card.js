// Renders "company card" icons next to proof points on the advisory pages,
// sourced from the same data as /career (window.CAREER_DATA — see
// company-data.js). Default state is just the logo icon; hovering or
// clicking/tapping it reveals the full card: org, role, dates, and a couple
// of headline stats.
//
// Usage: <span class="company-cards" data-company-cards="FishNet Security, Salesforce"></span>
// Black Hat needs an id, not the org name, since it has two separate entries
// (a past GM role and an ongoing board seat): data-company-cards="blackhat-gm"
// or "blackhat-board".
//
// Deliberately NOT a link to /career: that page isn't public yet, so these
// cards reuse its data without exposing or pointing at it. (Revisit once
// /career goes public — see the comment on CARD_LINKS_TO_CAREER below.)
(function () {
  // Adds a "Full career ->" link at the bottom of each popover, pointing
  // at /career/. /career still carries noindex,nofollow (not meant to be
  // publicly discoverable yet), so this is a deliberate, explicit inbound
  // link from already-public advisory pages -- not something search
  // engines will pick up, but a visitor who opens a card and clicks
  // through can reach it starting now.
  var CARD_LINKS_TO_CAREER = true;

  var MAX_STATS = 2;
  var STAT_CHAR_LIMIT = 110;

  function fmtYear(v) { return v === "present" ? "Present" : Math.floor(v); }
  function dateLabel(entry) { return fmtYear(entry.start) + "\u2013" + fmtYear(entry.end); }

  function truncate(s) {
    if (s.length <= STAT_CHAR_LIMIT) return s;
    return s.slice(0, STAT_CHAR_LIMIT - 1).replace(/\s+\S*$/, "") + "\u2026";
  }

  // Looks up by `id` first (needed where one org has more than one entry,
  // e.g. Black Hat as a GM role vs. Black Hat as an ongoing board seat --
  // same org name, different stint), falling back to a plain org-name match.
  function findEntry(key) {
    var data = window.CAREER_DATA;
    if (!data) return null;
    var pools = [data.primary, data.ongoing, data.education];
    for (var i = 0; i < pools.length; i++) {
      var hit = pools[i].find(function (e) { return e.id === key; });
      if (hit) return hit;
    }
    for (var j = 0; j < pools.length; j++) {
      var hit2 = pools[j].find(function (e) { return e.org === key; });
      if (hit2) return hit2;
    }
    return null;
  }

  function buildChip(entry) {
    var chip = document.createElement("span");
    chip.className = "company-card-chip" + (entry.initials ? " initials" : "");
    if (entry.logo) {
      var img = document.createElement("img");
      img.src = "/career/" + entry.logo;
      img.alt = "";
      chip.appendChild(img);
    } else if (entry.initials) {
      chip.textContent = entry.initials;
    }
    return chip;
  }

  function buildPopover(entry) {
    var pop = document.createElement("div");
    pop.className = "company-card-popover";
    pop.setAttribute("role", "tooltip");

    var head = document.createElement("div");
    head.className = "company-card-popover-head";
    head.appendChild(buildChip(entry));
    var headText = document.createElement("span");
    var name = document.createElement("span");
    name.className = "company-card-popover-name";
    name.textContent = entry.org;
    var dates = document.createElement("span");
    dates.className = "company-card-popover-dates";
    dates.textContent = dateLabel(entry);
    headText.appendChild(name);
    headText.appendChild(dates);
    head.appendChild(headText);
    pop.appendChild(head);

    var title = document.createElement("div");
    title.className = "company-card-popover-title";
    title.textContent = entry.title;
    pop.appendChild(title);

    if (entry.stats && entry.stats.length) {
      var list = document.createElement("ul");
      list.className = "company-card-popover-stats";
      entry.stats.slice(0, MAX_STATS).forEach(function (stat) {
        var li = document.createElement("li");
        li.textContent = truncate(stat);
        list.appendChild(li);
      });
      pop.appendChild(list);
    }

    if (CARD_LINKS_TO_CAREER) {
      var link = document.createElement("a");
      link.className = "company-card-popover-link";
      link.href = "/career/";
      link.textContent = "Full career \u2192";
      pop.appendChild(link);
    }

    return pop;
  }

  function buildCard(entry) {
    var card = document.createElement("span");
    card.className = "company-card";
    card.tabIndex = 0;
    card.setAttribute("role", "button");
    card.setAttribute("aria-expanded", "false");
    card.setAttribute("aria-label", entry.org + " \u2014 " + entry.title + " (" + dateLabel(entry) + ")");
    card.appendChild(buildChip(entry));
    card.appendChild(buildPopover(entry));

    card.addEventListener("click", function (e) {
      e.stopPropagation();
      var open = card.classList.contains("is-open");
      closeAllCards();
      if (!open) {
        card.classList.add("is-open");
        card.setAttribute("aria-expanded", "true");
      }
    });
    card.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        card.click();
      } else if (e.key === "Escape") {
        closeAllCards();
        card.blur();
      }
    });

    return card;
  }

  function closeAllCards() {
    document.querySelectorAll(".company-card.is-open").forEach(function (c) {
      c.classList.remove("is-open");
      c.setAttribute("aria-expanded", "false");
    });
  }

  function render() {
    document.querySelectorAll("[data-company-cards]").forEach(function (host) {
      var orgs = host.getAttribute("data-company-cards").split(",")
        .map(function (s) { return s.trim(); }).filter(Boolean);
      orgs.forEach(function (org) {
        var entry = findEntry(org);
        if (!entry) {
          console.warn("[company-card] no career-data entry for:", org);
          return;
        }
        if (entry.confidential) {
          // Deliberately excluded: some advisory copy anonymizes this
          // relationship (e.g. "a top 10 global private equity firm").
          // Never surface the real name/logo here, whatever a page asks for.
          console.warn("[company-card] skipped confidential org (by design):", org);
          return;
        }
        host.appendChild(buildCard(entry));
      });
    });

    document.addEventListener("click", closeAllCards);
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeAllCards();
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", render);
  } else {
    render();
  }
})();
