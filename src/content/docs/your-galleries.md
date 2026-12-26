---
title: Your galleries
description: Add a gallery from a ready-made look, change it with a live preview, put it on a page, and set your colours and booking link once for all.
group: Galleries
groupOrder: 3
order: 1
plan: pro
---

With Pro you can have as many galleries as you like. Each one has its own name and its own design: for example a gallery with a large body map for the home page, and a quiet grid for the smile page. All of them show the same cases, categories and doctors, so you enter a case only once.

You find them under **MBA Gallery → Galleries**.

## The Main gallery

One gallery is always there: the **Main gallery**. It is the one that `[medbeafgallery]` shows, and the one you had before Pro 1.7.0. It cannot be deleted.

For each gallery the list shows a picture, its name, a short summary and the number of pages it is on, with these buttons: **Edit**, **Put it on a page**, **Duplicate**, **Delete** and **Copy shortcode**. A deleted gallery can be restored for 30 days. A page that still asks for it shows the Main gallery.

## Add a gallery

1. Choose **Add gallery**.
2. Give it a **name**. Only you see it.
3. **Choose a look to start with**, or copy one of your galleries.
4. Choose **Create the gallery**. The editor opens.

### The ready-made looks

There are fourteen:

| Look | What visitors see |
| --- | --- |
| **Large body map** | Names around the figure; the chosen area lights up, with results beside it |
| **Body map with cases** | The map stays beside the cases, which change with every area |
| **Dental map** | For dentists: names around pictures of the teeth, roots and jaw; a tap shows the cases ([set it up](/docs/set-up-the-dental-map/)) |
| **Someone like you** | Visitors say who they are; the people closest to them come first |
| **Flip wall** | One switch turns the whole wall of photos from before to after |
| **Open row** | A dense wall of photos; a case opens in place |
| **Treatment list** | Large treatment names; pointing at one shows its result |
| **Our doctors** | Each doctor with their own results |
| **Clean grid** | Portrait photos without boxes, one quiet line under each |
| **Cards** | Before and after next to each other on a card, with the title below |
| **Masonry** | Framed cards; every photo keeps its own height |
| **Large pairs** | Two wide before and after pairs per row |
| **Rows by treatment** | One row per treatment that scrolls sideways |
| **One per row** | Large photos with room for the story of each case |

A look is only a start. You can change everything it sets.

## Change a gallery

Choose **Edit**. The settings are on one side, your own cases on the other. Every change shows in the preview at once, as on a **Computer**, a **Tablet** or a **Phone**. **Open a case** shows the case window.

| Part | What you decide |
| --- | --- |
| **Look** | Another ready-made look, or back to the one you started with |
| **Finding cases** | What visitors start with, and the [category bar](/docs/category-styles-and-icons/) ([Ways to find cases](/docs/ways-to-find-cases/)) |
| **Filters, search and sort** | Where the filters are, the search box, the sort menu, which cases come first |
| **How cases are shown** | The [layout](/docs/layouts/), columns and photo shape |
| **How photos compare** | Slider, switch, side by side and so on |
| **On each card** | Box or no box, title, category, doctor, facts and badges |
| **When a case opens** | The [case window](/docs/case-windows/) and what it shows |
| **Colours and movement** | Style, main colour, dark mode, movement |

A setting that would do nothing in this gallery is greyed out, with the reason next to it.

**Undo** takes back one step after the other. Your website changes only when you choose **Save**. After that, **Undo the last save** brings back what was there before.

## Put it on a page

Choose **Put it on a page**. Then decide which cases it shows (all of them, all of them starting with one category, or only one category) and how many at first. You have four ways:

- **Make a new page.** Pro makes a draft page with the gallery on it. Look at it, then publish it.
- **In the WordPress editor:** press **+**, choose **Before & After Gallery** and pick your gallery in the panel on the right.
- **In Elementor:** drag the widget **Before & After Gallery** onto the page and pick your gallery.
- **Everywhere else:** copy the shortcode, for example `[medbeafgallery gallery="smile-page"]`.

Use one gallery per page. If a page has two, the second shows a note that only your editors see. More in [Put the gallery on a page](/docs/embedding-the-gallery/).

## Shared settings

The tab **Shared settings** holds what every gallery has in common. Set it once:

- **Your brand** — the main colour, fonts, corners, shadow and other colours. With **Match my website** you choose one of your pages, and the gallery takes the colours, fonts and corners from it. A gallery can still have a main colour of its own.
- **Before and after photos** — the words on the photos, for example “Pre-op” and “Post-op”, and whether photos that do not line up open side by side.
- **Booking button** — its text and link: your booking page, an email address or a phone number. Each gallery decides whether it shows the button.
- **Cases and categories** — whether a category counts the cases of its subcategories, and whether visitors can share what they see.
- **Wishes for “Someone like you”** — what visitors can say they would like to improve.
- **For your web designer** — off until you allow it: a design tool may then set colours, fonts, corners and the look of the Main gallery. It sees only what your visitors see, and you can take back what it did.

## Change the cards with CSS

If you write CSS: the cards ignore your theme’s CSS so that they look the same everywhere, but they read these custom properties, which you can set in **Appearance → Customize → Additional CSS**: `--mbg-font`, `--mbg-heading-font`, `--mbg-text`, `--mbg-muted`, `--mbg-accent`, `--mbg-card-bg`, `--mbg-card-border`, `--mbg-card-radius`, `--mbg-card-shadow`, `--mbg-card-shadow-hover`, `--mbg-card-padding`.

```css
.medbeafgallery-container {
  --mbg-card-radius: 4px;
  --mbg-font: "Lato", sans-serif; /* a font your theme already loads */
}
```

## Related

- [What happened to styles that are gone](/docs/styles-that-are-gone/)
- [Gallery layouts](/docs/layouts/)
- [Demo pages](/demo/)
