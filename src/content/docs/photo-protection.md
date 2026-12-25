---
title: Photo protection
description: Watermarks that never touch your originals, blocking the original files, and a notice for sensitive photos.
group: Privacy & protection
groupOrder: 7
order: 3
plan: pro
---

Pro protects case photos in several ways. The screen **MBA Gallery → Patient privacy** has a switch for each of the first three; its settings are further down on the same screen. Choose **Save changes** when you are done.

| Protection | Where |
| --- | --- |
| **Watermark photos** | Patient privacy |
| **Cover sensitive photos** (a notice first) | Patient privacy |
| **Block original files** | Patient privacy |
| [Privacy covers](/docs/privacy-covers/) for eyes, faces or any other area | In each case |
| [Patient consent](/docs/patient-consent/) | In each case |

## Watermark photos

Your clinic’s name or logo on every gallery photo. Pro shows **watermarked copies**; your original uploads are never changed. See [Watermarking](/docs/watermarking/).

## Block original files

With this switch on, visitors can open only the watermarked copies:

- on Apache and LiteSpeed servers, the original files of gallery photos are refused to visitors;
- WordPress hands out the watermarked copies in its media list, on attachment pages and in image tags;
- your editors still see the originals in the Media Library.

On nginx or IIS the screen tells you that the files stay reachable by their exact address. **Check protection** tests it the way a visitor would.

You can also turn off right-click saving and dragging photos away. That only discourages copying.

## Cover sensitive photos

For graphic results, visitors see a notice first and choose when to see the photos:

| Style | What visitors see |
| --- | --- |
| **Photo by photo** (recommended) | Each photo is blurred with its own **Show** button, and one line above the gallery shows all of them. The rest of the page stays readable. |
| **Whole page** | A notice covers the page until the visitor agrees. |

All settings are in [Notice for sensitive photos](/docs/consent-and-protection/).

Try them: [notice, photo by photo](https://demo.medicalbeforeaftergallery.com/pro-demos/sensitive-photos-notice/) · [notice, whole page](https://demo.medicalbeforeaftergallery.com/pro-demos/sensitive-content-notice/) · [watermarks](https://demo.medicalbeforeaftergallery.com/pro-demos/automatic-watermarks/).

> These tools help you present photos with care. They do not replace your patients’ written consent or legal advice.
