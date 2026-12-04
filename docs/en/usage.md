# Step by Step

## The Editor at a Glance

The editor opens with the widget's settings and fills the entire
window.

- **Header bar:** **Close** on the left, next to it the status—it indicates whether and
  how many entries have not yet been saved. In the middle are the toggles
  **Editor** · **Desktop** · **Tablet** · **Mobile**. On the right: **Undo**,
  **Redo**, and **Help**; on the far right: **Cancel** and
  **Apply**.
- **List on the left:** all entries in the order of the stage, with
  **+ New** and the number of entries (“3 of 8”). Drag an entry to a new location
  by holding the handle on the left side of a row.
  Below each title are the category and identifier, such as **Slide · 2
  Buttons**, **News Article · Technology Channel**, or **News Channel · 3 Latest**.
- **Center:** at the top, **Entry 2 of 3** with the category and four icons:
  **up**, **down**, **duplicate**, **delete**. Your name
  appears when you hover over them with the mouse. Below that, in large view, is the stage for the
  selected entry; it’s live—any changes made on the right are immediately visible,
  and animations play.
- **Right:** the **Settings** panel. The first tab configures the
  selected entry: **Slide** with **Medium**, **Text**, and **Buttons**,
  **Post**, **Channel** or **Page** for news entries. Under **Design**, you’ll find
  **Height**, **Full Width**, **Position**, and **Bottom Margin** for the entire
  stage; under **Behavior**, **Seconds per Slide** and **Show Controls
  **. **As Before** means: not yet specified here; the
  previous setting for the block applies.
- **Desktop**, **Tablet**, and **Mobile** display the selected entry in the
  respective width; news entries appear as the slides generated from the posts
 ; the panel remains next to them. **Editor** returns you to the large
  stage.

## Setting Up the Stage with an Image

1. Upload the image to the Staffbase media library beforehand. Landscape orientation, at least
   1920 px wide; depending on the window width, the stage will crop it to a 21:9 or
   4:3—so the image should not extend all the way to the edges.
2. Place the **Hero Slider** widget at the top of the page, in a row
   with no other widgets next to it. If it’s placed in a column next to other
   content, it won’t display properly across the full width.
3. Open the widget’s settings. The editor will open
   automatically.
4. Click **+ New** above the list and select **Slide**.
5. Under **Medium**, click the dotted area labeled **Select Image or Video
  ** and select the image from the media library—or use
   **Insert URL** to enter the URL of an image or video. Without an image,
   the slide will not be displayed.
6. Under **Image Description**, enter a description of what is shown. Leave the
   field blank only if the image is purely decorative.
7. Enter the **Headline**. Keep it short: up to about
   24 characters, and it will remain on one line.
8. Optional: **Subheading** and up to three **Buttons** (**Add
   Button**). The buttons appear as a list; clicking on a line
   expands its fields. For each button, select the **Destination**—**Address**,
   **Page**, or **News Article** from Staffbase—the **Style**, and, if
   if needed, an **icon**. A button only appears if the label **and**
   destination are filled in. On a phone, the stage does not display the subline or the first
   button: there, it displays the headline, and the entire slide leads
   to the destination of the first button; additional buttons remain visible. Therefore, the text in the
   bottom line should not contain anything that absolutely must be read
  .
9. On the right, under **Behavior**, set **Seconds per Slide** to `0`—
   for a single slide, there’s nothing to change.
10. Click **Apply** in the upper-right corner.
11. Save the page and preview it, once in full-width
    mode and once in a narrow window.

**Media Library as a Bar.** Selecting **Image or Video** and clicking **Replace**
opens the Media Library as a bar next to the panel; its title indicates the destination, such as
“Image for Slide 2.” Clicking on an image—or pressing Enter—adds it
there. You can also drag images from the bar directly onto any image field,
such as the **Portrait** row: matching fields are
outlined as you drag, and “Drop here” appears above the destination. Videos can only be
slides, not the image fields of a news post. Pressing Escape or the arrow
at the top of the bar closes it without leaving the editor.

