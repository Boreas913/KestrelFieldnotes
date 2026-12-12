# Kestrel's Field Notes

A small, static personal website with a vintage naturalist's notebook feeling. It uses plain HTML, CSS, and JavaScript—no framework, build step, database, or paid API.

## Start here

1. Unzip the folder.
2. Open `index.html` in a web browser.
3. Click around using the navigation.
4. To publish it, upload the contents of this folder to your web host.

Some browser features (such as saved theme choice and the manual weather note) use `localStorage`. They work best when the site is opened through a local web server or a hosted website. The pages themselves can be viewed directly from the file system.

## What each file does

- `index.html` — Homepage, introduction, search, recent posts, `#now`, and tag index.
- `field-log.html` — Journal entries and observations.
- `day-dream.html` — Dreams and fiction.
- `workbench.html` — Projects and experiments.
- `pocket.html` — Commonplace book and collected fragments.
- `map-elsewhere.html` — Blogroll and indie-web links.
- `about.html` — About the Kestrel alias.
- `guestbook.html` — Guestbook information and moderation guidance.
- `styles.css` — All visual styling, colors, typography, spacing, and responsive layout.
- `script.js` — Shared site behavior: theme, date, manual weather note, post display/search, and contact link.
- `posts.js` — The post content. Edit this file to add, change, or remove posts.
- `feed.xml` — RSS feed for feed readers.
- `assets/` — A place to keep your own images, icons, and textures. It is empty in this starter version.

## How to add a post

Open `posts.js`. Inside the `posts` array, copy one complete post object, paste it after another post, and separate objects with a comma.

```js
{
  title: "The peculiar business of growing",
  date: "2026-11-29",
  section: "field-log",
  tags: ["now", "thoughts", "garden"],
  content: `<p>Today I noticed...</p>`
}
```

Change the fields:

- `title`: The title shown on the page.
- `date`: Use `YYYY-MM-DD`.
- `section`: Choose exactly one of `field-log`, `day-dream`, `workbench`, or `pocket`.
- `tags`: A list of words, without `#`. Use `"now"` to include the post in the homepage's Right now list.
- `content`: The writing. Use simple HTML paragraphs such as `<p>First paragraph.</p><p>Second paragraph.</p>`.

Save the file and refresh the page. No rebuilding is needed. Posts appear on the matching archive page and on the homepage. The search looks through title, content, and tags. Click a tag to filter.

**A note about HTML in content:** `content` is displayed as HTML. Only put writing and markup you trust into this file. Do not paste unknown scripts or code from strangers.

## Edit or remove a post

- To edit: change the relevant object's title, date, tags, or content in `posts.js`.
- To remove: delete that entire object, including its comma where appropriate.
- To change its page: update `section` to one of the four section names above.

## Tags and `#now`

Tags are ordinary words stored in each post's `tags` array. The site displays the `#` symbol automatically. Tags are collected into the homepage and archive tag indexes. The special tag `now` powers the Right now list. Remove that tag when a note is no longer current.

## Change colors, fonts, and layout

Open `styles.css`.

Near the top, find `:root`. These variables control the light palette:

- `--paper` and `--paper2`: page and card backgrounds.
- `--ink`: main text and borders.
- `--muted`: quieter text.
- `--line`: notebook rules and outlines.
- `--accent`: rust-colored highlights.
- `--green`: botanical green.
- `--wash`: soft background accent.

The `[data-theme="dark"]` rule just below it contains the dark palette. Change the matching variables there too.

Font choices are near the first line of `styles.css`, where Google Fonts are imported. The font families are then used throughout the stylesheet. If you want the site to work without an internet connection, remove the import and use system fonts instead.

Layout rules are grouped by component. Near the bottom are responsive rules beginning with `@media`; these adjust the layout for smaller screens. You can change widths, gaps, and font sizes there.

## Change the placeholder email

Open `script.js` and change this line near the top:

```js
const CONTACT_EMAIL = "hello@example.com";
```

Also replace the placeholder address in the `mailto:` link in `about.html`. Search the project for `hello@example.com` to find every occurrence.

