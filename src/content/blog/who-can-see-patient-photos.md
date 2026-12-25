---
title: "Who May See Your Patients’ Photos? Consent, Covers and Access in a WordPress Gallery"
description: "A photo on a website can be reached in more ways than one. What visitors, staff and strangers with the address can see, and what a clinic can do about it."
date: 2026-12-25T09:00:00Z
author: "MBA Gallery Team"
category: "Privacy"
image: "/images/demos/automatic-watermarks.webp"
imageAlt: "A demo case with a watermark on the photo"
tags: ["Patient Privacy", "Before and After Photos", "WordPress"]
---

You publish a case, and visitors see the photos you chose. That is the easy part. But a photo in WordPress can be reached in more ways than through your gallery page. This article goes through them one by one, in plain words, with what you can do about each.

It is written for the free plugin and for Pro, and most of it is true for any WordPress website with photos. It is not legal advice.

## 1. What did the patient agree to?

Before the question who *can* see a photo comes the question who *may*. A patient who agrees to the website has not agreed to Instagram.

Write down for each patient:

- the uses, one by one: website, social media, advertising, teaching;
- the date, and until when it is valid;
- how the patient can take it back.

And decide who in your clinic removes a photo when a patient changes their mind, and how fast.

With Pro, each case has a [Patient consent](/docs/patient-consent/) box for this. A new case cannot go on the website without it, and the case leaves the website when the consent ends or is withdrawn. With the free plugin, a list in your patient system does the job, as long as somebody looks at it.

## 2. Visitors of your website

They see the published cases. A draft is not in the gallery.

Think about what is around the photo. The title, the text, the file name: is there a name, a date of birth, a rare detail? “Smile case 14” says less than “Maria, teacher from our town”. Choose the title so that even a neighbour learns nothing.

Think about search engines too. A photo on a public page can appear in an image search, and other websites may keep a copy. You can take a photo off your website in a minute. You cannot take it off the internet for certain. Patients should know this before they sign.

## 3. Somebody who knows the exact address

Every photo in WordPress has an address of its own, and whoever has it can open the photo, without your gallery page. That is so on nearly every website. It is why a photo that nobody may see should not lie on a web server without protection.

What helps:

- The free plugin keeps photos of unpublished cases out of the public media list of WordPress, so that nobody finds the address there.
- With Pro, [Block original files](/docs/photo-protection/#block-original-files) refuses the original photos to visitors on Apache and LiteSpeed servers. They get only the copies with your watermark. On other servers, your host has to help. A button checks whether it works.
- When a patient withdraws consent in Pro, the photo files get new names. An address saved earlier then opens nothing.

## 4. Your own staff

Everybody who may open the Media Library sees the photos in it. So the question is who has an account, and with which role.

- Give each person **their own account**. A shared password cannot be taken back from one person.
- Give each person the **smallest role** that is enough. Not everybody needs to be an administrator.
- **Remove accounts** on the day somebody leaves. Look through the list twice a year, also for the agency that built the website.
- Turn on **two-step login** for administrators, with a security plugin or through your host.

With Pro there is a role **Gallery photographer** for people who only take photos. They see their own cases and the cases you give them, not the rest of your website.

## 5. The phone that took the photo

This is often the weakest place. A photo taken with the normal camera goes into the phone’s gallery, from there perhaps into a private cloud, and from there onto the family tablet.

- Use a **clinic phone**, not a private one, with a passcode.
- Turn off the **automatic upload** of photos.
- **Delete** the photo from the phone, also from “Recently deleted”.
- Photos often contain the **place and time** in the file. Remove these data before you publish.

Our [Photo app](/photo-app/) avoids the gallery of the phone: the photos go straight to your website, and the place is removed from the file. With another camera, the four points above are your work.

## 6. A face nobody needs to see

Often the result is visible without the person. The best protection is a photo that shows only what it should: teeth without eyes, a stomach without a head.

Where the face must stay, a bar over the eyes helps a little. But friends recognise a person by much more: the hair, a tattoo, a mole. Do not promise a patient that a bar makes them unrecognisable.

With Pro, [Cover for privacy](/docs/privacy-covers/) puts a bar or a blur on a copy of the photo and leaves the original alone. If you have another program, save the covered photo as a new file and upload only that one.

## 7. Patients who do not want to see it

Some visitors do not want to meet an operation photo without warning, and some sit in a bus. A [notice for sensitive photos](/docs/consent-and-protection/) blurs them until the visitor chooses to look. This is a courtesy. It is not a lock, because the photos are still sent to the browser.

## Ten minutes, once a quarter

- [ ] Open your gallery in a private window. Is every case still allowed to be there?
- [ ] Read the titles and texts. Is there a name, a date or a detail too much?
- [ ] Which consents end soon?
- [ ] Who has an account? Does everybody still work here?
- [ ] Which phones are connected or hold patient photos?
- [ ] Are WordPress and all plugins up to date?

If you are in the United States, also read [what the HIPAA rules say about patient photos](/blog/dental-hipaa-compliance/).
