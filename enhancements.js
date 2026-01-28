// Enhanced Features: Settings, Export, and Notifications
// Optimizations: cached DOM, improved modal management, toast queue system

/**
 * DashboardEnhancements class - Settings, export, and notification management
 */
class DashboardEnhancements {
    // Constants
    static TOAST_DURATION = 4000;
    static TOAST_REMOVE_DELAY = 200;
    static MAX_TOASTS = 3;

    constructor(dashboard) {
        this.dashboard = dashboard;
        this.toastQueue = [];
        this.activeToasts = [];

        // Cache DOM elements
        this.cacheDOM();

        // Initialize features
        this.settings = this.loadSettings();
        this.initializeModals();
        this.initializeExport();
        this.applySettings();

        // Track cleanup handlers
        this.cleanupHandlers = [];
    }

    /**
     * Cache all DOM references
     */
    cacheDOM() {
        // Modals
        this.settingsModal = document.getElementById('settingsModal');
        this.exportModal = document.getElementById('exportModal');

        // Settings buttons
        this.settingsBtn = document.getElementById('settingsBtn');
        this.closeSettings = document.getElementById('closeSettings');
        this.saveSettingsBtn = document.getElementById('saveSettings');
        this.resetSettingsBtn = document.getElementById('resetSettings');

        // Export buttons
        this.exportBtn = document.getElementById('exportBtn');
        this.closeExport = document.getElementById('closeExport');
        this.exportChartBtn = document.getElementById('exportChartImage');
        this.exportKPIBtn = document.getElementById('exportKPIData');
        this.exportReportBtn = document.getElementById('exportFullReport');

        // Settings inputs
        this.accentColorInput = document.getElementById('accentColor');
        this.densityInput = document.getElementById('density');
        this.chartRefreshInput = document.getElementById('chartRefresh');
        this.kpiRefreshInput = document.getElementById('kpiRefresh');
        this.reducedMotionInput = document.getElementById('reducedMotion');
        this.highContrastInput = document.getElementById('highContrast');

        // Toast container
        this.toastContainer = document.getElementById('toastContainer');
    }

    /**
     * Load settings from localStorage with defaults
     * @returns {Object} Settings object
     */
    loadSettings() {
        const defaults = {
            accentColor: '#2ECC71',
            density: 'comfortable',
            chartRefresh: 3000,
            kpiRefresh: 5000,
            reducedMotion: false,
            highContrast: false
        };

        try {
            const saved = localStorage.getItem('dashboardSettings');
            return saved ? { ...defaults, ...JSON.parse(saved) } : defaults;
        } catch (error) {
            console.error('Error loading settings:', error);
            return defaults;
        }
    }

    /**
     * Save settings to localStorage
     */
    saveSettings() {
        try {
            localStorage.setItem('dashboardSettings', JSON.stringify(this.settings));
            this.showToast('success', 'Settings Saved', 'Your preferences have been updated');
        } catch (error) {
            console.error('Error saving settings:', error);
            this.showToast('error', 'Save Failed', 'Could not save settings');
        }
    }

    /**
     * Reset settings to defaults
     */
    resetSettings() {
        try {
            localStorage.removeItem('dashboardSettings');
            this.settings = this.loadSettings();
            this.applySettings();
            this.updateSettingsUI();
            this.showToast('info', 'Settings Reset', 'All settings restored to defaults');
        } catch (error) {
            console.error('Error resetting settings:', error);
        }
    }

    /**
     * Apply settings to the dashboard
     */
    applySettings() {
        const root = document.documentElement;

        // Apply accent color
        root.style.setProperty('--risk-normal', this.settings.accentColor);

        // Apply density
        const spacingMap = {
            compact: { xs: '4px', sm: '6px', md: '10px', lg: '14px', xl: '18px', '2xl': '24px' },
            comfortable: { xs: '4px', sm: '8px', md: '12px', lg: '16px', xl: '20px', '2xl': '24px' },
            spacious: { xs: '6px', sm: '10px', md: '16px', lg: '24px', xl: '32px', '2xl': '48px' }
        };

        const spacing = spacingMap[this.settings.density] || spacingMap.comfortable;
        Object.entries(spacing).forEach(([key, value]) => {
            root.style.setProperty(`--spacing-${key}`, value);
        });

        // Apply accessibility settings
        document.body.classList.toggle('reduced-motion', this.settings.reducedMotion);
        document.body.classList.toggle('high-contrast', this.settings.highContrast);
    }

