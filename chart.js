// Chart rendering with optimized performance
// Optimizations: debouncing, requestAnimationFrame, cached DOM, dirty flags

/**
 * Utility function to debounce high-frequency events
 * @param {Function} func - Function to debounce
 * @param {number} wait - Delay in milliseconds
 * @returns {Function} Debounced function
 */
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

/**
 * MarketChart class for rendering candlestick charts with optimal performance
 */
class MarketChart {
    // Constants
    static DEBOUNCE_DELAY = 300; // ms
    static UPDATE_INTERVAL = 3000; // ms
    static NUM_CANDLES = 60;
    static BASE_PRICE = 1.0824;
    static VOLATILITY = 0.0003;
    static GRID_LINES = 5;
    static CANDLE_WIDTH_RATIO = 0.6;

    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        if (!this.canvas) return;

        // Cache DOM references
        this.ctx = this.canvas.getContext('2d', { alpha: false }); // Disable alpha for performance
        this.container = this.canvas.parentElement;

        // State management
        this.isDirty = true;
        this.animationFrameId = null;
        this.updateIntervalId = null;
        this.isDestroyed = false;

        // Pre-calculate static values
        this.padding = { top: 20, right: 60, bottom: 30, left: 20 };
        this.colors = {
            grid: 'rgba(255, 255, 255, 0.06)',
            upperBand: 'rgba(74, 155, 110, 0.04)',
            lowerBand: 'rgba(168, 64, 50, 0.04)',
            greenWick: 'rgba(74, 155, 110, 0.4)',
            redWick: 'rgba(168, 64, 50, 0.4)',
            greenBody: 'rgba(74, 155, 110, 0.4)',
            redBody: 'rgba(168, 64, 50, 0.4)',
            buyMarker: 'rgba(74, 155, 110, 0.9)',
            sellMarker: 'rgba(168, 64, 50, 0.9)',
            priceLabel: '#A1A1AA',
            currentPriceLabel: '#E5E7EB',
            currentPriceLine: 'rgba(161, 161, 170, 0.4)'
        };

