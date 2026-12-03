=== Matchday ===
Contributors: ramzesimus
Requires at least: 7.1
Tested up to: 7.1
Requires PHP: 7.4
Stable tag: 1.2.0
License: GPLv2 or later
License URI: http://www.gnu.org/licenses/gpl-2.0.html

A sports WordPress block theme with MeinTurnierplan.de integration for tournament and match websites.

== Description ==

Matchday is a full site editing (FSE) block theme built for sports clubs, leagues and tournament organisers, with built‑in integration for MeinTurnierplan.de. It ships with a library of block patterns — headers, footers, hero sections, call‑to‑action blocks, service and post cards, quotes and alerts — so you can assemble match schedules, news and landing pages directly in the Site Editor.

= Features =

* Full site editing (FSE) with theme.json v3, HTML templates, and template parts.
* Block patterns for home, blog, cards, calls to action, quotes and alerts.
* Custom block styles and wide/full‑width layout support.
* Featured image support and editor styles that match the front end.
* Style variations: four club colour palettes (Red, Green, Purple, Black & Gold) and condensed uppercase headings.
* Page templates for standings and match schedules, and starter patterns for new pages.
* A theme icon collection for the core Icon block.
* Translation ready

= Companion plugin =

For the full experience, install the recommended companion plugins from Appearance → Getting Started. All of them are optional, and all are available from the WordPress.org plugin repository:

* Matchday Blocks — the core blocks used by the theme's patterns.
* Contact Form 7 — contact and registration forms.
* Dynamic Year Block — automatic copyright year in the footer.
* Splide Carousel Block — sliders and carousels.

== Frequently Asked Questions ==

= Where can I find the documentation? =

The theme guide is available in English at https://help.tournamentbase.com/matchday-theme and in German at https://hilfe.meinturnierplan.de/matchday-theme.

= Which plugins do I need? =

None are required — the theme works on its own. Appearance → Getting Started lists a few recommended, optional plugins (Matchday Blocks, Contact Form 7, Dynamic Year Block and Splide Carousel Block) that unlock additional patterns and functionality, with buttons to install and activate them. Matchday Blocks powers the theme's custom block patterns, so it is the one we suggest most. All of these plugins come from the WordPress.org plugin repository.

= Do I need an account on MeinTurnierplan.de? =

The theme is designed to work alongside MeinTurnierplan.de tournament data. You can use the theme without it, but the integration features are intended for sites connected to a MeinTurnierplan.de tournament.

= How do I edit the design? =

Matchday is a block theme, so everything is edited in Appearance → Editor (the Site Editor). You can change colors, typography, templates and template parts there without writing any code.

= How do I change colors and fonts? =

Open the Site Editor and go to Styles. The theme provides its own color palette and uses the bundled Inter font. Under Styles → Colors and Styles → Typography you can switch to one of the club colour palettes or to condensed Barlow Condensed headings. You can adjust colours and fonts globally or per block.

= Do I still need The Icon Block plugin? =

No. Since 1.1.0 the patterns use the core Icon block, and the theme registers its own "Matchday" icon collection (star, phone, clipboard, trophy, calendar date range, arrow right) that appears in the Icon block's picker. Icons you inserted earlier with The Icon Block keep working as long as you keep that plugin; to move them over, replace each one with a core Icon block.

== Changelog ==

