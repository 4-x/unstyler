// Runs in the page when the toolbar button (or Alt+Shift+U) is pressed.
function unstyle() {
  document
    .querySelectorAll('link[rel~="stylesheet"], style')
    .forEach((sheet) => sheet.remove());
  document.adoptedStyleSheets = [];
  document.querySelectorAll('[style]').forEach((el) => el.removeAttribute('style'));
}

chrome.action.onClicked.addListener((tab) => {
  chrome.scripting
    .executeScript({ target: { tabId: tab.id }, func: unstyle })
    .catch(() => {}); // pages like chrome:// can't be scripted
});
