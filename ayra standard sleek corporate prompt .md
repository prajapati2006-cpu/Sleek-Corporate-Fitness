# 🌿 VAYRA DIGITAL AGENCY — STANDARD PACKAGE PROMPT v2
## 🎨 Style: "Sleek Corporate Fitness" — Equinox × Boutique Hotel
**💰 Package: ₹15,000 – ₹25,000 | 8–10 Sections | Magnetic Interactions | WhatsApp | Maps**
**✅ Plug & Play Template | Change [BRACKETED] values only**

---

## ⚙️ QUICK CLIENT VARIABLES (Change these only)

```
GYM_NAME      = [Power Fitness]
TAGLINE       = [Where Discipline Meets Luxury]
CITY          = [Noida Sector 18]
YEAR_OPENED   = [2018]
MEMBER_COUNT  = [500+]
PHONE         = [9876543210]
WHATSAPP      = [919876543210]
EMAIL         = [gym@email.com]
ADDRESS       = [Plot 12, Sector 18, Noida, UP 201301]
INSTAGRAM     = [@gymhandle]

PRIMARY_COLOR = [#1A3A2A]        ← Deep Forest Green
ACCENT_COLOR  = [#C9A84C]        ← Champagne Gold
FONT_HEADING  = Clash Display    ← Required
FONT_BODY     = Satoshi          ← Required

LOGO_FILE     = [logo.png]
SERVICES      = [Weight Training, Cardio Zone, Personal Training, Yoga,
                 Locker Room, Free Parking, Diet Counseling, Steam Room]
TIMINGS_WD    = [Monday–Saturday: 5:30 AM – 10:00 PM]
TIMINGS_SUN   = [Sunday: 7:00 AM – 2:00 PM]
USP_1         = [AC Gym Floor]
USP_2         = [Certified Trainers]
USP_3         = [Free Diet Consultation]
USP_4         = [Operating Since YEAR_OPENED]
PRICE_BASIC   = [999]
PRICE_PRO     = [1499]
PRICE_ELITE   = [2499]
TRAINER_1_NAME = [Trainer Name]
TRAINER_1_SPEC = [Strength & Conditioning]
TRAINER_2_NAME = [Trainer Name]
TRAINER_2_SPEC = [Cardio & Fat Loss]
TRAINER_3_NAME = [Trainer Name]
TRAINER_3_SPEC = [Yoga & Mobility]
```

---

## 🎯 PROJECT VISION

Build a **sophisticated, editorial-grade single-page gym website** for [GYM_NAME] in [CITY].

This is NOT a typical Indian gym website. This is a **luxury fitness club experience** — like Equinox meets a boutique hotel lobby. Think clean lines, generous whitespace, champagne gold on deep forest green, horizontal scroll panels, split-screen elegance, and magnetic cursor hover effects. Every interaction should feel intentional and refined.

The aesthetic language: **calm authority, tasteful opulence, effortless cool.**

**Non-negotiables:**
- Split-screen layouts wherever possible (image left / text right and vice versa)
- Horizontal scroll panel for Services section
- Magnetic hover effect on all CTA buttons
- Gold accent lines / dividers throughout
- Generous whitespace — let sections breathe
- Dark Forest Green sections alternating with Near-White sections

---

## 🛠 TECH STACK

```
Framework   : React 18 + TypeScript
Styling     : Tailwind CSS + Custom CSS Variables
Animations  : Framer Motion (scroll, entrance, magnetic)
Fonts       : Clash Display (headings) + Satoshi (body)
             Load via: https://api.fontshare.com/v2/css?
             f[]=clash-display@600,700&f[]=satoshi@400,500&display=swap
Icons       : Lucide React
Performance : Lazy loading, WebP images, code splitting
SEO         : Meta tags, OpenGraph, Local Business Schema
```

---

## 🌐 GLOBAL DESIGN SYSTEM