= 1.2.0 =
* New style variations: four club colour palettes (Red, Green, Purple, Black & Gold) under Styles → Colors, and uppercase Barlow Condensed headings under Styles → Typography.
* New page under Appearance → Getting Started: install and activate the recommended plugins, connect your MeinTurnierplan tournament, and create the Standings and Match Schedule pages the patterns link to. It replaces the bundled plugin installer (TGM Plugin Activation), which also fixes a fatal error on PHP 7.4, the theme's minimum PHP version.
* New page templates: "Page Canvas (No Title)" for landing pages built from patterns, and "Standings" and "Match Schedule", which show the Matchday Blocks standings table or match schedule below the page content.
* New "Single Post with Sidebar" template with an editable Sidebar template part: search, latest news, categories and, with Matchday Blocks, upcoming matches.
* New author archive template with the author's avatar, name and biography above their posts. Category, tag and other archives now show the description under the title when one is set.
* New patterns: Squad (four-column player cards with photo placeholders), Card Player, Sponsors (with six placeholder logos to replace), Standings and Fixtures (live data with Matchday Blocks, sample tables without it), FAQ (accordion), Gallery and Newsletter, plus a compact header and a compact footer.
* When you create a new page, WordPress now offers the Home, About and Contact page patterns as starting points. They are renamed "Home Page", "About Page" and "Contact Page".
* The Accordion block is styled to match the theme: each question is a rounded card with a round +/× icon, and open answers get a light background.
* Faster pages: style.css is now minified and only contains the styles every page needs. Styles for forms, tables, match cards, the carousel, accordions, pagination and other blocks load only on pages that use those blocks; the block editor still loads all of them. The main stylesheet is less than half the size it was in 1.1.1 (38 KB instead of 88 KB). The uncompressed sources are included in the theme's tailwind folder.
* Faster font loading: the Inter font is split by script, so a page in English, German or another Western European language downloads 55 KB of font instead of 327 KB. Pages in other scripts, such as Cyrillic or Greek, load only the files they need. Text looks the same.
* Accessibility: links and small accent-coloured text (labels above headings, link hover colours and the 404 page) now use a darker blue that meets WCAG AA contrast. The Accent / Three colour is now #0076A3.
* Mobile menu: submenu links are now always shown, indented under their parent, as in the core Navigation block. Screen readers no longer announce a collapsed submenu as expanded, and Escape closes the menu again. The theme no longer loads any JavaScript of its own.
* Fixed the mobile header for headers customised in the Site Editor with an earlier version of the theme: the logo is on the left again, with the social icons on the right.
* Buttons with no colour chosen now change colour on hover like the theme's accent buttons, and outline buttons in any text colour get a light hover tint.
* Social icons, the call-to-action glow and the review carousel arrows now follow the colour palette. The carousel arrows also stay visible on hover.
* The fallback index template now shows a list of posts instead of a single post.
* The About page template now uses the same sections as the About page pattern, so the two always match.
* The Latest Matches and Upcoming Matches sections and the match card patterns no longer use per-block custom CSS. Badge size and card spacing now come from the theme stylesheet, and the card footer corners use the block's own border radius setting, which you can edit.
* Renamed the post card patterns to "Card Post" (blog, archive and search grids) and "Card Post / Compact" (Latest News sections). The Latest News sections now share the Compact card, so post titles in the About page's news match the home page.
* Renamed "Section Hero" to "Section Hero / Sticky Post". Its description now explains that it shows your latest sticky post.
* Removed the "Posts Query Loop" pattern, which no template or section used. Content you inserted from it keeps its styling.
* Replaced the placeholder (lorem ipsum) text in the Mission and Our Values sections with real demo copy, so translators no longer have to translate it. Also corrected a mislabelled figure in the Mission section.
* The theme's colours and font sizes are now always available as CSS variables for plugins and child themes.
* The theme's PHP now follows the WordPress Coding Standards, and every change is checked automatically, including with Theme Check.

= 1.1.1 =
* Added links to the theme guide, in English and German.
* Fixed colours in patterns that referred to colours missing from the theme palette: post titles, card backgrounds, "View All" links, the call-to-action button, review cards, social icons and the 404 page now use the theme's own colours.
* Card borders now use the Base / Three palette colour, so they follow changes to the palette.
* Fixed the "From Transparent to Blur" gradient, which had no gradient value.
* Fixed the Contact template pattern, which never appeared because it shared its slug with the About template.
* The contact patterns now insert your first Contact Form 7 form. Without Contact Form 7 they show a short hint instead of a "form not found" error.
* Fixed the styling of the Contact Form 7 message shown when a required checkbox is not accepted.
* Registered the search page heading as a template part.
* Accessibility: visible outlines for keyboard focus, support for the "reduce motion" system setting, higher-contrast placeholder text in form fields, and the 404 page no longer skips heading levels.
* Translations: the header menu, post tags, previous/next post links, pagination and the footer copyright are now translatable. The footer copyright shows the current year and your site title. Updated the translation template.
* The list style "No Bullets" now uses the class `is-style-matchday-no-bullets`. Lists that use the old class keep their style.
* Added descriptions and keywords to all patterns, so they are easier to find in the block inserter.
* Removed unused CSS, an empty editor script and hard-coded IDs from the demo site.

