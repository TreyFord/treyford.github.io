// Renders small "company card" chips (logo + org + date range) next to
// proof points on the advisory pages, sourced from the same data as
// /career (window.CAREER_DATA — see company-data.js).
//
// Usage: <span class="company-cards" data-company-cards="FishNet Security, Salesforce"></span>
//
// Deliberately NOT a link to /career: that page isn't public yet, so these
// cards reuse its data without exposing or pointing at it.
(function () {
  function fmtYear(v) { return v === "present" ? "Present" : Math.floor(v); }
  function dateLabel(entry) { return fmtYear(entry.start) + "\u2013" + fmtYear(entry.end); }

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

  function buildCard(entry) {
    var card = document.createElement("span");
    card.className = "company-card";

    var chip = document.createElement("span");
    chip.className = "company-card-chip" + (entry.initials ? " initials" : "");
    if (entry.logo) {
      var img = document.createElement("img");
      img.src = "/career/" + entry.logo;
      img.alt = entry.org;
      chip.appendChild(img);
    } else if (entry.initials) {
      chip.textContent = entry.initials;
    }
    card.appendChild(chip);

    var text = document.createElement("span");
    text.className = "company-card-text";
    var name = document.createElement("span");
    name.className = "company-card-name";
    name.textContent = entry.org;
    var dates = document.createElement("span");
    dates.className = "company-card-dates";
    dates.textContent = dateLabel(entry);
    text.appendChild(name);
    text.appendChild(dates);
    card.appendChild(text);

    card.title = entry.org + " \u2014 " + entry.title + " (" + dateLabel(entry) + ")";
    return card;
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
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", render);
  } else {
    render();
  }
})();
