# Mohit Kumar Pradhani — Portfolio

A responsive single-page portfolio with a photo gallery, inline YouTube vlog, and the original Milo's Jungle Dash canvas game.

## Run locally
Open `index.html` in a modern browser. The portfolio photos and game work offline. YouTube preview and playback require internet. Some browsers or YouTube videos restrict embedded playback when opened directly from a local file; after publishing via HTTPS, test the video again.

## Deploy on GitHub Pages
1. Extract this ZIP.
2. Upload **all contents of the extracted folder** to your GitHub repository (keep `index.html` at the repository root and preserve the folder structure).
3. In the repository, use Settings → Pages, and choose the desired branch and root folder as the publishing source.
4. Open the published URL when GitHub Pages makes it available. This project has no build step, package installation, or server requirement.

## Source files
- `index.html`: about, photo gallery, vlog, Dino game embed, SEO metadata.
- `styles.css`: desktop/mobile layouts and visual design.
- `portfolio.js`: gallery and inline video interactions, automatic game iframe height.
- `game.html`: original Canvas game, keyboard/touch controls, scoring and game physics.
- `sounds.js`: synthesized musical cues and on/off controls; no third-party sound files.
- `assets/`: original photos and custom favicon.

## Play the game
Tap anywhere on the game scene on Android/iOS; tap again while airborne to double jump. With a keyboard, press Space or the up arrow, P to pause, and Enter to restart. The sound controls save the preference when browser storage is supported. Browsers allow sound only after a user interaction.

## Privacy
This project contains a child's real photos, name and school details. Review it with a parent/guardian before making it public. Consider removing school details if you choose to publish it. No hosting or public publication was performed as part of this delivery.