### Typography
```
Display / H1  → Clash Display 700, 76px desktop / 44px mobile, letter-spacing: -0.02em
H2 Titles     → Clash Display 600, 52px desktop / 32px mobile, letter-spacing: -0.01em
H3 Cards      → Clash Display 600, 22px
Body          → Satoshi 400, 16px, line-height: 1.75
Labels/Caps   → Satoshi 500, 11px, uppercase, letter-spacing: 0.18em
Price Display → Clash Display 700, 48px, accent color
```

### Color System (CSS Variables)
```css
--primary     : #1A3A2A    /* Deep Forest Green */
--primary-mid : #243D2F    /* Slightly lighter green for cards */
--accent      : #C9A84C    /* Champagne Gold */
--accent-soft : #C9A84C22  /* Gold at 13% for subtle washes */
--bg-light    : #F5F2EC    /* Warm off-white — main light bg */
--bg-warm     : #EDE9E0    /* Slightly darker warm section bg */
--bg-dark     : #111A14    /* Near-black dark sections */
--text-dark   : #0F1A12    /* Near-black body text on light */
--text-light  : #F5F2EC    /* Off-white text on dark */
--text-muted  : #7A8A7D    /* Muted body text on light bg */
--text-gold   : #C9A84C    /* Gold accent text */
--border-light: rgba(26,58,42,0.12)   /* Subtle border on light sections */
--border-gold : rgba(201,168,76,0.35) /* Gold borders */
--border-dark : rgba(245,242,236,0.08)/* Subtle border on dark sections */
```

### Section Rhythm — ALTERNATING SCHEME
```
Section 1 (Hero)     → DARK (--bg-dark)
Section 2 (Services) → LIGHT (--bg-light)
Section 3 (Stats)    → DARK (--primary) — full green
Section 4 (About)    → LIGHT (--bg-warm)
Section 5 (Timings)  → DARK (--bg-dark)
Section 6 (Pricing)  → LIGHT (--bg-light)
Section 7 (Testimonials) → DARK (--primary)
Section 8 (Contact)  → LIGHT (--bg-warm)
Section 9 (Location) → DARK (--bg-dark)
Section 10 (Footer)  → DARK (#0A1210 — deepest)
```

### Reusable Components

**Magnetic Button (Primary)**
```
Background: --accent (Champagne Gold)
Text: --primary (Deep Green)
Font: Satoshi 500, 14px, uppercase, letter-spacing 0.12em
Padding: 18px 40px
Border-radius: 0px (sharp corners — luxury feel)
Magnetic effect: on mousemove, translate button ±12px following cursor
Hover: background slightly brightens, subtle box-shadow in gold
```

**Ghost Button (Secondary)**
```
Background: transparent
Border: 1.5px solid --accent
Text: --accent
Same magnetic effect
Hover: background --accent-soft fill (0.4s transition)
```

**Gold Divider Line**
```
1px horizontal line
Color: --accent at 60% opacity
Width: varies (40px decorative / full section width)
Always present between badge and section title
```

**Section Badge**
```
Small uppercase label
Font: Satoshi 500, 10px, letter-spacing 0.2em
Color: --accent
Left: short 24px gold line
No pill/border — just gold text with line prefix
Example: ——— WHAT WE OFFER
```

**Glass Card (for dark sections)**
```
Background: rgba(245,242,236,0.04)
Backdrop-filter: blur(16px)
Border: 1px solid var(--border-dark)
Border-radius: 2px (almost sharp — editorial)
```

**Editorial Card (for light sections)**
```
Background: white
Border: 1px solid var(--border-light)
Border-radius: 2px
Bottom border on hover: 2px solid --accent (slides in from left, 0.3s)
Hover: translateY(-4px), box-shadow 0 12px 40px rgba(26,58,42,0.08)
```

### Standard Scroll Animation
```js
// Framer Motion — apply to every section
initial: { opacity: 0, y: 24 }
whileInView: { opacity: 1, y: 0 }
transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] }
viewport: { once: true, margin: "-60px" }
// Stagger children: 0.08s delay each
```

