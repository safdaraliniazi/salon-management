# Design Tokens Documentation

## Overview

This document provides comprehensive guidance on using the design tokens defined in the **Theme 4 (Salon/Beauty Theme)** token set. These tokens ensure consistency across your entire application and make it easy to maintain and scale your design system.

---

## Table of Contents

1. [What Are Design Tokens?](#what-are-design-tokens)
2. [How to Use Tokens](#how-to-use-tokens)
3. [Token Categories](#token-categories)
4. [Code Examples](#code-examples)
5. [Best Practices](#best-practices)
6. [Maintenance Guidelines](#maintenance-guidelines)

---

## What Are Design Tokens?

Design tokens are the visual design atoms of the design system — specifically, they are named entities that store visual design attributes. We use them in place of hard-coded values to maintain consistency and enable theming.

**Benefits:**
- **Consistency**: Single source of truth for design values
- **Maintainability**: Update once, apply everywhere
- **Scalability**: Easy to add themes or variants
- **Communication**: Shared language between design and development

---

## How to Use Tokens

### In CSS

```css
/* Using CSS Custom Properties */
.button-primary {
  background-color: var(--primary-rose);
  color: var(--primary-white);
  padding: var(--spacing-4) var(--spacing-6);
  border-radius: var(--radius-md);
  font-family: var(--font-body);
  font-size: var(--fs-base);
  font-weight: var(--fw-semibold);
}
```

### In JavaScript/React

```jsx
import tokens from './tokens/set4.json'

// Direct usage
<div style={{ 
  backgroundColor: tokens.colors.primary[0].value,
  padding: tokens.spacing['6'],
  borderRadius: tokens.radius.lg
}}>
  Content
</div>

// With Tailwind (after configuring)
<button className="bg-primary-rose text-white px-6 py-4 rounded-lg">
  Book Now
</button>
```

---

## Token Categories

### 1. Colors

#### Primary Colors
The main brand colors that define your visual identity.

| Token | Value | Usage |
|-------|-------|-------|
| `--primary-rose` | #ba7894 | Main brand color, CTAs, accents |
| `--primary-rose-light` | #d4a3bb | Hover states, light backgrounds |
| `--primary-rose-dark` | #a05d7a | Active states, dark accents |
| `--primary-black` | #1a1a1a | Text, headers |
| `--primary-white` | #FFFFFF | Backgrounds, light text |

**When to use:**
- CTAs and primary buttons
- Brand elements
- Key highlights and hero sections

#### Accent Colors
Supporting colors that complement the primary palette.

| Token | Value | Usage |
|-------|-------|-------|
| `--accent-gold` | #d4af37 | Premium highlights |
| `--accent-peach` | #ffd5cd | Soft accents |
| `--accent-lavender` | #c5b4e3 | Decorative elements |

**When to use:**
- Secondary buttons
- Badges and tags
- Decorative elements

#### Neutral Colors
Grayscale colors for text, borders, and backgrounds.

| Token | Value | Usage |
|-------|-------|-------|
| `--neutral-50` to `--neutral-900` | #fafafa to #171717 | Text hierarchy, borders, backgrounds |

**Scale:**
- 50-200: Light backgrounds, subtle borders
- 300-500: Medium text, borders
- 600-900: Dark text, headers

#### Border Colors

| Token | Value | Usage |
|-------|-------|-------|
| `--border-light` | #e5e5e5 | Light theme borders |
| `--border-medium` | #d4d4d4 | Default borders |
| `--border-dark` | #a3a3a3 | Emphasized borders |
| `--border-accent` | #ba7894 | Highlighted borders |

#### Semantic Colors
Context-specific colors for user feedback.

| Token | Value | Usage |
|-------|-------|-------|
| `--semantic-success` | #22c55e | Success messages |
| `--semantic-warning` | #f59e0b | Warnings |
| `--semantic-error` | #ef4444 | Errors |
| `--semantic-info` | #3b82f6 | Information |

---

### 2. Typography

#### Font Families

| Token | Value | Usage |
|-------|-------|-------|
| `--font-display` | 'Playfair Display', serif | Headings, hero text |
| `--font-body` | 'Manrope', sans-serif | Body text, UI elements |
| `--font-accent` | 'Playfair Display', serif | Special text, quotes |

**Font Pairing:**
- **Playfair Display**: Elegant serif for headlines
- **Manrope**: Modern sans-serif for readability

#### Font Sizes

12 carefully scaled font sizes from 14px to 70px.

| Token | Size | Usage |
|-------|------|-------|
| `--fs-hero` | 70px | Hero sections |
| `--fs-h1` | 56px | Main page titles |
| `--fs-h2` | 48px | Section headings |
| `--fs-h3` | 40px | Sub-sections |
| `--fs-h4` | 32px | Card titles |
| `--fs-h5` | 24px | Small headings |
| `--fs-h6` | 20px | Labels |
| `--fs-xl` | 18px | Large body text |
| `--fs-lg` | 17px | Emphasized text |
| `--fs-base` | 16px | Default body |
| `--fs-sm` | 15px | Small text |
| `--fs-xs` | 14px | Fine print |

#### Font Weights

| Token | Value | Usage |
|-------|-------|-------|
| Regular | 400 | Body text |
| Medium | 500 | Emphasized text |
| Semibold | 600 | Subheadings |
| Bold | 700 | Headlines |

#### Line Heights & Letter Spacing

Included with each font size for optimal readability:
- **Hero/H1/H2**: Tighter line height (1.1-1.2), negative letter spacing
- **Body text**: Standard line height (1.5-1.6), neutral spacing
- **Small text**: Slightly tighter line height (1.5)

---

### 3. Spacing

24-step spacing scale from 4px to 120px.

| Token | Value | Common Usage |
|-------|-------|--------------|
| `--spacing-1` | 4px | Icon padding, minimal gaps |
| `--spacing-2` | 8px | Small gaps |
| `--spacing-3` | 12px | Compact padding |
| `--spacing-4` | 16px | Default padding |
| `--spacing-6` | 24px | Section padding |
| `--spacing-8` | 32px | Large gaps |
| `--spacing-12` | 48px | Section margins |
| `--spacing-16` | 64px | Large sections |
| `--spacing-30` | 120px | Hero spacing |

**Scale Pattern:**
- 1-4: Micro spacing (4-16px)
- 5-10: Small to medium (20-40px)
- 12-20: Medium to large (48-80px)
- 22-30: Extra large (88-120px)

---

### 4. Border Radius

11 radius values for different UI elements.

| Token | Value | Usage |
|-------|-------|-------|
| `--radius-none` | 0px | Sharp corners |
| `--radius-xs` | 2px | Subtle rounding |
| `--radius-sm` | 4px | Small elements |
| `--radius-base` | 6px | Forms, inputs |
| `--radius-md` | 8px | Buttons, cards |
| `--radius-lg` | 12px | Large cards |
| `--radius-xl` | 16px | Hero elements |
| `--radius-2xl` | 20px | Extra rounded |
| `--radius-3xl` | 24px | Very rounded |
| `--radius-full` | 9999px | Pills, circles |
| `--radius-round` | 50% | Perfect circles |

---

### 5. Shadows

7 shadow variations for depth and elevation.

| Token | Usage |
|-------|-------|
| `card` | Default card shadow |
| `card-hover` | Card hover state |
| `elevated` | Elevated elements |
| `elevated-hover` | Elevated hover |
| `inner` | Inset effects |
| `focus` | Focus rings |
| `xl` | Maximum elevation |

---

### 6. Gradients

3 pre-defined gradients for consistent effects.

| Name | Usage |
|------|-------|
| Rose Gradient | Hero sections, CTAs |
| Soft Rose | Section backgrounds |
| Gold Shine | Premium elements |

---

### 7. Component Tokens

Pre-configured token sets for common components.

#### Buttons

**Primary Button:**
```css
background: #ba7894
background-hover: #a05d7a
text: #FFFFFF
border-radius: 8px
padding: 12px 24px
font-size: 16px
```

**Secondary Button:**
```css
background: #fef5f8
background-hover: #ffd5cd
text: #ba7894
border-radius: 8px
padding: 12px 24px
font-size: 16px
```

#### Cards

**Service Card:**
```css
background: #FFFFFF
border: #e5e5e5
border-radius: 12px
padding: 24px
shadow: 0 1px 3px rgba(0,0,0,0.08)
```

**Testimonial Card:**
```css
background: #fef5f8
border: #d4a3bb
border-radius: 16px
padding: 32px
shadow: 0 4px 6px rgba(0,0,0,0.1)
```

#### Navigation

```css
height: 80px
link-color: #1a1a1a
link-hover-color: #ba7894
background: #FFFFFF
border-bottom: #e5e5e5
```

#### Form Inputs

```css
background: #FFFFFF
border: #d4d4d4
border-focus: #ba7894
border-radius: 6px
padding: 12px 16px
font-size: 16px
```

---

## Code Examples

### Example 1: Hero Section

```jsx
<section style={{
  background: 'linear-gradient(135deg, #ba7894 0%, #d4a3bb 100%)',
  padding: `${tokens.spacing['20']} ${tokens.spacing['6']}`,
  borderRadius: tokens.radius.xl
}}>
  <h1 style={{
    fontFamily: tokens.typography.fontFamilies.display,
    fontSize: tokens.typography.scales[0].size + 'px',
    fontWeight: tokens.typography.scales[0].weight,
    color: tokens.colors.primary[4].value,
    lineHeight: tokens.typography.scales[0].lineHeight,
    letterSpacing: tokens.typography.scales[0].letterSpacing
  }}>
    Welcome to Luxury Salon
  </h1>
</section>
```

### Example 2: Service Card

```jsx
<div style={{
  backgroundColor: tokens.componentTokens.card.service.bg,
  border: `1px solid ${tokens.componentTokens.card.service.border}`,
  borderRadius: tokens.componentTokens.card.service.borderRadius,
  padding: tokens.componentTokens.card.service.padding,
  boxShadow: tokens.componentTokens.card.service.shadow
}}>
  <h3 style={{
    fontFamily: tokens.typography.fontFamilies.body,
    fontSize: tokens.typography.scales[5].size + 'px',
    color: tokens.colors.primary[3].value
  }}>
    Haircut & Styling
  </h3>
  <p style={{
    fontSize: tokens.typography.scales[9].size + 'px',
    color: tokens.colors.neutral[5].value,
    lineHeight: 1.6
  }}>
    Professional haircut and styling service
  </p>
</div>
```

### Example 3: Button Component

```jsx
const Button = ({ children, variant = 'primary' }) => {
  const buttonTokens = tokens.componentTokens.button[variant]
  
  return (
    <button style={{
      backgroundColor: buttonTokens.bg,
      color: buttonTokens.text,
      padding: buttonTokens.padding,
      borderRadius: buttonTokens.borderRadius,
      fontSize: buttonTokens.fontSize,
      border: 'none',
      cursor: 'pointer',
      transition: 'all 0.3s ease'
    }}
    onMouseOver={(e) => e.target.style.backgroundColor = buttonTokens.bgHover}
    onMouseOut={(e) => e.target.style.backgroundColor = buttonTokens.bg}
    >
      {children}
    </button>
  )
}
```

---

## Best Practices

### 1. Always Use Tokens
❌ **Don't:**
```css
.card {
  background: #ba7894;
  padding: 24px;
  border-radius: 12px;
}
```

✅ **Do:**
```css
.card {
  background: var(--primary-rose);
  padding: var(--spacing-6);
  border-radius: var(--radius-lg);
}
```

### 2. Use Semantic Tokens for Context

```jsx
// Success state
<div style={{ color: tokens.colors.semantic[0].value }}>
  Booking confirmed!
</div>

// Error state
<div style={{ color: tokens.colors.semantic[2].value }}>
  Invalid email address
</div>
```

### 3. Maintain Typography Hierarchy

- **Hero/H1**: Page titles only
- **H2-H3**: Major sections
- **H4-H6**: Subsections and cards
- **Body**: Content text
- **Small/XSmall**: Captions, metadata

### 4. Consistent Spacing

Use the spacing scale consistently:
- **4px (spacing-1)**: Icon gaps
- **8px (spacing-2)**: Element gaps
- **16px (spacing-4)**: Standard padding
- **24px (spacing-6)**: Card padding
- **48px+ (spacing-12+)**: Section spacing

### 5. Shadow Hierarchy

- **card**: Default elevation
- **elevated**: Modal, dropdown
- **xl**: Full-page overlay

---

## Maintenance Guidelines

### Adding New Tokens

1. **Add to JSON file** (`src/tokens/set4.json`)
2. **Document the token** in this file
3. **Update examples** if needed
4. **Test across components**

### Modifying Existing Tokens

1. **Consider impact**: Will this break existing UI?
2. **Test thoroughly**: Check all usages
3. **Update documentation**: Keep this file in sync
4. **Communicate changes**: Notify team

### Version Control

- Treat token changes as breaking changes
- Use semantic versioning
- Document all changes in changelog
- Create migration guides for major updates

### Token Naming Conventions

Follow this pattern:
```
--{category}-{variant}-{modifier}

Examples:
--primary-rose
--primary-rose-light
--neutral-500
--semantic-success
--radius-lg
--spacing-6
```

---

## Integration with Frameworks

### Tailwind CSS

Add to `tailwind.config.js`:

```js
module.exports = {
  theme: {
    extend: {
      colors: {
        'primary-rose': '#ba7894',
        'primary-rose-light': '#d4a3bb',
        // ... add all colors
      },
      fontFamily: {
        'display': ['Playfair Display', 'serif'],
        'body': ['Manrope', 'sans-serif'],
      },
      fontSize: {
        'hero': '70px',
        // ... add all sizes
      },
      spacing: {
        // Map to Tailwind spacing
      }
    }
  }
}
```

### CSS-in-JS (Styled Components, Emotion)

```js
import tokens from './tokens/set4.json'

export const theme = {
  colors: {
    primaryRose: tokens.colors.primary[0].value,
    // ... map tokens
  },
  spacing: tokens.spacing,
  radius: tokens.radius,
  // ... etc
}
```

---

## Questions & Support

For questions about design tokens or to request new tokens, please:
1. Check this documentation first
2. Review existing tokens in the gallery (http://localhost:5173/)
3. Open an issue or contact the design system team

---

**Last Updated:** October 18, 2025  
**Version:** 1.0.0  
**Theme:** 4 (Salon/Beauty)
