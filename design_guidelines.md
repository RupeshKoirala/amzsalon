# AMZ Salon Website Design Guidelines

## Design Approach
**Reference-Based Design**: Inspired by the Saloni luxury salon template with its elegant, sophisticated aesthetic featuring decorative botanical elements, script typography, and premium visual treatment.

## Typography Hierarchy

**Primary Headings (H1)**
- Elegant serif or script font pairing (e.g., Playfair Display or similar)
- Size: text-4xl to text-6xl
- Weight: font-bold
- Letter spacing: tracking-wide

**Section Headings (H2)**
- Serif font for elegance
- Size: text-3xl to text-4xl
- Weight: font-semibold
- Centered alignment with decorative leaf elements flanking

**Subheadings (H3)**
- Sans-serif for readability (e.g., Montserrat, Poppins)
- Size: text-xl to text-2xl
- Weight: font-medium

**Body Text**
- Clean sans-serif
- Size: text-base to text-lg
- Line height: leading-relaxed
- Max width: max-w-3xl for readability

**Accent Text**
- Script font for "Welcome to" taglines and decorative text
- Italicized serif for testimonial quotes

## Layout System

**Spacing Units**: Use Tailwind units of 4, 6, 8, 12, 16, 20, 24 for consistent rhythm
- Section padding: py-16 md:py-24 lg:py-32
- Component spacing: space-y-8 to space-y-12
- Container: max-w-7xl mx-auto px-4

**Grid System**
- Service cards: grid-cols-1 md:grid-cols-3 gap-8
- Pricing tables: grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6
- Gallery: grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4
- Testimonials: grid-cols-1 md:grid-cols-3 gap-8

## Component Library

### Navigation
- Sticky header with business name/logo centered
- Horizontal menu: Home, About, Services, Pricing, Gallery, Testimonials, Contact
- Phone number prominently displayed in top bar
- Smooth scroll behavior to sections
- Mobile: Hamburger menu with slide-in drawer

### Hero Section
- Full viewport height (min-h-screen)
- Large background image showcasing salon interior or styled hair
- Centered content with decorative leaf elements
- Script font for "WELCOME TO"
- Large serif heading: "AMZ Salon, Transform Your Looks With Us!"
- Subheading with salon description
- CTA buttons: "Book Appointment" and "View Services" with blurred backgrounds when over images
- Overlay gradient for text readability

### About Section
- Centered heading with leaf separator decorations
- Two-column layout: left side with descriptive text, right side with feature highlights
- Three-column icon grid below (Professional Tools, Quality Products, Hair Washing)
- Icons in circular containers with ornamental borders
- "Contact Us" CTA button

### Services Section
- Decorative heading with botanical elements
- Three large service cards in grid layout
- Each card: service image, heading, detailed description, "Read More" button
- Cards: Hair Service, Waxing Service, Threading
- Hover effect: subtle scale and shadow enhancement
- Background pattern or subtle texture

### Pricing Section
- Heading: "HIGH QUALITY PREMIUM SERVICES"
- Three pricing tables side-by-side
- Table headers with decorative typography
- Line items with service name and price aligned right
- Price in bold with "$" styling
- "starting" text in smaller, lighter font
- Elegant borders and dividers between sections

### Gallery Section
- Masonry or justified grid layout
- 15+ images in responsive grid (2 cols mobile, 3 tablet, 4 desktop)
- Lightbox functionality on click
- Images with subtle hover zoom effect
- Caption overlay on hover
- Decorative "GALLERY" heading

### Statistics/Awards
- Four-column stat display
- Large numbers with decorative styling
- Labels below: "Awards", "Years", "Experts", "Happy Clients"
- Ornamental separators between stats

### Testimonials Section
- Three customer testimonials in card format
- Customer photo (circular with ornamental border)
- Quote text in italic serif
- Customer name in bold
- Rating stars
- Carousel with elegant navigation arrows
- Background with subtle pattern

### Contact Section
- Two-column layout: Form on left, contact info on right
- Form fields: First Name, Last Name, Phone, Email
- SMS consent checkbox with legal text
- Decorative "CONTACT US" heading
- Right column: Email, Phone numbers, Address, Business hours
- All fields with elegant borders and focus states

### Footer
- Three-column layout
- Left: Logo and tagline
- Center: Quick links navigation
- Right: Social media icons and contact details
- Bottom bar: Copyright, "Designed by ProjectElevateHub", Privacy/Terms links
- Decorative top border

## Decorative Elements

**Leaf Separators**
- SVG botanical elements flanking section headings
- Positioned left and right of "Welcome to" text
- Use throughout for visual rhythm

**Ornamental Borders**
- Subtle decorative frames around service cards
- Elegant divider lines between pricing items
- Circular borders for testimonial photos

**Background Patterns**
- Subtle textures in alternating sections
- Light damask or floral watermark patterns
- Cream/beige tonal variations

## Images

**Hero Image**
- Large, high-quality salon interior or beauty/hair transformation
- Professional lighting showcasing upscale environment
- Image dimensions: 1920x1080 minimum
- Position: center/cover

**Service Images**
- Three hero images for service cards
- Hair styling/coloring in action
- Threading/waxing service demonstration
- Professional quality with good composition

**Gallery Images**
- Use all 15+ existing gallery photos
- Before/after transformations
- Various services showcased
- Maintain aspect ratios

**Testimonial Photos**
- Circular customer photos (existing: Shannon G., Jenny N B., Kelly M.)
- Consistent sizing at 120x120px

**Background Images**
- Subtle textured backgrounds for sections
- Light, non-distracting patterns

## Interactive Elements

**Buttons**
- Primary: Filled with elegant border, hover lift effect
- Secondary: Outlined with hover fill
- CTA buttons on images: backdrop-blur-md background
- Rounded corners: rounded-full for primary actions

**Hover States**
- Service cards: scale-105 with shadow increase
- Gallery images: zoom effect and overlay
- Navigation links: underline decoration slide-in
- Buttons: translate-y lift effect

**Transitions**
- All interactions: transition-all duration-300
- Smooth scrolling for anchor links
- Fade-in animations on scroll for sections

## Responsive Behavior

**Mobile (< 768px)**
- Single column layouts
- Stacked navigation in drawer
- Gallery: 2 columns
- Pricing tables: accordion or stacked
- Hero text sizing reduced

**Tablet (768px - 1024px)**
- Two-column layouts where appropriate
- Gallery: 3 columns
- Services: 2 columns then 3

**Desktop (> 1024px)**
- Full multi-column layouts
- Maximum content width: 1280px
- Gallery: 4 columns

## Accessibility
- All interactive elements with focus states (ring-2 ring-offset-2)
- Form labels properly associated
- Alt text for all images
- Sufficient contrast ratios (WCAG AA minimum)
- Semantic HTML structure
- Keyboard navigation support