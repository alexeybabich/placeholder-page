# Placeholder page

A one-screen page for a domain whose site is still being built. It is a finished business card, not an "under construction" sign: who you are, what you do, one clear action.

Made for [alexeybabich.com](https://alexeybabich.com). Plain HTML, CSS and a few lines of JavaScript: no framework, no build step, no third-party requests.

## What it does

- **Fits one screen** on a laptop and on a phone.
- **Dark theme by default**, with a Dark / Light / System switch. The choice is remembered and applied before the first paint, so there is no flash.
- **Works without JavaScript.** The page stays dark and only the switch is missing.
- **Accessible.** Keyboard navigation, visible focus, a menu that closes with Escape, and no blinking caret for people who prefer reduced motion.
- **Ready to share.** Link preview image, favicons for light and dark tabs, a touch icon.

## Why dark is the default

A browser reports `light` both for people who chose a light theme and for people who chose nothing. The system setting is therefore not an explicit choice, but a click on the switch is. The page starts dark and follows the system only when asked to.

## Files

```
index.html     the page and the theme script that runs before paint
styles.css     colours, layout, both themes
theme.js       the theme switch
assets/        font, icons, link preview image
CNAME          the domain for GitHub Pages; change or delete it in your copy
```

## Use it for your own page

1. Change the name, text and links in `index.html`, including the `og:` tags.
2. Replace the logo in the header and the images in `assets/`.
3. Change the colours at the top of `styles.css`.
4. Publish the folder on any static hosting, for example GitHub Pages.

To look at it locally: `python3 -m http.server`, then open `http://localhost:8000`.

## License

The code is under the [MIT License](LICENSE). The font, Hanken Grotesk, is under the [SIL Open Font License](assets/hanken-grotesk-LICENSE.txt). The name, the logo and the images made from it are not included: please use your own.
