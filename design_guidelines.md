# Design Guidelines: Professional Personal Trainer Website

## Design Approach

**Selected Approach:** Reference-Based Design  
**Primary References:** Nike Training Club (bold fitness aesthetics), ClassPass (service marketplace UX), Shopify (product/admin patterns)  
**Design Philosophy:** Build trust through professionalism, showcase transformation results visually, and create seamless purchase flow for services and digital products

## Core Design Elements

### A. Typography System

**Font Families (via Google Fonts CDN):**
- Primary: Inter (headlines, UI elements, body text)
- Secondary: Montserrat (feature headings, emphasis)

**Hierarchy:**
- Hero Headline: text-5xl md:text-6xl lg:text-7xl, font-bold
- Section Headers: text-3xl md:text-4xl lg:text-5xl, font-bold
- Subsection Headers: text-2xl md:text-3xl, font-semibold
- Feature Titles: text-xl md:text-2xl, font-semibold
- Body Text: text-base md:text-lg, font-normal
- Small Text/Captions: text-sm, font-medium
- CTA Buttons: text-base md:text-lg, font-semibold, uppercase tracking

### B. Layout System

**Spacing Primitives:** Tailwind units of 2, 4, 6, 8, 12, 16, 20, 24  
**Container Strategy:**
- Full-width sections: w-full with inner max-w-7xl mx-auto px-6
- Content sections: max-w-6xl mx-auto px-6
- Text-heavy content: max-w-4xl mx-auto px-6
- Admin panel: max-w-7xl mx-auto px-4

**Vertical Rhythm:**
- Section padding: py-12 md:py-20 lg:py-24
- Component spacing: space-y-8 md:space-y-12
- Card internal padding: p-6 md:p-8

### C. Component Library

#### Navigation
- Fixed header with backdrop blur (backdrop-blur-md)
- Logo left, navigation center, CTA button right
- Mobile: Hamburger menu with slide-in drawer
- Include: Início, Serviços, Produtos Digitais, Sobre, Contato, App Mobile, Login (Admin)

#### Hero Section
- Full viewport height (min-h-screen) with large transformation image background
- Overlay with gradient for text readability
- Headline + subheadline + dual CTA buttons (primary: "Agende Consultoria", secondary: "Conheça o App")
- Social proof indicator below CTAs ("Mais de 500 vidas transformadas")
- Buttons with blurred backgrounds (backdrop-blur-sm bg-white/20)

#### Service Cards
- 3-column grid on desktop (lg:grid-cols-3), 2-column tablet (md:grid-cols-2), single mobile
- Each card: Image top, icon overlay, title, description, pricing, CTA button
- Rounded corners (rounded-xl), shadow on hover (hover:shadow-2xl transition)
- Services: Personal Training, Consultoria Online, Plano Nutricional, Treino em Grupo

#### Digital Products Section
- 2-column grid for featured products (e-books, courses)
- Product card: Cover image, title, brief description, price, "Comprar Agora" button
- "Ver Todos os Produtos" link to Hotmart integration
- Highlight bestseller badge on top products

#### Testimonials/Transformations
- Masonry-style grid (3 columns desktop, 2 tablet, 1 mobile)
- Before/after image pairs with overlaid quote
- Client name, age, transformation timeline
- 6-8 testimonials total

#### Pricing Plans
- 3-column comparison table (Básico, Intermediário, Premium)
- Highlight recommended plan with distinct styling (scale, shadow, badge)
- Clear feature list with checkmarks
- Pricing in BRL (R$), monthly/quarterly options toggle
- Payment method icons (PayPal, Mercado Pago, cards)

#### App Integration Section
- Split layout: App mockup image left, benefits list right
- App store badges (iOS, Android)
- QR code for quick download
- Feature highlights with icons

#### Contact/Lead Capture
- 2-column layout: Form left (nome, email, telefone, mensagem), contact info/map right
- Office hours, response time promise
- WhatsApp quick contact button (floating)
- Social media links (Instagram, YouTube, Facebook)

