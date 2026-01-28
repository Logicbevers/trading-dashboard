# Market Intelligence Platform

A premium, Apple-quality AI-assisted trading and market intelligence dashboard designed for banks and regulated financial institutions.

## Design Philosophy

This dashboard embodies the Apple Human Interface Guidelines with a focus on:

- **Clarity over density** - Information is presented with generous negative space
- **Depth through layering** - Subtle elevation using opacity and blur, not heavy shadows
- **Restraint and precision** - Every element serves a purpose
- **Calm and trustworthy** - Never flashy or aggressive

## Visual Design

### Color Palette

```css
Primary Background: #0B0D10
Secondary Surface: #12151A
Elevated Cards: #181C22
Divider Lines: rgba(255,255,255,0.06)
Primary Accent: #2ECC71
Neutral Text: #A1A1AA
Emphasis Text: #E5E7EB
```

All colors pass WCAG AA contrast requirements.

### Typography

- **Font Family**: Inter (Apple-like proportions)
- **Large Numbers**: 32–36px, medium weight
- **Section Titles**: 15–17px, semibold
- **Body Text**: 13–14px, regular
- **Tabular Numbers**: Enabled for financial values

### Layout Structure

1. **Slim Left Sidebar** - Icon-based navigation with muted labels
2. **Top Bar** - Environment status, market session, user role
3. **Main Canvas** - Divided into:
   - Market visualization (primary focus)
   - AI insights (secondary)
   - Risk & controls (tertiary)

## Key Features

### KPI Presentation

- Displayed as quiet cards with no hard borders
- Numbers feel "floating" and breathable
- One primary metric visually emphasized
- Metrics include:
  - Total Exposure
  - Net P/L
  - Risk Utilization
  - Available Liquidity

### Market Chart

- Clean, minimal chart with muted candlesticks
- Subtle grid lines
- Floating controls inspired by macOS toolbars
- Risk bands and trade markers rendered delicately
- Real-time updates every 3 seconds

### AI Model Assessment

- Presented as an insight card with natural language
- Shows bias, confidence, and key contributing factors
- Avoids directive or hype-driven language
- Updates every 30 seconds

### Risk Controls

- Controls feel intentional and serious
- Kill switch designed like a macOS system control
- Clear separation between viewing and acting
- Confirmation states are calm, not alarming

## Interaction & Motion

- **Smooth transitions**: 150–200ms cubic-bezier easing
- **No bouncing or elastic motion**
- **Understated hover states**
- **Immediate and precise feedback**

## Technical Implementation

### Files

- `index.html` - Semantic HTML structure
- `index.css` - Complete design system and styles
- `chart.js` - Minimal chart renderer
- `app.js` - Application logic and interactions

### Browser Support

- Modern browsers with Canvas API support
- Optimized for high-DPI displays
- Responsive design for various screen sizes

## Running the Dashboard

Simply open `index.html` in a modern web browser. No build process required.

```bash
# Using Python
python -m http.server 8000

# Using Node.js
npx serve .

# Or simply open index.html directly
```

## Design Inspiration

This dashboard takes inspiration from:

- macOS Pro apps (Logic Pro, Final Cut Pro)
- Apple's design language of restraint and precision
- Professional financial terminals reimagined with modern aesthetics

## Overall Impression

The product feels like:

✓ An Apple-designed professional finance tool  
✓ Something a senior banker would trust instantly  
✓ Calm, intelligent, and quietly powerful  

It avoids anything experimental, flashy, or consumer-gaming oriented.

---

**Built with precision and care for regulated financial institutions.**
