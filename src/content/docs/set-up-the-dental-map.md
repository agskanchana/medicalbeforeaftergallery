---
title: Set up the Dental map
description: For dental practices. Start a gallery with the Dental map, link your treatments to its areas, and choose the photos and X-rays to show.
group: Finding cases
groupOrder: 4
order: 3
plan: pro
---

The **Dental map** is a ready-made look of Pro for dental practices. Patients see a picture of teeth, roots or jaw with the names of treatments around it. They tap on a name and see your cases for it.

It has four pictures, each with its own tab:

| Tab | What it shows | Good for |
| --- | --- | --- |
| **Teeth & roots** | A see-through model of both jaws | Implants, crowns, bridges, root canals, wisdom teeth, whitening, veneers |
| **Inside a tooth** | One tooth cut open, next to an implant | Root canals, fillings, crowns, implants, bone graft |
| **All teeth** | Both rows from above | Fillings, bridges, dentures, braces and aligners |
| **Face & jaw** | The face with the teeth, the jaw and the jaw joint | Smile, bite, wisdom teeth, jaw surgery, jaw joint, snoring |

## A new gallery: with the setup wizard

On a website without cases, Pro offers [Set up your gallery](/docs/setup-wizard-and-ready-to-publish/).

1. **Practice type:** choose **Dental**.
2. **Starter categories:** keep the ones you offer. Pro suggests Smile makeovers, Dental implants, Veneers, Teeth whitening, Orthodontics, Crowns & bridges, Root canals and Gum treatments.
3. **Look:** choose **Dental map**. It stands first and is chosen already.
4. **Gallery page:** choose the page, or let Pro make one.

## You already have a gallery

Your gallery does not change by itself. You have two ways:

- **Add a second gallery.** Go to **MBA Gallery → Galleries → Add gallery**, give it a name and choose the look **Dental map** (it has the tag “For dentists”). Then choose **Create the gallery** and [put it on a page](/docs/your-galleries/#put-it-on-a-page).
- **Change the one you have.** Go to **MBA Gallery → Galleries → Edit → Look** and choose **Dental map**. Look at the preview, then **Save**. With **Undo the last save** you get the old look back.

## Link your treatments to the areas

You often have nothing to do here: an area finds your categories by their names. “Root canals” goes to **Root canal**, “Invisalign” to **Braces & aligners**, “Crowns & bridges” to **Crowns** and to **Bridges**.

This works until you link an area that only the dental pictures have, such as **Crowns**. From then on only your own links count. Links you made earlier for a body map do not change this. After you add a category later, come back here and choose **Suggest matches**.

To check the links or to change them:

1. In the gallery, open **Edit → Finding cases** and follow the link to the areas of the map.
2. Choose **Suggest matches**. Pro adds the categories it finds by name.
3. Look at each area. Add a category or take one away.
4. Choose **Save changes**.

Good to know:

- **The four pictures come with the look.** You do not have to choose them.
- **One link is enough.** “Dental implants” is on several pictures. You link it once and it works on all of them.
- **An area without a published case is not shown.** So the map starts small and grows with your cases. A picture without any area has no tab.
- **Some categories have no place on a picture**, for example children’s dentistry or full mouth reconstruction. Visitors still find them in the gallery.
- **The links are the same for all your galleries.** When you change the look, they stay.

## Which pictures to show

One good case for each treatment is a better start than ten for one. Use this as a guide:

| Treatment | Show |
| --- | --- |
| Whitening, veneers, bonding | Photo from the front, with the lips held back |
| Crowns, bridges, dentures | Photo |
| Fillings | Photo from above |
| Braces and aligners | Photo from the front; photos on the way as a [progress timeline](/docs/case-windows/#progress-timeline) |
| Gums | Photo; an X-ray when it is about the bone |
| Dental implants | Photo of the new tooth, and an X-ray as a second pair |
| Root canal, wisdom teeth | X-ray |
| Jaw joint, snoring | Seldom a picture. Leave it out, and the name does not appear |

More about this: [Which dental treatments need a photo, and which an X-ray?](/blog/dental-before-and-after-photo-or-x-ray/)

For smile photos, the [Photo app](/docs/photo-app-before-photo/) has the photo set **Smile** with the views Front and Retracted.

## X-rays as before and after

An X-ray is a picture like any other. It can be the before and the after of a case.

1. Export both X-rays from your X-ray software as **JPG** or **PNG**.
2. Take out what names the patient. Many programs write the name, the date of birth or a number at the edge. Leave it out when you export, or crop it off. Look at the file name too.
3. Open **MBA Gallery → Cases → Add case** and add them as the **before** and **after** photo.
4. Use the same tooth and the same kind of X-ray for both, so that patients see the difference.
5. Say in one or two sentences what to look at. Most patients cannot read an X-ray. [Notes on the photo](/docs/image-annotations/) can point at the place.

A case can hold both: the photos as the first pair, the X-rays as a second pair with the label “X-ray” ([more photo pairs](/docs/creating-a-case/#with-pro)).

An X-ray belongs to a patient like a photo does. Publish it only with [consent](/docs/patient-consent/).

## The map on another page

`[mba_body_map]` puts a map on any page, for example on your page about implants. With `figures` you choose the pictures:

```text
[mba_body_map figures="dental-tooth,dental-jaw"]
```

| Picture | Word for `figures` |
| --- | --- |
| Teeth & roots | `dental-jaw` |
| Inside a tooth | `dental-tooth` |
| All teeth | `dental-arches` |
| Face & jaw | `dental-face` |

This works on every website with Pro, also when your gallery shows another look. All attributes: [Shortcodes](/docs/shortcodes/).

## If a name is missing on the map

- Does the category have a **published** case? Drafts do not count.
- Is the category linked to the area? If you ever linked an area yourself, new categories are not linked by themselves: choose **Suggest matches**, then **Save changes** ([see above](#link-your-treatments-to-the-areas)).