#### Footer
- 4-column layout: About, Serviços, Produtos, Legal
- Newsletter signup with email input
- Professional certifications badges (CREF, etc.)
- Payment security badges
- Copyright, Privacy Policy, Terms of Service links

#### Admin Panel Components
- Sidebar navigation (Dashboard, Serviços, Produtos, Clientes, Pagamentos, Configurações)
- Data tables with search, filter, pagination
- Form builder for service/product creation
- Rich text editor for descriptions
- Image upload with preview
- Status indicators (published, draft, sold out)
- Analytics cards (total revenue, active clients, product sales)

### D. Interactive Elements

**Buttons:**
- Primary: Rounded (rounded-lg), padding px-8 py-4, bold text
- Secondary: Outlined variant with transparent background
- Icon buttons: Rounded-full, padding p-3
- States: Hover shadow lift, active scale-95

**Cards:**
- Rounded corners (rounded-xl to rounded-2xl)
- Subtle shadow (shadow-md), stronger on hover
- Transition all properties (transition-all duration-300)

**Forms:**
- Input fields: Rounded (rounded-lg), padding px-4 py-3
- Focus state: Ring outline (ring-2 ring-offset-2)
- Labels: Above input, text-sm font-medium
- Error states: Red accent with icon, helper text below

**Modals/Overlays:**
- Backdrop blur with semi-transparent background
- Center-positioned content card
- Close button top-right
- Smooth entrance/exit animations

### E. Animations

**Strategic Use Only:**
- Hero section: Subtle parallax scroll effect on background image
- Cards: Gentle lift on hover (translateY)
- CTA buttons: Scale pulse animation every 3 seconds
- Scroll reveal: Fade-in-up for sections as they enter viewport
- Loading states: Skeleton screens for products/services

**NO animations for:**
- Navigation menu
- Text content
- Admin panel interactions

## Images

### Required Images:
1. **Hero Image:** Full-width transformation/action shot - Personal trainer with client or dramatic transformation result, high-energy, professionally lit
2. **Service Cards:** 4 contextual images - Individual training session, online consultation setup, meal prep, group class
3. **Transformation Gallery:** 6-8 before/after photo pairs - Real client results with permission
4. **Digital Product Covers:** E-book/course cover designs - Professional graphics for each product
5. **About Section:** Professional headshot - Trainer portrait with certifications visible
6. **App Mockup:** Mobile app interface screenshot - Showcasing key features
7. **Testimonial Photos:** Client profile pictures - Accompanying transformation stories

### Image Treatment:
- Aspect ratios: Hero 16:9, Service cards 4:3, Products 3:4, Testimonials square
- All images: Rounded corners, subtle shadow, optimized for web
- Hero: Gradient overlay (top to bottom, dark to transparent)

## Content Structure (Homepage)

1. **Navigation Bar** - Fixed, blurred background
2. **Hero Section** - Full viewport, transformation image, dual CTAs
3. **Social Proof Strip** - Stats: Clients transformed, Years experience, Success rate
4. **Services Grid** - 4 cards, 2-column on tablet
5. **About Trainer** - 2-column: Image left, bio + certifications right
6. **Transformation Results** - Masonry gallery, 6-8 testimonials
7. **Digital Products** - Featured products, link to Hotmart
8. **Pricing Plans** - 3-column comparison table
9. **Mobile App CTA** - App preview + download buttons
10. **Contact Section** - Form + info, 2-column
11. **Footer** - 4-column, newsletter, trust badges

## Admin Panel Structure

- Dashboard: Analytics overview, recent activity
- Gestão de Serviços: CRUD for services with pricing/scheduling
- Produtos Digitais: Manage e-books/courses, integrate with payment
- Clientes: Client database, purchase history, notes
- Pagamentos: Transaction list, revenue reports, refunds
- Configurações: Profile, payment methods (PayPal/Mercado Pago), site settings

**Panel should feel like:** WordPress ease-of-use meets modern SaaS dashboard aesthetics