    /**
     * Update settings UI inputs
     */
    updateSettingsUI() {
        if (this.accentColorInput) this.accentColorInput.value = this.settings.accentColor;
        if (this.densityInput) this.densityInput.value = this.settings.density;
        if (this.chartRefreshInput) this.chartRefreshInput.value = this.settings.chartRefresh;
        if (this.kpiRefreshInput) this.kpiRefreshInput.value = this.settings.kpiRefresh;
        if (this.reducedMotionInput) this.reducedMotionInput.checked = this.settings.reducedMotion;
        if (this.highContrastInput) this.highContrastInput.checked = this.settings.highContrast;
    }

    /**
     * Initialize modal system with event listeners
     */
    initializeModals() {
        // Settings modal handlers
        if (this.settingsBtn && this.settingsModal) {
            const openHandler = () => {
                this.openModal(this.settingsModal);
                this.updateSettingsUI();
            };
            this.settingsBtn.addEventListener('click', openHandler);
            this.cleanupHandlers.push(() => this.settingsBtn.removeEventListener('click', openHandler));
        }

        if (this.closeSettings && this.settingsModal) {
            const closeHandler = () => this.closeModal(this.settingsModal);
            this.closeSettings.addEventListener('click', closeHandler);
            this.cleanupHandlers.push(() => this.closeSettings.removeEventListener('click', closeHandler));
        }

        if (this.settingsModal) {
            const overlay = this.settingsModal.querySelector('.modal-overlay');
            if (overlay) {
                const overlayHandler = () => this.closeModal(this.settingsModal);
                overlay.addEventListener('click', overlayHandler);
                this.cleanupHandlers.push(() => overlay.removeEventListener('click', overlayHandler));
            }
        }

        if (this.saveSettingsBtn) {
            const saveHandler = () => {
                this.settings.accentColor = this.accentColorInput?.value || this.settings.accentColor;
                this.settings.density = this.densityInput?.value || this.settings.density;
                this.settings.chartRefresh = parseInt(this.chartRefreshInput?.value) || this.settings.chartRefresh;
                this.settings.kpiRefresh = parseInt(this.kpiRefreshInput?.value) || this.settings.kpiRefresh;
                this.settings.reducedMotion = this.reducedMotionInput?.checked || false;
                this.settings.highContrast = this.highContrastInput?.checked || false;

                this.saveSettings();
                this.applySettings();
                this.closeModal(this.settingsModal);

                // Restart data updates with new refresh rates
                if (this.dashboard?.restartDataUpdates) {
                    this.dashboard.restartDataUpdates(this.settings);
                }
            };
            this.saveSettingsBtn.addEventListener('click', saveHandler);
            this.cleanupHandlers.push(() => this.saveSettingsBtn.removeEventListener('click', saveHandler));
        }

        if (this.resetSettingsBtn) {
            const resetHandler = () => {
                if (confirm('Reset all settings to defaults?')) {
                    this.resetSettings();
                }
            };
            this.resetSettingsBtn.addEventListener('click', resetHandler);
            this.cleanupHandlers.push(() => this.resetSettingsBtn.removeEventListener('click', resetHandler));
        }

        // Export modal handlers
        if (this.exportBtn && this.exportModal) {
            const openHandler = () => this.openModal(this.exportModal);
            this.exportBtn.addEventListener('click', openHandler);
            this.cleanupHandlers.push(() => this.exportBtn.removeEventListener('click', openHandler));
        }

        if (this.closeExport && this.exportModal) {
            const closeHandler = () => this.closeModal(this.exportModal);
            this.closeExport.addEventListener('click', closeHandler);
            this.cleanupHandlers.push(() => this.closeExport.removeEventListener('click', closeHandler));
        }

        if (this.exportModal) {
            const overlay = this.exportModal.querySelector('.modal-overlay');
            if (overlay) {
                const overlayHandler = () => this.closeModal(this.exportModal);
                overlay.addEventListener('click', overlayHandler);
                this.cleanupHandlers.push(() => overlay.removeEventListener('click', overlayHandler));
            }
        }

        // Escape key to close modals
        const escapeHandler = (e) => {
            if (e.key === 'Escape') {
                this.closeModal(this.settingsModal);
                this.closeModal(this.exportModal);
            }
        };
        document.addEventListener('keydown', escapeHandler);
        this.cleanupHandlers.push(() => document.removeEventListener('keydown', escapeHandler));
    }

