// Institutional Trading Dashboard - Optimized Application Logic
// Optimizations: cached DOM, event delegation, throttling, proper cleanup

/**
 * Utility: Throttle function for high-frequency events
 * @param {Function} func - Function to throttle
 * @param {number} limit - Minimum time between calls (ms)
 * @returns {Function} Throttled function
 */
function throttle(func, limit) {
    let inThrottle;
    return function (...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

/**
 * TradingDashboard class - Main application controller
 */
class TradingDashboard {
    // Constants
    static DEFAULT_KPI_REFRESH = 5000;
    static DEFAULT_CHART_REFRESH = 3000;
    static MARKET_PRICE_REFRESH = 2000;
    static MODEL_AGREEMENT_REFRESH = 30000;
    static SESSION_TIME_REFRESH = 1000;
    static MOUSE_THROTTLE = 16; // ~60fps

    constructor() {
        // Cache all DOM elements
        this.cacheDOM();

        // Initialize state
        this.initializeState();

        // Setup
        this.attachEventListeners();
        this.startDataUpdates();
        this.initializeChartInteractions();
        this.startSessionTime();

        // Track cleanup handlers
        this.cleanupHandlers = [];
    }

    /**
     * Cache all DOM references for performance
     */
    cacheDOM() {
        // Navigation
        this.navItems = document.querySelectorAll('.nav-item');

        // Chart elements
        this.canvas = document.getElementById('priceChart');
        this.tooltip = document.getElementById('chartTooltip');
        this.crosshair = document.getElementById('chartCrosshair');
        this.chartControls = document.querySelectorAll('.chart-control-btn');
        this.chartPrice = document.querySelector('.chart-price');
        this.chartChange = document.querySelector('.chart-change');
        this.tooltipPrice = document.querySelector('.tooltip-price');

        // KPI elements
        this.riskValue = document.querySelector('.kpi-card.primary-kpi .kpi-value');
        this.exposureValue = document.querySelector('.kpi-card:nth-child(2) .kpi-value');
        this.pnlValue = document.querySelector('.kpi-card:nth-child(4) .kpi-value');

        // Model agreement
        this.agreementElement = document.querySelector('.metric-value:not(.neutral)');
        this.agreementRing = document.querySelector('.confidence-ring-fill');
        this.agreementPercentage = document.querySelector('.confidence-percentage');

        // Controls
        this.toggles = document.querySelectorAll('.control-toggle');
        this.killSwitch = document.querySelector('.kill-switch');

        // Status
        this.statusDot = document.querySelector('.status-dot');
        this.statusText = document.querySelector('.status-text');
        this.sessionTime = document.querySelector('.session-time');

        // Pre-calculate circumference for ring
        this.ringCircumference = 2 * Math.PI * 20; // r=20
    }

    /**
     * Initialize application state
     */
    initializeState() {
        this.kpiData = {
            exposure: { value: 847.2, change: 2.4 },
            pnl: { value: 124.8, change: 0.15 },
            risk: { value: 67.3, status: 'normal' },
            liquidity: { value: 2.1, status: 'stable' }
        };

        this.marketData = {
            symbol: 'EUR/USD',
            price: 1.0847,
            change: 0.0023
        };

        this.insights = {
            bias: 'Neutral',
            confidence: 64,
            lastUpdate: new Date()
        };

        this.updateIntervals = [];
    }

    /**
     * Attach event listeners with proper cleanup tracking
     */
    attachEventListeners() {
        // Navigation - use event delegation for better performance
        const sidebar = document.querySelector('.sidebar-nav');
        if (sidebar) {
            const navHandler = (e) => {
                const navItem = e.target.closest('.nav-item');
                if (navItem) {
                    this.handleNavigation(navItem);
                }
            };
            sidebar.addEventListener('click', navHandler);
            this.cleanupHandlers.push(() => sidebar.removeEventListener('click', navHandler));
        }

        // Chart controls - event delegation
        const chartControlsContainer = document.querySelector('.chart-controls');
        if (chartControlsContainer) {
            const controlHandler = (e) => {
                const btn = e.target.closest('.chart-control-btn');
                if (btn) {
                    this.handleChartTimeframe(btn);
                }
            };
            chartControlsContainer.addEventListener('click', controlHandler);
            this.cleanupHandlers.push(() => chartControlsContainer.removeEventListener('click', controlHandler));
        }

        // Risk control toggles
        this.toggles.forEach(toggle => {
            const toggleHandler = () => this.handleToggle(toggle);
            toggle.addEventListener('click', toggleHandler);
            this.cleanupHandlers.push(() => toggle.removeEventListener('click', toggleHandler));
        });

        // Kill switch
        if (this.killSwitch) {
            const killHandler = () => this.handleKillSwitch();
            this.killSwitch.addEventListener('click', killHandler);
            this.cleanupHandlers.push(() => this.killSwitch.removeEventListener('click', killHandler));
        }
    }

    /**
     * Initialize chart interactions with throttled mouse events
     */
    initializeChartInteractions() {
        if (!this.canvas || !this.tooltip || !this.crosshair) return;

        const container = this.canvas.parentElement;
        const verticalLine = this.crosshair.querySelector('.crosshair-line-vertical');
        const horizontalLine = this.crosshair.querySelector('.crosshair-line-horizontal');

        // Throttled mouse move for 60fps
        const mouseMoveHandler = throttle((e) => {
            const rect = container.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            if (verticalLine && horizontalLine) {
                verticalLine.style.left = x + 'px';
                horizontalLine.style.top = y + 'px';
            }

            this.tooltip.style.left = (x + 15) + 'px';
            this.tooltip.style.top = (y - 40) + 'px';

            this.crosshair.classList.add('visible');
            this.tooltip.classList.add('visible');
        }, TradingDashboard.MOUSE_THROTTLE);

        const mouseLeaveHandler = () => {
            this.crosshair.classList.remove('visible');
            this.tooltip.classList.remove('visible');
        };

        container.addEventListener('mousemove', mouseMoveHandler);
        container.addEventListener('mouseleave', mouseLeaveHandler);

        this.cleanupHandlers.push(() => {
            container.removeEventListener('mousemove', mouseMoveHandler);
            container.removeEventListener('mouseleave', mouseLeaveHandler);
        });
    }

    /**
     * Handle navigation item click
     * @param {HTMLElement} navItem - Clicked navigation item
     */
    handleNavigation(navItem) {
        this.navItems.forEach(item => item.classList.remove('active'));
        navItem.classList.add('active');
    }

    /**
     * Handle chart timeframe change
     * @param {HTMLElement} btn - Clicked button
     */
    handleChartTimeframe(btn) {
        this.chartControls.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        // In a real app, this would reload chart data
        console.log('Timeframe changed:', btn.textContent);
    }

    /**
     * Handle control toggle
     * @param {HTMLElement} toggle - Toggle element
     */
    handleToggle(toggle) {
        toggle.classList.toggle('enabled');

        const controlItem = toggle.closest('.control-item');
        const valueSpan = controlItem?.querySelector('.control-value');

        if (valueSpan) {
            valueSpan.textContent = toggle.classList.contains('enabled') ? 'Active' : 'Inactive';
        }
    }

    /**
     * Handle emergency kill switch
     */
    handleKillSwitch() {
        const confirmed = confirm(
            'EMERGENCY STOP\n\n' +
            'This will immediately halt all trading activity and close open positions.\n\n' +
            'This action requires supervisor approval.\n\n' +
            'Are you sure you want to proceed?'
        );

        if (confirmed) {
            this.executeEmergencyStop();
        }
    }

    /**
     * Execute emergency stop procedure
     */
    executeEmergencyStop() {
        // Visual feedback
        this.killSwitch.style.opacity = '0.5';
        this.killSwitch.style.pointerEvents = 'none';
        this.killSwitch.textContent = 'STOPPING...';

        console.log('EMERGENCY STOP EXECUTED');

        // Update status
        if (this.statusDot && this.statusText) {
            this.statusDot.style.backgroundColor = '#A84032';
            this.statusText.textContent = 'Trading Halted';
        }

        setTimeout(() => {
            alert('All trading activity has been halted. Positions are being closed.\n\nEvent logged. Supervisor notification sent.');
        }, 500);
    }

    /**
     * Start all data update intervals
     * @param {Object} settings - Custom refresh rate settings
     */
    startDataUpdates(settings = {}) {
        // Clear existing intervals
        this.clearIntervals();

        const kpiRefresh = settings.kpiRefresh || TradingDashboard.DEFAULT_KPI_REFRESH;

        // Create new intervals
        this.updateIntervals.push(
            setInterval(() => this.updateKPIs(), kpiRefresh),
            setInterval(() => this.updateMarketPrice(), TradingDashboard.MARKET_PRICE_REFRESH),
            setInterval(() => this.updateModelAgreement(), TradingDashboard.MODEL_AGREEMENT_REFRESH)
        );
    }

    /**
     * Restart data updates with new settings
     * @param {Object} settings - New settings
     */
    restartDataUpdates(settings) {
        this.startDataUpdates(settings);
        console.log('✓ Data update intervals restarted with new settings');
    }

    /**
     * Clear all update intervals
     */
    clearIntervals() {
        this.updateIntervals.forEach(interval => clearInterval(interval));
        this.updateIntervals = [];
    }

    /**
     * Update KPI values with simulated changes
     */
    updateKPIs() {
        if (this.riskValue) {
            const change = (Math.random() - 0.5) * 2;
            this.kpiData.risk.value = Math.max(0, Math.min(100, this.kpiData.risk.value + change));
            this.updateValue(this.riskValue, `${this.kpiData.risk.value.toFixed(1)}%`);
        }

        if (this.exposureValue) {
            const change = (Math.random() - 0.5) * 10;
            this.kpiData.exposure.value += change;
            this.updateValue(this.exposureValue, `$${this.kpiData.exposure.value.toFixed(1)}M`);
        }

        if (this.pnlValue) {
            const change = (Math.random() - 0.5) * 5;
            this.kpiData.pnl.value += change;
            const sign = this.kpiData.pnl.value >= 0 ? '+' : '';
            this.updateValue(this.pnlValue, `${sign}$${this.kpiData.pnl.value.toFixed(1)}K`);
        }
    }

    /**
     * Update market price display
     */
    updateMarketPrice() {
        if (!this.chartPrice || !this.chartChange) return;

        const oldPrice = this.marketData.price;
        const volatility = 0.0003;
        const change = (Math.random() - 0.5) * volatility;

        this.marketData.price += change;
        this.marketData.change = this.marketData.price - oldPrice;

        this.updateValue(this.chartPrice, this.marketData.price.toFixed(4));

        const sign = this.marketData.change >= 0 ? '+' : '';
        this.chartChange.textContent = `${sign}${this.marketData.change.toFixed(4)}`;
        this.chartChange.className = 'chart-change ' + (this.marketData.change >= 0 ? 'positive' : 'negative');

        // Update tooltip
        if (this.tooltipPrice) {
            this.tooltipPrice.textContent = this.marketData.price.toFixed(4);
        }
    }

    /**
     * Update model agreement metrics
     */
    updateModelAgreement() {
        if (!this.agreementElement) return;

        const change = Math.floor((Math.random() - 0.5) * 10);
        this.insights.confidence = Math.max(0, Math.min(100, this.insights.confidence + change));
        this.updateValue(this.agreementElement, `${this.insights.confidence}%`);

        // Update ring visualization
        if (this.agreementRing && this.agreementPercentage) {
            const offset = this.ringCircumference - (this.insights.confidence / 100) * this.ringCircumference;
            this.agreementRing.style.strokeDashoffset = offset;
            this.agreementPercentage.textContent = this.insights.confidence;
        }
    }

    /**
     * Update element value (immediate, no animation)
     * @param {HTMLElement} element - Element to update
     * @param {string} newValue - New value
     */
    updateValue(element, newValue) {
        if (element) {
            element.textContent = newValue;
        }
    }

    /**
     * Start session time updates
     */
    startSessionTime() {
        const updateTime = () => {
            if (this.sessionTime) {
                const now = new Date();
                this.sessionTime.textContent = now.toLocaleTimeString('en-US', {
                    hour: '2-digit',
                    minute: '2-digit',
                    hour12: false,
                    timeZone: 'America/New_York'
                }) + ' EST';
            }
        };

        updateTime();
        const timeInterval = setInterval(updateTime, TradingDashboard.SESSION_TIME_REFRESH);
        this.updateIntervals.push(timeInterval);
    }

    /**
     * Cleanup method to prevent memory leaks
     */
    destroy() {
        // Clear all intervals
        this.clearIntervals();

        // Remove all event listeners
        this.cleanupHandlers.forEach(cleanup => cleanup());
        this.cleanupHandlers = [];

        // Clear DOM references
        Object.keys(this).forEach(key => {
            if (this[key] instanceof HTMLElement || this[key] instanceof NodeList) {
                this[key] = null;
            }
        });
    }
}

// Initialize dashboard
let dashboardInstance;
document.addEventListener('DOMContentLoaded', () => {
    dashboardInstance = new TradingDashboard();

    // Expose dashboard instance globally for enhancements
    window.tradingDashboard = dashboardInstance;

    // Smooth scroll behavior
    document.documentElement.style.scrollBehavior = 'smooth';

    console.log('✓ Trading Dashboard initialized with optimized performance');
    console.log('✓ All event handlers properly tracked for cleanup');
});

// Cleanup on page unload
window.addEventListener('beforeunload', () => {
    if (dashboardInstance) {
        dashboardInstance.destroy();
    }
});