---

## 📦 LOADING SCREEN

**Duration:** 1.8 seconds

**Visual:**
- Background: --bg-dark
- Center: [GYM_NAME] in Clash Display, large, --accent (Champagne Gold) — fades + slides up
- Below: thin 1px horizontal progress bar in --accent color fills left to right
- Bar ends with a glowing gold tip
- Bottom-right corner: small "Vayra Digital Agency" in 10px Satoshi, muted
- Exit: entire screen fades out (0.5s ease)

---

## 🔵 NAVBAR

**Style:** Sticky. On light sections: white background + bottom border 1px --border-light. On dark sections: transparent + glass blur. Detects section color automatically via Intersection Observer.

**Layout:**
```
LEFT  : [LOGO_FILE] 32px height + [GYM_NAME] in Clash Display 20px, --accent
CENTER: Nav links — Home | Services | About | Timings | Contact
RIGHT : "Join Now" (magnetic gold button, compact) + WhatsApp icon
```

**Nav Link Style:**
```
Font: Satoshi 500, 13px, uppercase, letter-spacing 0.1em
Default: --text-dark (on light) or --text-light (on dark)
Hover: --accent color
Underline: 1px solid --accent, slides from left (scaleX 0→1, 0.3s)
```

**Mobile (< 768px):**
```
Hamburger: gold lines → X (rotate + fade, 0.3s)
Drawer: slides from RIGHT, full height
Background: --bg-dark with forest green gradient tint
Links: stagger fade-in 0.06s each, large Clash Display size
Bottom: "WhatsApp Us" gold button pinned
```

**Floating WhatsApp Button:**
```
Fixed bottom-right, always visible
Shape: 56px circle
Background: --accent (Champagne Gold)
Icon: WhatsApp in --primary (Deep Green)
Border: 2px solid --primary
Hover: scale(1.06), slight rotation (-5deg)
No pulse — too flashy for this aesthetic
Tooltip: "Chat on WhatsApp" — appears on hover, Satoshi 12px
Link: https://wa.me/[WHATSAPP]
```

---

## 🎬 SECTION 1 — HERO (Full Viewport, Dark)

**Layout:** Full screen, split composition — content left 55%, image right 45%

**Left Side:**
```
Top: Section badge — ——— [CITY]'S PREMIER GYM
H1 LINE 1: [GYM_NAME]
            Clash Display 700, 80px desktop / 44px mobile
            Color: --text-light (white)
H1 LINE 2: [TAGLINE]
            Clash Display 700, same size
            Color: --accent (Champagne Gold)

Each word: slide up from y:40, staggered 0.1s

Below H1: thin 1px gold horizontal line (60px wide)

Subtext: "Certified trainers. [USP_1]. Real results."
          Satoshi 400, 17px, --text-light at 65% opacity

CTA ROW:
  → "Start Training Today" (gold magnetic button)
  → "Explore Facility" (ghost magnetic button)

Social Proof: ⭐ [MEMBER_COUNT] Members  ·  Est. [YEAR_OPENED]
              Satoshi 500, 12px, --accent
```

**Right Side (Desktop only):**
```
Large editorial-style photo: dark gym interior, dramatic lighting
No border-radius — bleeds to the right edge of viewport
Vertical gold line (2px, --accent, 80px tall) on left edge of image
Subtle Ken Burns: scale 1.0 → 1.05 over 14s loop
On scroll: slight parallax (image moves at 0.85x scroll speed)
```

**Background (full section):**
```
Color: --bg-dark
Fine grain texture PNG at 4% opacity
Bottom edge: thin 1px --accent line (divider before next section)
```

**Scroll Indicator:**
```
Bottom left (NOT center) — more editorial
Text: "SCROLL" in Satoshi 10px, uppercase, gold
Below: animated thin vertical line (height 24px, bounces down)
Fades after 80px scroll
```

*Photo placeholder: Search Unsplash: "luxury gym interior moody lighting" — Mark: // REPLACE_WITH_CLIENT_PHOTO*

