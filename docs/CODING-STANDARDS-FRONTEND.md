# Coding Standards & Best Practices

This document provides detailed coding standards for React, Next.js, and
Tailwind component work. All new components MUST follow these guidelines.
Existing components should be refactored to comply.

> This is the front-end coding standard in the project base. A front-end
> project's CLAUDE.md imports this file. A backend-only project imports
> docs/CODING-STANDARDS.md instead. The constitution in docs/CONSTITUTION.md
> applies on top of this file in every case.
>
> Many rules below are enforced automatically. The ESLint config in
> config/eslint.config.mjs checks the mechanically verifiable ones and the
> constitution's dash rule. See config/LINT-SETUP.md. Rules that need human
> judgement stay in the checklist at the end of this file and in code review.

**Last Updated:** January 2026
**Based on:** Senior Developer UI / Design System Review (CVA discipline, single Typography component, semantic surface tokens, CSS-first interactions, gap-based spacing, reduced motion support, CSS-driven layout, semantic HTML enforcement, no index-based styling)

---

## AI Coding Rules (Priority Order)

**These rules are mandatory for all AI-generated code.** Follow this priority order when creating or modifying components:

### 1. No Index-Based Styling or Layout

**Rule for AI:** Never rely on array indices to style or position elements.

When encountering code that uses array indices to control layout or styling:
- Remove index checks (`i === 0`, `index % 2`, `index === items.length - 1`, etc.)
- Move layout responsibility to CSS via grid templates, container-level variants, or responsive utility classes
- Preserve visual intent while making layout independent of data order

```tsx
// ❌ WRONG: Index-based styling
{items.map((item, index) => (
  <div className={cn(
    "p-4",
    index === 0 && "col-span-2",        // NO!
    index % 2 === 0 ? "bg-muted" : ""   // NO!
  )}>
    {item.title}
  </div>
))}

// ✅ CORRECT: CSS-driven layout
<div className="grid grid-cols-3 gap-4 [&>:first-child]:col-span-2">
  {items.map((item) => (
    <div key={item.id} className="p-4 even:bg-muted">
      {item.title}
    </div>
  ))}
</div>

// ✅ CORRECT: Use CSS pseudo-selectors or grid templates
<ul className="divide-y [&>li:first-child]:pt-0 [&>li:last-child]:pb-0">
  {items.map((item) => (
    <li key={item.id} className="py-4">{item.title}</li>
  ))}
</ul>
```

### 2. CSS-Driven Layout Only

**Rule for AI:** If CSS can solve it, do not introduce JSX conditions.

If JSX branches exist only to change classes or layout:
- Collapse to a single markup structure
- Move differences into CSS classes or container variants
- Reduce JSX branching unless markup must fundamentally change

```tsx
// ❌ WRONG: JSX branches just for styling
function Card({ featured }: CardProps) {
  if (featured) {
    return <div className="p-8 bg-primary text-white">{/* content */}</div>;
  }
  return <div className="p-4 bg-muted">{/* same content */}</div>;
}

// ✅ CORRECT: Single markup, CSS handles variants
const cardVariants = cva("rounded-lg", {
  variants: {
    featured: {
      true: "p-8 bg-primary text-white",
      false: "p-4 bg-muted",
    },
  },
  defaultVariants: { featured: false },
});

function Card({ featured }: CardProps) {
  return <div className={cardVariants({ featured })}>{/* content */}</div>;
}
```

### 3. Semantic HTML Preferred

**Rule for AI:** Default to semantic HTML, fall back to `div` only when necessary.

Use semantic elements wherever possible:
- Use `section`, `nav`, `footer`, `main`, `header`, `article`, `aside`
- Use `ul` / `ol` / `li` for lists
- Use `blockquote` / `cite` / `footer` for quotes
- Avoid unnecessary `div` wrappers when a semantic element exists

```tsx
// ❌ WRONG: Generic div soup
<div className="testimonial">
  <div className="quote">"Great service!"</div>
  <div className="author">
    <div className="name">John Doe</div>
    <div className="role">CEO</div>
  </div>
</div>

// ✅ CORRECT: Semantic HTML
<blockquote className="testimonial">
  <p>"Great service!"</p>
  <footer>
    <cite>John Doe</cite>, CEO
  </footer>
</blockquote>

// ❌ WRONG: div for navigation
<div className="nav">
  <div className="nav-item">Home</div>
  <div className="nav-item">About</div>
</div>

// ✅ CORRECT: Semantic nav with list
<nav aria-label="Main">
  <ul className="flex gap-4">
    <li><a href="/">Home</a></li>
    <li><a href="/about">About</a></li>
  </ul>
</nav>
```

### 4. Canonical Tailwind Utilities

**Rule for AI:** Prefer standard Tailwind utilities first.

Normalize Tailwind usage:
- Replace verbose utilities with canonical ones
- Remove arbitrary values when standard utilities exist
- If arbitrary values are repeated, recommend moving them to theme tokens

| Verbose/Arbitrary | Canonical |
|-------------------|-----------|
| `flex-shrink-0` | `shrink-0` |
| `flex-grow` | `grow` |
| `h-[1px]` | `h-px` |
| `w-[1px]` | `w-px` |
| `h-[100%]` | `h-full` |
| `w-[100%]` | `w-full` |
| `h-[50%]` | `h-1/2` |
| `top-[50%]` | `top-1/2` |
| `opacity-[0.5]` | `opacity-50` |
| `z-[10]` | `z-10` |
| `rounded-[8px]` | `rounded-lg` |

### 5. No Dead Code

**Rule for AI:** No dead code, no placeholder APIs.

Aggressively clean unused code:
- Remove unused imports (`cn`, components, hooks)
- Remove unused props and prop types
- Remove CVA variants that map to empty strings
- Remove exported types that are not consumed
- Delete commented-out code

```tsx
// ❌ WRONG: Dead code and unused imports
import { cn } from "../lib/utils";  // Not used!
import { useState } from "react";   // Not used!

type CardProps = {
  title: string;
  subtitle?: string;    // Never used in component!
  deprecated?: boolean; // "For future use" - NO!
};

const cardVariants = cva("p-4", {
  variants: {
    size: {
      sm: "",   // Empty string = does nothing!
      md: "",   // Remove these!
      lg: "p-8",
    },
  },
});

// ✅ CORRECT: Only what's needed
type CardProps = {
  title: string;
};

const cardVariants = cva("p-4", {
  variants: {
    size: {
      default: "p-4",
      lg: "p-8",
    },
  },
  defaultVariants: { size: "default" },
});
```

### 6. Concise Component Definitions

**Rule for AI:** Render-only components should be concise and declarative.

Refactor components to:
- Use `export const Component = (...) => (...)` for simple render-only components
- Use shorthand return (no `return` keyword) when possible
- Use function declarations when complex logic is needed

```tsx
// ✅ CORRECT: Shorthand for simple components
export const Badge = ({ children, variant, className }: BadgeProps) => (
  <span className={cn(badgeVariants({ variant }), className)}>{children}</span>
);

export const Separator = ({ orientation = "horizontal" }: SeparatorProps) => (
  <div className={separatorVariants({ orientation })} role="separator" />
);

// ✅ CORRECT: Function declaration when logic exists
export function Card({ title, description, image }: CardProps) {
  const hasImage = Boolean(image?.src);

  return (
    <article className={cardVariants()}>
      {hasImage && <img src={image.src} alt={image.alt} />}
      <h3>{title}</h3>
      <p>{description}</p>
    </article>
  );
}
```

### 7. Server Components by Default

**Rule for AI:** Client components only when interaction exists.

- Remove `"use client"` from components that do not require it
- Split components so layout and content are server-side, interactivity is isolated in small client components

```tsx
// ❌ WRONG: "use client" on static component
"use client";

export function Hero({ headline, description }: HeroProps) {
  return (
    <section>
      <h1>{headline}</h1>
      <p>{description}</p>
    </section>
  );
}

// ✅ CORRECT: Server component (no directive needed)
export function Hero({ headline, description }: HeroProps) {
  return (
    <section>
      <h1>{headline}</h1>
      <p>{description}</p>
    </section>
  );
}

// ✅ CORRECT: Isolate interactivity to small client component
// HeroContent.tsx (Server Component)
export function HeroContent({ headline, description }: HeroProps) {
  return (
    <div>
      <h1>{headline}</h1>
      <p>{description}</p>
    </div>
  );
}

// HeroForm.tsx (Client Component - only this needs "use client")
"use client";
export function HeroForm() {
  const [email, setEmail] = useState("");
  return <input value={email} onChange={(e) => setEmail(e.target.value)} />;
}
```

