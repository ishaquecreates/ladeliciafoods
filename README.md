# La Delicia Foods – Website

**Last updated:** 31 December 2026

La Delicia Foods is a static website for a meat and food business. It has a home page, About us, Testimonials, FAQ, a product shop with product pages, blog articles and a contact page. It was built from a static HTML export of the **"Bubulla – Meat Store" WordPress theme** (by Like-themes) and is being customised for the client.

This README records what has been changed, what was intentionally removed, what is still open, and what needs to be discussed with the client.

> **Current state:** Every change requested so far is implemented. Some layout changes have passed automated checks but have **not yet been reviewed by a person on real devices**. All work is **uncommitted** in Git (last commit `33ab314`), and nothing has been pushed or deployed.

**Status key used below**

| Mark | Meaning |
|---|---|
| ✅ Verified | Confirmed in the code and checked in a browser (automated checks) |
| 🔍 Not visually reviewed | Confirmed in the code and by automated layout checks, but nobody has looked at it on screen yet |

---

## 1. Completed Changes

Every item below was checked against the current files on 31 December 2026. "All pages" means all 116 HTML pages in the project.

### 1.1 Navigation (all pages)

| Change | Details | Status |
|---|---|---|
| Pages menu removed | The "Pages" mega-menu (Typography, Form Elements, Shortcodes, etc.) is no longer in the header. | ✅ |
| Blog menu removed | The "Blog" menu (Classic/Masonry blog layouts) is no longer in the header. | ✅ |
| Team and Gallery removed from About us | The About us dropdown now shows **About us, Testimonials, FAQ**. Team, Gallery (2/3/4 columns) and "404 Page" were removed. | ✅ |
| Home dropdown removed | The Home sub-menu (Meat Delivery, Meat Store, Seafood Store, Sliced Slider, Parallax) was removed. **Home** is now a direct link to the home page. | ✅ |
| Products is a direct link | The Products sub-menu (Shop, Cart, Checkout, My account) was removed. **Products** now opens the Shop page (`shop/index.html`). | ✅ |
| Header icons removed | The **cart**, **search** and **profile/My Account** icons were removed from the header on all pages (desktop and mobile menus). Some related functionality still exists elsewhere; see section 3. | ✅ |

**Final menu on every page:** Home · About us (About us, Testimonials, FAQ) · Products · Contacts

### 1.2 Home page (`index.html`)

| Change | Details | Status |
|---|---|---|
| Blog/article section removed | The "Our blog / Recent articles" section was removed. | ✅ |
| Newsletter section removed | The newsletter sign-up block was removed. | ✅ |
| Meat categories in one row | Chicken, Beef, Pork, Rabbit, Sheep and Horse appear in **one row on desktop and tablet**. On phones (767px and narrower) they appear as **2 rows of 3** with smaller icons. | 🔍 |
| Testimonial cards smaller | Cards have less padding, smaller text and smaller avatars. | 🔍 |
| Space between testimonials and footer | The theme made the cards overlap the footer. This was fixed, and there is now 120px of space above the footer (70px on phones). | 🔍 |
| Hero "Read more" removed | Removed from all 3 hero slides. | ✅ |
| Hero slider arrows hidden | Committed earlier in `f494deb`. | ✅ |
| Page title | Changed from "Bubulla – Meat Store WordPress Theme" to "Bubulla – Meat Store" (committed in `33ab314`). | ✅ |
| "Download price" removed | Removed from the About company section. | ✅ |
| About company "Read more" | Now opens the new About us page. | ✅ |
| Popular products "Add to cart" removed | The hover button was removed from the 4 products in this section only. The Shop page still has it. | ✅ |
| Icons and counters section hidden | The section with a meat photo, 4 icons and "245+ tons / 98+ types" is **hidden, not deleted**. To restore it, search `index.html` for `HIDDEN FOR NOW`. | ✅ |

### 1.3 Contact page and newsletter (site-wide)

| Change | Details | Status |
|---|---|---|
| Newsletter removed from the Contacts page | The subscription form is gone from `contacts/index.html`. The **"Send message" contact form is kept**. | ✅ |
| Newsletter removed from all other pages | In the last commit, 137 pages contained newsletter markup. Now none of the 116 pages do. The Mailchimp form script was also deleted. | ✅ |

### 1.4 About us

| Change | Details | Status |
|---|---|---|
| Team and Gallery removed | Removed from the menu and the pages deleted (see section 2). | ✅ |
| Testimonials and FAQ kept | Both are still in the About us menu, and both pages exist and load. | ✅ |
| New About us page | `about-us/index.html` contains the home page "About company" content: heading, text, phone, main image and leaf graphic. It does not include "Download price". | ✅ / 🔍 |