        this.initialize();
    }

    /**
     * Initialize chart components
     */
    initialize() {
        this.resizeCanvas();
        this.generateData();
        this.setupEventListeners();
        this.startRenderLoop();
        this.startDataUpdates();
    }

    /**
     * Setup event listeners with proper cleanup tracking
     */
    setupEventListeners() {
        // Debounced resize handler
        this.handleResize = debounce(() => {
            this.resizeCanvas();
            this.isDirty = true;
        }, MarketChart.DEBOUNCE_DELAY);

        window.addEventListener('resize', this.handleResize);
    }

    /**
     * Resize canvas with device pixel ratio support
     */
    resizeCanvas() {
        if (!this.container) return;

        const dpr = window.devicePixelRatio || 1;
        const width = this.container.clientWidth;
        const height = this.container.clientHeight;

        // Only resize if dimensions changed
        if (this.width === width && this.height === height) return;

        this.canvas.width = width * dpr;
        this.canvas.height = height * dpr;
        this.canvas.style.width = width + 'px';
        this.canvas.style.height = height + 'px';

        this.ctx.scale(dpr, dpr);
        this.width = width;
        this.height = height;

        // Recalculate chart dimensions
        this.chartWidth = this.width - this.padding.left - this.padding.right;
        this.chartHeight = this.height - this.padding.top - this.padding.bottom;
    }

    /**
     * Generate realistic candlestick data
     */
    generateData() {
        this.data = [];
        let basePrice = MarketChart.BASE_PRICE;

        for (let i = 0; i < MarketChart.NUM_CANDLES; i++) {
            const change = (Math.random() - 0.5) * MarketChart.VOLATILITY;
            basePrice += change;

            const open = basePrice;
            const close = basePrice + (Math.random() - 0.5) * MarketChart.VOLATILITY;
            const high = Math.max(open, close) + Math.random() * MarketChart.VOLATILITY * 0.5;
            const low = Math.min(open, close) - Math.random() * MarketChart.VOLATILITY * 0.5;

            this.data.push({ time: i, open, high, low, close });
        }

        // Add trade markers
        this.tradeMarkers = [
            { time: 15, price: this.data[15].close, type: 'buy' },
            { time: 35, price: this.data[35].close, type: 'sell' },
            { time: 50, price: this.data[50].close, type: 'buy' }
        ];

        this.calculatePriceRange();
    }

    /**
     * Calculate and cache price range values
     */
    calculatePriceRange() {
        const prices = this.data.flatMap(d => [d.high, d.low]);
        const minPrice = Math.min(...prices);
        const maxPrice = Math.max(...prices);
        const priceRange = maxPrice - minPrice;
        const pricePadding = priceRange * 0.1;

        this.yMin = minPrice - pricePadding;
        this.yMax = maxPrice + pricePadding;
        this.yRange = this.yMax - this.yMin;
    }

    /**
     * Start render loop using requestAnimationFrame
     */
    startRenderLoop() {
        const renderFrame = () => {
            if (this.isDestroyed) return;

            if (this.isDirty) {
                this.render();
                this.isDirty = false;
            }

            this.animationFrameId = requestAnimationFrame(renderFrame);
        };

        renderFrame();
    }

    /**
     * Start data update interval
     */
    startDataUpdates() {
        this.updateIntervalId = setInterval(() => {
            if (this.isDestroyed) return;
            this.addNewCandle();
        }, MarketChart.UPDATE_INTERVAL);
    }

    /**
     * Add new candle and trigger render
     */
    addNewCandle() {
        const lastCandle = this.data[this.data.length - 1];
        const change = (Math.random() - 0.5) * MarketChart.VOLATILITY;

        const open = lastCandle.close;
        const close = open + change;
        const high = Math.max(open, close) + Math.random() * MarketChart.VOLATILITY * 0.5;
        const low = Math.min(open, close) - Math.random() * MarketChart.VOLATILITY * 0.5;

        this.data.push({
            time: this.data.length,
            open,
            high,
            low,
            close
        });

        // Keep only last N candles
        if (this.data.length > MarketChart.NUM_CANDLES) {
            this.data.shift();
        }

        this.calculatePriceRange();
        this.isDirty = true;
    }

    /**
     * Helper: Get X coordinate for candle index
     */
    getX(index) {
        return this.padding.left + (index / (this.data.length - 1)) * this.chartWidth;
    }

    /**
     * Helper: Get Y coordinate for price
     */
    getY(price) {
        return this.padding.top + this.chartHeight - ((price - this.yMin) / this.yRange) * this.chartHeight;
    }

    /**
     * Main render function - optimized for performance
     */
    render() {
        const ctx = this.ctx;

        // Clear canvas
        ctx.clearRect(0, 0, this.width, this.height);

        // Draw components in order
        this.drawGrid();
        this.drawRiskBands();
        this.drawCandlesticks();
        this.drawTradeMarkers();
        this.drawPriceLabels();
        this.drawCurrentPriceLine();
    }

    /**
     * Draw grid lines
     */
    drawGrid() {
        const ctx = this.ctx;
        ctx.strokeStyle = this.colors.grid;
        ctx.lineWidth = 1;

        for (let i = 0; i <= MarketChart.GRID_LINES; i++) {
            const y = this.padding.top + (i / MarketChart.GRID_LINES) * this.chartHeight;
            ctx.beginPath();
            ctx.moveTo(this.padding.left, y);
            ctx.lineTo(this.width - this.padding.right, y);
            ctx.stroke();
        }
    }

    /**
     * Draw risk bands
     */
    drawRiskBands() {
        const ctx = this.ctx;
        const priceRange = this.yMax - this.yMin;

        // Upper band (green)
        ctx.fillStyle = this.colors.upperBand;
        const upperBand = this.getY(this.yMax - priceRange * 0.2);
        ctx.fillRect(this.padding.left, this.padding.top, this.chartWidth, upperBand - this.padding.top);

        // Lower band (red)
        ctx.fillStyle = this.colors.lowerBand;
        const lowerBand = this.getY(this.yMin + priceRange * 0.2);
        ctx.fillRect(this.padding.left, lowerBand, this.chartWidth, this.padding.top + this.chartHeight - lowerBand);
    }

    /**
     * Draw candlesticks - batch rendering for performance
     */
    drawCandlesticks() {
        const ctx = this.ctx;
        const candleWidth = this.chartWidth / this.data.length * MarketChart.CANDLE_WIDTH_RATIO;

        this.data.forEach((candle, i) => {
            const x = this.getX(i);
            const yOpen = this.getY(candle.open);
            const yClose = this.getY(candle.close);
            const yHigh = this.getY(candle.high);
            const yLow = this.getY(candle.low);

            const isGreen = candle.close > candle.open;

            // Draw wick
            ctx.strokeStyle = isGreen ? this.colors.greenWick : this.colors.redWick;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(x, yHigh);
            ctx.lineTo(x, yLow);
            ctx.stroke();

            // Draw body
            ctx.fillStyle = isGreen ? this.colors.greenBody : this.colors.redBody;
            const bodyHeight = Math.abs(yClose - yOpen);
            const bodyY = Math.min(yOpen, yClose);

            ctx.fillRect(
                x - candleWidth / 2,
                bodyY,
                candleWidth,
                Math.max(bodyHeight, 1)
            );
        });
    }

    /**
     * Draw trade markers
     */
    drawTradeMarkers() {
        const ctx = this.ctx;

        this.tradeMarkers.forEach(marker => {
            const x = this.getX(marker.time);
            const y = this.getY(marker.price);

            ctx.fillStyle = marker.type === 'buy' ? this.colors.buyMarker : this.colors.sellMarker;
            ctx.beginPath();
            ctx.arc(x, y, 4, 0, Math.PI * 2);
            ctx.fill();
        });
    }

    /**
     * Draw price labels on right axis
     */
    drawPriceLabels() {
        const ctx = this.ctx;
        ctx.fillStyle = this.colors.priceLabel;
        ctx.font = '500 12px Inter';
        ctx.textAlign = 'left';

        for (let i = 0; i <= MarketChart.GRID_LINES; i++) {
            const price = this.yMax - (i / MarketChart.GRID_LINES) * this.yRange;
            const y = this.padding.top + (i / MarketChart.GRID_LINES) * this.chartHeight;
            ctx.fillText(price.toFixed(4), this.width - this.padding.right + 8, y + 4);
        }
    }

    /**
     * Draw current price line and label
     */
    drawCurrentPriceLine() {
        const ctx = this.ctx;
        const currentPrice = this.data[this.data.length - 1].close;
        const currentY = this.getY(currentPrice);

        // Dashed line
        ctx.strokeStyle = this.colors.currentPriceLine;
        ctx.lineWidth = 1;
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.moveTo(this.padding.left, currentY);
        ctx.lineTo(this.width - this.padding.right, currentY);
        ctx.stroke();
        ctx.setLineDash([]);

        // Price label
        ctx.fillStyle = this.colors.currentPriceLabel;
        ctx.font = '600 13px Inter';
        ctx.textAlign = 'left';
        ctx.fillText(
            currentPrice.toFixed(4),
            this.width - this.padding.right + 8,
            currentY + 4
        );
    }

    /**
     * Cleanup method to prevent memory leaks
     */
    destroy() {
        this.isDestroyed = true;

        // Clear intervals and animation frames
        if (this.animationFrameId) {
            cancelAnimationFrame(this.animationFrameId);
        }
        if (this.updateIntervalId) {
            clearInterval(this.updateIntervalId);
        }

        // Remove event listeners
        if (this.handleResize) {
            window.removeEventListener('resize', this.handleResize);
        }

        // Clear references
        this.canvas = null;
        this.ctx = null;
        this.container = null;
        this.data = null;
        this.tradeMarkers = null;
    }
}

// Initialize chart when DOM is ready
let chartInstance;
document.addEventListener('DOMContentLoaded', () => {
    chartInstance = new MarketChart('priceChart');
});

// Cleanup on page unload
window.addEventListener('beforeunload', () => {
    if (chartInstance) {
        chartInstance.destroy();
    }
});
