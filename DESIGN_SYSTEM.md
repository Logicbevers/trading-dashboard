# Design System Reference

## Apple-Quality Trading Dashboard Design System

This document outlines the complete design system used in the trading dashboard, following Apple Human Interface Guidelines.

---

## Color Tokens

### Background Colors
```css
--bg-primary: #0B0D10        /* Main canvas background */
--bg-secondary: #12151A      /* Sidebar, top bar */
--bg-elevated: #181C22       /* Cards, panels */
```

### Border & Divider
```css
--divider: rgba(255, 255, 255, 0.06)  /* Hairline borders */
```

### Accent Colors
```css
--accent-primary: #2ECC71    /* Success, positive values */
--accent-danger: #E74C3C     /* Danger, emergency actions */
```

### Text Colors
```css
--text-emphasis: #E5E7EB     /* Primary text, headings */
--text-neutral: #A1A1AA      /* Secondary text, labels */
--text-muted: #71717A        /* Tertiary text, timestamps */
```

### Usage Guidelines
- Use `--accent-primary` sparingly - only for positive values and active states
- Never use pure white (#FFFFFF) - always use `--text-emphasis`
- Borders should be barely visible - use `--divider` consistently
- Avoid introducing new colors - work within the palette

---

## Spacing Scale

```css
--spacing-xs: 4px      /* Tight spacing, micro-gaps */
--spacing-sm: 8px      /* Small gaps, compact layouts */
--spacing-md: 12px     /* Default gap between elements */
--spacing-lg: 16px     /* Standard padding */
--spacing-xl: 24px     /* Section padding */
--spacing-2xl: 32px    /* Large section spacing */
--spacing-3xl: 48px    /* Major section breaks */
```

### Usage Guidelines
- Use multiples of 4px for all spacing
- Default card padding: `--spacing-xl` (24px)
- Default gap between cards: `--spacing-lg` (16px)
- Top bar and sidebar padding: `--spacing-xl` (24px)

---

## Border Radius

```css
--radius-sm: 8px       /* Small elements, buttons */
--radius-md: 10px      /* Medium elements */
--radius-lg: 12px      /* Cards, panels */
```

### Usage Guidelines
- Use `--radius-lg` for all cards and major containers
- Use `--radius-sm` for buttons and controls
- Never use border-radius > 12px (except for circles)
- Maintain consistency - don't mix radius values

---

## Typography

### Font Family
```css
--font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
```

### Font Sizes & Weights

#### Large Numbers (KPI Values)
```css
font-size: 32-36px;
font-weight: 500;
letter-spacing: -0.5px;
```

#### Section Headings
```css
font-size: 15-17px;
font-weight: 600;
color: var(--text-emphasis);
```

#### Body Text
```css
font-size: 13-14px;
font-weight: 400;
color: var(--text-neutral);
line-height: 1.6;
```

#### Micro Labels
```css
font-size: 12px;
font-weight: 500;
text-transform: uppercase;
letter-spacing: 0.5px;
color: var(--text-muted);
```

### Font Features
```css
font-feature-settings: 'tnum' on, 'lnum' on;  /* Tabular numbers */
```

### Usage Guidelines
- Enable tabular numbers for all financial data
- Use medium weight (500) for large numbers, not bold
- Avoid all-caps except for micro labels (12px)
- Maintain consistent line-height of 1.5-1.6

---

## Transitions & Animations

### Standard Transitions
```css
--transition-fast: 150ms cubic-bezier(0.4, 0, 0.2, 1);
--transition-base: 200ms cubic-bezier(0.4, 0, 0.2, 1);
```

### Usage Guidelines
- Use `--transition-fast` for hover states
- Use `--transition-base` for state changes
- Never use durations > 200ms
- No bouncing or elastic easing
- No spring animations

### Approved Animations
✓ Opacity fade (0.5 → 1.0)  
✓ Subtle scale (0.98 → 1.0)  
✓ Translate Y (-2px for elevation)  
✓ Background color transitions  

❌ Rotate  
❌ Skew  
❌ Complex transforms  
❌ Bounce effects  

---

## Component Patterns

### Card Pattern
```css
background-color: var(--bg-elevated);
border-radius: var(--radius-lg);
padding: var(--spacing-xl);
border: 1px solid var(--divider);
transition: all var(--transition-base);
```

### Hover State
```css
.card:hover {
    border-color: rgba(255, 255, 255, 0.1);
    background-color: rgba(24, 28, 34, 0.8);
    transform: translateY(-2px);
}
```

### Button Pattern
```css
padding: var(--spacing-sm) var(--spacing-md);
background: transparent;
border: none;
border-radius: var(--radius-sm);
color: var(--text-neutral);
font-size: 13px;
font-weight: 500;
cursor: pointer;
transition: all var(--transition-fast);
```

### Toggle Pattern
```css
width: 44px;
height: 24px;
border-radius: 12px;
background-color: rgba(255, 255, 255, 0.1);
transition: all var(--transition-base);
```

---

## Layout Principles

### Grid System
- Use CSS Grid for dashboard layout
- 12-column grid for flexibility
- Gap between columns: `--spacing-xl` (24px)

### Responsive Breakpoints
```css
Desktop: > 1400px
Laptop: 1024px - 1400px
Tablet: 768px - 1024px
Mobile: < 768px
```

### Container Widths
```css
Max width: 1920px
Padding: var(--spacing-2xl) (32px)
```

---

## Interaction Guidelines

### Hover States
- Subtle color shift (neutral → emphasis)
- Slight elevation (translateY(-2px))
- Background opacity increase
- No dramatic changes

### Active States
- Scale down slightly (0.98)
- Immediate visual feedback
- Return to normal after 150ms

### Focus States
- Use browser default or subtle outline
- Never remove focus indicators
- Ensure keyboard navigation works

### Loading States
- Subtle opacity fade (0.5)
- No spinners unless necessary
- Skeleton screens for large content

---

## Accessibility

### Contrast Ratios
All text meets WCAG AA standards:
- Large text (18px+): 3:1 minimum
- Normal text: 4.5:1 minimum
- Interactive elements: 3:1 minimum

### Keyboard Navigation
- All interactive elements are focusable
- Logical tab order
- Visible focus indicators
- Escape key closes modals

### Screen Readers
- Semantic HTML elements
- ARIA labels where needed
- Descriptive button text
- Status announcements

---

## Do's and Don'ts

### ✓ Do
- Use generous negative space
- Keep interactions subtle
- Maintain visual hierarchy
- Use tabular numbers
- Test on high-DPI displays
- Ensure WCAG AA compliance

### ✗ Don't
- Use neon colors or glows
- Add aggressive animations
- Create dense layouts
- Use all-caps for body text
- Mix different border radius values
- Introduce new colors

---

## Code Examples

### Creating a New Card
```html
<div class="custom-card">
    <div class="card-header">
        <h3>Section Title</h3>
        <span class="timestamp">Updated 2 min ago</span>
    </div>
    <div class="card-content">
        <!-- Content here -->
    </div>
</div>
```

```css
.custom-card {
    background-color: var(--bg-elevated);
    border-radius: var(--radius-lg);
    padding: var(--spacing-xl);
    border: 1px solid var(--divider);
    transition: all var(--transition-base);
}

.card-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: var(--spacing-lg);
}

.card-header h3 {
    font-size: 15px;
    font-weight: 600;
    color: var(--text-emphasis);
}

.timestamp {
    font-size: 12px;
    color: var(--text-muted);
}
```

### Creating a Button
```html
<button class="action-button">
    <svg><!-- icon --></svg>
    <span>Action Label</span>
</button>
```

```css
.action-button {
    display: flex;
    align-items: center;
    gap: var(--spacing-sm);
    padding: var(--spacing-md) var(--spacing-lg);
    background-color: rgba(255, 255, 255, 0.04);
    border: 1px solid var(--divider);
    border-radius: var(--radius-sm);
    color: var(--text-emphasis);
    font-size: 13px;
    font-weight: 500;
    cursor: pointer;
    transition: all var(--transition-fast);
}

.action-button:hover {
    background-color: rgba(255, 255, 255, 0.08);
    border-color: rgba(255, 255, 255, 0.1);
}

.action-button:active {
    transform: scale(0.98);
}
```

---

## Maintenance

### Adding New Features
1. Review this design system first
2. Use existing tokens and patterns
3. Maintain visual consistency
4. Test on multiple screen sizes
5. Verify accessibility compliance

### Updating the System
- Document all changes
- Update this reference
- Maintain backward compatibility
- Test across all components

---

**This design system ensures the dashboard maintains Apple-quality standards across all features and updates.**
