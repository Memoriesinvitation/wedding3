# Memories Invitation Website

This first iteration is built with plain HTML, CSS, and JavaScript so it is easy to duplicate for different clients without rebuilding the page structure.

## Files you will edit most

- `config.js`: main control file for names, colors, fonts, buttons, links, section visibility, text, and media paths.
- `index.html`: base page shell. You usually will not need to edit this for client swaps.
- `styles.css`: layout, animations, responsive styling, and visual system.
- `script.js`: renders the page from `config.js`, handles the envelope opening, music player, and scroll animations.

## Change names in one place

Open `config.js` and edit:

- `people.partnerOne`
- `people.partnerTwo`
- `site.monogram`
- `hero.headline.text` if you want the hero title to differ from the people names.

## Change colors

Open `config.js` and edit `theme.colors`.
The current first palette is already set to:

- `#7D2826`
- `#EFE9D7`
- `#898861`
- `#343723`

## Change fonts

Open `config.js` and edit `theme.fonts`.
If you want different web fonts, also update the font link in `index.html`.

## Add or replace images

Put your client images inside `assets/images/`, then update:

- `media.fallbackPoster`
- `media.gallery`

Each gallery item supports `enabled`, `src`, `alt`, and `caption`.
If a client only has 2 images, set the extra item to `enabled: false`.

## Add or replace videos

Put videos inside `assets/videos/`, then update `media.heroVideo` in `config.js`.
The intro envelope is a styled placeholder right now, ready to be replaced later with a real intro video if you want.

## Add or replace music

Put audio inside `assets/audio/`, then update `media.musicFile`.

## Toggle full sections on or off

Set any of these to `false` in `config.js`:

- `hero.enabled`
- `story.enabled`
- `details.enabled`
- `gallerySection.enabled`
- `music.enabled`
- `rsvp.enabled`
- `closing.enabled`

## Toggle smaller sub-parts on or off

Examples:

- `hero.eyebrow.enabled`
- `hero.date.enabled`
- `hero.supportingText.enabled`
- `story.title.enabled`
- `details.note.enabled`
- `rsvp.secondaryLine.enabled`
- `closing.description.enabled`

## Edit the story timeline

Each item in `story.timeline` supports `enabled`, `year`, `title`, and `text`.
You can add more items or disable any item without touching layout code.

## Mobile compatibility

The site is built mobile-first and scales upward for tablets and desktop.

## Good next upgrades

- replace the CSS intro envelope with a real intro video or frame-by-frame animation
- add a language switcher
- add a real RSVP form option
- add optional countdown and map blocks
- support multiple preset themes in one config file