---

## 💪 SECTION 2 — SERVICES (Light, Horizontal Scroll Panel)

**Section Badge:** ——— WHAT WE OFFER
**Title:** "Every Tool. Every Edge." (last word in --accent)

**Layout:** Standard intro, then **HORIZONTAL SCROLL CONTAINER**

```
Intro row (above scroll):
  Left: H2 title
  Right: short para text about services + "See All →" link in gold

Horizontal Scroll Container:
  Width: overflows to right (no right padding on container)
  Display: flex, gap: 28px
  Scroll: smooth, mouse wheel horizontal via JS (+ drag scroll)
  Show partial last card to communicate scrollability
  Scrollbar: hidden (custom thin gold scrollbar on desktop)
```

**Each Service Card (vertical, 280px wide × 360px tall):**
```
Top 60%: Service photo (full bleed, object-fit: cover)
         Hover: brightness increases 10%, scale 1.03 (overflow hidden)
Bottom 40%: White background
         → Gold top border: 2px, full width
         → Icon: Lucide, 20px, --accent
         → Service name: Clash Display 600, 18px, --text-dark
         → 1-line description: Satoshi 400, 13px, --text-muted

Card hover: translateY(-6px), shadow 0 20px 50px rgba(26,58,42,0.12)
```

*Unsplash photo terms per service: "barbell weight room moody" / "treadmill gym" etc.*
*Mark all: // REPLACE_WITH_CLIENT_PHOTO*

---

## 📊 SECTION 3 — STATS (Full Green, Dark)

**Background:** --primary (Deep Forest Green) solid
**Layout:** 4 columns with gold vertical dividers

**Stats:**
1. Since [YEAR_OPENED] — "Years of Excellence"
2. [MEMBER_COUNT] — "Happy Members"
3. 10+ — "Certified Trainers"
4. [SERVICES count] — "Services Offered"

```
Number style: Clash Display 700, 72px, --accent (gold)
Label style:  Satoshi 400, 13px, --text-light at 70%
Divider:      1px solid rgba(201,168,76,0.25)

Count-up animation on scroll: 0 → final, 2.2s ease-out

Background texture: diagonal line pattern at 3% opacity (like a premium notepad)
```

---

## ℹ️ SECTION 4 — ABOUT (Light, Split Screen)

**Section Badge:** ——— OUR STORY
**Title:** "More Than a Gym. A Community."

**Layout:** True 50/50 split screen, desktop only

**LEFT — Image Column:**
```
Main photo: full height of section, no border-radius, bleeds to left viewport edge
On this photo (bottom overlay):
  - Dark gradient: transparent → --bg-dark (bottom 40%)
  - Floating card (bottom-left of image):
    Background: --accent (gold)
    Text: "Est. [YEAR_OPENED]" — Clash Display large, --primary (green)
    Below: "Trusted by [MEMBER_COUNT]+ members" — Satoshi 12px
Scroll animation: photo slides in from left (x: -30 → 0)
```

**RIGHT — Content Column:**
```
Padding: 80px left, centered vertically

Section badge + H2 title

Body para: "[GYM_NAME] has been the fitness home of [CITY] since [YEAR_OPENED]."
           1 short paragraph about the gym's philosophy.

4 USP rows (not bullet points — editorial rows):
  Each row: gold left border 2px | Icon | USP text
  Entrance: slide in from right, staggered 0.1s

Quote block:
  "We don't just build bodies. We build discipline."
  Left border: 3px solid --accent
  Font: Clash Display 600, italic, 20px, --primary
  Background: --accent-soft (subtle gold wash)
  Padding: 20px 24px

CTA: "Join Our Community" (magnetic gold button)
```

*Photo placeholder: Unsplash "luxury gym interior mirror" — Mark: // REPLACE_WITH_CLIENT_PHOTO*

---

## ⏰ SECTION 5 — TIMINGS (Dark, Split Screen)

