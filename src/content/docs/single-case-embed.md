---
title: A single case on a page
description: "Put one case on a treatment page or blog post, with its progress photos: block, Elementor widget or [mba_case]."
group: On other pages
groupOrder: 5
order: 1
plan: pro
---

With Pro you can put one case inside any page: its photos to compare, its progress photos, the details and your booking button. It fits the column it sits in, from a sidebar to the full width.

## Put it on a page

- **WordPress editor:** press **+**, choose **Before & After Case** and pick the case in the panel on the right.
- **Elementor:** drag the widget **Before & After Case** onto the page.
- **Everywhere else:** use the shortcode. On the **Cases** screen, each published case has the link **Copy shortcode**.

```text
[mba_case id="123"]
```

## Options

The block and the widget have the same options in their panel.

| Attribute | Default | Values |
| --- | --- | --- |
| `id` | *(required)* | The case’s ID. It must be published. |
| `photos_only` | `no` | `yes` shows just the before and after photos: no title, text, details, progress stages or button. |
| `layout` | `auto` | `auto` fits the space it has; `split` photos left, details right; `stacked` photos on top; `compact` photos, title and button; `story` a scroll story. |
| `view` | automatic | The first view: `slider`, `before`, `after` or `side` (side by side). Automatic is the slider, or side by side when the photos do not line up. |
| `show_title` | `true` | `false` hides the case title. |
| `heading` | `3` | The level of the title, `2`–`6`. |
| `show_details` | `true` | `false` hides the treatment overview and the text. |
| `show_cta` | `true` | `false` hides the booking button. The button needs a link under **Shared settings**. |
| `show_stages` | `true` | `false` hides the progress stages. |

## Examples

Just the photos:

```text
[mba_case id="123" photos_only="yes"]
```

A small card for a sidebar:

```text
[mba_case id="123" layout="compact"]
```

## Scroll story

```text
[mba_case id="123" layout="story"]
```

For a case with three or more progress photos: one photo changes stage by stage while the page scrolls, and the months count up beside it, with the note you wrote for each stage. The counter uses the dates of the photos. Visitors who ask for reduced motion see the stages as a list. A case without enough stages shows in the usual way.

## Progress stages

A case with a [progress timeline](/docs/case-windows/#progress-timeline) shows it under the photo; visitors click a stage to see that photo.

Try it: [scroll story](https://demo.medicalbeforeaftergallery.com/pro-demos/scroll-story/) · [single case](https://demo.medicalbeforeaftergallery.com/pro-demos/single-case-embed/) · [single case with stages](https://demo.medicalbeforeaftergallery.com/pro-demos/single-case-stages/).
