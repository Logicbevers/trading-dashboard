// Chart rendering with minimal, Apple-style aesthetics
class MarketChart {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        if (!this.canvas) return;

        this.ctx = this.canvas.getContext('2d');
        this.resizeCanvas();
        this.generateData();
        this.render();

        window.addEventListener('resize', () => {
            this.resizeCanvas();
            this.render();
        });
    }

    resizeCanvas() {
        const container = this.canvas.parentElement;
        const dpr = window.devicePixelRatio || 1;

        this.canvas.width = container.clientWidth * dpr;
        this.canvas.height = container.clientHeight * dpr;
        this.canvas.style.width = container.clientWidth + 'px';
        this.canvas.style.height = container.clientHeight + 'px';

        this.ctx.scale(dpr, dpr);
        this.width = container.clientWidth;
        this.height = container.clientHeight;
    }

    generateData() {
        // Generate realistic candlestick data
        const numCandles = 60;
        this.data = [];
        let basePrice = 1.0824;

        for (let i = 0; i < numCandles; i++) {
            const volatility = 0.0003;
            const change = (Math.random() - 0.5) * volatility;
            basePrice += change;

            const open = basePrice;
            const close = basePrice + (Math.random() - 0.5) * volatility;
            const high = Math.max(open, close) + Math.random() * volatility * 0.5;
            const low = Math.min(open, close) - Math.random() * volatility * 0.5;

            this.data.push({
                time: i,
                open,
                high,
                low,
                close
            });
        }

        // Add some trade markers
        this.tradeMarkers = [
            { time: 15, price: this.data[15].close, type: 'buy' },
            { time: 35, price: this.data[35].close, type: 'sell' },
            { time: 50, price: this.data[50].close, type: 'buy' }
        ];
    }

    render() {
        const ctx = this.ctx;
        const padding = { top: 20, right: 60, bottom: 30, left: 20 };
        const chartWidth = this.width - padding.left - padding.right;
        const chartHeight = this.height - padding.top - padding.bottom;

        // Clear canvas
        ctx.clearRect(0, 0, this.width, this.height);

        // Calculate price range
        const prices = this.data.flatMap(d => [d.high, d.low]);
        const minPrice = Math.min(...prices);
        const maxPrice = Math.max(...prices);
        const priceRange = maxPrice - minPrice;
        const pricePadding = priceRange * 0.1;

        const yMin = minPrice - pricePadding;
        const yMax = maxPrice + pricePadding;
        const yRange = yMax - yMin;

        // Helper functions
        const getX = (index) => padding.left + (index / (this.data.length - 1)) * chartWidth;
        const getY = (price) => padding.top + chartHeight - ((price - yMin) / yRange) * chartHeight;

        // Draw subtle grid lines - institutional visibility
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.06)';
        ctx.lineWidth = 1;

        const gridLines = 5;
        for (let i = 0; i <= gridLines; i++) {
            const y = padding.top + (i / gridLines) * chartHeight;
            ctx.beginPath();
            ctx.moveTo(padding.left, y);
            ctx.lineTo(this.width - padding.right, y);
            ctx.stroke();
        }

        // Draw risk bands (subtle zones)
        ctx.fillStyle = 'rgba(74, 155, 110, 0.04)';
        const upperBand = getY(maxPrice - priceRange * 0.2);
        ctx.fillRect(padding.left, padding.top, chartWidth, upperBand - padding.top);

        ctx.fillStyle = 'rgba(168, 64, 50, 0.04)';
        const lowerBand = getY(minPrice + priceRange * 0.2);
        ctx.fillRect(padding.left, lowerBand, chartWidth, padding.top + chartHeight - lowerBand);

        // Draw candlesticks with muted institutional colors
        const candleWidth = chartWidth / this.data.length * 0.6;

        this.data.forEach((candle, i) => {
            const x = getX(i);
            const yOpen = getY(candle.open);
            const yClose = getY(candle.close);
            const yHigh = getY(candle.high);
            const yLow = getY(candle.low);

            const isGreen = candle.close > candle.open;

            // Wick - muted
            ctx.strokeStyle = isGreen
                ? 'rgba(74, 155, 110, 0.4)'
                : 'rgba(168, 64, 50, 0.4)';
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(x, yHigh);
            ctx.lineTo(x, yLow);
            ctx.stroke();

            // Body - muted and professional
            ctx.fillStyle = isGreen
                ? 'rgba(74, 155, 110, 0.4)'
                : 'rgba(168, 64, 50, 0.4)';

            const bodyHeight = Math.abs(yClose - yOpen);
            const bodyY = Math.min(yOpen, yClose);

            ctx.fillRect(
                x - candleWidth / 2,
                bodyY,
                candleWidth,
                Math.max(bodyHeight, 1)
            );
        });

        // Draw trade markers - no decorative glow
        this.tradeMarkers.forEach(marker => {
            const x = getX(marker.time);
            const y = getY(marker.price);

            // Marker circle
            ctx.fillStyle = marker.type === 'buy'
                ? 'rgba(74, 155, 110, 0.9)'
                : 'rgba(168, 64, 50, 0.9)';
            ctx.beginPath();
            ctx.arc(x, y, 4, 0, Math.PI * 2);
            ctx.fill();
        });

        // Draw price labels on right axis
        ctx.fillStyle = '#A1A1AA';
        ctx.font = '500 12px Inter';
        ctx.textAlign = 'left';

        for (let i = 0; i <= gridLines; i++) {
            const price = yMax - (i / gridLines) * yRange;
            const y = padding.top + (i / gridLines) * chartHeight;
            ctx.fillText(price.toFixed(4), this.width - padding.right + 8, y + 4);
        }

        // Draw current price line
        const currentPrice = this.data[this.data.length - 1].close;
        const currentY = getY(currentPrice);

        ctx.strokeStyle = 'rgba(161, 161, 170, 0.4)';
        ctx.lineWidth = 1;
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.moveTo(padding.left, currentY);
        ctx.lineTo(this.width - padding.right, currentY);
        ctx.stroke();
        ctx.setLineDash([]);

        // Current price label
        ctx.fillStyle = '#E5E7EB';
        ctx.font = '600 13px Inter';
        ctx.textAlign = 'left';
        ctx.fillText(
            currentPrice.toFixed(4),
            this.width - padding.right + 8,
            currentY + 4
        );
    }
}

// Initialize chart when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    const chart = new MarketChart('priceChart');

    // Simulate real-time updates
    setInterval(() => {
        if (chart && chart.data) {
            // Add new candle
            const lastCandle = chart.data[chart.data.length - 1];
            const volatility = 0.0003;
            const change = (Math.random() - 0.5) * volatility;

            const open = lastCandle.close;
            const close = open + change;
            const high = Math.max(open, close) + Math.random() * volatility * 0.5;
            const low = Math.min(open, close) - Math.random() * volatility * 0.5;

            chart.data.push({
                time: chart.data.length,
                open,
                high,
                low,
                close
            });

            // Keep only last 60 candles
            if (chart.data.length > 60) {
                chart.data.shift();
            }

            chart.render();
        }
    }, 3000);
});
