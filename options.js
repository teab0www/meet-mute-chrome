// Open Chrome's keyboard shortcuts settings
document.getElementById('openShortcuts').addEventListener('click', () => {
  chrome.tabs.create({
    url: 'chrome://extensions/shortcuts'
  });
});
