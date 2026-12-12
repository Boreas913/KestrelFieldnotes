/*
  KESTREL'S FIELD NOTES — SHARED SITE FEATURES
  --------------------------------------------
  This file handles the theme button, date, weather note, search, and post lists.
  The writing itself lives in posts.js so you can edit content without changing this file.
*/

const CONTACT_EMAIL = "hello@example.com"; // Replace this with your email address.
const currentPage = window.location.pathname.split("/").pop() || "index.html";

const pageSections = {
  "field-log.html": "field-log",
  "day-dream.html": "day-dream",
  "workbench.html": "workbench",
  "pocket.html": "pocket"
};

// A small helper to find an element by its ID.
function getElement(id) {
  return document.getElementById(id);
}

// Set the date in the header and the copyright year in the footer.
function showToday() {
  const stamp = getElement("today-stamp");
  const year = getElement("year");

  if (stamp) {
    stamp.textContent = new Date().toLocaleDateString(undefined, {
      weekday: "short", month: "short", day: "numeric", year: "numeric"
    });
  }
  if (year) year.textContent = new Date().getFullYear();
}

// Light and dark mode. The browser remembers the visitor's choice on this device.
function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  try {
    localStorage.setItem("kestrel-theme", theme);
  } catch (error) {
    // The site still works if browser storage is unavailable.
  }

  const button = getElement("theme-toggle");
  if (button) {
    button.innerHTML = theme === "dark"
      ? '☀ <span>Day mode</span>'
      : '☾ <span>Night mode</span>';
    button.setAttribute("aria-label", theme === "dark" ? "Switch to light mode" : "Switch to dark mode");
  }
}

function startTheme() {
  let savedTheme = "light";
  try {
    savedTheme = localStorage.getItem("kestrel-theme") || "light";
  } catch (error) {
    // Use light mode if browser storage is unavailable.
  }
  setTheme(savedTheme);

  const button = getElement("theme-toggle");
  if (button) {
    button.addEventListener("click", function () {
      const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
      setTheme(nextTheme);
    });
  }
}

// The weather report is intentionally a manual, poetic note—not a live forecast.
function startWeatherReport() {
  const title = getElement("weather-title");
  const detail = getElement("weather-detail");
  const editButton = getElement("weather-edit");
  if (!title || !detail || !editButton) return;

  try {
    const saved = JSON.parse(localStorage.getItem("kestrel-weather") || "null");
    if (saved) {
      title.textContent = saved.title;
      detail.textContent = saved.detail;
    }
  } catch (error) {
    // Ignore damaged or unavailable saved browser data.
  }

  editButton.addEventListener("click", function () {
    const newTitle = window.prompt("Today's weather (short and poetic):", title.textContent);
    if (newTitle === null) return;
    const newDetail = window.prompt("A little forecast:", detail.textContent);
    if (newDetail === null) return;

    title.textContent = newTitle;
    detail.textContent = newDetail;
    try {
      localStorage.setItem("kestrel-weather", JSON.stringify({ title: newTitle, detail: newDetail }));
    } catch (error) {
      // The text remains changed until this page is refreshed.
    }
  });
}

// Turn a YYYY-MM-DD date into a friendly date.
function formatDate(dateText) {
  return new Date(dateText + "T12:00:00").toLocaleDateString(undefined, {
    year: "numeric", month: "short", day: "numeric"
  });
}

// Make a post card. Content is authored by the site owner in posts.js.
function makePostCard(post) {
  const card = document.createElement("article");
  card.className = "post-card";

  const meta = document.createElement("div");
  meta.className = "post-meta";
  meta.innerHTML = '<span>' + post.section.replace("-", " ").toUpperCase() + '</span>';
  const time = document.createElement("time");
  time.dateTime = post.date;
  time.textContent = formatDate(post.date);
  meta.appendChild(time);

  const heading = document.createElement("h2");

  const titleLink = document.createElement("a");
  titleLink.href = "post.html?id=" + encodeURIComponent(post.id);
  titleLink.textContent = post.title;

  heading.appendChild(titleLink);

  const content = document.createElement("div");
  content.className = "post-content";
  content.innerHTML = post.content;

  const tags = document.createElement("div");
  tags.className = "post-tags";
  post.tags.forEach(function (tagName) {
    const button = document.createElement("button");
    button.type = "button";
    button.dataset.tag = tagName;
    button.textContent = "#" + tagName;
    tags.appendChild(button);
  });

  card.appendChild(meta);
  card.appendChild(heading);
  card.appendChild(content);
  card.appendChild(tags);
  return card;
}

