/**
 * MeetMute - Global Google Meet mute/unmute control
 * Author: Thibaut Le Faucheur
 *
 * Background service worker that handles hotkey commands and
 * toggles mute across all active Google Meet tabs simultaneously.
 */

// Listen for command (hotkey)
chrome.commands.onCommand.addListener(async (command) => {
  if (command === 'toggle-mute') {
    await toggleMute();
  }
});

async function toggleMute() {
  try {
    // Find all Google Meet tabs
    const meetTabs = await chrome.tabs.query({
      url: 'https://meet.google.com/*'
    });

    if (meetTabs.length === 0) {
      // Do nothing silently when no Meet tabs found
      return;
    }

    // Toggle mute in ALL Meet tabs simultaneously
    const results = await Promise.allSettled(
      meetTabs.map(tab =>
        chrome.tabs.sendMessage(tab.id, { action: 'toggleMute' })
          .catch(err => ({ success: false, error: err.message }))
      )
    );

    // Count successful toggles
    const successCount = results.filter(
      r => r.status === 'fulfilled' && r.value?.success
    ).length;

    console.log(`Toggled mute in ${successCount}/${meetTabs.length} Meet tabs`);
  } catch (error) {
    console.error('Error toggling mute:', error);
  }
}
