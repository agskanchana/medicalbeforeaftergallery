---
title: Category carousel
description: "A sliding row of one category’s cases for a treatment page: block, Elementor widget or shortcode."
group: On other pages
groupOrder: 5
order: 2
plan: pro
---

A category carousel (Pro) shows the cases of one category as a sliding row, for example the smile cases on your veneers page. Each slide names the doctor, and a slide opens the full case window.

## Put it on a page

- **WordPress editor:** press **+** and choose **Before & After Carousel**. Pick the category in the panel on the right.
- **Elementor:** drag the widget **Before & After Carousel** onto the page.
- **Everywhere else:** use the shortcode. **MBA Gallery → Categories** has the link **Copy carousel shortcode** at each category.

```text
[mba_category_carousel category="veneers"]
```

## Options

The block and the widget have the same options in their panel.

| Attribute | Default | Description |
| --- | --- | --- |
| `category` | *(required)* | The category’s slug. |
| `limit` | all | The number of cases, the newest first. 12 or fewer load quickly. |
| `see_all` | `true` | A “See all results” link, when there are more cases than `limit` and a page with your gallery is published. |
| `items_per_view` | `3` | Cases side by side on wide screens. Small screens show fewer. |
| `autoplay` | `false` | `true` moves by itself; visitors get a pause button. |
| `autoplay_speed` | `3000` | Time per step in milliseconds (at least 1000). |
| `show_navigation` | `true` | Arrows (shown only when the row scrolls). |
| `show_dots` | `true` | Dots (shown only when the row scrolls). |
| `loop` | `true` | Start again after the last case. |
| `gap` | `20` | Space between cases, in pixels. |

```text
[mba_category_carousel category="hair-transplant" limit="12" items_per_view="4"]
```

A carousel and a gallery can be on the same page.

Try it: [category carousel demo](https://demo.medicalbeforeaftergallery.com/pro-demos/category-carousel/).
