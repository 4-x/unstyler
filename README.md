# Unstyler

A tiny Chrome extension that removes all CSS from the current page, so you can see the bare HTML underneath.

Useful for checking a page's structure, reading order and semantics: what a screen reader, a search engine or a browser with styles turned off gets.

## What it removes

- Linked stylesheets (`<link rel="stylesheet">`)
- `<style>` blocks
- Constructed stylesheets (`document.adoptedStyleSheets`)
- Inline `style` attributes

It runs only when you click it, only on that tab, and changes nothing permanently. Reload the page to get the styles back.

## Install

1. Download or clone this repository.
2. Open `chrome://extensions` and turn on **Developer mode**.
3. Click **Load unpacked** and choose the folder.

Click the toolbar button, or press <kbd>Alt</kbd>+<kbd>Shift</kbd>+<kbd>U</kbd>, to unstyle the page.

## Permissions

- `activeTab`: access to the current tab, only when you click the button.
- `scripting`: to run the unstyle script in that tab.

No data is collected or sent anywhere.

## License

[MIT](LICENSE)