### 1.5 Other site-wide work

| Change | Details | Status |
|---|---|---|
| Mobile fixes | Removed sideways scrolling on phones caused by the page-header icon, wide tables, the audio player, icon blocks and row margins. | 🔍 |
| Search index | `assets/js/search-index.js` no longer lists deleted pages and now includes About us. | ✅ |
| Stylesheet refresh | All pages load `assets/css/static.css?v=5`, so browsers fetch the latest styles. | ✅ |

---

## 2. Removed Features and Pages

All of these were **removed on purpose** as part of the requested changes. They are not missing by mistake. Deleted files remain in Git history and can be restored with `git restore <path>`.

| Removed | Type | Notes |
|---|---|---|
| Pages menu | Navigation | Its theme demo pages (`elements/*`) still exist but are not linked from the menu. |
| Blog menu | Navigation | Blog articles, categories and tags still exist. |
| Home dropdown | Navigation | The demo home-page variants still exist but are not linked. |
| Products dropdown (Shop, Cart, Checkout, My account) | Navigation | Products links straight to the Shop. |
| Team page, 8 team member pages, 3 team categories | Pages | `team/`, `team-category/` deleted |
| Gallery pages (2/3/4 columns, 5 gallery categories) | Pages | `gallery*/` deleted |
| My Account and Lost Password pages | Pages | `my-account/` deleted |
| Header cart, search and profile icons | Header feature | All pages |
| Newsletter / subscription forms | Section | All pages, including Contacts |
| Home blog/article section | Section | Home page |
| Hero "Read more" buttons | Button | Home page, 3 slides |
| "Download price" link | Link | Home page About company section |
| "Add to cart" in Popular products | Button | Home page only |
| Icons and counters section | Section | **Hidden only.** It is commented out and can be restored. |

---

## 3. Pending Changes / Not Yet Completed

**Implementation:** There are no requested changes left unimplemented.

**Testing and open points:**

| Type | Item | Details |
|---|---|---|
| Not visually reviewed | Category layout, testimonial size and spacing, mobile fixes, About us page | These passed automated checks: pages load, no sideways scroll at 320–1366px, no overlap between testimonials and footer. They still need a person to look at them on a real phone and desktop. |
| Not tested | Menus, sliders, forms and the cart by hand | No one has yet clicked through the dropdown menus, sliders, contact form or cart flow. |
| Partly done (needs a decision) | Cart and search functionality | The header icons are gone, but related features remain: Shop and product pages still have **Add to cart**; 22 pages still link to the **Cart** page; blog sidebars still contain a **search box**. See section 5. |
| Client decision | Icons and counters section | Currently hidden. Restore it or delete it permanently? |
| Known issue (original export) | Contacts page map | The Google Map shows an error when the site is opened locally because the map key is restricted to another website. Its map pin image (`location.png`) is also missing. |
| Not committed | All work | Everything since commit `33ab314` is still uncommitted. |

---

## 4. Project Structure and Maintenance

### 4.1 Folder organisation

The project keeps the standard WordPress export layout. It was not reorganised because moving files would mean rewriting thousands of links, for no real benefit.

| Path | Purpose |
|---|---|
| `index.html` | Home page |
| `<page-name>/index.html` | One folder per page (e.g. `about-us/`, `faq/`, `contacts/`, `shop/page/2/`). Links between pages are relative. |
| `assets/css/static.css` | **Project's own CSS.** All custom style changes are here. |
| `assets/js/static.js` | Project's own JS: browser-only cart, add-to-cart messages, search form |
| `assets/js/catalog.js` | Product list (name, price, image, link) used by the cart |
| `assets/js/search-index.js` | Data for the search results page (`search.html`) |
| `assets/themes/bubulla/` | Original theme CSS, JS, fonts and images. Avoid editing; override in `static.css`. |
| `assets/plugins/`, `assets/vendor/wp/`, `assets/mu-plugins/` | Original plugin and WordPress front-end files |
| `assets/uploads/` | Images, icon font and audio |

**Important:** The header, menu and footer are **copied into every page**. Changing them means changing all pages.

### 4.2 Cleanup completed (30 December 2026)

