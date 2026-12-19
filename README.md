# Sanskar Jaiswal’s portfolio (Test)

Unzip the folder before opening any files. Double-click **index.html** to see the site. It uses plain HTML, CSS and JavaScript. No installation, build command, login or API key is needed.

## Edit without coding

1. Open **edit.html** in your browser. Keep it in the same folder as **content.js**.
2. Expand the section you want to change. You can add, hide, reorder or remove entries. A hidden entry stays in the file so you can bring it back later.
3. Choose **Download content.js**. Replace the previous **content.js** beside **index.html** with your download. If your browser added a number to the filename, rename the new file to exactly **content.js**.
4. Refresh **index.html**. Open the editor again after replacing the file to start from that version. Keep a backup if you want to undo a change.

The editor creates a file on your computer. It does not change your GitHub repository. Publishing an update requires uploading the new content file and any new media. Hidden content is still readable in the file. Keep personal information you don't want to share out of it.

### Add a thumbnail

- Copy a JPG, PNG or WebP to **media/thumbnails/**. Use a short name such as **night-race.webp**.
- Open **Thumbnail Design · Gallery** in the editor and select **Add image**. Enter a title, the path `media/thumbnails/night-race.webp`, a category and a short description.
- Categories create filters automatically. Use **Move up** to put a favourite first. The first visible image becomes the homepage cover when the cover field is empty.
- Save using steps 3 and 4 above. Removing an entry does not delete its image file. Check that another entry or cover doesn't use it before deleting the file.

### Add an Unreal project

- Save screenshots in **media/unreal/**. Create the folder if it is missing.
- Open **Unreal Game Development · Projects** and choose **Add project**. Enter the title, status and description. For example, a screenshot path could be `media/unreal/level-one.webp`.
- Add tools separated by commas. Add a link to a video, build or repository if you have one. You can leave the image, link and development notes blank.
- Replace the starter concept illustration with your own screenshot when you have one, and update its caption. Save as above.

## Publish the site

For a separate portfolio, use a new static site or GitHub Pages repository. Put the **contents** of this folder at the publishing root so **index.html** is at the top level. Keep the folder structure and exact capitalisation. Include **assets/**, **media/**, **portfolio/**, **content.js**, **index.html**, **portfolio.html** and **images.html** together.

You can keep **edit.html** and **assets/editor.js** on your computer. Neither is required on the public site. If you choose to replace a previous website, back it up first. Uploading new files over old ones leaves unrelated files online. Publish from a clean folder to avoid serving old pages or data.

The original **portfolio.html** and **images.html** addresses forward visitors to the new pages on the same host and path. A separate repository has a different address.

## File guide

| File | Purpose |
| --- | --- |
| content.js | All profile text, links, collections, images, skills and experience |
| portfolio/unreal.html | Unreal project page |
| portfolio/thumbnails.html | Thumbnail gallery |
| assets/site.js | Shared navigation, cards, page layout, viewer and footer |
| assets/site.css | Colours, typography, layout, transitions and mobile rules |
| assets/scene.js | Stars, fireflies and optional sound, initially off |
| assets/art/ | Pixel-art backgrounds and ghost icon |
| assets/fonts/ | Locally bundled fonts and their licences |

For a third portfolio page, copy a file in **portfolio/** to a new lowercase filename such as **illustration.html**. Duplicate one collection object in **content.js** and change its id to `illustration`. Update the text, media and HTML title. The homepage, portfolio menu and next-page links use the collection list. Each collection can include a gallery, projects, learning topics or a combination. To hide an entire section like Skills, hide all its entries.

## Before sharing

Review the contact details, dates, availability and project notes. The pixel-art backgrounds are generated illustrations. The four gallery images are optimised versions of the supplied files. Two are Cyberpunk 2077 Phantom Liberty concept art references. Replace these references with your own finished thumbnails and update the credits in the page settings when ready.