### 8. Gap Instead of Margin Stacking

**Rule for AI:** Internal spacing via `gap`, not margins.

- Replace margin stacking with `gap` in flex/grid layouts
- Keep margins only for outer section spacing
- Ensure consistent spacing patterns across components

```tsx
// ❌ WRONG: Margin stacking for internal layout
<div className="flex flex-col">
  <h2 className="mb-4">Title</h2>
  <p className="mb-6">Description</p>
  <button className="mt-2">Action</button>
</div>

// ✅ CORRECT: Gap-based spacing
<div className="flex flex-col gap-4">
  <h2>Title</h2>
  <p>Description</p>
  <button>Action</button>
</div>

// ❌ WRONG: Space-y with overrides
<div className="space-y-4">
  <h2>Title</h2>
  <p className="!mt-6">Description</p>  <!-- Override = smell -->
</div>

// ✅ CORRECT: Grid with explicit gaps
<div className="grid gap-4">
  <h2>Title</h2>
  <p>Description</p>
</div>
```

### 9. Clean JSX

**Rule for AI:** JSX should be readable without comments.

- Remove JSX comments that restate structure
- Remove unnecessary wrapper elements
- Simplify overly nested JSX
- Simplify conditional logic

```tsx
// ❌ WRONG: Noisy JSX
export function Card({ title, description }: CardProps) {
  return (
    <div className="card">
      {/* Card header */}
      <div className="card-header">
        {/* Title section */}
        <div className="title-wrapper">
          <h3>{title}</h3>
        </div>
      </div>
      {/* Card body */}
      <div className="card-body">
        <p>{description}</p>
      </div>
    </div>
  );
}

// ✅ CORRECT: Clean, self-documenting JSX
export const Card = ({ title, description }: CardProps) => (
  <article className="card">
    <h3>{title}</h3>
    <p>{description}</p>
  </article>
);
```

### 10. Honest APIs

**Rule for AI:** Only ship real behavior.

- Remove props and variants that do nothing
- Avoid introducing "future" options
- Ensure every prop has a visible effect

```tsx
// ❌ WRONG: Props that don't do anything
type ButtonProps = {
  variant?: "primary" | "secondary" | "tertiary"; // tertiary not implemented!
  size?: "sm" | "md" | "lg";
  loading?: boolean; // Shows no loading state!
  analytics?: boolean; // Does nothing!
};

// ✅ CORRECT: Only real, implemented behavior
type ButtonProps = {
  variant?: "primary" | "secondary";
  size?: "sm" | "md" | "lg";
};
```

### 11. Explicit React Type Imports

**Rule for AI:** Import React types explicitly, not via namespace.

```tsx
// ❌ WRONG: Using React namespace for types
import * as React from "react";
type Props = { children: React.ReactNode };
const iconMap: Record<string, React.ReactNode> = {};

// ✅ CORRECT: Explicit type imports
import { type ReactNode } from "react";
type Props = { children: ReactNode };
const iconMap: Record<string, ReactNode> = {};

// ✅ CORRECT: Named hook imports
import { useState, useEffect, type ReactNode } from "react";
```

### 12. Simplified Slot Rendering with Nullish Coalescing

**Rule for AI:** Use `??` for slot fallbacks instead of verbose undefined checks.

```tsx
// ❌ WRONG: Verbose undefined check
{slots?.title !== undefined ? slots.title : <DefaultTitle />}

// ✅ CORRECT: Nullish coalescing (handles undefined and null)
{slots?.title ?? <DefaultTitle />}

// ✅ CORRECT: For logo/icon fallbacks
{logo ?? <DefaultLogo />}
```

### 13. Tailwind Size Utility Shorthand

**Rule for AI:** Use `size-*` instead of paired `h-*` and `w-*` utilities.

```tsx
// ❌ WRONG: Separate height and width
<Menu className="h-6 w-6" />
<Icon className="h-5 w-5" />
<Avatar className="h-10 w-10" />

// ✅ CORRECT: Combined size utility
<Menu className="size-6" />
<Icon className="size-5" />
<Avatar className="size-10" />
```

### 14. Functional State Updates

**Rule for AI:** Use functional updates when new state depends on previous state.

```tsx
// ❌ WRONG: Captures stale state in closure
setMobileOpen(!mobileOpen);
setCount(count + 1);

// ✅ CORRECT: Functional update with previous state
setMobileOpen((open) => !open);
setCount((prev) => prev + 1);
```

### 15. External Link Attributes

**Rule for AI:** Add security attributes to external links, use framework Link for internal navigation.

```tsx
// ❌ WRONG: External link without security attributes
<a href="https://external-site.com">External</a>

// ✅ CORRECT: External link with target and rel
<a href="https://external-site.com" target="_blank" rel="noopener noreferrer">
  External
</a>

// ❌ WRONG: Using <a> for internal navigation
<a href="/about">About</a>

// ✅ CORRECT: Using Next.js Link for internal navigation
import Link from "next/link";
<Link href="/about">About</Link>
```

---

## Table of Contents

