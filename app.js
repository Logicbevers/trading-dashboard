// Institutional Trading Dashboard - Application Logic
class TradingDashboard {
    constructor() {
        this.initializeComponents();
        this.attachEventListeners();
        this.startDataUpdates();
        this.initializeChartInteractions();
    }

    initializeComponents() {
        // KPI data
        this.kpiData = {
            exposure: { value: 847.2, change: 2.4 },
            pnl: { value: 124.8, change: 0.15 },
            risk: { value: 67.3, status: 'normal' },
            liquidity: { value: 2.1, status: 'stable' }
        };

        // Market data
        this.marketData = {
            symbol: 'EUR/USD',
            price: 1.0847,
            change: 0.0023
        };

        // AI insights
        this.insights = {
            bias: 'Neutral',
            confidence: 64,
            lastUpdate: new Date()
        };
    }

    attachEventListeners() {
        // Navigation items
        const navItems = document.querySelectorAll('.nav-item');
        navItems.forEach(item => {
            item.addEventListener('click', (e) => this.handleNavigation(e));
        });

        // Chart controls
        const chartControls = document.querySelectorAll('.chart-control-btn');
        chartControls.forEach(btn => {
            btn.addEventListener('click', (e) => this.handleChartTimeframe(e));
        });

        // Risk control toggles
        const toggles = document.querySelectorAll('.control-toggle');
        toggles.forEach(toggle => {
            toggle.addEventListener('click', (e) => this.handleToggle(e));
        });

        // Kill switch
        const killSwitch = document.querySelector('.kill-switch');
        if (killSwitch) {
            killSwitch.addEventListener('click', () => this.handleKillSwitch());
        }
    }

    initializeChartInteractions() {
        const canvas = document.getElementById('priceChart');
        const tooltip = document.getElementById('chartTooltip');
        const crosshair = document.getElementById('chartCrosshair');

        if (!canvas || !tooltip || !crosshair) return;

        const container = canvas.parentElement;

        container.addEventListener('mousemove', (e) => {
            const rect = container.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const verticalLine = crosshair.querySelector('.crosshair-line-vertical');
            const horizontalLine = crosshair.querySelector('.crosshair-line-horizontal');

            if (verticalLine && horizontalLine) {
                verticalLine.style.left = x + 'px';
                horizontalLine.style.top = y + 'px';
            }

            tooltip.style.left = (x + 15) + 'px';
            tooltip.style.top = (y - 40) + 'px';

            crosshair.classList.add('visible');
            tooltip.classList.add('visible');
        });

        container.addEventListener('mouseleave', () => {
            crosshair.classList.remove('visible');
            tooltip.classList.remove('visible');
        });
    }

    handleNavigation(e) {
        const navItems = document.querySelectorAll('.nav-item');
        navItems.forEach(item => item.classList.remove('active'));
        e.currentTarget.classList.add('active');
    }

    handleChartTimeframe(e) {
        const buttons = document.querySelectorAll('.chart-control-btn');
        buttons.forEach(btn => btn.classList.remove('active'));
        e.currentTarget.classList.add('active');

        // In a real app, this would reload chart data
        console.log('Timeframe changed:', e.currentTarget.textContent);
    }

    handleToggle(e) {
        const toggle = e.currentTarget;
        toggle.classList.toggle('enabled');

        // Update control value text
        const controlItem = toggle.closest('.control-item');
        const valueSpan = controlItem.querySelector('.control-value');

        if (valueSpan) {
            valueSpan.textContent = toggle.classList.contains('enabled') ? 'Active' : 'Inactive';
        }
    }