= 1.1.0 =
* Added a "Matchday" icon collection for the core Icon block, registered through the WordPress 7.1 Icon API.
* Patterns now use the core Icon block instead of The Icon Block plugin, which is no longer recommended.
* Removed the editor script that added theme icons to The Icon Block.
* Requires WordPress 7.1 or later; tested up to WordPress 7.1.

= 1.0.2 =
* Added an About page template and new section patterns (Mission, Our Values, Overview, Reviews, Services, centered-heading CTA).
* Added Latest Matches and Upcoming Matches patterns with MeinTurnierplan.de match cards.
* Added a 3-column blog section and a static hero variant.
* Refined the header and footer patterns.
* Updated the translation template and refreshed the theme screenshot.

= 1.0.1 =
* Initial release.

== Upgrade Notice ==

= 1.2.0 =
Adds club colour palettes and a heading font as style variations, new page templates and patterns, and a Getting Started page that replaces the bundled plugin installer. Pages load less CSS and font data. In the mobile menu, submenu links are now always shown. Templates and template parts you have customised in the Site Editor keep your version.

= 1.1.1 =
Fixes pattern colours, the Contact template pattern and Contact Form 7 placement, and improves keyboard accessibility and translations. Templates and template parts you have customised in the Site Editor keep your version and do not pick up these pattern changes.

= 1.1.0 =
Now requires WordPress 7.1. The Icon Block plugin is no longer needed: patterns use the core Icon block with the theme's own icon collection. Icons you already inserted with The Icon Block keep working while that plugin stays installed.

= 1.0.2 =
Adds an About page template plus new block patterns, including Latest and Upcoming Matches sections with MeinTurnierplan.de match cards, and refined header/footer patterns.

= 1.0.1 =
First public release of Matchday.


== Copyright ==

Matchday WordPress Theme, Copyright 2026 ramzesimus
Matchday is distributed under the terms of the GNU GPL v2 or later.

This program is free software: you can redistribute it and/or modify
it under the terms of the GNU General Public License as published by
the Free Software Foundation, either version 2 of the License, or
(at your option) any later version.

This program is distributed in the hope that it will be useful,
but WITHOUT ANY WARRANTY; without even the implied warranty of
MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
GNU General Public License for more details.

This theme bundles the following third-party resources:

=== Fonts ===
Inter Font
Copyright 2020 The Inter Project Authors.
License: SIL Open Font License, 1.1, https://opensource.org/licenses/OFL-1.1
Source: https://github.com/rsms/inter

Barlow Condensed Font
Copyright 2017 The Barlow Project Authors
License: SIL Open Font License, 1.1, https://opensource.org/licenses/OFL-1.1
Source: https://github.com/jpt/barlow

=== Icons ===
Selected SVG icons from Heroicons (assets/icons)
Copyright (c) Tailwind Labs, Inc.
License: MIT License, https://opensource.org/licenses/MIT (full text in licenses/heroicons-LICENSE.txt)
Source: https://github.com/tailwindlabs/heroicons

=== Images ===
Sponsor placeholder logos (assets/img/sponsors)
Created for Matchday and distributed under the same license as the theme (GPLv2 or later).

Portrait of an Unknown Sportsman (circa 1928), William Oakley, Museum of New Zealand Te Papa Tongarewa
Free Public Domain CC0 image.
player-placeholder.svg (silhouette traced from the photo)
https://www.rawpixel.com/image/9875885/portrait-unknown-sportsman-circa-1928-william-oakley

Structure Reflection Blue Stadium Circle Arena
Free Public Domain CC0 image.
structure-reflection-blue-stadium-circle-arena-149356-pxhere.com_.webp
screenshot.png
https://pxhere.com/en/photo/149356

Man Grass People Sport Field Game
Free Public Domain CC0 image.
man-grass-people-sport-field-game-718541-pxhere.com_.webp
https://pxhere.com/en/photo/718541

Structure Football Stadium Baseball Field Arena Race Track
Free Public Domain CC0 image.
structure-football-stadium-baseball-field-arena-race-track-993139-pxhere.com_-900x673.webp
https://pxhere.com/en/photo/993139

Structure Sport Game Soccer Football Stadium
Free Public Domain CC0 image.
structure-sport-game-soccer-football-stadium-105773-pxhere.com_.webp
https://pxhere.com/en/photo/105773
