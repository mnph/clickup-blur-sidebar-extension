document.addEventListener('DOMContentLoaded', async () => {
    const toggleSpacesBtn = document.getElementById('toggleSpaces');
    const toggleChannelsBtn = document.getElementById('toggleChannels');
    const statusEl = document.getElementById('status');
    const mainContainer = document.getElementById('main-container');
    const disabledContainer = document.getElementById('disabled-container');

    let activeTab;

    try {
        const tabs = await chrome.tabs.query({ active: true, currentWindow: true });
        activeTab = tabs[0];
        if (!activeTab || !activeTab.url || !activeTab.url.includes('app.clickup.com')) {
            mainContainer.style.display = 'none';
            disabledContainer.style.display = 'block';
            return;
        }
    } catch (e) {
        mainContainer.style.display = 'none';
        disabledContainer.style.display = 'block';
        disabledContainer.textContent = 'Error: Could not access tab information.';
        return;
    }

    // Get initial states from content script
    chrome.tabs.sendMessage(activeTab.id, { action: 'getStates' }, (response) => {
        if (chrome.runtime.lastError) {
            statusEl.textContent = 'Error: Refresh ClickUp page.';
            console.error(chrome.runtime.lastError.message);
            toggleSpacesBtn.disabled = true;
            toggleChannelsBtn.disabled = true;
        } else if (response) {
            updateUI(response);
        }
    });

    // Add listeners
    toggleSpacesBtn.addEventListener('change', () => {
        chrome.tabs.sendMessage(activeTab.id, { action: 'toggleSpacesBlur' }, response => {
            if (response) updateUI(response);
        });
    });

    toggleChannelsBtn.addEventListener('change', () => {
        chrome.tabs.sendMessage(activeTab.id, { action: 'toggleChannelsVisibility' }, response => {
            if (response) updateUI(response);
        });
    });

    function updateUI(states) {
        toggleSpacesBtn.checked = states.spacesBlurred;
        toggleChannelsBtn.checked = states.channelsHidden;

        const spacesStatus = states.spacesBlurred ? 'Blurred' : 'Visible';
        const channelsStatus = states.channelsHidden ? 'Hidden' : 'Visible';
        
        statusEl.textContent = `Spaces: ${spacesStatus} | Channels: ${channelsStatus}`;
    }
});