    handleKillSwitch() {
        // Show confirmation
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

    executeEmergencyStop() {
        const killSwitch = document.querySelector('.kill-switch');

        // Visual feedback
        killSwitch.style.opacity = '0.5';
        killSwitch.style.pointerEvents = 'none';
        killSwitch.textContent = 'STOPPING...';

        // In a real app, this would trigger backend emergency procedures
        console.log('EMERGENCY STOP EXECUTED');

        // Update status indicator
        const statusDot = document.querySelector('.status-dot');
        const statusText = document.querySelector('.status-text');

        if (statusDot && statusText) {
            statusDot.style.backgroundColor = '#A84032';
            statusText.textContent = 'Trading Halted';
        }

        setTimeout(() => {
            alert('All trading activity has been halted. Positions are being closed.\n\nEvent logged. Supervisor notification sent.');
        }, 500);
    }

    startDataUpdates(settings = {}) {
        // Clear existing intervals if any
        if (this.updateIntervals) {
            this.updateIntervals.forEach(interval => clearInterval(interval));
        }
        this.updateIntervals = [];

        // Use custom refresh rates from settings or defaults
        const kpiRefresh = settings.kpiRefresh || 5000;
        const chartRefresh = settings.chartRefresh || 3000;

        // Simulate real-time data updates
        this.updateIntervals.push(setInterval(() => this.updateKPIs(), kpiRefresh));
        this.updateIntervals.push(setInterval(() => this.updateMarketPrice(), 2000));
        this.updateIntervals.push(setInterval(() => this.updateModelAgreement(), 30000));
    }

    restartDataUpdates(settings) {
        this.startDataUpdates(settings);
        console.log('✓ Data update intervals restarted with new settings');
    }

    updateKPIs() {
        // Simulate small changes in KPIs
        const riskValue = document.querySelector('.kpi-card.primary-kpi .kpi-value');
        const exposureValue = document.querySelector('.kpi-card:nth-child(2) .kpi-value');
        const pnlValue = document.querySelector('.kpi-card:nth-child(4) .kpi-value');

        if (riskValue) {
            const change = (Math.random() - 0.5) * 2;
            this.kpiData.risk.value = Math.max(0, Math.min(100, this.kpiData.risk.value + change));
            this.updateValue(riskValue, `${this.kpiData.risk.value.toFixed(1)}%`);
        }

        if (exposureValue) {
            const change = (Math.random() - 0.5) * 10;
            this.kpiData.exposure.value += change;
            this.updateValue(exposureValue, `$${this.kpiData.exposure.value.toFixed(1)}M`);
        }

        if (pnlValue) {
            const change = (Math.random() - 0.5) * 5;
            this.kpiData.pnl.value += change;
            const sign = this.kpiData.pnl.value >= 0 ? '+' : '';
            this.updateValue(pnlValue, `${sign}$${this.kpiData.pnl.value.toFixed(1)}K`);
        }
    }

    updateMarketPrice() {
        const priceElement = document.querySelector('.chart-price');
        const changeElement = document.querySelector('.chart-change');
        const tooltipPrice = document.querySelector('.tooltip-price');

        if (priceElement && changeElement) {
            const oldPrice = this.marketData.price;
            const volatility = 0.0003;
            const change = (Math.random() - 0.5) * volatility;

            this.marketData.price += change;
            this.marketData.change = this.marketData.price - oldPrice;

            this.updateValue(priceElement, this.marketData.price.toFixed(4));

            const sign = this.marketData.change >= 0 ? '+' : '';
            changeElement.textContent = `${sign}${this.marketData.change.toFixed(4)}`;
            changeElement.className = 'chart-change ' + (this.marketData.change >= 0 ? 'positive' : 'negative');

            // Update tooltip
            if (tooltipPrice) {
                tooltipPrice.textContent = this.marketData.price.toFixed(4);
            }
        }
    }

    updateModelAgreement() {
        const agreementElement = document.querySelector('.metric-value:not(.neutral)');
        const agreementRing = document.querySelector('.confidence-ring-fill');
        const agreementPercentage = document.querySelector('.confidence-percentage');

        if (agreementElement) {
            const change = Math.floor((Math.random() - 0.5) * 10);
            this.insights.confidence = Math.max(0, Math.min(100, this.insights.confidence + change));
            this.updateValue(agreementElement, `${this.insights.confidence}%`);

            // Update ring
            if (agreementRing && agreementPercentage) {
                const circumference = 2 * Math.PI * 20; // r=20
                const offset = circumference - (this.insights.confidence / 100) * circumference;
                agreementRing.style.strokeDashoffset = offset;
                agreementPercentage.textContent = this.insights.confidence;
            }
        }
    }

    updateValue(element, newValue) {
        // Immediate update - no decorative animations
        element.textContent = newValue;
    }

    formatTime(date) {
        return date.toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit',
            hour12: false
        });
    }
}

// Initialize dashboard
document.addEventListener('DOMContentLoaded', () => {
    const dashboard = new TradingDashboard();

    // Expose dashboard instance globally for enhancements
    window.tradingDashboard = dashboard;

    // Update session time
    const updateSessionTime = () => {
        const sessionTime = document.querySelector('.session-time');
        if (sessionTime) {
            const now = new Date();
            sessionTime.textContent = now.toLocaleTimeString('en-US', {
                hour: '2-digit',
                minute: '2-digit',
                hour12: false,
                timeZone: 'America/New_York'
            }) + ' EST';
        }
    };

    updateSessionTime();
    setInterval(updateSessionTime, 1000);

    // Smooth scroll behavior
    document.documentElement.style.scrollBehavior = 'smooth';

    console.log('✓ Trading Dashboard initialized with enhanced interactions');
    console.log('✓ Press Cmd/Ctrl+F to toggle Focus Mode');
});
