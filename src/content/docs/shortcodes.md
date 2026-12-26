---
title: Shortcode reference
description: "Every shortcode and attribute: the gallery, a single case, the category carousel and the body map."
group: On other pages
groupOrder: 5
order: 3
plan: both
---

You rarely need this page. In the WordPress editor and in Elementor, use the [blocks and widgets](/docs/embedding-the-gallery/); for other builders, copy the shortcode from **MBA Gallery → Galleries**.

There are four shortcodes. `[medbeafgallery]` is in the free plugin; the other three are Pro.

## `[medbeafgallery]` — a gallery

### Free attributes

| Attribute | Default | Values |
| --- | --- | --- |
| `items_per_page` | `6` | Cases at first and with each “load more”. |
| `default_category` | `all` | Slug of the category to start with. |
| `show_filters` | `true` | `false` hides the category bar and Pro’s filters. |
| `card_style` | as set | `split`, `reveal`, `refined` — Pro adds `reveal-after`, `slider`, `toggle`, `stacked`. |
| `category_style` | as set | `carousel`, `grid`, `buttons`, `dropdown` — Pro adds `tabs`, `photos`, `icons`, `menu`, `search`. |

### Pro attributes

| Attribute | Default | Values |
| --- | --- | --- |
| `gallery` | the Main gallery | The key of one of [your galleries](/docs/your-galleries/), as **Copy shortcode** gives it. |
| `layout` | as set | `refined`, `classic`, `masonry`, `rows`, `editorial`, `wall`, `openrow` |
| `card_frame` | as set | `boxed`, `framed`, `open` |
| `columns` | as set | `auto`, `1`, `2`, `3`, `4` |
| `preset` | as set | `default`, `clinical`, `luxury`, `spa`, `midnight` |
| `motion` | as set | `none`, `subtle`, `lively` |
| `structure` | as set | `gallery`, `map-large`, `map`, `match`, `hub`, `index`, `doctors` |
| `compare` | as set | `off`, `on` |

“As set” means: as you chose it for the gallery. An attribute counts only for the page it is on. `gallery_layout` and `grid_columns` are other names for `layout` and `columns`.

```text
[medbeafgallery gallery="smile-page"]
[medbeafgallery layout="wall" preset="luxury"]
[medbeafgallery default_category="veneers" show_filters="false" card_style="stacked"]
```

Shortcodes with a value from Pro 1.6.0 that is gone keep working and show the closest style of today; see [the table](/docs/styles-that-are-gone/).

## `[mba_case]` — one case (Pro)

| Attribute | Default | Values |
| --- | --- | --- |
| `id` | *(required)* | A published case’s ID |
| `layout` | `auto` | `auto`, `split`, `stacked`, `compact`, `story` |
| `view` | automatic | `slider`, `before`, `after`, `side` |
| `photos_only` | `no` | `yes` shows just the photos |
| `show_title` | `true` | `true`, `false` |
| `heading` | `3` | `2`–`6` |
| `show_details` | `true` | `true`, `false` |
| `show_cta` | `true` | `true`, `false` (the booking button) |
| `show_stages` | `true` | `true`, `false` |

```text
[mba_case id="123" layout="split" show_stages="false"]
```

Details: [A single case on a page](/docs/single-case-embed/).

## `[mba_category_carousel]` — category carousel (Pro)

| Attribute | Default | Values |
| --- | --- | --- |
| `category` | *(required)* | Category slug |
| `limit` | all | Number of cases, the newest first |
| `see_all` | `true` | The “See all results” link |
| `items_per_view` | `3` | Cases side by side |
| `autoplay` | `false` | `true`, `false` |
| `autoplay_speed` | `3000` | Milliseconds per step (at least 1000) |
| `show_navigation` | `true` | Arrows |
| `show_dots` | `true` | Dots |
| `loop` | `true` | `true`, `false` |
| `gap` | `20` | Pixels between cases |

```text
[mba_category_carousel category="veneers" limit="12"]
```

Details: [Category carousel](/docs/category-carousel/).

## `[mba_body_map]` — the body map on any page (Pro)

| Attribute | Default | Values |
| --- | --- | --- |
| `url` | *(none)* | Your gallery page, to open it instead of listing the cases under the map |
| `figures` | as set | `face`, `body-front`, `body-back`, `smile`; for dentists `dental-jaw`, `dental-tooth`, `dental-arches`, `dental-face`; with commas |
| `items_per_page`, `layout`, `card_style`, `columns`, `preset` | `8`, as set | How the cases under the map look |

```text
[mba_body_map figures="face,smile"]
```

Details: [Find by area & Help me choose](/docs/find-by-area-and-help-me-choose/#the-map-on-any-page).