| Action | Details |
|---|---|
| Removed test files | `_h.html` (old home page copy with test-only code) and `_t/m.html` (phone-width test page). Neither was used by the site. |
| Removed empty folders | `my-account/` and `my-account/lost-password/` |
| Removed unused resources | 67 files (about 4 MB) used only by deleted pages: 63 gallery/team images in `assets/uploads/2018/02/`, 2 My Account scripts, and the Mailchimp newsletter script. Each was confirmed as no longer referenced anywhere. |
| Duplicates | Checked. No duplicate files found. |
| Moved or renamed | Nothing was moved or renamed. |
| Broken references fixed | The Windows tile icon pointed to a missing image on all pages, now fixed. A missing script on the About us page caused a script error, now fixed. |

### 4.3 Validation performed (30 December 2026)

| Check | Result |
|---|---|
| Internal links on all pages | No broken links |
| Every image, stylesheet, script and font reference | All resolve, except the original-export issues listed in 4.4 |
| All 116 pages loaded in a headless browser at desktop (1366px) and phone (375px) width | No sideways scrolling, no failed stylesheets, no broken images. One script error was found on About us and fixed. |
| Sideways-scroll check at 320, 375, 414, 768 and 1024px | No issues on any page |
| Custom JavaScript files | No syntax errors |

**Not done:** checking by eye on real devices, or testing menus and forms by hand.

### 4.4 Known technical limitations (all from the original export)

- **Contacts map:** The Google Map errors locally (restricted key), and the map pin image is missing.
- **Seafood demo page:** `homepage-seafood-store/` is missing 3 slider images. It is a demo page and not linked.
- **Harmless missing references:** A few references point to files that don't exist but cause no visible problem: an SVG font fallback, a glyphicons font file, and an image for a hidden "Get theme" popup.
- **No back-end:** The cart, checkout and contact form do not actually send orders or messages anywhere. The cart only stores items in the visitor's own browser.

### 4.5 Running the site locally

From the project folder, run:

```
python -m http.server 8080 --bind 127.0.0.1
```

Then open `http://127.0.0.1:8080/index.html`.

- `README.txt` suggests port 8000 on `localhost`. On the development PC, `localhost` ports 8000 and 8080 are taken by services in WSL (including Jenkins), so use `127.0.0.1` or another port such as 5500.
- Google Fonts and Google Maps need an internet connection.

### 4.6 Making future changes safely

1. Check whether the feature already exists. Many items are hidden or simply unlinked rather than deleted.
2. Find the exact page and section first. Search the HTML for a unique piece of text.
3. For header, menu or footer changes, update **all** pages the same way.
4. Add styles to `static.css` and scope them to the section. Then increase `?v=` in every page so browsers pick up the change.
5. When adding or removing pages, update the menu, `search-index.js`, and any links to that page.
6. Check desktop and phone widths, links, images and the browser console.
7. Update this README.

---

## 5. Client Follow-up / Future Requests

### 5.1 Decisions needed from the client

| # | Question | Why it matters |
|---|---|---|
| 1 | Should the hidden **icons and counters section** on the home page be restored or removed permanently? | It is commented out "for now". |
| 2 | Should the **online shop features stay**? This covers Add to cart on Shop and product pages, and the Cart/Checkout pages. | The header cart icon was removed, but shopping still works in the browser and is not connected to any real ordering system. |
| 3 | Should the **search boxes** in the blog sidebars stay? | The header search icon was removed, but sidebar search still works. |
| 4 | Should the **blog articles** stay on the site, even though the Blog menu was removed? | They are still reachable from articles, categories and tags. |
| 5 | Are the removals of **Team, Gallery, My Account, newsletter and the home blog section** permanent? | They can be restored from Git if needed. |
| 6 | Should the unlinked **theme demo pages** be deleted? These are the home-page variants and `elements/*`. | They are no longer reachable from the menu. |

### 5.2 Content the client needs to supply

The original theme content is still in place, and real content is needed to replace it:

- **Branding:** business name, logo and favicon. Page titles and logos still say "Bubulla".
- **Contact details:** real address, phone numbers, e-mails and working hours. The Contacts page and the About company section show the theme's demo details.
- **Text:** home page text, About us text, and footer text and copyright. The footer says "© All Rights Reserved - 2019".
- **Products:** real products, prices and photos.
- **Testimonials and FAQ:** real customer testimonials and FAQ content.
- **Map:** a Google Maps key or map details for the Contacts page.

### 5.3 Optional future improvements (not in the current scope)

These are suggestions only, not agreed work:

- Connect the contact form and cart to a real e-mail or ordering service, or remove them.
- Replace the theme's placeholder images with the client's own photos.
- Tidy the leftover theme demo pages once the client confirms they are not needed.
