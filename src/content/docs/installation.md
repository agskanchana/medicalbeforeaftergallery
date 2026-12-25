---
title: Installation & setup
description: Install the free Medical Before After Gallery plugin, then add and activate the Pro add-on.
group: Start here
groupOrder: 1
order: 1
plan: both
---

The plugin comes in two parts: the **free plugin** (required, on WordPress.org) and the optional **Pro add-on**.

## Requirements

- WordPress 5.0 or newer (6.3 or newer for the block)
- PHP 7.4 or newer
- The **GD** or **Imagick** PHP image library for cropping and watermarks (most hosts have one; the plugin tells you which it uses)

## 1. Install the free plugin

1. In your WordPress admin, go to **Plugins → Add New**.
2. Search for **“Medical Before After Gallery”**.
3. Click **Install Now**, then **Activate**.

You can also download it from [WordPress.org](https://wordpress.org/plugins/medical-before-after-gallery/) and upload the ZIP under **Plugins → Add New → Upload Plugin**.

You’ll find the menu **MBA Gallery** in the admin sidebar, with your cases, categories, doctors and settings.

> The free plugin works on its own, for up to **12 cases** and **4 categories**.

## 2. Add the Pro add-on

Pro extends the free plugin, so keep the free plugin active. Use the newest version of both: the Photo app, the blocks and the Elementor widgets need free **1.6.0**.

1. After purchasing Pro, download the Pro add-on ZIP.
2. Go to **Plugins → Add New → Upload Plugin** and upload the ZIP.
3. Click **Activate**.

If the free plugin is missing or too old, Pro stays switched off and says so in a notice.

### If the upload is refused

The Pro ZIP is about **20 MB**, because the Photo app’s face and body recognition is inside it (nothing is loaded from other companies later). Some web hosts allow only smaller uploads. WordPress then says “The uploaded file exceeds the upload_max_filesize directive” or “The link you followed has expired”. One of these helps:

- Ask your host to raise the upload limit to **32 MB** or more. Many hosts also let you change it yourself in their control panel, under PHP settings (`upload_max_filesize` and `post_max_size`).
- Or unpack the ZIP on your computer and copy the folder `mba-gallery-pro` to `wp-content/plugins/` with your host’s file manager or FTP. Then activate it under **Plugins**.

You need this only once. Updates come through WordPress and don’t use the upload.

## 3. Activate your Pro license

1. Open the **MBA Gallery** menu. You’ll be asked to activate your license.
2. Enter the license key from your purchase email.
3. The case and category limits are removed and the Pro screens appear.

## 4. Set up the gallery

On a site with no cases yet, Pro offers a short [setup wizard](/docs/setup-wizard-and-ready-to-publish/): practice type, starter categories, a look and the gallery page.

## Updating from Pro 1.6.0

Update the free plugin and Pro together. Your gallery is then the **Main gallery** under **MBA Gallery → Galleries**, and your cases and shortcodes stay as they are. Some styles are gone; [this table](/docs/styles-that-are-gone/) shows what took their place.

## If you delete the plugin

Your cases, categories and doctors stay in WordPress, unless you tick **Also delete all cases, categories and doctors when this plugin is deleted** first. Photos are never deleted; they stay in your Media Library.

## What’s next

1. [Create your first case](/docs/creating-a-case/)
2. [Put the gallery on a page](/docs/embedding-the-gallery/)
3. [Add your doctors](/docs/doctors/)
4. With Pro: [choose how the gallery looks](/docs/your-galleries/) and [connect a clinic phone](/docs/photo-app/)

Not sure about your photos? Read [How to take perfect before and after photos](/blog/perfect-before-and-after-photos/) first. It is useful with any camera.
