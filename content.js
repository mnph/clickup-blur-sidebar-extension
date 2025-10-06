class ClickUpPrivacyManager {
    constructor() {
        // --- Selectors ---
        this.selectors = {
            spaces: '[data-test="project-list-bar"]',
            channels: 'div[data-testid="virtuoso-item-list"]' 
        };

        // --- CSS Body Classes ---
        this.bodyClasses = {
            spaces: 'clickup-spaces-blurred',
            channels: 'clickup-channels-hidden'
        };

        // --- State Management ---
        this.states = {
            spacesBlurred: false,
            channelsHidden: false
        };

        this.observer = null;
        this.init();
    }

    async init() {
        await this.loadStates();
        this.setupObserver();
        this.applyAllStyles();
        this.setupListeners();
        this.setupStorageListener(); // NOWA LINIA: Nasłuchiwanie zmian w storage
        console.log("ClickUp Privacy Guard (v3.0) Initialized.", this.states);
    }

    async loadStates() {
        try {
            const data = await chrome.storage.local.get('privacyStates');
            if (data.privacyStates) {
                this.states.spacesBlurred = data.privacyStates.spacesBlurred ?? false;
                this.states.channelsHidden = data.privacyStates.channelsHidden ?? false;
            }
        } catch (e) {
            console.error("Failed to load states from storage:", e);
        }
    }

    async saveStates() {
        try {
            await chrome.storage.local.set({ privacyStates: this.states });
        } catch (e) {
            console.error("Failed to save states to storage:", e);
        }
    }

    // --- NOWA METODA: Synchronizacja między kartami ---
    setupStorageListener() {
        chrome.storage.onChanged.addListener((changes, areaName) => {
            if (areaName !== 'local' || !changes.privacyStates) {
                return;
            }

            const newStates = changes.privacyStates.newValue;
            if (!newStates) return;

            // Aktualizuj lokalny stan
            const spacesChanged = this.states.spacesBlurred !== newStates.spacesBlurred;
            const channelsChanged = this.states.channelsHidden !== newStates.channelsHidden;

            this.states.spacesBlurred = newStates.spacesBlurred;
            this.states.channelsHidden = newStates.channelsHidden;

            // Aplikuj zmiany tylko jeśli faktycznie się zmieniły
            if (spacesChanged) {
                this.applyStyles('spaces');
                console.log(`[Storage Sync] Spaces blur updated: ${this.states.spacesBlurred}`);
            }
            if (channelsChanged) {
                this.applyStyles('channels');
                console.log(`[Storage Sync] Channels visibility updated: ${this.states.channelsHidden}`);
            }
        });
    }

    // --- Toggle Methods ---
    async toggleSpacesBlur() {
        this.states.spacesBlurred = !this.states.spacesBlurred;
        this.applyStyles('spaces');
        await this.saveStates();
        console.log(`Spaces blur toggled: ${this.states.spacesBlurred}`);
    }

    async toggleChannelsVisibility() {
        this.states.channelsHidden = !this.states.channelsHidden;
        this.applyStyles('channels');
        await this.saveStates();
        console.log(`Channels visibility toggled: ${this.states.channelsHidden}`);
    }

    // --- Style Application ---
    applyStyles(key) {
        const bodyClass = this.bodyClasses[key];
        const isActive = key === 'spaces' ? this.states.spacesBlurred : this.states.channelsHidden;

        if (isActive) {
            document.body.classList.add(bodyClass);
        } else {
            document.body.classList.remove(bodyClass);
        }
    }
    
    applyAllStyles() {
        this.applyStyles('spaces');
        this.applyStyles('channels');
    }

    // --- DOM Observer ---
    setupObserver() {
        this.observer = new MutationObserver((mutations) => {
            this.applyAllStyles();
        });

        this.observer.observe(document.body, {
            childList: true,
            subtree: true
        });
    }

    // --- Event Listeners ---
    setupListeners() {
        chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
            switch (request.action) {
                case 'toggleSpacesBlur':
                    this.toggleSpacesBlur().then(() => sendResponse(this.states));
                    break;
                case 'toggleChannelsVisibility':
                    this.toggleChannelsVisibility().then(() => sendResponse(this.states));
                    break;
                case 'getStates':
                    sendResponse(this.states);
                    break;
                default:
                    sendResponse({ status: 'unknown action' });
                    break;
            }
            return true;
        });
    }

    destroy() {
        if (this.observer) {
            this.observer.disconnect();
        }
        document.body.classList.remove(this.bodyClasses.spaces, this.bodyClasses.channels);
    }
}

const manager = new ClickUpPrivacyManager();

window.addEventListener('beforeunload', () => {
    manager.destroy();
});
