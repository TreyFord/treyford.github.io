// Shared site navigation. Built once here and injected at the top of
// <body> on every page, so the nav only needs editing in one place.
// Pairs with nav.css (styles) — both load on every page.
(function () {
  // Career is in the top-level nav (visible to anyone browsing the site),
  // but /career/index.html deliberately still carries noindex,nofollow --
  // keep it that way: visible to a visitor, excluded from search.
  var CAREER_PUBLISHED = true;

  var ICONS = {
    transition: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="4" cy="4.6" r="2"/><circle cx="16" cy="4.6" r="2"/><path d="M4 9.2v8M16 9.2v8M4 10.6h2.8M16 10.6h-2.8"/><rect x="6.8" y="9" width="6.4" height="3.2" rx="1.6"/></svg>',
    ciso: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M10 2l6.5 2.5v5c0 4-2.7 7-6.5 8.5-3.8-1.5-6.5-4.5-6.5-8.5v-5L10 2z"/><path d="M7.3 10l2 2 3.4-4"/></svg>',
    ma: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="8.5" cy="8.5" r="5.5"/><path d="M16.5 16.5L13 13"/></svg>',
    vendor: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="10" cy="10" r="7.5"/><path d="M13.2 6.8l-2 4.4-4.4 2 2-4.4z"/></svg>',
    board: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M10 2l6.5 2.5v5c0 4-2.7 7-6.5 8.5-3.8-1.5-6.5-4.5-6.5-8.5v-5L10 2z"/><path d="M10 7.2v3.6"/><circle cx="10" cy="13.2" r=".15" fill="currentColor" stroke="none"/></svg>',
    thought: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8v4h3l5 4V4L6 8H3z"/><path d="M14.5 7a4 4 0 010 6"/><path d="M16.8 4.8a7.5 7.5 0 010 10.4"/></svg>',
    career: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 15V5a2 2 0 012-2h10a2 2 0 012 2v10"/><path d="M3 15l2.2-5h9.6L17 15"/><path d="M3 15h14v1a1 1 0 01-1 1H4a1 1 0 01-1-1v-1z"/></svg>'
  };

  var LINE_CARDS = [
    {href:"/advisory/ciso-transition/", icon:ICONS.transition, title:"CISO Transition", sub:"capture, hold, choose, land"},
    {href:"/advisory/ciso-advisory/", icon:ICONS.ciso, title:"CISO Advisory", sub:"fractional / interim / deputy"},
    {href:"/advisory/ma-diligence/", icon:ICONS.ma, title:"M&A Diligence", sub:"cyber risk in the deal"},
    {href:"/advisory/vendor-gtm/", icon:ICONS.vendor, title:"Vendor GTM", sub:"speak CISO, sell to CISOs"},
    {href:"/advisory/board-crisis/", icon:ICONS.board, title:"Board Advisory", sub:"cyber risk & CISO search"},
    {href:"/advisory/thought-leadership/", icon:ICONS.thought, title:"Thought Leadership", sub:"media & speaking"}
  ];

  function el(html) {
    var t = document.createElement("template");
    t.innerHTML = html.trim();
    return t.content.firstElementChild;
  }

  function dropdownLinksHTML() {
    return LINE_CARDS.map(function (c) {
      return '<a class="nav-dropdown-link" href="' + c.href + '">' +
        '<span class="nav-dropdown-icon">' + c.icon + '</span>' +
        '<span class="nav-dropdown-text"><span class="nav-dropdown-title">' + c.title + '</span>' +
        '<span class="nav-dropdown-sub">' + c.sub + '</span></span></a>';
    }).join("");
  }

  function build() {
    var careerLink = CAREER_PUBLISHED
      ? '<a class="nav-link" href="/career/">Career</a>'
      : "";

    var nav = el(
      '<nav class="site-nav">' +
        '<div class="nav-wrap">' +
          '<a class="nav-mark" href="/">Trey Ford</a>' +
          '<div class="nav-links">' +
            '<a class="nav-link" href="/">Home</a>' +
            '<div class="nav-item">' +
              '<a class="nav-link" href="/advisory/">Advisory</a>' +
              '<button type="button" class="nav-caret-btn" aria-label="Show advisory menu" aria-expanded="false">' +
                '<svg class="nav-caret" viewBox="0 0 10 10"><path d="M1 3l4 4 4-4" stroke="currentColor" stroke-width="1.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
              '</button>' +
              '<div class="nav-dropdown"><div class="nav-dropdown-panel">' + dropdownLinksHTML() + '</div></div>' +
            '</div>' +
            '<a class="nav-link" href="/why-me/">Why Me</a>' +
            careerLink +
            '<a class="nav-link" href="https://media.asktrey.com" target="_blank" rel="noopener">Media</a>' +
          '</div>' +
          '<button class="nav-burger" aria-label="Menu" type="button"><span></span></button>' +
        '</div>' +
      '</nav>'
    );

    var item = nav.querySelector(".nav-item");
    var toggle = nav.querySelector(".nav-caret-btn");
    var burger = nav.querySelector(".nav-burger");

    toggle.addEventListener("click", function (e) {
      e.stopPropagation();
      e.preventDefault();
      var open = item.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    burger.addEventListener("click", function () {
      nav.classList.toggle("is-mobile-open");
    });
    document.addEventListener("click", function () {
      item.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        item.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });

    document.body.insertBefore(nav, document.body.firstChild);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", build);
  } else {
    build();
  }
})();
