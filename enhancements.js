// Enhanced Features: Settings, Export, and Notifications
// Apple-quality interactions and user customization

class DashboardEnhancements {
    constructor(dashboard) {
        this.dashboard = dashboard;
        this.settings = this.loadSettings();
        this.initializeModals();
        this.initializeExport();
        this.applySettings();
    }

    // ============================================
    // Settings Management
    // ============================================
    loadSettings() {
        const defaults = {
            accentColor: '#2ECC71',
            density: 'comfortable',
            chartRefresh: 3000,
            kpiRefresh: 5000,
            reducedMotion: false,
            highContrast: false
        };

        const saved = localStorage.getItem('dashboardSettings');
        return saved ? { ...defaults, ...JSON.parse(saved) } : defaults;
    }

    saveSettings() {
        localStorage.setItem('dashboardSettings', JSON.stringify(this.settings));
        this.showToast('success', 'Settings Saved', 'Your preferences have been updated');
    }

    resetSettings() {
        localStorage.removeItem('dashboardSettings');
        this.settings = this.loadSettings();
        this.applySettings();
        this.updateSettingsUI();
        this.showToast('info', 'Settings Reset', 'All settings restored to defaults');
    }

    applySettings() {
        // Apply accent color
        document.documentElement.style.setProperty('--risk-normal', this.settings.accentColor);

        // Apply density
        const root = document.documentElement;
        if (this.settings.density === 'compact') {
            root.style.setProperty('--spacing-xs', '4px');
            root.style.setProperty('--spacing-sm', '6px');
            root.style.setProperty('--spacing-md', '10px');
            root.style.setProperty('--spacing-lg', '14px');
            root.style.setProperty('--spacing-xl', '18px');
            root.style.setProperty('--spacing-2xl', '24px');
        } else if (this.settings.density === 'spacious') {
            root.style.setProperty('--spacing-xs', '6px');
            root.style.setProperty('--spacing-sm', '10px');
            root.style.setProperty('--spacing-md', '16px');
            root.style.setProperty('--spacing-lg', '24px');
            root.style.setProperty('--spacing-xl', '32px');
            root.style.setProperty('--spacing-2xl', '48px');
        }

        // Apply reduced motion
        if (this.settings.reducedMotion) {
            document.body.classList.add('reduced-motion');
        } else {
            document.body.classList.remove('reduced-motion');
        }

        // Apply high contrast
        if (this.settings.highContrast) {
            document.body.classList.add('high-contrast');
        } else {
            document.body.classList.remove('high-contrast');
        }
    }

    updateSettingsUI() {
        document.getElementById('accentColor').value = this.settings.accentColor;
        document.getElementById('density').value = this.settings.density;
        document.getElementById('chartRefresh').value = this.settings.chartRefresh;
        document.getElementById('kpiRefresh').value = this.settings.kpiRefresh;
        document.getElementById('reducedMotion').checked = this.settings.reducedMotion;
        document.getElementById('highContrast').checked = this.settings.highContrast;
    }