## Creating Multiple Slides

1. Open the settings to launch the editor.
2. For each additional slide, select **Slide** under **+ New** and
   fill it out as described above. You cannot have more than eight slides—no one scrolls
   that far.
3. Reorder the slides by dragging a slide by its handle on the left to the new position
   or using the **Up** and **Down** icons above the
   form. The first slide is the one that appears when the page loads.
4. Under **Behavior** on the right, check that **Seconds per Slide** is empty
   or shows `5` (default).
5. **Apply**, save, and check the preview.

## Bringing a Single News Post to the Stage

1. Open the settings to launch the editor.
2. Click **+ New** above the list and select **News Post**.
   An entry appears on the left with **News Article** added under the title.
3. Under **Channel**, select the news channel. Only then can you
   select the article.
4. Under **Article**, select the desired article. You can choose from
   the channel’s fifty most recent posts, with the newest first.
5. Switch to **Desktop** at the top: the preview shows the image, headline, and
   teaser text exactly as the slide will appear later. **Editor** takes you back.
6. Optional under **Display**: add your own **headline**, turn off **Show preview text**,
   or change the **button label**. The
   button always links to the post itself.
7. Optionally, under **Medium**: choose your own **background image**. The post image is
   cropped for the feed and doesn’t always display a large background image.
8. **Apply**, save, and check the preview.

## Show All Posts from a Channel

1. Open the settings to access the editor.
2. Click **+ New** above the list and select **News Channel**.
   An entry with **News Channel** added to the title will appear on the left.
3. Under **Channel**, select the News Channel.
4. Set the **Number of Posts** (default `3`, maximum of eight).
5. Select the **Order**: `Newest First` or `Oldest First`.
6. Under **Selection**, enable the following as needed:
   - **Featured posts only** — limited to what is pinned in the News
     feed.
   - **Only posts with images** — enabled by default. Without an image,
     the slide would be nothing but a dark area with text.
   - **Hashtags** — separate multiple hashtags with commas; one post is sufficient if it
     contains any of them.
7. Switch to **Desktop** at the top: the preview shows exactly the posts
   that the filters allow, one slide per post. If it remains empty,
   the filters are too restrictive.
8. **Apply**, save, and check the preview.

The entry counts as **one** in the list but includes multiple slides.
In total, the stage never displays more than eight slides; anything beyond that
is omitted.

## News Page as a Source

1. Open the editor and select **News Page** under **+ New**.
2. Under **News Page**, select the desired page. If the page list
   is not accessible, you can enter the page’s menu ID instead.
3. The stage displays posts from all subordinate news channels, newest
   first, up to eight slides. Together with other entries, the
   limit of eight slides in total still applies.
4. Check the preview, click **Apply**, and save
   the page.

The search extends to eight menu levels below the selected page and queries
a maximum of 150 menu entries, including the page itself. Channels located deeper
or following these are not included. Posts without an image
are also displayed; if a teaser is missing, the post text serves as a short excerpt.
Menu changes are taken into account when the page is refreshed, such as after
reloading the page or reselecting it in the editor; the open stage
does not automatically check at regular intervals.

If the preview remains blank, check whether the selected page contains subordinate
news channels with published posts that are visible to you and whether
the menu identifier is correct. Also check the accessibility of the news and,
if necessary, reload the editor.

## Displaying a Video as a Stage

1. Select the slide in the editor.
2. Under **Image or Video**, click **Select Image or Video** and
   select the video from the media library. Videos there are labeled with
   their format (such as `MP4`). The version converted by Staffbase is used—
   it plays in any browser and is usually significantly smaller than the
   original.
3. If the video is hosted elsewhere: Instead, use **Insert URL**
   to enter its URL. It must begin with `https://`,
   and all readers must be able to access the video without logging in.
   If it ends in `.mp4`, `.webm`, or `.mov`, **Type** automatically
   changes to **Video**; otherwise, change it manually.
