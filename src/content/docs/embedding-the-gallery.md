---
title: Put the gallery on a page
seoTitle: How to add a before and after gallery to a WordPress page
description: Add the gallery with a block, an Elementor widget or the shortcode [medbeafgallery].
group: Start here
groupOrder: 1
order: 4
plan: both
---

## In the WordPress editor (Free)

1. Open the page and press **+**.
2. Choose **Before & After Gallery**. The gallery appears in the editor.
3. In the panel on the right, choose the category to start with and how many cases to show at first. With Pro you also pick which of [your galleries](/docs/your-galleries/) it is.

You need WordPress 6.3 or newer and version 1.6.0 of the free plugin.

## In Elementor (Free)

Drag the widget **Before & After Gallery** onto the page. It has the same options. You need Elementor 3.5 or newer.

## Everywhere else: Divi, WPBakery, the classic editor (Free)

Other page builders show the gallery with a shortcode. Put it into their text or shortcode module:

```text
[medbeafgallery]
```

With Pro, **MBA Gallery → Galleries** has a button **Copy shortcode** for each gallery, for example `[medbeafgallery gallery="smile-page"]`. **Put it on a page** can also make a new page with the gallery on it.

### Options

| Attribute | Default | Description |
| --- | --- | --- |
| `items_per_page` | `6` | Cases at first and with each “load more”. |
| `default_category` | `all` | Slug of the category to start with. |
| `show_filters` | `true` | `false` hides the category bar and, with Pro, the filters. |
| `card_style` | as set | `split` (side by side), `reveal` (hover reveal) or `refined` (portrait photos without boxes). |
| `category_style` | as set | `carousel`, `grid`, `buttons` or `dropdown`. |

A treatment page with only one category:

```text
[medbeafgallery default_category="veneers" show_filters="false" items_per_page="9"]
```

Pro adds more options; see the [Shortcode reference](/docs/shortcodes/). Usually you do not need them: change the gallery itself under **Galleries**.

## One gallery per page

Use one gallery on a page. If there are two, the second shows a note that only your editors see. Next to the gallery you can have single cases, carousels and the body map.

## Other pages (Pro)

- [A single case](/docs/single-case-embed/) on a treatment page or in a blog post
- [A category carousel](/docs/category-carousel/): a sliding row of one category’s cases
- [The body map](/docs/find-by-area-and-help-me-choose/#the-map-on-any-page) on any page

## Colours

The free plugin has one main colour under **Dashboard → Design**. With Pro, **Match my website** takes the colours, fonts and corners from one of your pages; see [Shared settings](/docs/your-galleries/#shared-settings).
