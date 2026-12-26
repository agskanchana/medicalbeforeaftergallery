---
title: "Connect a phone"
description: "Connect a clinic phone or tablet to MBA Capture, add it to the Home Screen and choose the settings."
group: Photo app
groupOrder: 6
order: 1
plan: pro
---

The Photo app is called **MBA Capture**. It is part of [MBA Gallery Pro](/pricing/). It helps your staff take after photos that match the before photos, and sends them to your own website as drafts. The [Photo app page](/photo-app/) shows what it looks like.

## What you need

- The free plugin 1.6.0 or newer, and Pro
- An address that starts with **https://**. Without it, phones do not let a website use the camera
- An iPhone, iPad, Android phone or Android tablet. There is nothing to download from an app store

## Connect a phone or tablet

You need an administrator account in WordPress, and the phone next to you.

1. In WordPress, open **MBA Gallery → Photo app**.
2. Under **Connect a device**, choose the staff member who will use the phone, then **New code**. A QR code and an 8-character code appear. They work once, for ten minutes.

### On an iPhone or iPad

Add the app to the Home Screen first. The Home Screen app and Safari each keep their own connection.

1. Scan the QR code with the camera. Safari opens the app.
2. Tap Safari’s **Share** button, then **Add to Home Screen**, then **Add**.
3. Open **MBA Capture** from the Home Screen and type the 8-character code.

### On an Android phone or tablet

1. Scan the QR code with the camera. Chrome opens the app.
2. Tap **Install the app** and say yes. Chrome can need half a minute before it allows this; the app then also shows how to install it by hand.
3. Open **MBA Capture** from the Home Screen. It already knows the code.
4. Give the device a name, for example “Front desk phone”, and choose **Connect**.

You can also choose **Continue in the browser** and install the app later.

## No code on the screen?

One-time codes use a part of WordPress called Application Passwords. Some security plugins turn it off. The screen then says why there is no code and what to do. Meanwhile, staff can choose **Sign in with WordPress** in the app and use their own WordPress account.

A phone that signs in this way is not in the list of connected devices.

## Who may use it

| Role in WordPress | In the app |
| --- | --- |
| **Administrator, Editor** | Take photos and send them for review. They can also publish a case, if you turn that on in the settings |
| **Gallery photographer** | Take photos and send them for review. Sees only their own cases, cases given to them, and retakes of their own photos |

Give staff who only take photos the role **Gallery photographer** under **Users** in WordPress. They cannot change your website.

## Settings

The settings are on the same screen, **MBA Gallery → Photo app**. Choose **Save settings** when you are done.

| Setting | At first |
| --- | --- |
| **Photo sets** staff can choose from | All six: Face, Smile, Nose, Body, Hair, Skin |
| **Take the photo by itself when lined up** | On |
| **How closely it must line up** | 85, on a scale from 60 (loosely) to 98 (almost exactly) |
| **Lock the app when idle** | After 2 minutes; you can choose 1 to 30 |
| **Allow the front camera** | On. The app opens on the back camera, which is the better one: a selfie at arm’s length changes how a face looks |
| **Publishing from the app** | Off. The description and the details of a case are added on the website, so cases from the app wait there as drafts or for review |

The photo shape comes from the size you set for new photos under **Help & account**.

## Next

- [Take a before photo](/docs/photo-app-before-photo/)
- [Take the matching after photo](/docs/photo-app-after-photo/)
- [Lost phone, or a phone you no longer use](/docs/photo-app-lost-phone/)