**Section Badge:** ——— WE'RE OPEN
**Title:** "Ready When You Are"

**Layout:** Photo Left (55%) + Timing Card Right (45%)

```
LEFT: Dark gym morning photo, full height
      CSS mask: linear-gradient(to right, transparent 50%, --bg-dark 100%)
      Photo bleeds left

RIGHT: Glass timing card
  Background: rgba(245,242,236,0.04), border: 1px --border-dark
  Border-left: 2px solid --accent

  Header: Clock icon (animated — second hand in CSS) + "HOURS" label in gold

  Timing Table:
    Day column: Satoshi 500, uppercase, --text-light
    Time column: Clash Display 600, 18px, --accent
    Row hover: --accent-soft background (0.2s)
    Row separator: 1px dashed rgba(201,168,76,0.2)

  Days:
    Monday – Saturday  |  [TIMINGS_WD]
    Sunday             |  [TIMINGS_SUN]

  Footer: "Closed on National Holidays" — italic, muted, 12px

  CTA below card: "Visit Us Today" (ghost button in gold)
```

---

## 💰 SECTION 6 — PRICING (Light)

**Section Badge:** ——— MEMBERSHIP
**Title:** "Pick Your Plan"

**Layout:** 3 cards side by side (desktop), stacked (mobile)
**Center card** = Most Popular = elevated + gold border + forest green background

**Toggle:** Monthly / Yearly
```
Toggle style: pill toggle, --primary background, --accent slider
Yearly: shows "Save 15%" gold badge on each card
Prices animate on toggle: count-down effect (Framer Motion)
```

**PLAN 1 — Basic (Left):**
```
Background: white, border: 1px --border-light
Price: Clash Display 700, 44px, --text-dark
Features: Satoshi 400, 14px, checkmark in --accent / cross in --text-muted
CTA: Ghost button (green border, green text)
```

**PLAN 2 — Pro (Center, Highlighted):**
```
Background: --primary (Deep Forest Green)
Scale: 1.04, z-index above others
Border: 2px solid --accent (Champagne Gold)
Floating badge: "★ Most Popular" — gold pill, above card
Price: Clash Display 700, 44px, --accent (gold)
Features: --text-light with gold checkmarks
CTA: Magnetic gold button (full width)
```

**PLAN 3 — Elite (Right):**
```
Background: white, border: 1px --border-light
Gold accent line at top: 3px full-width
Price: --text-dark, same as Basic
CTA: Ghost button (green border)
```

**Below Cards:**
```
Reassurance strip (centered):
  🔒 No hidden charges  ·  📞 Call to enquire  ·  💬 WhatsApp Us
  Satoshi 400, 13px, --text-muted
```

---

## ⭐ SECTION 7 — TESTIMONIALS (Dark, Full Green)

**Section Badge:** ——— MEMBER STORIES
**Title:** "Real People. Real Results."

**Background:** --primary (Forest Green)
```
Floating oversized quotation mark: Clash Display, 400px, --accent at 6% opacity (background)
```

**Layout:** Auto-scroll carousel, 3 cards desktop / 1 mobile

**Each Card (Glass, dark):**
```
Background: rgba(245,242,236,0.06), border: 1px --border-dark
Border-left: 3px solid --accent
Padding: 32px

Stars: ★★★★★ in --accent
Quote: Satoshi 400 italic, 15px, --text-light
Member: Clash Display 600, 16px, --text-light + duration in --accent, 12px
```

**Default testimonials (replace with real):**
```
"Best gym in [CITY]! The trainers are certified and really motivating. Lost 8kg in 3 months!"
— Rahul S., Member since 6 months

"Clean facility, AC gym, and the diet plan they gave me was totally free and very helpful."
— Priya M., Member since 1 year

"Joined for weight training and now I feel completely transformed. Highly recommend!"
— Amit K., Member since 8 months
```