## Update the Map of Elsewhere

Open `map-elsewhere.html`. Each destination is an `<a class="map-link">` block. Copy one block, then edit:
- the `href` value (the destination URL),
- the small category label,
- the bold site name,
- the short description.

Use real URLs you have checked. The starter page links to established indie-web resources as examples; replace or remove any that do not fit your own map.

## Light and dark mode

The button in the shared header calls `setTheme()` in `script.js`. The chosen theme is saved in the visitor's browser with `localStorage`, so it stays selected on that device. It is not an account setting and does not follow a visitor to another device. If storage is unavailable, the site still works with the light theme.

## Weather Report

The Weather Report is a manually edited, poetic status—not a live weather forecast. Click “adjust today's forecast” and edit the two text fields. The values are saved in that browser only. This avoids API keys, paid services, and dependence on a weather provider. You can later replace it with a weather service if you are comfortable managing an API key and its usage terms.

## RSS: what it is and how to maintain it

RSS is a simple subscription format. Visitors can paste the URL to `feed.xml` into an RSS reader and receive new entries there.

This starter feed contains a few sample items. When you publish a post, manually add a new `<item>` to `feed.xml` and update the channel's `<lastBuildDate>`. Replace every `https://example.com` with your real website address after publishing. Keep each item's title, link, unique GUID, publication date, and description accurate. The feed does not automatically read `posts.js`; keeping the feed manual is simpler and avoids introducing a build system.

## Webmentions and Webrings

**Webmentions** let one website notify another that it linked to or replied to a page. This static starter includes learning links, not a live Webmention endpoint. To enable them, choose a Webmention provider that supports your host, follow its current setup guide, and add the endpoint `<link rel="webmention" href="YOUR-ENDPOINT">` to each page's `<head>` (or add it to the shared page template before copying future pages). You may also need to verify your domain and add the provider's receiving endpoint.

**Webrings** are collections of websites connected by “previous / next / random” links. There is no universal webring widget. Find a ring that welcomes your kind of site, apply to join, and follow its exact instructions. Usually the ring supplies HTML links or a small snippet. Add that snippet where you want the ring navigation to appear. The Map of Elsewhere links to a guide; it is not itself enrolled in a ring.

## Guestbook and moderation

A static HTML site cannot safely accept, store, and moderate public messages by itself. The guestbook page therefore explains the integration rather than showing a fake working form.

To enable it:
1. Choose a guestbook or form provider that supports static websites.
2. Confirm that it has an approval queue (entries remain private until you approve them).
3. Check spam protection, privacy policy, export options, and whether the free tier meets your needs.
4. Follow the provider's official embed or form instructions.
5. Test a submission and confirm that it is not public until approved.

Do not put secret keys or admin passwords in HTML or JavaScript; visitors can read those files. If you build your own service later, moderation must happen on the server, not just in the browser.

## Hosting on Neocities or another static host

1. Create an account with a static website host such as Neocities.
2. Open the site's file manager or upload tool.
3. Upload the website files and keep the folder structure intact. The HTML files, `styles.css`, `script.js`, `posts.js`, and `feed.xml` should be in the same top-level folder.
4. Visit your site's address and test every navigation link, the theme toggle, search, and RSS link.
5. Replace `https://example.com` in `feed.xml` with your actual domain.
6. Keep a local copy of your project as a backup before making large changes.

Neocities and similar static hosts do not run server-side code for a moderated guestbook. Use an external service for that feature.

## Indie-web checklist

- Add a real RSS feed URL to your site's head (already included as `feed.xml`).
- Join a webring and add the exact navigation snippet supplied by its owner.
- Configure a Webmention provider if you want cross-site mentions and replies.
- Add personal websites you enjoy to the Map of Elsewhere.
- Keep your contact address and public identity details limited to what you are comfortable sharing.

## A small maintenance habit

When you publish something new, update `posts.js` and `feed.xml`, then open each page and check the result. This little manual ritual is intentional: the site stays understandable and does not need a build process.