    /**
     * Open modal
     * @param {HTMLElement} modal - Modal element
     */
    openModal(modal) {
        if (modal) {
            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    }

    /**
     * Close modal
     * @param {HTMLElement} modal - Modal element
     */
    closeModal(modal) {
        if (modal) {
            modal.classList.remove('active');
            document.body.style.overflow = '';
        }
    }

    /**
     * Initialize export functionality
     */
    initializeExport() {
        if (this.exportChartBtn) {
            const handler = () => this.exportChartImage();
            this.exportChartBtn.addEventListener('click', handler);
            this.cleanupHandlers.push(() => this.exportChartBtn.removeEventListener('click', handler));
        }

        if (this.exportKPIBtn) {
            const handler = () => this.exportKPIData();
            this.exportKPIBtn.addEventListener('click', handler);
            this.cleanupHandlers.push(() => this.exportKPIBtn.removeEventListener('click', handler));
        }

        if (this.exportReportBtn) {
            const handler = () => this.exportFullReport();
            this.exportReportBtn.addEventListener('click', handler);
            this.cleanupHandlers.push(() => this.exportReportBtn.removeEventListener('click', handler));
        }
    }

    /**
     * Export chart as PNG image
     */
    exportChartImage() {
        const canvas = document.getElementById('priceChart');
        if (!canvas) {
            this.showToast('error', 'Export Failed', 'Chart not found');
            return;
        }

        try {
            canvas.toBlob((blob) => {
                if (!blob) {
                    this.showToast('error', 'Export Failed', 'Could not create image');
                    return;
                }

                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = `market-chart-${new Date().toISOString().split('T')[0]}.png`;
                a.click();
                URL.revokeObjectURL(url);

                this.showToast('success', 'Chart Exported', 'Chart saved as PNG image');
                this.closeModal(this.exportModal);
            });
        } catch (error) {
            console.error('Export error:', error);
            this.showToast('error', 'Export Failed', 'Could not export chart image');
        }
    }

    /**
     * Export KPI data as CSV
     */
    exportKPIData() {
        try {
            const kpiData = this.collectKPIData();
            const csv = this.convertToCSV(kpiData);
            const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `kpi-data-${new Date().toISOString().split('T')[0]}.csv`;
            a.click();
            URL.revokeObjectURL(url);

            this.showToast('success', 'Data Exported', 'KPI data saved as CSV file');
            this.closeModal(this.exportModal);
        } catch (error) {
            console.error('Export error:', error);
            this.showToast('error', 'Export Failed', 'Could not export KPI data');
        }
    }

    /**
     * Export full report (placeholder)
     */
    exportFullReport() {
        this.showToast('info', 'Generating Report', 'PDF report generation coming soon');
        this.closeModal(this.exportModal);
    }

    /**
     * Collect KPI data from DOM
     * @returns {Array} Array of KPI data objects
     */
    collectKPIData() {
        const kpiCards = document.querySelectorAll('.kpi-card');
        const data = [];

        kpiCards.forEach(card => {
            const label = card.querySelector('.kpi-label')?.textContent.trim() || '';
            const value = card.querySelector('.kpi-value')?.textContent.trim() || '';
            const change = card.querySelector('.kpi-change')?.textContent.trim() || '';

            data.push({
                metric: label,
                value,
                change,
                timestamp: new Date().toISOString()
            });
        });

        return data;
    }

    /**
     * Convert data array to CSV format
     * @param {Array} data - Data to convert
     * @returns {string} CSV string
     */
    convertToCSV(data) {
        if (!data || data.length === 0) return '';

        const headers = Object.keys(data[0]);
        const csvRows = [headers.join(',')];

        for (const row of data) {
            const values = headers.map(header => {
                const value = row[header]?.toString() || '';
                return `"${value.replace(/"/g, '""')}"`;
            });
            csvRows.push(values.join(','));
        }

        return csvRows.join('\n');
    }

    /**
     * Show toast notification with queue management
     * @param {string} type - Toast type (success, error, info)
     * @param {string} title - Toast title
     * @param {string} message - Toast message
     */
    showToast(type, title, message) {
        // Limit active toasts
        if (this.activeToasts.length >= DashboardEnhancements.MAX_TOASTS) {
            const oldestToast = this.activeToasts.shift();
            this.removeToast(oldestToast);
        }

        const toast = this.createToast(type, title, message);
        this.toastContainer.appendChild(toast);
        this.activeToasts.push(toast);

        // Auto-remove after duration
        setTimeout(() => {
            this.removeToast(toast);
        }, DashboardEnhancements.TOAST_DURATION);
    }

    /**
     * Create toast element
     * @param {string} type - Toast type
     * @param {string} title - Toast title
     * @param {string} message - Toast message
     * @returns {HTMLElement} Toast element
     */
    createToast(type, title, message) {
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;

        const icons = {
            success: '<svg viewBox="0 0 20 20" fill="none"><path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 111.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" fill="currentColor"/></svg>',
            error: '<svg viewBox="0 0 20 20" fill="none"><path d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" fill="currentColor"/></svg>',
            info: '<svg viewBox="0 0 20 20" fill="none"><circle cx="10" cy="10" r="8" stroke="currentColor" stroke-width="1.5"/><path d="M10 10v4M10 6h.01" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>'
        };

        toast.innerHTML = `
            <div class="toast-icon">${icons[type] || icons.info}</div>
            <div class="toast-content">
                <div class="toast-title">${title}</div>
                <div class="toast-message">${message}</div>
            </div>
            <button class="toast-close">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M4 4L12 12M12 4L4 12" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
                </svg>
            </button>
        `;

        // Close button handler
        const closeBtn = toast.querySelector('.toast-close');
        closeBtn.addEventListener('click', () => this.removeToast(toast));

        return toast;
    }

    /**
     * Remove toast with animation
     * @param {HTMLElement} toast - Toast element to remove
     */
    removeToast(toast) {
        if (!toast || !toast.parentElement) return;

        toast.classList.add('removing');

        setTimeout(() => {
            toast.remove();
            const index = this.activeToasts.indexOf(toast);
            if (index > -1) {
                this.activeToasts.splice(index, 1);
            }
        }, DashboardEnhancements.TOAST_REMOVE_DELAY);
    }

    /**
     * Cleanup method to prevent memory leaks
     */
    destroy() {
        // Remove all event listeners
        this.cleanupHandlers.forEach(cleanup => cleanup());
        this.cleanupHandlers = [];

        // Clear toasts
        this.activeToasts.forEach(toast => toast.remove());
        this.activeToasts = [];
        this.toastQueue = [];

        // Clear DOM references
        Object.keys(this).forEach(key => {
            if (this[key] instanceof HTMLElement) {
                this[key] = null;
            }
        });
    }
}

// Initialize enhancements when DOM is ready
let dashboardEnhancements;
document.addEventListener('DOMContentLoaded', () => {
    // Wait for main dashboard to initialize
    setTimeout(() => {
        dashboardEnhancements = new DashboardEnhancements(window.tradingDashboard);
        console.log('✓ Dashboard enhancements initialized with optimized performance');
    }, 100);
});

// Cleanup on page unload
window.addEventListener('beforeunload', () => {
    if (dashboardEnhancements) {
        dashboardEnhancements.destroy();
    }
});
