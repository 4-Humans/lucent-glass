# Changelog

What changed in each version of Lucent Glass, newest first. The same notes are on the [Releases](https://github.com/4-Humans/lucent-glass/releases) page.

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