    // ============================================
    // Modal System
    // ============================================
    initializeModals() {
        // Settings modal
        const settingsBtn = document.getElementById('settingsBtn');
        const settingsModal = document.getElementById('settingsModal');
        const closeSettings = document.getElementById('closeSettings');
        const saveSettings = document.getElementById('saveSettings');
        const resetSettings = document.getElementById('resetSettings');

        settingsBtn.addEventListener('click', () => {
            this.openModal(settingsModal);
            this.updateSettingsUI();
        });

        closeSettings.addEventListener('click', () => this.closeModal(settingsModal));
        settingsModal.querySelector('.modal-overlay').addEventListener('click', () => this.closeModal(settingsModal));

        saveSettings.addEventListener('click', () => {
            this.settings.accentColor = document.getElementById('accentColor').value;
            this.settings.density = document.getElementById('density').value;
            this.settings.chartRefresh = parseInt(document.getElementById('chartRefresh').value);
            this.settings.kpiRefresh = parseInt(document.getElementById('kpiRefresh').value);
            this.settings.reducedMotion = document.getElementById('reducedMotion').checked;
            this.settings.highContrast = document.getElementById('highContrast').checked;

            this.saveSettings();
            this.applySettings();
            this.closeModal(settingsModal);

            // Restart data updates with new refresh rates
            if (this.dashboard) {
                this.dashboard.restartDataUpdates(this.settings);
            }
        });

        resetSettings.addEventListener('click', () => {
            if (confirm('Reset all settings to defaults?')) {
                this.resetSettings();
            }
        });

        // Export modal
        const exportBtn = document.getElementById('exportBtn');
        const exportModal = document.getElementById('exportModal');
        const closeExport = document.getElementById('closeExport');

        exportBtn.addEventListener('click', () => this.openModal(exportModal));
        closeExport.addEventListener('click', () => this.closeModal(exportModal));
        exportModal.querySelector('.modal-overlay').addEventListener('click', () => this.closeModal(exportModal));

        // Escape key to close modals
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.closeModal(settingsModal);
                this.closeModal(exportModal);
            }
        });
    }

    openModal(modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    closeModal(modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }

    // ============================================
    // Export Functionality
    // ============================================
    initializeExport() {
        document.getElementById('exportChartImage').addEventListener('click', () => {
            this.exportChartImage();
        });

        document.getElementById('exportKPIData').addEventListener('click', () => {
            this.exportKPIData();
        });

        document.getElementById('exportFullReport').addEventListener('click', () => {
            this.exportFullReport();
        });
    }

    exportChartImage() {
        const canvas = document.getElementById('priceChart');
        if (!canvas) return;

        try {
            canvas.toBlob((blob) => {
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = `market-chart-${new Date().toISOString().split('T')[0]}.png`;
                a.click();
                URL.revokeObjectURL(url);

                this.showToast('success', 'Chart Exported', 'Chart saved as PNG image');
                this.closeModal(document.getElementById('exportModal'));
            });
        } catch (error) {
            this.showToast('error', 'Export Failed', 'Could not export chart image');
        }
    }

    exportKPIData() {
        try {
            const kpiData = this.collectKPIData();
            const csv = this.convertToCSV(kpiData);
            const blob = new Blob([csv], { type: 'text/csv' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `kpi-data-${new Date().toISOString().split('T')[0]}.csv`;
            a.click();
            URL.revokeObjectURL(url);

            this.showToast('success', 'Data Exported', 'KPI data saved as CSV file');
            this.closeModal(document.getElementById('exportModal'));
        } catch (error) {
            this.showToast('error', 'Export Failed', 'Could not export KPI data');
        }
    }

    exportFullReport() {
        this.showToast('info', 'Generating Report', 'PDF report generation coming soon');
        this.closeModal(document.getElementById('exportModal'));
    }

    collectKPIData() {
        const kpiCards = document.querySelectorAll('.kpi-card');
        const data = [];

        kpiCards.forEach(card => {
            const label = card.querySelector('.kpi-label')?.textContent.trim() || '';
            const value = card.querySelector('.kpi-value')?.textContent.trim() || '';
            const change = card.querySelector('.kpi-change')?.textContent.trim() || '';

            data.push({ metric: label, value, change, timestamp: new Date().toISOString() });
        });

        return data;
    }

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

    // ============================================
    // Toast Notifications
    // ============================================
    showToast(type, title, message) {
        const container = document.getElementById('toastContainer');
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

        container.appendChild(toast);

        // Close button
        toast.querySelector('.toast-close').addEventListener('click', () => {
            this.removeToast(toast);
        });

        // Auto-remove after 4 seconds
        setTimeout(() => {
            this.removeToast(toast);
        }, 4000);
    }

    removeToast(toast) {
        toast.classList.add('removing');
        setTimeout(() => {
            toast.remove();
        }, 200);
    }
}

// Initialize enhancements when DOM is ready
let dashboardEnhancements;
document.addEventListener('DOMContentLoaded', () => {
    // Wait for main dashboard to initialize
    setTimeout(() => {
        dashboardEnhancements = new DashboardEnhancements(window.tradingDashboard);
        console.log('✓ Dashboard enhancements initialized');
    }, 100);
});
