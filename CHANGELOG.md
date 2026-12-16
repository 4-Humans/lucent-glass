# Changelog

What changed in each version of Lucent Glass, newest first. The same notes are on the [Releases](https://github.com/4-Humans/lucent-glass/releases) page.

## 1.0.3 (2026-12-16)

- **README.** [Lucent Glass Studio](https://community.obsidian.md/plugins/lucent-glass-studio) is a link wherever the README names it. Nothing else changed.

## 1.0.2 (2026-12-16)

- **README.** The link to [Lucent Glass Studio](https://community.obsidian.md/plugins/lucent-glass-studio) opens its page in the Obsidian community catalog, and the old note about plugin versions is gone. Nothing else changed.

## 1.0.1 (2026-12-16)

- **Family links.** In the README, [Lucent Glass Studio](https://community.obsidian.md/plugins/lucent-glass-studio), [GistWise](https://community.obsidian.md/plugins/gistwise) and [Graph Color Legend](https://community.obsidian.md/plugins/graph-color-legend) now open their pages in the Obsidian community catalog. Nothing else changed.

## 1.0.0 (2026-12-16)

The first stable version. The theme is the same as in 0.9.4. The README now says how Lucent Glass works together with [Lucent Glass Studio](https://community.obsidian.md/plugins/lucent-glass-studio), [GistWise](https://community.obsidian.md/plugins/gistwise) and [Graph Color Legend](https://community.obsidian.md/plugins/graph-color-legend).

## 0.9.4 (2026-12-16)

- **GistWise search button on phones.** The magnifier stays under your note, so a tap goes to the text. Hold it, and it comes up over the note.
- **Glow under the mouse.** On a computer, the menu item or file under the mouse glows the way the selected one does: flash, running or steady, as set in Lucent Glass Studio.
- **Glow in lists.** The chosen result in GistWise, the command palette, the quick switcher and other pick-lists glows the same way. So do the settings section under the mouse and the chosen line of Graph Color Legend.
- **Choose where it glows.** With Lucent Glass Studio 0.9.4 you can turn the coloured edge off in each of these places on its own. The highlight stays.
- **Less motion.** With Less motion on, the edge of the open note shows at once instead of fading in.

## 0.9.3 (2026-12-16)

- **Your exact accent colour.** Lucent Glass Studio 0.9.3 can now turn off the darker accent fills (Text and colour → Readable text on accent): fills then keep your exact accent colour, with white or black text by its lightness.
- **GistWise search button on phones.** The floating search button of GistWise 1.6.0 is filled with the accent colour again, and the hold ring glows at a distance, where a thumb does not cover it.
- **Muted text in windows.** Descriptions in settings and other windows have more contrast on dark custom glass.

## 0.9.2 (2026-12-16)

- **Readable text on accent fills.** Buttons, tags, selected rows and other fills in the accent colour now get a darker fill under white text, so the text reaches a contrast of at least 4.5:1 with any accent colour (with the default edges of selected rows). Light accents keep their fill and black text. The same goes for the theme's own blue, green, purple and red buttons and for the red Delete row in menus. Red buttons always have white text now, whatever the accent.
- **Lines in Reading view.** Horizontal rules (`---`) are shown in Reading view again.
- **Long names in the file tree.** The enlarged name of the active file now ends with an ellipsis instead of running past the panel edge.
- **Canvas shelf without the plugin.** The first icon of the card shelf is visible again when Lucent Glass Studio is not installed.
- **Dropdown lists let clicks through when closed.** A closing list now fades out instead of staying fully visible for a quarter of a second, and clicks go to what is under it right away. The plugin's Less motion setting now applies to these lists too.
- **Focus in dialog form fields.** Form fields in dialogs (Sync and Publish sign-in, plugin forms) now show a focus ring.
- **Older iPhones and iPads.** Bases tables no longer keep a faded left edge, and the PDF page field keeps its size, on WebKit without the newer CSS features.
- **Muted and faint text.** Muted text is no longer paler than the surface under it allows: on glass over a dark background it gets lighter, on light glass darker. Placeholders, line numbers, counters and other faint text now use the muted colour.
- **Tags in properties.** Letters with tails and accents (g, y, p, Й, Ё, É) are no longer cut off at the bottom or top of tag pills, and the tag name sits in the middle of the pill, with the same space on both sides.
- **Unresolved links.** Links to notes that do not exist yet are no longer faded to 70 %, which dropped them below 4.5:1 on glass; a dashed underline now tells them apart.
- **Links and error text in menus and pop-ups.** In menus, dialogs and page previews, links and red error text follow the surface of that window, so they stay readable on dark paper in the light theme and on light paper in the dark theme.
- **Links.** Links in notes and side panels follow the surface under them: a tint of the accent close to the text colour, lighter on dark glass and darker on light glass. Wherever body text has comfortable contrast, links keep at least 4.5:1.

## 0.9.0 (2026-12-15)

Release candidate for 1.0. The stylesheet is the same as 0.4.4.

- **Screenshots in the directory.** The looks are now shown in the theme's directory page; the README keeps the text only.

## 0.4.4 (2026-12-14)

- **A known tag in the weight helpers.** The helper that keeps a rule's weight now names a real element (`svg`) instead of an unknown one, so the directory's CSS check no longer warns. It looks the same as before.

## 0.4.3 (2026-12-14)

The stylesheet now follows every CSS check of Obsidian's theme directory except the file size. It looks the same as before.

- **No `:has`.** The 95 places that looked up a parent now read a mark put by Lucent Glass Studio 0.4.2. Without the plugin these places keep the theme's plain look.
- **No `!important`.** The eight rules that had to force a value now live in Lucent Glass Studio. The search flash uses Obsidian's own colour variable.
- **No `clip-path`.** The edges of the Monolith sheet and the rounded drawers on phones are cut with a mask, in the same shape. The active tab no longer needs a cut at all.
- **Grid gaps** use the `gap` shorthand, and a repeated `position-visibility` is gone.

## 0.4.2 (2026-12-14)

- **Slide arrows in the middle.** The arrows on the round slide buttons now sit exactly in the centre of the circle.
- **Search icon.** The magnifier in the graph search on phones is drawn centred too.

## 0.4.1 (2026-12-14)

- **Own icons.** The five icons the theme draws itself (the note sheet on the canvas shelf, the graph search on phones, the clear button in quick switcher, the dropdown arrows on phones and the slide arrows) are now drawn by 4 Humans. They look the same as before.
- **Readable theme.css.** The released file now has one declaration per line with indents.

## 0.4.0 (2026-12-14)

The first public version.

- **Two kinds of glass:** Glass (a sheet for every panel) and Monolith (one milky sheet), each in dark and light mode.
- **The whole of Obsidian in one style:** sidebars, tabs, notes, menus, settings, modals, the graph, canvas, Bases, callouts, tables, code and slides.
- **Phone and tablet:** bigger touch targets, sheets from the bottom and a tidy settings screen.
- **Works on its own,** in the Glass look, and with **Lucent Glass Studio,** the companion plugin with the theme's settings.
- **Everything is inside one file:** no fonts or pictures are loaded from the network.
