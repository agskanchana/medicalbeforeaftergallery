---
title: Find by area & Help me choose
description: A body map and a short set of questions, for visitors who don’t know the name of a treatment.
group: Finding cases
groupOrder: 4
order: 2
plan: pro
---

Two buttons (Pro) help visitors who do not know the name of a treatment. **Find by area** opens the body map in a window. **Help me choose** asks up to three short questions. Both lead to the right cases.

## Show the buttons

Each gallery decides: **MBA Gallery → Galleries → Edit → Finding cases**, switches **Button “Find by area”** and **Button “Help me choose”**. The links next to them lead to the screen **Body map and “Help me choose”**, where you set the areas and the questions for all galleries.

A gallery can also start with the map itself; see [Ways to find cases](/docs/ways-to-find-cases/#large-body-map).

## Areas of the body map

In a gallery with the Dental map, this screen is called **Areas of the map**.

1. Choose the **figures to show**: **Face**, **Body front**, **Body back** and **Smile**. A second group, **For dentists**, has four more: **Teeth & roots**, **Inside a tooth**, **All teeth** and **Face & jaw** ([Set up the Dental map](/docs/set-up-the-dental-map/)).
2. Choose the categories that belong to each area. Their subcategories come along. **Suggest matches** finds categories by their names and adds them.
3. Check the result and choose **Save changes**.

Areas without cases are not shown. The areas are, for example, scalp, forehead, eyes, nose, cheeks, lips, chin and jaw, ears and neck on the face; chest, abdomen, waist, arms, hands, hips, thighs, back and buttocks on the body; and teeth and gums on the smile.

### The map on any page

`[mba_body_map]` puts the map on any page. Choosing an area shows its newest results, and all its cases open under the map. On a page that already has a gallery, the map works that gallery.

| Attribute | Description |
| --- | --- |
| `url` | Optional: the address of your gallery page. The map then opens that page with the area chosen, instead of listing the cases here. |
| `figures` | The figures to show, with commas: `face`, `body-front`, `body-back`, `smile`, and for dentists `dental-jaw`, `dental-tooth`, `dental-arches`, `dental-face`. Empty: the ones you chose above. |
| `items_per_page`, `layout`, `card_style`, `columns`, `preset` | Optional: how the cases under the map look. |

```text
[mba_body_map figures="face,body-front"]
```

## Questions of “Help me choose”

- Write up to three questions with up to eight answers each. **Start from my categories** writes a first one for you.
- Each answer shows the cases of the categories you link to it and, if you like, only those with certain details.
- Choose the words on the button and a line above the questions.

The address of the page keeps the area or the answers, so a result can be shared.

Try them: [Find by area](https://demo.medicalbeforeaftergallery.com/pro-demos/find-by-area/) · [Help me choose](https://demo.medicalbeforeaftergallery.com/pro-demos/help-me-choose/) · [large body map](https://demo.medicalbeforeaftergallery.com/pro-demos/body-map-embed/).
