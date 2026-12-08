"use strict";

const siteTitle = "Handmade Crochet Patterns and Ideas";
const main = document.querySelector("#main");
const categories = ["All projects", "Accessories", "Home", "Amigurumi"];
const pages = {
  about: {
    title: "About",
    content: "<p>Handmade Crochet Patterns and Ideas is a collection of projects for slow afternoons, handmade gifts, and a little everyday color.</p><p>Each article starts with a finished-project idea and walks through yarn choices, stitch techniques, and ways to adapt the design. Browse the collection for something that fits the yarn and time you have.</p>"
  },
  privacy: {
    title: "Privacy Policy",
    content: "<p>This version of the blog has no accounts, contact form, advertising scripts, or analytics. Project filters run in your browser.</p><p>The site requests typefaces from Google Fonts when available. If you email the blog, your email provider sends your address and the contents of your message. The service hosting the blog may also keep ordinary server logs.</p>"
  },
  terms: {
    title: "Terms",
    content: "<p>The projects on this site are presented for personal crafting and education. Yarn, tension, and finishing choices affect the size and appearance of handmade projects.</p><p>Project photographs are illustrative. Use your judgment when choosing materials and finishing handmade items, particularly when making something for a child.</p>"
  },
  contact: {
    title: "Contact",
    content: '<p>Have a question about a stitch or want to suggest a future project?</p><p><a href="mailto:contact@carolynadamsulo-creator.github.io">Email Handmade Crochet</a></p>'
  }
};

let activeCategory = categories[0];
let currentView = "";

function card(post) {
  return [
    '<article class="card" data-category="' + post.category + '">',
    '<a class="card-link" href="#' + post.id + '">',
    '<div class="card-image"><img src="' + post.image + '" alt="" loading="lazy" decoding="async"></div>',
    '<p class="eyebrow">' + post.category + ' · ' + post.level + '</p>',
    '<div class="card-heading"><h3>' + post.title + '</h3><span class="card-arrow" aria-hidden="true">↗</span></div>',
    '</a>',
    '<div class="card-excerpt">' + post.excerpt + '</div>',
    '<time datetime="' + post.isoDate + '">' + post.date + '</time>',
    '</article>'
  ].join("");
}

function showHome() {
  const featured = posts[0];
  main.innerHTML = [
    '<section class="wrap hero" aria-labelledby="home-title">',
    '<div class="hero-copy">',
    '<p class="eyebrow">The crochet journal</p>',
    '<h1 id="home-title">Handmade Crochet <em>Patterns and Ideas</em></h1>',
    '<p class="hero-description">Find your next project, from a scrap-yarn bookmark to a market tote you’ll carry all summer.</p>',
    '<a class="button-link" href="#patterns">Explore the patterns <span aria-hidden="true">↓</span></a>',
    '</div>',
    '<figure class="hero-visual">',
    '<img src="' + featured.image + '" alt="' + featured.alt + '" fetchpriority="high">',
    '<figcaption><a class="feature-link" href="#' + featured.id + '">',
    '<span><span class="eyebrow">Featured project</span><strong>' + featured.title + '</strong></span>',
    '<span class="feature-arrow" aria-hidden="true">↗</span></a></figcaption>',
    '</figure>',
    '</section>',
    '<section class="wrap collection" aria-labelledby="patterns">',
    '<div class="collection-header"><h2 class="collection-title" id="patterns" tabindex="-1">The pattern shelf</h2>',
    '<div class="filters" role="group" aria-label="Filter projects">',
    categories.map(category => '<button type="button" data-filter="' + category + '" aria-pressed="false">' + category + '</button>').join(""),
    '</div></div>',
    '<div class="grid">' + posts.map(card).join("") + '</div>',
    '</section>'
  ].join("");
  main.querySelector(".filters").addEventListener("click", event => {
    const button = event.target.closest("button[data-filter]");
    if (button) {
      activeCategory = button.dataset.filter;
      updateFilter();
    }
  });
  updateFilter();
}

function updateFilter() {
  for (const button of main.querySelectorAll("[data-filter]")) {
    button.setAttribute("aria-pressed", String(button.dataset.filter === activeCategory));
  }
  for (const item of main.querySelectorAll("[data-category]")) {
    item.hidden = activeCategory !== categories[0] && item.dataset.category !== activeCategory;
  }
}

function showReadingPage(post, page) {
  const title = post?.title ?? page?.title ?? "Page not found";
  const details = post ? [
    '<p class="eyebrow">' + post.category + ' · ' + post.level + '</p>',
    '<h1 class="article-title">' + title + '</h1>',
    '<time datetime="' + post.isoDate + '">' + post.date + '</time>'
  ].join("") : '<h1 class="article-title">' + title + '</h1>';
  const image = post ? '<img class="article-image" src="' + post.image + '" alt="' + post.alt + '">' : "";
  const content = post?.content ?? page?.content ?? "<p>Head back to the pattern shelf to find a project.</p>";
  main.innerHTML = [
    '<article class="wrap reading">',
    '<a class="back-link" href="#patterns"><span aria-hidden="true">←</span> Back to the patterns</a>',
    '<header class="article-header">' + details + '</header>',
    image,
    '<div class="article-body">' + content + '</div>',
    '</article>'
  ].join("");
  document.title = title + " | " + siteTitle;
}

function renderRoute(moveFocus = false) {
  const route = location.hash.slice(1);
  if (route === "main") {
    if (!currentView) {
      showHome();
      currentView = "home";
    }
    main.focus();
    return;
  }
  const home = route === "" || route === "home" || route === "patterns";
  const page = Object.hasOwn(pages, route) ? pages[route] : null;
  const post = posts.find(item => item.id === route || (item.legacyId && item.legacyId === route));
  for (const link of document.querySelectorAll("[data-nav]")) {
    if (link.dataset.nav === route || (link.dataset.nav === "patterns" && post)) {
      link.setAttribute("aria-current", route === "patterns" || post ? "location" : "page");
    } else {
      link.removeAttribute("aria-current");
    }
  }

  if (home) {
    if (currentView !== "home") showHome();
    currentView = "home";
    document.title = siteTitle;
  } else {
    currentView = route;
    showReadingPage(post, page);
  }

  if (route === "patterns") {
    const heading = document.getElementById("patterns");
    if (moveFocus) heading.focus({preventScroll: true});
    heading.scrollIntoView();
  } else if (moveFocus) {
    main.focus({preventScroll: true});
    window.scrollTo({top: 0, behavior: "instant"});
  }
}

document.querySelector(".skip-link").addEventListener("click", event => {
  event.preventDefault();
  main.focus();
});
window.addEventListener("hashchange", () => renderRoute(true));
renderRoute();