**AI Coding Rules (Priority)**
- [AI Coding Rules (Priority Order)](#ai-coding-rules-priority-order)

**Detailed Standards**
1. [File Naming Conventions](#1-file-naming-conventions)
2. [TypeScript: Type vs Interface](#2-typescript-type-vs-interface)
3. [Type Organization](#3-type-organization)
4. [CVA (class-variance-authority) Usage](#4-cva-class-variance-authority-usage)
5. [Theme-Based Colors & Design Tokens](#5-theme-based-colors--design-tokens)
6. [Standardized Spacing & Layout](#6-standardized-spacing--layout)
7. [Layout Primitives](#7-layout-primitives)
8. [Typography System](#8-typography-system)
9. [Link & Button Consistency](#9-link--button-consistency)
10. [Export Patterns](#10-export-patterns)
11. [Props API Design (Slots vs Explicit Props)](#11-props-api-design-slots-vs-explicit-props)
12. [Component Decomposition](#12-component-decomposition)
13. [Component Style Patterns](#13-component-style-patterns)
14. [Server Components vs Client Components](#14-server-components-vs-client-components)
15. [CSS-Driven Surface Styling & Semantic Tokens](#15-css-driven-surface-styling--semantic-tokens)
16. [DOM Cleanliness](#16-dom-cleanliness)
17. [React Keys & Stability](#17-react-keys--stability)
18. [Page Structure & Next.js Layout](#18-page-structure--nextjs-layout)
19. [Tailwind Best Practices](#19-tailwind-best-practices)
20. [Navbar & Interactions](#20-navbar--interactions)
21. [Global Styles & Theme Configuration](#21-global-styles--theme-configuration)
22. [Accessibility & UX](#22-accessibility--ux)
23. [Code Examples: Before & After](#23-code-examples-before--after)

---

## 1. File Naming Conventions

### Rule: Use PascalCase for all component files

Component file names MUST match the exported component name using PascalCase.

| Correct | Incorrect |
|---------|-----------|
| `Hero.tsx` | `hero.tsx` |
| `ServiceCard.tsx` | `service-card.tsx` |
| `CaseStudies.tsx` | `case-studies.tsx` |
| `NavigationMenu.tsx` | `navigation-menu.tsx` |
| `TestimonialCard.tsx` | `testimonialCard.tsx` |

### Why?

- Consistency between file name and exported component
- Aligns with React and TypeScript community conventions
- Easier to find components in file explorers
- Import statements read naturally: `import { Hero } from "./Hero"`

### Folder Structure

```
packages/ui/src/
├── atoms/
│   ├── Button.tsx
│   ├── Badge.tsx
│   ├── Input.tsx
│   ├── Typography.tsx      # Single Typography component (variant="heading-01", "body-01", etc.)
│   ├── Link.tsx            # NavLink, TextLink components
│   └── index.ts
├── molecules/
│   ├── ServiceCard.tsx
│   ├── TestimonialCard.tsx
│   └── index.ts
├── organisms/
│   ├── Navbar.tsx
│   ├── Footer.tsx
│   └── index.ts
├── blocks/
│   ├── Hero.tsx
│   ├── ServicesGrid.tsx
│   └── index.ts
├── layout/
│   ├── Section.tsx         # Section wrapper with padding/surface
│   ├── Container.tsx       # Max-width container
│   └── index.ts
├── lib/
│   └── utils.ts
└── models/
    ├── navigation.ts       # NavItem, FooterColumn, etc.
    ├── content.ts          # CTA, Testimonial, CaseStudy, etc.
    └── index.ts
```

---

## 2. TypeScript: Type vs Interface

### Rule: Prefer `type` over `interface` for component props and data models

```tsx
// ✅ CORRECT: Use type
import { type ReactNode } from "react";

type ButtonProps = {
  variant?: "default" | "secondary" | "outline";
  size?: "sm" | "md" | "lg";
  children: ReactNode;
  disabled?: boolean;
};

type Testimonial = {
  quote: string;
  author: {
    name: string;
    role: string;
    company: string;
    avatar?: string;
  };
};

// ✅ CORRECT: Type with VariantProps
type ButtonProps = VariantProps<typeof buttonVariants> & {
  children: ReactNode;
  asChild?: boolean;
};

// ❌ INCORRECT: Don't use interface for props
interface ButtonProps {
  variant?: string;
  size?: string;
}
```

### When to use `interface`

Only use `interface` when you specifically need:

1. **Declaration merging** (extending third-party types)
2. **Class implementation** (`class Foo implements IFoo`)
3. **Library public APIs** that may need extension

```tsx
// ✅ CORRECT: Interface for extension/merging
interface WindowWithAnalytics extends Window {
  analytics: AnalyticsClient;
}

// ✅ CORRECT: Interface for class contracts
interface Logger {
  log(message: string): void;
  error(message: string): void;
}
```

### Why `type` is preferred for components

1. **Better union/intersection support:**
   ```tsx
   type Props = BaseProps & { extra: string };
   type Status = "loading" | "success" | "error";
   ```

2. **Works naturally with CVA's `VariantProps`:**
   ```tsx
   import { type ReactNode } from "react";

   type ButtonProps = VariantProps<typeof buttonVariants> & {
     children: ReactNode;
   };
   ```

3. **No accidental declaration merging:**
   ```tsx
   // With interface, this merges (often unintentionally)
   interface Props { a: string; }
   interface Props { b: number; } // Merged!

   // With type, this errors (explicit, safer)
   type Props = { a: string };
   type Props = { b: number }; // Error: Duplicate identifier
   ```

---

## 3. Type Organization

### Rule: Separate component props from domain/model types

**Component API types** stay near the component. **Reusable domain types** go in a shared `models/` folder.

### Bad: Types scattered across component files

```tsx
// ❌ WRONG: Domain types defined in component files
// Hero.tsx
export type CTA = { text: string; href: string };  // Re-exported from here
export type PartnerLogo = { name: string; src: string };

// Footer.tsx
export type FooterLink = { label: string; href: string };  // Duplicated
export type FooterColumn = { title: string; links: FooterLink[] };
```

### Good: Centralized domain types

```tsx
// ✅ CORRECT: Shared domain types in models/

// packages/ui/src/models/content.ts
export type CTA = {
  text: string;
  href: string;
  target?: "_blank" | "_self";
};

export type PartnerLogo = {
  id: string;  // Stable key
  name: string;
  src: string;
};

export type Testimonial = {
  id: string;
  quote: string;
  author: {
    name: string;
    role: string;
    company: string;
    avatar?: string;
  };
};

export type CaseStudy = {
  id: string;
  title: string;
  client: string;
  stat: string;
  statLabel: string;
  description: string;
  href?: string;
};

// packages/ui/src/models/navigation.ts
export type NavItem = {
  id: string;
  label: string;
  href: string;
  children?: NavItem[];
};

export type FooterLink = {
  id: string;
  label: string;
  href: string;
};

export type FooterColumn = {
  id: string;
  title: string;
  links: FooterLink[];
};

// packages/ui/src/models/index.ts
export * from "./content";
export * from "./navigation";
```

### Component files reference shared types

```tsx
// Hero.tsx - only component-specific props
import { type ReactNode } from "react";
import type { CTA, PartnerLogo } from "../models";

type HeroProps = VariantProps<typeof heroVariants> & {
  headline: string;
  description: string;
  primaryCta?: CTA;
  partnerLogos?: PartnerLogo[];
  className?: string;
  // Slots for CMS integration
  slots?: {
    headline?: ReactNode;
    description?: ReactNode;
  };
};
```

---

## 4. CVA (class-variance-authority) Usage

### Rule: Use CVA only when it adds value

**Use CVA when:**
- Variants meaningfully change size, spacing, layout, or visual intent
- Defaults matter and should be enforced
- Multiple combinations are reused across the app
- You want predictable constraints on styling options

**Avoid CVA when:**
- The base class is empty
- Variant keys map to empty strings (`""`)
- Variants are added "for future use" but do nothing
- JSX already branches layout and CVA adds no benefit

### Key rule: Do not ship props or variants that don't change behavior or styles

**Either implement the styles/structure or remove the prop until it's actually needed.**

```tsx
// ❌ WRONG: Pointless variants
const finalCtaVariants = cva("py-16", {
  variants: {
    variant: {
      centered: "",    // Does nothing!
      split: "",       // Does nothing!
      banner: "",      // Does nothing!
    },
  },
});

// ❌ WRONG: CVA with minimal benefit (just use conditional classes)
const logoStripVariants = cva("flex items-center", {
  variants: {
    variant: {
      marquee: "",     // Styling handled in JSX
      grid: "",        // Styling handled in JSX
    },
  },
});
```

```tsx
// ✅ CORRECT: Variants that actually apply styles
const cardVariants = cva(
  "rounded-lg border transition-shadow",
  {
    variants: {
      variant: {
        default: "bg-background border-border",
        elevated: "bg-background border-border shadow-lg",
        muted: "bg-muted border-muted",
      },
      size: {
        sm: "p-4 gap-3",
        md: "p-6 gap-4",
        lg: "p-8 gap-6",
      },
      interactive: {
        true: "cursor-pointer hover:shadow-md hover:border-primary/20 active:scale-[0.99]",
        false: "",
      },
    },
    compoundVariants: [
      {
        variant: "elevated",
        interactive: true,
        className: "hover:shadow-xl",
      },
    ],
    defaultVariants: {
      variant: "default",
      size: "md",
      interactive: false,
    },
  }
);

// ✅ CORRECT: Simple conditionals when CVA adds no value
function LogoStrip({ variant = "marquee", logos }: LogoStripProps) {
  if (variant === "grid") {
    return <div className="grid grid-cols-4 gap-8">{/* ... */}</div>;
  }
  return <div className="flex overflow-hidden">{/* marquee */}</div>;
}
```

### What MUST be in CVA (when using CVA)

| Category | Examples | Must be in CVA? |
|----------|----------|-----------------|
| Visual variants | default, muted, elevated | Yes |
| Sizes | sm, md, lg | Yes |
| Padding/Spacing | p-4, p-6, gap-4 | Yes |
| Colors | bg-primary, text-muted | Yes |
| Hover states | hover:shadow, hover:bg | Yes |
| Focus states | focus:ring, focus-visible:outline | Yes |
| Border styles | border, rounded | Yes |

### What should NOT be hardcoded in JSX (when using CVA)

```tsx
// ❌ WRONG: Hardcoded in JSX when CVA exists
<div className="p-6 rounded-lg border border-gray-200 hover:shadow-md bg-white">

// ✅ CORRECT: From CVA
<div className={cn(cardVariants({ variant: "default", size: "md", interactive: true }))}>
```

---

## 5. Theme-Based Colors & Design Tokens

### Rule: NEVER use hardcoded color values

All colors MUST reference semantic design tokens.

### Available Semantic Tokens

```css
/* Primary brand colors */
--primary           /* Main brand color */
--primary-foreground /* Text on primary */
--primary-light     /* Lighter primary variant */

/* Secondary/accent */
--secondary
--secondary-foreground
--accent
--accent-foreground

/* Neutral/surface */
--background        /* Page/section background */
--foreground        /* Main text color */
--muted             /* Subtle backgrounds */
--muted-foreground  /* Secondary text */

/* UI elements */
--border            /* Borders */
--input             /* Input backgrounds */
--ring              /* Focus rings */

/* Semantic */
--destructive
--destructive-foreground
```

### Usage in Tailwind

```tsx
// ✅ CORRECT: Semantic tokens
className="bg-primary text-primary-foreground"
className="bg-muted text-muted-foreground"
className="border-border hover:border-primary"
className="text-foreground"
className="bg-background"

// ❌ WRONG: Hardcoded colors
className="bg-[#238594]"
className="text-gray-600"
className="border-slate-200"
className="bg-white"
className="text-black"
```

---

## 6. Standardized Spacing & Layout

### Rule: Use standardized spacing scale, avoid arbitrary values

### Spacing Scale

```tsx
const spacingVariants = cva("", {
  variants: {
    // Vertical padding for sections
    paddingY: {
      none: "",
      sm: "py-8 sm:py-12",
      md: "py-12 sm:py-16",
      lg: "py-16 sm:py-24",
      xl: "py-24 sm:py-32",
    },
    // Horizontal padding
    paddingX: {
      none: "",
      sm: "px-4",
      md: "px-4 sm:px-6",
      lg: "px-4 sm:px-6 lg:px-8",
    },
    // Gap between items
    gap: {
      none: "",
      sm: "gap-4",
      md: "gap-6",
      lg: "gap-8",
      xl: "gap-12",
    },
  },
});
```

### Container Widths

```tsx
const containerVariants = cva("mx-auto w-full", {
  variants: {
    maxWidth: {
      sm: "max-w-3xl",      // ~768px - Narrow content
      md: "max-w-5xl",      // ~1024px - Standard content
      lg: "max-w-7xl",      // ~1280px - Wide content
      full: "max-w-full",   // Full width
    },
  },
  defaultVariants: {
    maxWidth: "lg",
  },
});
```

### Avoid Arbitrary Values

```tsx
// ❌ WRONG: Arbitrary values
className="py-[52px] px-[18px] max-w-[1180px] gap-[22px]"

// ✅ CORRECT: Standard scale
className="py-12 px-4 max-w-7xl gap-6"
```

### Prefer `gap` Over Margin Stacking for Internal Spacing

Use `flex` / `grid` with `gap` for spacing between sibling elements. Reserve margins for external spacing (spacing between unrelated sections).

```tsx
// ❌ WRONG: Stacking margins for internal layout
<div className="flex flex-col">
  <h2 className="mb-4">Title</h2>
  <p className="mb-6">Description</p>
  <button className="mt-2">Action</button>
</div>

// ✅ CORRECT: Layout-driven spacing with gap
<div className="flex flex-col gap-4">
  <h2>Title</h2>
  <p>Description</p>
  <button>Action</button>
</div>
```

**When to use margins:**
- External spacing between unrelated sections
- One-off adjustments that don't fit a gap pattern
- Spacing between a component and its parent context

**When to use gap:**
- All internal spacing between sibling elements
- Card content, form fields, list items, navigation items
- Any flex or grid layout with evenly spaced children

---

## 7. Layout Primitives

### Rule: Promote layout building blocks to reusable primitives

Layout patterns should live as primitives and be reused everywhere. This avoids repeating layout Tailwind strings. Layout primitives should be the single source of truth for spacing, max-widths, and surface styling.

**Layout components MUST NOT implicitly style their children.** Avoid descendant selectors like `[&_.text-muted-foreground]` in layout components. Each component should control its own styles.

### Required Layout Primitives

**Core (implement now):**
- `Section` — Full-width wrapper with padding and surface variants
- `Container` — Max-width centered wrapper

**Future (introduce when patterns repeat):**
- `Stack` — Vertical flex with configurable gap
- `Inline` / `Cluster` — Horizontal flex with wrapping and gap
- `Grid` — Responsive grid with configurable columns

#### Section Component

```tsx
// src/components/layout/Section.tsx
import { type ReactNode } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/utils";

const sectionVariants = cva("w-full", {
  variants: {
    padding: {
      none: "",
      sm: "py-8 sm:py-12",
      md: "py-12 sm:py-16",
      lg: "py-16 sm:py-24",
      xl: "py-24 sm:py-32",
    },
    surface: {
      default: "bg-surface-default text-foreground",
      muted: "bg-surface-muted text-foreground",
      dark: "bg-surface-dark text-white",
      primary: "bg-surface-primary text-primary-foreground",
    },
  },
  defaultVariants: {
    padding: "lg",
    surface: "default",
  },
});

type SectionProps = VariantProps<typeof sectionVariants> & {
  children: ReactNode;
  className?: string;
  as?: "section" | "div" | "article";
};

export const Section = ({
  padding,
  surface,
  className,
  children,
  as: Component = "section",
}: SectionProps) => (
  <Component
    data-surface={surface}
    className={cn(sectionVariants({ padding, surface }), className)}
  >
    {children}
  </Component>
);
```

#### Container Component

```tsx
// src/components/layout/Container.tsx
import { type ReactNode } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/utils";

const containerVariants = cva("mx-auto w-full px-4 sm:px-6 lg:px-8", {
  variants: {
    maxWidth: {
      sm: "max-w-3xl",
      md: "max-w-5xl",
      lg: "max-w-7xl",
      full: "max-w-full px-0",
    },
  },
  defaultVariants: {
    maxWidth: "lg",
  },
});

type ContainerProps = VariantProps<typeof containerVariants> & {
  children: ReactNode;
  className?: string;
};

export const Container = ({ maxWidth, className, children }: ContainerProps) => (
  <div className={cn(containerVariants({ maxWidth }), className)}>
    {children}
  </div>
);
```

### Usage in Blocks

```tsx
// ✅ CORRECT: Layout primitives + Typography + gap spacing
import { Section, Container } from "../layout";
import { Typography } from "../atoms/Typography";

export function Testimonials({ testimonials }: TestimonialsProps) {
  if (!testimonials?.length) return null;

  return (
    <Section padding="lg" surface="muted">
      <Container>
        <div className="flex flex-col gap-8">
          <Typography variant="heading-02">What Our Clients Say</Typography>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t) => <TestimonialCard key={t.id} {...t} />)}
          </div>
        </div>
      </Container>
    </Section>
  );
}

// ❌ WRONG: Repeating layout classes + inline text styles + margin stacking
export function Testimonials({ testimonials }: TestimonialsProps) {
  return (
    <section className="py-16 sm:py-24 bg-muted">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-semibold mb-8">What Our Clients Say</h2>
        {/* content */}
      </div>
    </section>
  );
}
```

---

## 8. Typography System

### Rule: Use a single Typography component — not separate Heading + Text + Label

Typography should be centralized into **one component**, not split across multiple. This ensures consistency and prevents style drift.

**Key principles:**
- `variant` controls **visual style only** (size, weight, line-height, color)
- `as` controls **HTML semantics only** (h1, h2, p, span, label, etc.)
- No ad-hoc typography classes inside components

### Single Typography Component

```tsx
// src/components/atoms/Typography.tsx
import { type JSX, type ReactNode } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/utils";

const typographyVariants = cva("", {
  variants: {
    variant: {
      // Headings
      "heading-01": "text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-foreground",
      "heading-02": "text-3xl sm:text-4xl font-semibold tracking-tight text-foreground",
      "heading-03": "text-2xl sm:text-3xl font-semibold tracking-tight text-foreground",
      "heading-04": "text-xl sm:text-2xl font-semibold text-foreground",
      "heading-05": "text-lg font-semibold text-foreground",
      "heading-06": "text-base font-semibold text-foreground",
      // Body
      "body-01": "text-base text-foreground",
      "body-02": "text-sm text-foreground",
      // Lead / intro
      "lead-01": "text-lg sm:text-xl text-foreground leading-relaxed",
      // Muted / secondary
      "muted-01": "text-base text-muted-foreground",
      "muted-02": "text-sm text-muted-foreground",
      // Labels
      "label-01": "text-sm font-medium",
      "label-02": "text-xs font-medium",
    },
  },
  defaultVariants: {
    variant: "body-01",
  },
});

// Default semantic element for each variant
const defaultElements: Record<string, keyof JSX.IntrinsicElements> = {
  "heading-01": "h1",
  "heading-02": "h2",
  "heading-03": "h3",
  "heading-04": "h4",
  "heading-05": "h5",
  "heading-06": "h6",
  "body-01": "p",
  "body-02": "p",
  "lead-01": "p",
  "muted-01": "p",
  "muted-02": "p",
  "label-01": "span",
  "label-02": "span",
};

type TypographyProps = VariantProps<typeof typographyVariants> & {
  children: ReactNode;
  className?: string;
  as?: keyof JSX.IntrinsicElements;
};

export const Typography = ({
  variant = "body-01",
  as,
  className,
  children,
}: TypographyProps) => {
  const Component = as || defaultElements[variant!] || "p";
  return (
    <Component className={cn(typographyVariants({ variant }), className)}>
      {children}
    </Component>
  );
};
```

### Usage

```tsx
// ✅ CORRECT: Single Typography component
import { Typography } from "../atoms/Typography";

function Hero({ headline, description }: HeroProps) {
  return (
    <div className="flex flex-col gap-4">
      <Typography variant="heading-01">{headline}</Typography>
      <Typography variant="lead-01">{description}</Typography>
    </div>
  );
}

// ✅ CORRECT: Override semantics with `as`
<Typography variant="heading-02" as="span">Visually h2, semantically span</Typography>
<Typography variant="label-01" as="label">Form label</Typography>

// ❌ WRONG: Inline typography classes
<h1 className="text-4xl sm:text-5xl font-semibold tracking-tight">{headline}</h1>
<p className="text-lg text-muted-foreground leading-relaxed">{description}</p>

// ❌ WRONG: Separate Heading + Text components
<Heading level={1}>{headline}</Heading>
<Text variant="lead">{description}</Text>
```

### Why a single component?

- **One source of truth** for all text styling — no drift between Heading/Text/Label
- **Variant names are explicit** — `heading-01` is clearer than `level={1}`
- **Semantics and visuals are decoupled** — you can render an `h3` that looks like `heading-02`
- **Easier to audit** — grep for `Typography` to find all styled text

---

## 9. Link & Button Consistency

### Rule: Use atoms for links and buttons everywhere

You already have a Button atom. Apply the same approach to:
- Navigation links
- Footer links
- Inline CTA links

This improves:
- Hover and focus consistency
- Accessibility (focus-visible)
- Theming across surfaces and backgrounds

### Link Atoms

```tsx
// src/components/atoms/Link.tsx
import { type ReactNode } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/utils";
import { Slot } from "@radix-ui/react-slot";

// NavLink for navigation menus
const navLinkVariants = cva(
  "transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
  {
    variants: {
      variant: {
        default: "text-foreground/80 hover:text-foreground",
        muted: "text-muted-foreground hover:text-foreground",
        active: "text-primary font-medium",
      },
      size: {
        sm: "text-sm",
        md: "text-base",
        lg: "text-lg",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "md",
    },
  }
);

type NavLinkProps = VariantProps<typeof navLinkVariants> & {
  href: string;
  children: ReactNode;
  className?: string;
  asChild?: boolean;
};

export const NavLink = ({
  variant,
  size,
  href,
  className,
  children,
  asChild,
}: NavLinkProps) => {
  const Comp = asChild ? Slot : "a";
  return (
    <Comp href={href} className={cn(navLinkVariants({ variant, size }), className)}>
      {children}
    </Comp>
  );
};

// TextLink for inline links
const textLinkVariants = cva(
  "underline-offset-4 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
  {
    variants: {
      variant: {
        default: "text-primary hover:text-primary/80 underline",
        subtle: "text-muted-foreground hover:text-foreground hover:underline",
        plain: "hover:underline",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

type TextLinkProps = VariantProps<typeof textLinkVariants> & {
  href: string;
  children: ReactNode;
  className?: string;
  external?: boolean;
};

export const TextLink = ({
  variant,
  href,
  className,
  children,
  external,
}: TextLinkProps) => (
  <a
    href={href}
    className={cn(textLinkVariants({ variant }), className)}
    {...(external && { target: "_blank", rel: "noopener noreferrer" })}
  >
    {children}
  </a>
);
```

### Usage in Navbar

```tsx
// ✅ CORRECT: Using NavLink atom
import { NavLink } from "../atoms/Link";

function Navbar({ items }: NavbarProps) {
  return (
    <nav>
      {items.map((item) => (
        <NavLink key={item.id} href={item.href} variant="default">
          {item.label}
        </NavLink>
      ))}
    </nav>
  );
}

// ❌ WRONG: Raw <a> tags with inline styles
function Navbar({ items }: NavbarProps) {
  return (
    <nav>
      {items.map((item) => (
        <a
          key={item.label}
          href={item.href}
          className="text-muted-foreground hover:text-foreground transition-colors"
        >
          {item.label}
        </a>
      ))}
    </nav>
  );
}
```

---

## 10. Export Patterns

### Rule: Export only what consumers need

**Default pattern:**
- Export the component
- Export prop types ONLY if consumers actually use them externally
- Avoid exporting internal or helper types by default

### Keep Variants Internal

```tsx
// ✅ CORRECT: Keep variants internal
import { type ReactNode } from "react";

const buttonVariants = cva(/* ... */);

export type ButtonProps = VariantProps<typeof buttonVariants> & {
  children: ReactNode;
};

export function Button({ variant, size, children }: ButtonProps) {
  return <button className={cn(buttonVariants({ variant, size }))}>{children}</button>;
}

// ❌ WRONG: Don't export variants
export const buttonVariants = cva(/* ... */);  // Unnecessary API surface
```

### Index File Pattern

```tsx
// packages/ui/src/atoms/index.ts
export { Button, type ButtonProps } from "./Button";
export { Badge, type BadgeProps } from "./Badge";
export { Typography } from "./Typography";
export { NavLink, TextLink } from "./Link";
// Do NOT export: buttonVariants, badgeVariants, typographyVariants, etc.

// packages/ui/src/models/index.ts
// DO export shared domain types
export * from "./content";
export * from "./navigation";
```

### When to Export Types

| Type | Export? | Reason |
|------|---------|--------|
| `ButtonProps` | Maybe | Only if consumers extend it |
| `HeroProps` | Maybe | Only if used in CMS mappers |
| `CTA`, `Testimonial` | Yes | Shared domain models |
| `buttonVariants` | No | Internal implementation |
| `NavItem` | Yes | Used across components |

---

## 11. Props API Design (Slots vs Explicit Props)

### Rule: Prefer explicit props; use slots only for CMS integration

### Slots Contract (When Using Slots)

**Slots MUST have a clear and consistent contract:**

| Value | Behavior |
|-------|----------|
| `undefined` | Use default rendering |
| `null` | Intentionally render nothing |
| Provided node | Render custom content (slot has full control) |

```tsx
// ✅ CORRECT: Clear slot behavior
function Hero({ headline, description, slots }: HeroProps) {
  return (
    <section>
      {/* undefined = use default, null = render nothing, node = use it */}
      {slots?.headline !== undefined ? slots.headline : <h1>{headline}</h1>}
      {slots?.description !== undefined ? slots.description : <p>{description}</p>}
    </section>
  );
}

// ❌ WRONG: Ambiguous truthy check
function Hero({ headline, description, slots }: HeroProps) {
  return (
    <section>
      {/* This is buggy: what if slot is null intentionally? */}
      {slots?.headline || <h1>{headline}</h1>}
    </section>
  );
}
```

### Slot Independence

When a slot is provided, it should have full control and NOT be forced into additional wrappers or spacing unless explicitly documented.

```tsx
// ✅ CORRECT: Slot renders without extra wrappers
{slots?.headline !== undefined ? (
  slots.headline
) : (
  <h1 className="text-4xl font-bold">{headline}</h1>
)}

// ❌ WRONG: Slot forced into wrapper
{slots?.headline ? (
  <div className="mb-4">{slots.headline}</div>  // Consumer doesn't control this!
) : (
  <h1 className="text-4xl font-bold mb-4">{headline}</h1>
)}
```

---

## 12. Component Decomposition

### Rule: Break large components into smaller, single-responsibility parts

```tsx
// ✅ CORRECT: Decomposed components
// molecules/TestimonialCard.tsx
export function TestimonialCard({ quote, author }: TestimonialCardProps) {
  return (
    <div className={testimonialCardVariants()}>
      <blockquote className="text-muted-foreground mb-4">"{quote}"</blockquote>
      <TestimonialAuthor {...author} />
    </div>
  );
}

// Private sub-component
function TestimonialAuthor({ name, role, company, avatar }: AuthorProps) {
  return (
    <div className="flex items-center gap-3">
      <Avatar src={avatar} alt={name} size="sm" />
      <div className="flex flex-col">
        <Typography variant="body-01" className="font-semibold">{name}</Typography>
        <Typography variant="muted-02">{role}, {company}</Typography>
      </div>
    </div>
  );
}

// blocks/Testimonials.tsx
export function Testimonials({ testimonials, title }: TestimonialsProps) {
  return (
    <Section padding="lg" surface="muted">
      <Container>
        <Typography variant="heading-02">{title}</Typography>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t) => (
            <TestimonialCard key={t.id} {...t} />
          ))}
        </div>
      </Container>
    </Section>
  );
}
```

---

## 13. Component Style Patterns

### Rule: Prefer const shorthand and early returns when appropriate

### Const Shorthand

For pure render components without complex logic, prefer const shorthand:

```tsx
// ✅ CORRECT: Const shorthand for simple components
export const Badge = ({ children, variant, className }: BadgeProps) => (
  <span className={cn(badgeVariants({ variant }), className)}>{children}</span>
);

// ✅ ALSO CORRECT: Function declaration when logic is needed
export function Card({ title, description, image }: CardProps) {
  const hasImage = Boolean(image?.src);

  return (
    <article className={cardVariants()}>
      {hasImage && <img src={image.src} alt={image.alt} />}
      <h3>{title}</h3>
      <p>{description}</p>
    </article>
  );
}
```

### Early Returns

Use early returns when data is missing instead of rendering empty sections:

```tsx
// ✅ CORRECT: Early return for missing data
export function Testimonials({ testimonials }: TestimonialsProps) {
  if (!testimonials?.length) return null;

  return (
    <Section>
      {testimonials.map((t) => (
        <TestimonialCard key={t.id} {...t} />
      ))}
    </Section>
  );
}

// ❌ WRONG: Rendering empty section
export function Testimonials({ testimonials }: TestimonialsProps) {
  return (
    <Section>
      <div className="grid">
        {testimonials?.map((t) => (
          <TestimonialCard key={t.id} {...t} />
        ))}
      </div>
    </Section>
  );
}
```

---

## 14. Server Components vs Client Components

### Rule: Server Components by default, Client Components only when necessary

### Decision Tree

```
Component needs interactivity? (onClick, onChange, onSubmit)
├── Yes → Client Component ("use client")
└── No → Does it use React hooks? (useState, useEffect, useContext)
    ├── Yes → Client Component ("use client")
    └── No → Does it use browser-only APIs? (window, document, localStorage)
        ├── Yes → Client Component ("use client")
        └── No → Server Component (default, no directive)
```

### Server Component (Default)

```tsx
// ✅ No directive needed - Server Component
import { cn } from "../lib/utils";

type HeroProps = {
  headline: string;
  description: string;
};

export function Hero({ headline, description }: HeroProps) {
  return (
    <section className={heroVariants()}>
      <h1>{headline}</h1>
      <p>{description}</p>
    </section>
  );
}
```

### Client Component (Only When Needed)

```tsx
// ✅ Client Component - uses useState
"use client";

import { useState } from "react";

export function MobileMenu({ items }: MobileMenuProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button onClick={() => setIsOpen(true)}>Menu</button>
      {isOpen && <nav>{/* ... */}</nav>}
    </>
  );
}
```

---

## 15. CSS-Driven Surface Styling & Semantic Tokens

### Rule: NO runtime `isDark` conditionals for styling

### Bad: Runtime Conditionals

```tsx
// ❌ WRONG: JavaScript determines colors
function Section({ background, children }: SectionProps) {
  const isDark = background === "dark" || background === "primary";
  const textColor = isDark ? "text-white" : "text-foreground";
  const mutedColor = isDark ? "text-white/70" : "text-muted-foreground";

  return (
    <section className={cn("py-16", bgClasses[background])}>
      <h2 className={textColor}>Title</h2>
      <p className={mutedColor}>Description</p>
    </section>
  );
}
```

### Good: CSS-Driven via Data Attributes

```tsx
// ✅ CORRECT: Data attributes + CVA
const sectionVariants = cva("py-16 px-4", {
  variants: {
    surface: {
      default: "bg-surface-default text-foreground",
      muted: "bg-surface-muted text-foreground",
      primary: "bg-surface-primary text-primary-foreground",
      dark: "bg-surface-dark text-white",
    },
  },
  defaultVariants: { surface: "default" },
});

function Section({ surface = "default", children }: SectionProps) {
  return (
    <section data-surface={surface} className={sectionVariants({ surface })}>
      {children}
    </section>
  );
}
```

### Semantic Surface Tokens

**Prefer semantic surface tokens over generic names like `background`.**

If neutral or surface colors are derived from brand colors, they should reference semantic brand tokens instead of hardcoded values.

```css
:root {
  /* Surface tokens — explicit intent, branding-aware */
  --color-surface-default: var(--color-background);
  --color-surface-muted: var(--color-muted);
  --color-surface-primary: var(--color-primary);
  --color-surface-secondary: var(--color-secondary);
  --color-surface-dark: #0f172a;

  /* If neutrals derive from brand, alias them */
  --color-surface-neutral: var(--color-primary);  /* tinted neutral */
}
```

**Guidelines:**
- Avoid generic names like `background` when the color is conceptually a branded surface
- Prefer `surface-primary`, `surface-secondary`, `surface-muted`, etc.
- If a neutral surface is derived from a brand color, define it as an alias referencing the brand token
- This makes intent explicit, keeps branding consistent, and allows surfaces to evolve without changing component-level styles

---

## 16. DOM Cleanliness

### Rule: Don't add extra elements unless they provide value

### Avoid Unnecessary Wrappers

```tsx
// ❌ WRONG: Unnecessary wrapper div
function Card({ title, description }: CardProps) {
  return (
    <div className={cardVariants()}>
      <div>  {/* This div does nothing! */}
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </div>
  );
}

// ✅ CORRECT: Clean DOM
function Card({ title, description }: CardProps) {
  return (
    <div className={cardVariants()}>
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
}
```

### Use Semantic Elements

```tsx
// ❌ WRONG: Generic div soup
<div className="footer">
  <div className="footer-content">
    <div className="links">...</div>
  </div>
</div>

// ✅ CORRECT: Semantic HTML
<footer>
  <nav aria-label="Footer navigation">
    <ul>
      <li><a href="...">Link</a></li>
    </ul>
  </nav>
  <address>Contact info</address>
</footer>
```

### Semantic Element Reference

| Content | Use | Not |
|---------|-----|-----|
| Page footer | `<footer>` | `<div class="footer">` |
| Navigation | `<nav>` | `<div class="nav">` |
| Main content | `<main>` | `<div class="main">` |
| Article/post | `<article>` | `<div class="article">` |
| Page section | `<section>` | `<div class="section">` |
| Quotes | `<blockquote>`, `<cite>` | `<div class="quote">` |
| Lists | `<ul>`, `<ol>`, `<li>` | `<div>` with divs |
| Contact info | `<address>` | `<div class="contact">` |

---

## 17. React Keys & Stability

### Rule: Avoid using titles or names as React keys unless guaranteed unique

### Bad: Using Non-Unique Values

```tsx
// ❌ WRONG: Title/name may not be unique
{caseStudies.map((study) => (
  <CaseStudyCard key={study.title} {...study} />  // What if two have same title?
))}

{industries.map((industry) => (
  <IndustryCard key={industry.name} {...industry} />  // Name collision possible
))}

{logos.map((logo) => (
  <Logo key={logo.name} {...logo} />  // Multiple logos from same company?
))}
```

### Good: Stable ID Fields

```tsx
// ✅ CORRECT: Include stable id in domain models
// In models/content.ts
type CaseStudy = {
  id: string;  // Add this!
  title: string;
  client: string;
  // ...
};

type Industry = {
  id: string;  // Add this!
  name: string;
  // ...
};

// In components
{caseStudies.map((study) => (
  <CaseStudyCard key={study.id} {...study} />
))}

{industries.map((industry) => (
  <IndustryCard key={industry.id} {...industry} />
))}
```

### Generating IDs

```tsx
// In data files
export const caseStudies: CaseStudy[] = [
  {
    id: "case-study-sickkids",  // Stable, unique ID
    title: "SickKids Foundation",
    client: "SickKids",
    // ...
  },
  {
    id: "case-study-abg",
    title: "American Bath Group",
    client: "ABG",
    // ...
  },
];
```

---

## 18. Page Structure & Next.js Layout

### Rule: Move Navbar and Footer into layout.tsx

Navbar and Footer should live in `app/layout.tsx` (or route-level layouts), NOT inside individual pages.

### Bad: Header/Footer in Pages

```tsx
// ❌ WRONG: page.tsx includes layout elements
// app/page.tsx
export default function HomePage() {
  return (
    <>
      <Navbar items={navItems} />  {/* Should be in layout! */}
      <main>
        <Hero />
        <Services />
      </main>
      <Footer columns={footerColumns} />  {/* Should be in layout! */}
    </>
  );
}
```

### Good: Header/Footer in Layout

```tsx
// ✅ CORRECT: app/layout.tsx
import { type ReactNode } from "react";
import { Navbar } from "@/components/organisms/Navbar";
import { Footer } from "@/components/organisms/Footer";
import { navItems, footerColumns, socialLinks } from "@/data/site-config";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Navbar items={navItems} />
        {children}  {/* Pages only render <main> content */}
        <Footer columns={footerColumns} socialLinks={socialLinks} />
      </body>
    </html>
  );
}

// ✅ CORRECT: app/page.tsx
export default function HomePage() {
  return (
    <main>
      <Hero />
      <Services />
      <Testimonials />
    </main>
  );
}
```

### Centralize Site Configuration

Shared configuration (social links, nav items, footer columns) should NOT be hardcoded in pages. Keep them in a dedicated config file.

```tsx
// app/data/site-config.ts
export const navItems = [
  { id: "services", label: "Services", href: "/services" },
  { id: "case-studies", label: "Case Studies", href: "/case-studies" },
  // ...
];

export const footerColumns = [
  {
    id: "services",
    title: "Services",
    links: [
      { id: "sitecore", label: "Sitecore", href: "/services/sitecore" },
      // ...
    ],
  },
];

export const socialLinks = [
  { id: "linkedin", platform: "linkedin", href: "https://linkedin.com/company/konabos" },
  { id: "twitter", platform: "twitter", href: "https://twitter.com/konaboracing" },
];
```

---

## 19. Tailwind Best Practices

### Rule: Prefer Tailwind's built-in utilities over arbitrary values

Always check Tailwind documentation first. Use arbitrary values only as a last resort. If a value (width, color, breakpoint) is meaningful and reused, move it into the theme config.

### Common Mistakes

```tsx
// ❌ WRONG: Arbitrary when utility exists
className="h-[1px]"    // Use: h-px
className="w-[1px]"    // Use: w-px
className="h-[100%]"   // Use: h-full
className="w-[100%]"   // Use: w-full
className="h-[50%]"    // Use: h-1/2
className="top-[50%]"  // Use: top-1/2
className="opacity-[0.5]"  // Use: opacity-50

// ✅ CORRECT: Built-in utilities
className="h-px"
className="w-px"
className="h-full"
className="w-full"
className="h-1/2"
className="top-1/2"
className="opacity-50"
```

### Move Meaningful Values to Theme Config

```tsx
// ❌ WRONG: Arbitrary values repeated across components
className="max-w-[1400px]"  // Used in 5 places

// ✅ CORRECT: Define in theme, use as utility
// In tailwind config / globals.css @theme:
// --container-max: 1400px;
className="max-w-container"
```

### No Descendant Selectors in Layout Components

Layout components should NOT implicitly style their children. Each component is responsible for its own styles.

```tsx
// ❌ WRONG: Layout component styles children via descendant selectors
const sectionVariants = cva("py-16", {
  variants: {
    surface: {
      dark: "bg-slate-950 [&_.text-muted-foreground]:text-white/70",  // NO!
    },
  },
});

// ✅ CORRECT: Children handle their own styling via surface-aware tokens
const sectionVariants = cva("py-16", {
  variants: {
    surface: {
      dark: "bg-slate-950 text-white",
    },
  },
});
```

### When Arbitrary Values Are OK

```tsx
// ✅ OK: Truly one-off values with no equivalent utility
className="grid-cols-[1fr_2fr_1fr]"  // Custom grid template
className="bg-[url('/pattern.svg')]"  // Custom background image
```

### Consider Custom Tailwind Utilities

When a pattern repeats, create a custom utility instead of copying the same arbitrary value:

```css
/* globals.css */
@utility text-balance {
  text-wrap: balance;
}
```

---

## 20. Navbar & Interactions

### Rule: Prefer CSS-only solutions for simple toggles

For simple UI interactions (mobile menu toggle, dropdown visibility, accordion expand), prefer CSS-first solutions when possible. Use JavaScript/Radix only when complexity requires it.

### CSS-First for Simple Toggles

```tsx
// ✅ CORRECT: CSS-only toggle using checkbox/details pattern
<details className="group">
  <summary className="cursor-pointer">Menu</summary>
  <nav className="group-open:block hidden">
    {/* menu items */}
  </nav>
</details>

// ✅ CORRECT: CSS-only mobile menu with peer selector
<input type="checkbox" id="menu-toggle" className="peer hidden" />
<label htmlFor="menu-toggle" className="cursor-pointer">☰</label>
<nav className="hidden peer-checked:block">
  {/* menu items */}
</nav>
```

### When to Use Radix

Introduce Radix when behavior becomes complex or accessibility requirements grow:
- Focus trapping (modals, dialogs)
- Keyboard navigation (arrow keys in menus)
- Complex state management (nested dropdowns, comboboxes)
- ARIA patterns that require careful implementation

```tsx
// ✅ CORRECT: Radix for complex dropdown with keyboard navigation
import * as NavigationMenu from "@radix-ui/react-navigation-menu";

// Provides: arrow key nav, focus management, ARIA roles, escape to close
```

### Decision Tree

```
Is it a simple show/hide toggle?
├── Yes → Can it be CSS-only (details, peer, group)?
│   ├── Yes → Use CSS-only
│   └── No → Use minimal useState
└── No → Does it need focus trapping, keyboard nav, or complex ARIA?
    ├── Yes → Use Radix
    └── No → Use useState + refs
```

---

## 21. Global Styles & Theme Configuration

### Rule: Define all design tokens in global theme configuration

Centralize colors, breakpoints, spacing, radii, and animation values in `globals.css` / Tailwind config. Do not hardcode these values in component files.

### Theme Token Organization

```css
/* globals.css */
@theme {
  /* Brand colors */
  --color-primary: #238594;
  --color-primary-light: #53C4D6;
  --color-secondary: #EF6422;
  --color-accent: #FED501;

  /* Semantic surface tokens */
  --color-surface-default: var(--color-background);
  --color-surface-muted: var(--color-muted);
  --color-surface-primary: var(--color-primary);
  --color-surface-dark: #0f172a;

  /* Spacing, radii, etc. */
  --radius-sm: 0.25rem;
  --radius-md: 0.5rem;
  --radius-lg: 0.75rem;
}
```

### Avoid Global Selector Overrides

```css
/* ❌ WRONG: Global selectors with unclear side effects */
* {
  border-color: var(--color-border);
}

/* ✅ CORRECT: Explicit, scoped styles */
/* Only override if intentional and documented */
```

### Support `prefers-reduced-motion`

All animations (marquee, fade-in, transitions) should respect the user's motion preferences:

```css
/* ✅ CORRECT: Reduce or remove animations for users who prefer it */
@media (prefers-reduced-motion: reduce) {
  .animate-marquee {
    animation: none;
  }

  .animate-fade-in {
    animation: none;
    opacity: 1;
  }

  * {
    transition-duration: 0.01ms !important;
    animation-duration: 0.01ms !important;
  }
}
```

### Prefer Semantic Tokens Over Raw Values

```css
/* ❌ WRONG: Raw palette colors in components */
className="bg-slate-50 text-slate-700"

/* ✅ CORRECT: Semantic tokens */
className="bg-surface-muted text-muted-foreground"
```

### Move Hardcoded Values to Theme

If you find yourself writing the same arbitrary value in multiple places, move it to the theme:

```css
/* Before: repeated across components */
className="bg-[linear-gradient(135deg,#238594,#53C4D6)]"

/* After: defined once in theme */
@theme {
  --gradient-primary: linear-gradient(135deg, var(--color-primary), var(--color-primary-light));
}
/* In components: */
className="bg-[var(--gradient-primary)]"
```

---

## 22. Accessibility & UX

### Cross-Cutting Accessibility Notes

1. **Focus States:** Ensure clickable cards have visible `focus-visible` styling
   ```tsx
   className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
   ```

2. **Mobile Menus:**
   - Add `aria-controls` linking button to menu
   - Support Escape key to close
   - Trap focus when open

3. **Images & Logos:**
   - Decorative images: `alt=""`
   - Meaningful images: `alt="Partner name"` or descriptive text
   - Consider `loading="lazy"` for below-fold images

4. **Image Error Handling:**
   ```tsx
   <img
     src={logo.src}
     alt={logo.name}
     onError={(e) => {
       e.currentTarget.src = "/images/placeholder-logo.svg";
     }}
   />
   ```

5. **Keyboard Navigation:**
   - All interactive elements must be keyboard accessible
   - Tab order should be logical
   - Dropdown menus should support arrow key navigation

6. **Reduced Motion:**
   - All animations must respect `prefers-reduced-motion`
   - See [Global Styles & Theme Configuration](#21-global-styles--theme-configuration) for implementation
   - Test with reduced motion enabled in OS accessibility settings

---

## 23. Code Examples: Before & After

### Example 1: Card Component

**Before (Issues):**
```tsx
// card.tsx - Multiple violations
import { cva } from "class-variance-authority";

export const cardVariants = cva("...");  // ❌ Exported

interface CardProps {  // ❌ Interface
  title: string;
  description: string;
}

export function Card({ title, description }: CardProps) {
  return (
    <div className="p-6 rounded-lg border border-gray-200 bg-white hover:shadow-md">  {/* ❌ Hardcoded */}
      <h3 className="text-lg font-semibold text-gray-900">{title}</h3>  {/* ❌ Hardcoded */}
      <p className="text-gray-600">{description}</p>  {/* ❌ Hardcoded */}
    </div>
  );
}
```

**After (Compliant):**
```tsx
// Card.tsx - All standards followed
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../lib/utils";
import { Typography } from "./Typography";

const cardVariants = cva(  // ✅ Internal
  "rounded-lg border transition-shadow",
  {
    variants: {
      variant: {
        default: "bg-background border-border",
        muted: "bg-muted border-muted",
      },
      size: {
        sm: "p-4 gap-3",
        md: "p-6 gap-4",
        lg: "p-8 gap-6",
      },
      interactive: {
        true: "hover:shadow-md cursor-pointer focus-visible:ring-2 focus-visible:ring-ring",
        false: "",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "md",
      interactive: false,
    },
  }
);

type CardProps = VariantProps<typeof cardVariants> & {  // ✅ Type
  title: string;
  description: string;
  className?: string;
};

export function Card({
  title,
  description,
  variant,
  size,
  interactive,
  className
}: CardProps) {
  return (
    <div className={cn("flex flex-col", cardVariants({ variant, size, interactive }), className)}>
      <Typography variant="heading-04">{title}</Typography>
      <Typography variant="muted-01">{description}</Typography>
    </div>
  );
}
```

### Example 2: Page with Layout

**Before (Issues):**
```tsx
// app/page.tsx - Layout elements in page
export default function HomePage() {
  const navItems = [/* hardcoded */];  // ❌ Hardcoded
  const footerLinks = [/* hardcoded */];  // ❌ Hardcoded

  return (
    <>
      <Navbar items={navItems} />  {/* ❌ Should be in layout */}
      <Hero />
      <section className="py-16 px-4 bg-muted">  {/* ❌ Repeated layout classes */}
        <div className="max-w-7xl mx-auto">  {/* ❌ Repeated container */}
          <Testimonials />
        </div>
      </section>
      <Footer links={footerLinks} />  {/* ❌ Should be in layout */}
    </>
  );
}
```

**After (Compliant):**
```tsx
// app/layout.tsx
import { type ReactNode } from "react";
import { Navbar } from "@/components/organisms/Navbar";
import { Footer } from "@/components/organisms/Footer";
import { navItems, footerConfig } from "@/data/site-config";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Navbar items={navItems} />
        {children}
        <Footer {...footerConfig} />
      </body>
    </html>
  );
}

// app/page.tsx - Only main content
import { Hero } from "@/components/blocks/Hero";
import { Testimonials } from "@/components/blocks/Testimonials";
import { Section, Container } from "@/components/layout";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <Section padding="lg" surface="muted">  {/* ✅ Layout primitive */}
        <Container>  {/* ✅ Layout primitive */}
          <Testimonials />
        </Container>
      </Section>
    </main>
  );
}
```

---

## Summary Action List (Priority Order)

**AI must follow this priority order when creating or reviewing components:**

1. **No index-based styling or layout** — Never use array indices to control layout (`i === 0`, `index % 2`). Move to CSS via grid templates, pseudo-selectors, or container variants
2. **CSS-driven layout only** — If CSS can solve it, don't use JSX conditions. Collapse branches into single markup with CSS/CVA variants
3. **Semantic HTML preferred** — Use `section`, `nav`, `article`, `blockquote`, `ul`/`li` instead of generic `div`s
4. **Canonical Tailwind utilities used** — Use `shrink-0` not `flex-shrink-0`, `size-6` not `h-6 w-6`, standard values over arbitrary
5. **No unused imports or dead code** — Remove all unused imports, props, types, and CVA variants that map to empty strings
6. **No pointless JSX comments** — JSX should be self-documenting; remove comments that restate structure (e.g., `/* Header */`, `/* Grid */`)
7. **Shorthand component definitions used** — Use `export const Component = () => (...)` for render-only components
8. **Server Components by default** — Remove `"use client"` unless interaction (useState, onClick, etc.) exists
9. **Gap used instead of margin stacking** — Internal spacing via flex/grid + `gap`, not `mb-*`/`mt-*`
10. **Component APIs reflect real behavior only** — Every prop must have a visible effect; no "future" placeholders
11. **Explicit React type imports** — Import `ReactNode` explicitly, not via `React.ReactNode`
12. **Nullish coalescing for slots** — Use `slots?.title ?? <Default />` not `slots?.title !== undefined`
13. **Functional state updates** — Use `setState((prev) => !prev)` not `setState(!state)`
14. **External link security** — Add `target="_blank" rel="noopener noreferrer"` to external links
15. **Framework routing** — Use Next.js `Link` for internal navigation, not raw `<a>`

### Additional Standards (also required)

- **Use single Typography component with variant tokens** — `variant="heading-01"`, `variant="body-01"`, etc.
- **Centralize domain models** — Move shared domain types into `models/` (one per file)
- **Use layout primitives** — Standardize on Section, Container; no repeated layout classes
- **Define design tokens in global theme** — Centralize colors, spacing, radii. Use semantic surface tokens
- **Export only what's needed** — No exported variants, no unused type exports
- **Use stable keys** — React keys use `id` fields, not titles/names
- **CSS-first interactions** — Use CSS for simple toggles; Radix only for complex behavior
- **Support reduced motion** — All animations must respect `prefers-reduced-motion`

---

## Checklist for New Components

Before submitting a new component, verify:

**Priority Rules (MUST pass all):**
- [ ] **No index-based layout** — No `i === 0`, `index % 2`, etc. for styling/layout
- [ ] **CSS-driven layout** — No JSX branches just for class changes; use CVA/CSS
- [ ] **Semantic HTML** — Uses `section`, `nav`, `article`, `blockquote`, `ul`/`li` appropriately
- [ ] **Canonical Tailwind** — Uses `shrink-0`, `size-6`, `h-px` (not verbose/arbitrary equivalents)
- [ ] **No dead code** — No unused imports, props, types, or empty CVA variants
- [ ] **Clean JSX** — No comments restating structure (no `/* Header */`, `/* Grid */`); no unnecessary wrappers
- [ ] **Concise definition** — Render-only components use `export const X = () => (...)`
- [ ] **Server Component by default** — No `"use client"` unless interaction exists
- [ ] **Gap-based spacing** — Internal spacing uses `gap`, not margin stacking
- [ ] **Honest API** — Every prop/variant has a visible effect; no placeholders
- [ ] **Explicit React imports** — Uses `import { type ReactNode }` not `React.ReactNode`
- [ ] **Nullish coalescing for slots** — Uses `slots?.x ?? <Default />` pattern
- [ ] **Functional state updates** — Uses `setState((prev) => ...)` for derived state
- [ ] **External link security** — External links have `target="_blank" rel="noopener noreferrer"`
- [ ] **Framework routing** — Internal links use Next.js `Link`, not raw `<a>`

**Structure & Types:**
- [ ] File name is PascalCase (e.g., `ServiceCard.tsx`)
- [ ] Props use `type`, not `interface`
- [ ] Domain types are in `models/` (one model per file), not scattered in components
- [ ] Exports only what consumers need (no internal variants, no unnecessary type exports)

**CVA & Variants:**
- [ ] CVA only used when variants provide real value
- [ ] No props or variants that don't change behavior or styles
- [ ] CVA variants are NOT exported

**Typography & Styling:**
- [ ] Uses single `Typography` component with variant tokens (`heading-01`, `body-01`, etc.)
- [ ] No ad-hoc typography classes (no inline `text-4xl font-semibold` etc.)
- [ ] Colors use semantic tokens (no hex codes)
- [ ] Uses semantic surface tokens (`surface-primary`, `surface-muted`) not generic names
- [ ] No `isDark` runtime style conditionals — use data-surface + CVA

**Layout & DOM:**
- [ ] Uses Section/Container layout primitives (no repeated layout classes)
- [ ] Uses Link atoms for navigation/links (no raw `<a>` with inline styles)
- [ ] No descendant selectors in layout components

**Tailwind:**
- [ ] Meaningful repeated values moved to theme config
- [ ] Spacing uses standard scale

**Behavior & Patterns:**
- [ ] Slots have clear contract (`undefined` = default, `null` = nothing, `node` = custom)
- [ ] React keys use stable `id` fields (not titles/names)
- [ ] Early return for missing data
- [ ] CSS-first interactions for simple toggles (Radix for complex behavior)

**Accessibility:**
- [ ] Focus-visible states present on interactive elements
- [ ] Animations respect `prefers-reduced-motion`
- [ ] Keyboard navigation works for all interactive elements

---

## Related Documentation

- [CLAUDE.md](../CLAUDE.md) - Project guardrails that import this file
- [CVA Documentation](https://cva.style/docs)
- [Radix UI](https://www.radix-ui.com)
- [shadcn/ui](https://ui.shadcn.com)
- [Tailwind CSS](https://tailwindcss.com/docs)