// Search and tag filtering for the homepage and the four post archive pages.
function startPostArchive() {
  const postList = getElement("post-list");
  if (!postList || typeof posts === "undefined") return;

  const searchBox = getElement("site-search");
  const clearButton = getElement("clear-search");
  const resetButton = getElement("reset-filter");
  const resultCount = getElement("result-count");
  const activeFilter = getElement("active-filter");
  const emptyState = getElement("empty-state");
  const tagCloud = getElement("tag-cloud");
  const nowList = getElement("now-list");

  const pageSection = pageSections[currentPage] || "all";
  let activeTag = "";
  let searchText = "";

  function renderTagCloud() {
    if (!tagCloud) return;
    const allTags = [];
    posts.forEach(function (post) {
      post.tags.forEach(function (tagName) {
        if (!allTags.includes(tagName)) allTags.push(tagName);
      });
    });
    allTags.sort();
    tagCloud.innerHTML = "";
    allTags.forEach(function (tagName) {
      const button = document.createElement("button");
      button.className = "tag-chip";
      button.type = "button";
      button.dataset.tag = tagName;
      button.textContent = "#" + tagName;
      tagCloud.appendChild(button);
    });
  }

  function renderNowList() {
    if (!nowList) return;
    nowList.innerHTML = "";
    posts.filter(function (post) { return post.tags.includes("now"); }).forEach(function (post) {
      const item = document.createElement("p");
      const link = document.createElement("a");
      link.href = post.section + ".html";
      link.textContent = post.title;
      item.textContent = "↳ ";
      item.appendChild(link);
      nowList.appendChild(item);
    });
  }

  function renderPosts() {
    const matchingPosts = posts.filter(function (post) {
      const belongsOnPage = pageSection === "all" || post.section === pageSection;
      const matchesTag = !activeTag || post.tags.includes(activeTag);
      const searchableText = (post.title + " " + post.content + " " + post.tags.join(" ")).toLowerCase();
      const matchesSearch = !searchText || searchableText.includes(searchText);
      return belongsOnPage && matchesTag && matchesSearch;
    });

    postList.innerHTML = "";
    matchingPosts.forEach(function (post) {
      postList.appendChild(makePostCard(post));
    });

    if (resultCount) resultCount.textContent = matchingPosts.length + (matchingPosts.length === 1 ? " entry" : " entries");
    if (emptyState) emptyState.hidden = matchingPosts.length > 0;
    if (activeFilter) {
      const labels = [];
      if (pageSection !== "all") labels.push(pageSection.replace("-", " "));
      if (activeTag) labels.push("#" + activeTag);
      if (searchText) labels.push('search: "' + searchText + '"');
      activeFilter.textContent = labels.join(" · ") || "Showing recent entries";
    }
  }

  function clearFilters() {
    activeTag = "";
    searchText = "";
    if (searchBox) searchBox.value = "";
    renderPosts();
  }

  if (searchBox) {
    searchBox.addEventListener("input", function () {
      searchText = searchBox.value.trim().toLowerCase();
      activeTag = "";
      renderPosts();
    });
  }
  if (clearButton && searchBox) {
    clearButton.addEventListener("click", function () {
      searchBox.value = "";
      searchText = "";
      renderPosts();
      searchBox.focus();
    });
  }
  if (resetButton) resetButton.addEventListener("click", clearFilters);

  document.addEventListener("click", function (event) {
    const tagButton = event.target.closest("[data-tag]");
    if (tagButton) {
      activeTag = tagButton.dataset.tag;
      searchText = "";
      if (searchBox) searchBox.value = "";
      renderPosts();
    }

    const nowButton = event.target.closest("[data-search='now']");
    if (nowButton) {
      activeTag = "now";
      searchText = "";
      if (searchBox) searchBox.value = "";
      renderPosts();
    }
  });

  renderTagCloud();
  renderNowList();
  renderPosts();
}

// Set the contact link from one easy-to-find email setting.
function setContactLink() {
  const emailLink = getElement("email-link");
  if (emailLink) {
    emailLink.href = "mailto:" + CONTACT_EMAIL + "?subject=" + encodeURIComponent("Carrier pigeon for Kestrel");
  }
}


// Display one complete post on its own reading page.
function startSinglePostPage() {
  const article = getElement("full-post");

  if (!article || typeof posts === "undefined") return;

  const params = new URLSearchParams(window.location.search);
  const postId = params.get("id");

  const post = posts.find(function (entry) {
    return entry.id === postId;
  });

  if (!post) {
    article.innerHTML = `
      <h1>Lost in the notebook</h1>
      <p>I'm afraid this particular note could not be found.</p>
      <a href="index.html">Return to the notebook</a>
    `;
    return;
  }

  document.title = post.title + " · Kestrel's Field Notes";

  article.innerHTML = `
    <div class="post-meta">
      <span>${post.section.replace("-", " ").toUpperCase()}</span>
      <time>${formatDate(post.date)}</time>
    </div>

    <h1>${post.title}</h1>

    <div class="full-post-tags">
      ${post.tags.map(function(tag) {
        return `<span>#${tag}</span>`;
      }).join("")}
    </div>

    <div class="full-post-content">
      ${post.content}
    </div>
  `;
}


showToday();
startTheme();
startWeatherReport();
startPostArchive();
setContactLink();
startSinglePostPage();
