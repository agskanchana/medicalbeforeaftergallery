---
title: Search, sort & shareable links
description: A search box, a sort menu, and links that open a case or a filtered view directly.
group: Finding cases
groupOrder: 4
order: 5
plan: pro
---

These are Pro features.

## Search and sort

Each gallery has its own settings: **MBA Gallery → Galleries → Edit → Filters, search and sort**.

- **Search box** — visitors search case titles, descriptions and category names. You choose the words in the empty box.
- **Sort menu** — visitors choose which cases come first.
- **Show first** — newest cases, oldest cases, or A to Z.

The category bar **Search box** makes the search the way in: it suggests treatments as visitors type. See [Category bar & icons](/docs/category-styles-and-icons/).

## Shareable links

Under **Galleries → Shared settings → Cases and categories**, the switch **Visitors can share what they see** keeps the open case, the filters and the search in the address of the page. A copied link then opens the same view.

| Parameter | What it does |
| --- | --- |
| `?mbcase=ID` | Opens a case |
| `?mbcat=slug` | Chooses a category |
| `?mbq=term` | Fills in the search |
| `?mbsort=newest\|oldest\|title` | Sets the order |
| `?<filter>=value1,value2` | Chooses filter values |

For example, `…/gallery/?mbcase=128` opens that case straight away. What a visitor chooses under **Someone like you** is never written into the address.

If the [notice for sensitive photos](/docs/photo-protection/) is on, visitors who arrive through a shared link see it too.

Try it: [search and sort](https://demo.medicalbeforeaftergallery.com/pro-demos/search-and-sort/) · [shareable case links](https://demo.medicalbeforeaftergallery.com/pro-demos/shareable-case-links/).
