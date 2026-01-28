# Quick Reference - Enhanced Features

## 🎯 New Interactive Features

### Focus Mode
**Activate:** Press `Cmd/Ctrl + F` or click the `⌘` button in chart controls  
**Deactivate:** Press `Escape` or click the button again  
**Effect:** Chart expands to full width, sidebar and insights dim

### KPI Card Interactions
**Hover over any KPI card** to reveal:
- Detailed breakdown of metrics
- Subtle sparkline (on primary KPI)
- Slight elevation effect

### Chart Interactions
**Move mouse over chart** to see:
- Crosshair guide lines (vertical & horizontal)
- Price tooltip with time
- Smooth fade in/out

### Real-Time Updates
- **KPIs**: Update every 5 seconds
- **Market Price**: Updates every 2 seconds  
- **Confidence Ring**: Updates every 30 seconds
- **Session Time**: Updates every second

---

## 🎨 Visual Improvements

### Soft Depth
All cards now use backdrop blur for refined layering:
- KPI cards have gradient backgrounds
- Chart section has enhanced prominence
- Insights panel features live indicator

### Muted Colors
- Grid lines: 50% more subtle
- Candlesticks: Softer opacity
- Accent color: Slightly desaturated
- Text: Off-white instead of pure white

### Refined Typography
- Uppercase labels: Increased letter-spacing
- Chart titles: Muted color for hierarchy
- Primary KPI: Larger, bolder value
- Tabular numbers: Perfect alignment

---

## 🎹 Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `Cmd/Ctrl + F` | Toggle Focus Mode |
| `Escape` | Exit Focus Mode |
| `Tab` | Navigate elements |
| `Enter/Space` | Activate buttons |

---

## 📊 Enhanced Components

### Sidebar
- **Inactive items**: 60% opacity
- **Hover**: Full opacity, neutral color
- **Active**: Full opacity, emphasis color, semibold

### KPI Cards
- **Primary (Total Exposure)**: 1.5x larger
- **Trend badges**: Show directional change
- **Hover breakdowns**: Reveal sub-metrics
- **Sparklines**: Subtle trend visualization

### Chart
- **Softer grid**: Barely visible lines
- **Muted candles**: Reduced saturation
- **Hover tooltip**: Price and time display
- **Focus mode**: Expands to full width

### AI Insights
- **Live indicator**: Pulsing green dot
- **Confidence ring**: Animated SVG circle
- **Natural language**: Sentence-case summary
- **Better hierarchy**: Summary emphasized

---

## 🎭 Animation Details

### Timing
- **Fast**: 150ms for hover states
- **Base**: 200ms for state changes
- **Smooth**: 300ms for complex transitions

### Easing
All animations use `cubic-bezier(0.4, 0, 0.2, 1)` for smooth, Apple-like motion

### Effects
- **Opacity fade**: 0.6 → 1.0
- **Position shift**: translateY(-2px) → 0
- **Scale**: 0.98 → 1.0 on click
- **Elevation**: translateY(0) → -2px on hover

---

## 🔍 Design Principles Applied

### Clarity
✓ Generous whitespace  
✓ Clear visual hierarchy  
✓ Reduced visual noise  

### Depth
✓ Backdrop blur layering  
✓ Subtle gradients  
✓ Soft shadows on focus  

### Restraint
✓ Muted color palette  
✓ No aggressive animations  
✓ Minimal decoration  

### Precision
✓ Consistent border radius  
✓ Aligned typography  
✓ Refined spacing scale  

---

## 🎯 Best Practices

### When to Use Focus Mode
- Deep analysis of chart patterns
- Presentation mode
- Reducing distractions
- Maximizing chart visibility

### Interpreting KPI Breakdowns
- Hover to see composition
- Primary KPI shows asset allocation
- Other KPIs show realized vs unrealized
- All values update in real-time

### Understanding Confidence Ring
- Green ring shows model confidence
- Percentage in center
- Updates every 30 seconds
- Higher = more confident

---

## 🚀 Performance Notes

- **Smooth 60fps**: All animations optimized
- **Efficient updates**: Only changed values re-render
- **Canvas rendering**: Hardware accelerated
- **Backdrop blur**: GPU accelerated where supported

---

**Enjoy the refined, Apple-quality trading dashboard experience!**