4. Under **Video Description**, describe what’s shown, or
   the field blank if the video is purely decorative.
5. **Apply**, save, and check the preview.

The video plays on mute and in a loop, and only as long as its slide is
displayed. If you’ve set the system to use less animation, your first image will
appear static. Keep the file small—just a few megabytes for a few seconds—
since it will be loaded every time the page is viewed.

## Upload an Image for Portrait Orientation

1. Upload a portrait-oriented crop of the same image to the
   media library.
2. Select the relevant slide in the editor.
3. In the **Portrait (optional)** row, click **Select Image or Video**
   or click an address via **Paste URL**.
4. The **Mobile** view in the header bar shows the portrait-oriented crop
   right in the editor.
5. Click **Apply**, save, and check the result in a narrow window or on your
   phone.

## Making Changes Later

1. Open the widget’s settings; the editor will open with the
   existing entries.
2. Select the entry you want to edit on the left. The text below the title
   indicates the type: **Slide**, **News Article**,
   **News Channel**, or **News Page**.
3. Edit the fields on the right. Clicking the **Duplicate** icon creates a
   copy of the selected entry directly below it; clicking **Delete** removes
   it. Moving, duplicating, and deleting apply to all types
   equally. When there are eight entries, **+ New** and **Duplicate**
   are disabled.
4. **Undo** and **Redo** in the header bar undo individual
   steps or restore them.
5. **Apply** saves the changes to the widget—only then does
   saving the page take effect. If a slide is missing an image, the editor
   does not apply any changes: the status indicates the slide, and the list highlights it.
6. **Cancel** or **Close** prompt you to choose an option as long as nothing has
   been applied: **Discard**, **Continue Editing**, or **Apply**.

## If something isn’t working

1. **The stage remains blank.** At least one image is missing: Slides without an image
   are not displayed. Open the editor and check each entry for
   an image—for news entries in the preview (**Desktop**).
2. **The image doesn’t span the full width.** Is the widget in a
   column next to other content? If so, place it on its own line.
   Otherwise, check whether **Full Width** is enabled under **Design**
   on the right.
3. **The text isn’t aligned with the baseline.** This may be due to a
   different content width on the page. Report the issue with the
   page URL—the stage adjusts to the width reported by the page itself
  .
4. **Instead of the editor, you see a “Entries” text field with JSON.** The
   editor was unable to load. Reload the dialog. Do not edit
   the text manually.
5. **The channel selection remains empty, and a text field for an
   ID appears.** The list of news channels was unavailable. Reload the
   dialog; if that doesn’t help, enter the channel’s ID. You’ll
   find it in the channel’s address in the CMS.
6. **A news slide is missing from the page.** The post has been deleted,
   moved, or is not visible to the reader. The remaining slides
   are not affected. Check the entry in the editor’s preview.
7. **A channel entry displays fewer slides than configured.** The filters are
   too restrictive—usually **Only posts with images** for a channel without images—or
   the stage is already full with eight slides.

## Customizing a Slide

1. Select the slide on the left and, on the right in the **Slide** tab under **Layout**,
   select **Custom**. Whatever the slide already contained—heading, subheading,
   buttons—will then appear as building blocks in the lower-left corner.
2. Drag a building block from the catalog on the right onto a zone on the stage.
   As you drag, the zone where you release the block is highlighted. Without dragging:
   click the building block; it will then appear in the lower-left corner.
3. Clicking a building block on the stage opens its settings on the right:
   Text, Size, Color, the **Zone**, and **Hide on Mobile**. **Back to
   Slide** takes you to the catalog. Building blocks can also be dragged to a
   different zone on the stage.
4. If you want a zone to be wider or taller—such as the entire top row—
   click its name and select **Width** or **Height** on the right.
5. Switch to **Mobile** at the top and check the order; hide
   anything that’s too narrow.
6. **Apply**, save, and check the preview.