**Google Rating Strip (above carousel):**
```
Google logo + "4.9 ★" + "Based on 100+ reviews"
Background: rgba(201,168,76,0.08) — subtle gold pill
Bounce animation on scroll-enter
```

---

## 📞 SECTION 8 — CONTACT (Light, Split Screen)

**Section Badge:** ——— GET IN TOUCH
**Title:** "Start Your Journey Today"

**Layout:** 50/50 split — Info Left, Form Right

**LEFT — Contact Details:**
```
Background: --primary (Deep Forest Green)
Padding: 60px 48px

Each contact row:
  Icon: --accent (gold), 20px
  Label: Satoshi 500, 11px, uppercase, gold
  Value: Satoshi 400, 15px, white
  Bottom border: 1px dashed rgba(201,168,76,0.2)
  Hover row: --accent-soft background

Items:
  📞 [PHONE] — tap to call
  💬 [WHATSAPP] — wa.me/[WHATSAPP]
  📧 [EMAIL] — mailto
  📍 [ADDRESS]
  📸 [INSTAGRAM]
```

**RIGHT — Contact Form:**
```
Background: white
Padding: 60px 48px

Fields:
  Full Name (text)
  Phone Number (tel)
  "I'm interested in..." (dropdown, auto-populates from [SERVICES])
  Message (textarea, 3 rows)

Field style:
  Border: none, border-bottom: 1.5px solid --border-light only
  Focus: border-bottom → --accent (gold), glow 0 2px 8px --accent-soft
  Label: floats above on focus (floating label animation)
  Font: Satoshi 400, 15px

Submit: "Send Message →" — full-width magnetic gold button

On success: green checkmark + "We'll call you within 24 hours! 💪"
On error: field shake + red border-bottom
```

---

## 🗺 SECTION 9 — LOCATION (Dark)

**Title:** "Find [GYM_NAME]"

```
Map Container:
  Google Maps iframe for [ADDRESS]
  Dark-themed map (dark style JSON)
  Height: 400px, full width
  Border-radius: 2px (sharp)
  Border: 1px solid --border-gold

Info strip ABOVE map:
  Left: 📍 [ADDRESS]
  Right: "Get Directions →" (gold ghost button)
  Background: --primary
  Padding: 16px 24px
```

---

## 🔻 SECTION 10 — FOOTER (Deepest Dark)

**Background:** #0A1210 (deepest dark, near black green)
**Top border:** 1px solid --accent

**Layout:** 3 columns desktop, stacked mobile

```
LEFT:
  Logo + [GYM_NAME] in Clash Display, --accent
  Tagline: Satoshi italic, --text-muted
  Short 1-line about

CENTER:
  Section label: ——— QUICK LINKS (gold)
  Links: Home | About | Services | Timings | Contact
  Link style: Satoshi 400, 14px, --text-light, hover → --accent
  Instagram: icon + [INSTAGRAM], tap to open

RIGHT:
  Section label: ——— FOLLOW US
  4 square Instagram-style photos in 2×2 grid (40% brightness default)
  Hover: full brightness + gold border appears
  Click: opens [INSTAGRAM]

Bottom bar:
  Left: © [year] [GYM_NAME]
  Right: "Website by Vayra Digital Agency" — "Vayra Digital Agency" is gold + clickable
  Separator: 1px --border-dark above
```

---

## 🌀 ANIMATION SUMMARY (Standard Package — Corporate Fitness)

**Animates:**
- ✅ Every section: fade-up on scroll (Framer Motion)
- ✅ Horizontal scroll: Services section drag + wheel scroll
- ✅ Magnetic buttons: cursor-follow translate on all CTAs
- ✅ Hero text: word-by-word slide up with stagger
- ✅ Stats: count-up on scroll entry
- ✅ Navbar: detects section background, switches style
- ✅ Split-screen images: slide in from edge on scroll
- ✅ Pricing toggle: price count-down animation
- ✅ Testimonials: auto-carousel
- ✅ Contact form: floating labels, success animation
- ✅ Cards: lift + gold bottom border on hover (slides in from left)

