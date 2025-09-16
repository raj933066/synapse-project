# Synapse - Digital Mental Health Platform Design Guidelines

## Design Approach
**Reference-Based Approach**: Drawing inspiration from modern healthcare and wellness platforms like Headspace, BetterHelp, and Calm, combined with productivity tools like Notion for the admin interface. The design prioritizes trust, accessibility, and emotional safety while maintaining professional credibility.

## Core Design Principles
- **Safety First**: Calming, non-triggering visual elements that promote mental wellness
- **Accessibility**: WCAG 2.1 AA compliant with strong contrast ratios and inclusive design
- **Trust & Privacy**: Professional aesthetic that communicates confidentiality and security
- **Multi-Modal Support**: Seamless experience across anonymous and authenticated users

## Color Palette

### Primary Colors
- **Primary Blue**: 210 85% 45% - Professional, trustworthy, calming
- **Secondary Teal**: 180 70% 50% - Supportive, healing, balance

### Dark Mode
- **Background**: 220 15% 8% - Deep, comfortable darkness
- **Surface**: 220 10% 12% - Elevated content areas
- **Text Primary**: 0 0% 95% - High contrast readability

### Light Mode  
- **Background**: 0 0% 98% - Clean, medical white
- **Surface**: 0 0% 100% - Pure content containers
- **Text Primary**: 220 15% 20% - Professional dark text

### Accent Colors (Use Sparingly)
- **Success Green**: 145 65% 45% - Positive outcomes, progress
- **Warning Orange**: 35 85% 55% - Attention, caution (avoid triggering associations)
- **Gentle Purple**: 260 40% 65% - Mindfulness, reflection areas

## Typography
- **Primary**: Inter (Google Fonts) - Clean, accessible, professional
- **Secondary**: Source Serif Pro - For longer content, articles, resources
- **Monospace**: JetBrains Mono - Code, technical elements in admin

## Layout System
**Tailwind Spacing Primitives**: 2, 4, 6, 8, 12, 16
- Micro spacing: p-2, m-2 (form elements, buttons)
- Standard spacing: p-4, m-4, gap-4 (cards, sections)
- Large spacing: p-8, m-8 (page containers, major sections)
- Extra spacing: p-12, p-16 (hero sections, landing areas)

## Component Library

### Navigation
- **Clean header** with subtle shadows, sticky positioning
- **Breadcrumb navigation** for complex user journeys
- **Tab-based interfaces** for switching between chat, resources, appointments

### Forms & Interactions
- **Soft, rounded corners** (rounded-lg, rounded-xl) for approachable feel
- **Gentle hover states** with subtle color transitions
- **Progress indicators** for mental health assessments
- **Anonymous mode toggles** with clear visual states

### Data Display
- **Card-based layouts** with subtle shadows and borders
- **Dashboard widgets** with clean data visualization
- **Forum threading** with clear hierarchy and moderation states
- **Chat interfaces** with message bubbles and typing indicators

### Overlays & Modals
- **Crisis intervention modals** with immediate attention design
- **Appointment booking overlays** with calendar integration
- **Resource preview modals** for psychoeducational content

## Images & Media

### Hero Section
**Large hero image**: Diverse, abstract representation of mental wellness - soft gradients or nature scenes rather than people. Placement on landing page with overlay text.

### Content Images
- **Resource thumbnails**: Abstract, calming visuals for articles/videos
- **Avatar placeholders**: Geometric, non-identifying shapes for anonymity
- **Illustration style**: Soft, inclusive illustrations for onboarding and empty states

### Image Locations
- Landing page hero with gradient overlay
- Resource library thumbnails
- Empty state illustrations in chat/forum
- Background patterns in admin dashboard (subtle, non-distracting)

## Animations
**Minimal and Purposeful**:
- Gentle fade-ins for new content
- Smooth transitions between chat messages
- Subtle loading states for assessments
- Progress bar animations for onboarding

## Special Considerations
- **Crisis mode UI**: High-contrast, immediate-action design with prominent emergency contacts
- **Anonymous indicators**: Clear visual cues when users are in anonymous mode
- **Multi-language support**: Flexible layouts accommodating longer text in various languages
- **Mobile-first responsive**: Touch-friendly targets, thumb-reachable navigation

This design creates a safe, professional environment that builds trust while providing powerful mental health intervention tools.