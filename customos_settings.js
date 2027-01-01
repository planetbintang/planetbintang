/* CustomOS Settings Module */

const SettingsApp = {
    // Additional settings functionality
    saveSettings: (settings) => {
        localStorage.setItem('customos_settings', JSON.stringify(settings));
        return true;
    },
    
    loadSettings: () => {
        const saved = localStorage.getItem('customos_settings');
        return saved ? JSON.parse(saved) : null;
    }
};

// Export for use in other modules
window.SettingsModule = SettingsApp;

console.log('Settings module loaded!');