**Does NOT animate (performance):**
- ❌ No Three.js / 3D
- ❌ No particles
- ❌ No parallax (too distracting for this aesthetic)
- ❌ No custom cursor
- ❌ No page transitions

---

## 📱 MOBILE RULES

```
All split-screens collapse to single column (image top, content below)
Horizontal scroll section: becomes vertical card grid (2 columns)
Hero: right-side image becomes full-bleed background at 30% opacity
Font sizes: H1 44px, H2 30px, body 15px
Buttons: full-width on mobile
Navbar: gold hamburger → slide drawer from right
Pricing cards: stacked vertically, Pro plan appears first (most popular)
Magnetic effect: DISABLED on mobile (uses standard hover instead)
Touch-friendly: all tap targets minimum 44px
WhatsApp button: always visible, gold circle
```

---

## 🔍 SEO SETUP

```html
<title>[GYM_NAME] – [TAGLINE] | [CITY]</title>
<meta name="description" content="[GYM_NAME] in [CITY] — [USP_1], [USP_2], [USP_3]. Join today!">
<meta property="og:title" content="[GYM_NAME] – [TAGLINE]">
<meta property="og:image" content="/og-image.jpg">
<meta property="og:description" content="[CITY]'s premier luxury fitness club.">

<!-- Local Business Schema -->
<script type="application/ld+json">
{
  "@type": "HealthClub",
  "name": "[GYM_NAME]",
  "address": "[ADDRESS]",
  "telephone": "[PHONE]",
  "openingHours": ["Mo-Sa", "Su"]
}
</script>
```

---

## ✅ FINAL CHECKLIST — STANDARD PACKAGE (CORPORATE FITNESS)

- [ ] All [BRACKETED] values replaced with client data
- [ ] Clash Display + Satoshi fonts loading correctly
- [ ] Forest Green / Gold color system applied throughout
- [ ] Logo displaying in navbar
- [ ] WhatsApp button opens correct number (wa.me/[WHATSAPP])
- [ ] Horizontal scroll (Services) working on desktop + mobile
- [ ] Magnetic button effect working on all CTAs
- [ ] Stats count-up triggering on scroll
- [ ] Split-screen layouts correct on desktop, stacked on mobile
- [ ] Pricing toggle (monthly/yearly) working + prices animate
- [ ] Testimonial carousel auto-scrolling + swipe working
- [ ] Contact form working + success animation
- [ ] Google Maps correct address
- [ ] All contact details correct
- [ ] Instagram link working
- [ ] Section background alternating correctly (dark/light)
- [ ] Mobile tested — all sections clean and readable
- [ ] Page speed under 3.5s
- [ ] Meta title + description set
- [ ] Footer: "Website by Vayra Digital Agency" present

---

## 📦 WHAT'S INCLUDED — STANDARD PACKAGE (CORPORATE FITNESS)

**✅ Included:**
- 8–10 polished sections with alternating dark/light scheme
- Clash Display + Satoshi typography system
- Forest Green + Champagne Gold luxury color palette
- Horizontal scroll Services panel
- Magnetic hover effect on all CTA buttons
- Split-screen layouts (Hero, About, Timings, Contact)
- Framer Motion scroll animations throughout
- WhatsApp floating button (gold + green, always visible)
- Google Maps embed with dark theme
- Contact form with floating labels + validation
- Pricing section with monthly/yearly toggle
- Testimonials carousel (auto-scroll + swipe)
- Loading screen with gold progress bar
- Glass navbar with section-aware styling
- Count-up stats
- Full mobile responsive
- SEO meta tags + schema

**❌ Not Included:**
- 3D / Three.js
- Custom cursor
- Parallax effects
- Photo gallery / lightbox
- FAQ section
- Trainer profiles section
- Photo gallery lightbox

---

*Template by Vayra Digital Agency — Noida's AI-Powered Digital Agency*
*Built for sophistication. Designed for impact. Delivered with ele