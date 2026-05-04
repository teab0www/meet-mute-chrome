/**
 * MeetMute - Content script for Google Meet pages
 * Author: Thibaut Le Faucheur
 *
 * Runs on meet.google.com tabs to find and click the mute button.
 * Handles multiple selector strategies for reliability.
 */

// Listen for messages from background script
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'toggleMute') {
    const result = toggleMuteButton();
    sendResponse(result);
  }
  return true; // Keep message channel open for async response
});

function toggleMuteButton() {
  try {
    // Find the mute button using various selectors
    // Google Meet uses different selectors, so we try multiple approaches
    const muteButton = findMuteButton();

    if (!muteButton) {
      return { success: false, error: 'Mute button not found' };
    }

    // Click the button
    muteButton.click();

    // Check mute state after click
    const isMuted = checkMuteState(muteButton);

    return { success: true, isMuted: isMuted };
  } catch (error) {
    return { success: false, error: error.message };
  }
}

function findMuteButton() {
  // Try multiple selectors as Google Meet's DOM structure may vary
  const selectors = [
    // Main mute button with aria-label (most reliable)
    'button[aria-label*="Turn off microphone" i]',
    'button[aria-label*="Turn on microphone" i]',
    '[aria-label*="microphone" i][role="button"]',
    // Generic mute/unmute buttons
    'button[aria-label*="Mute" i]',
    'button[aria-label*="Unmute" i]',
    // Data attributes
    '[data-is-muted]',
    '[data-tooltip*="microphone" i]',
    // Specific Google Meet selectors (may change over time)
    'div[data-is-muted] button',
    '[jsname][data-is-muted]'
  ];

  for (const selector of selectors) {
    const buttons = document.querySelectorAll(selector);
    // Filter out buttons that are hidden or not in the control bar
    for (const button of buttons) {
      if (isVisibleAndInControlBar(button)) {
        return button;
      }
    }
  }

  return null;
}

function isVisibleAndInControlBar(element) {
  // Check if element is visible
  const rect = element.getBoundingClientRect();
  if (rect.width === 0 || rect.height === 0) {
    return false;
  }

  // Check if element is actually visible (not display:none or visibility:hidden)
  const style = window.getComputedStyle(element);
  if (style.display === 'none' || style.visibility === 'hidden' || style.opacity === '0') {
    return false;
  }

  return true;
}

function checkMuteState(button) {
  // Try to determine if currently muted
  const ariaLabel = button.getAttribute('aria-label') || '';
  const dataIsMuted = button.getAttribute('data-is-muted');

  if (dataIsMuted !== null) {
    return dataIsMuted === 'true';
  }

  // Check aria-label for "Turn on" (meaning currently muted)
  if (ariaLabel.toLowerCase().includes('turn on')) {
    return true;
  }

  // Check aria-label for "Turn off" (meaning currently unmuted)
  if (ariaLabel.toLowerCase().includes('turn off')) {
    return false;
  }

  // Default assumption
  return false;
}
