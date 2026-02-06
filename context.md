# OLIM — Awareness Trainer für den ÖPNV

## Vision

A web application that helps public transport staff (bus, rail, aviation) develop empathy-driven competence for supporting passengers experiencing mental health challenges. The platform reframes the premise from "managing difficult situations" to "understanding what passengers experience and how I can help."

## Core Concept

### Target Users
- Frontline public transport employees (drivers, conductors, station staff, cabin crew)
- Accessed via personal login (email + password)

### Content Structure: ~20 Thematic Modules
Each module covers a mental health topic (e.g., anxiety disorders, psychosis, depression, PTSD, substance use disorders, etc.) and follows a four-step structure:

1. **Overview** — What is this condition? What does the person experience? (Person-first framing, not "what problems does this cause for you")
2. **Contact Stories** — Short video narratives (60–120s) from people with lived experience, focused on recovery, everyday life, and competence. This is the centerpiece of each module, not a side element.
3. **Branching Scenarios** — Interactive decision-based simulations set in realistic transport situations. Learners make choices and see consequences. Replaces points-and-badges gamification to avoid trivialization.
4. **Reflection Quiz** — Short knowledge check, but framed as reflection ("What would you do?") rather than pure recall.

### Module Completion & Certification
- A core set of mandatory modules (covering the most stigmatized conditions: psychosis, schizophrenia, substance use) must be completed by all users
- Additional elective modules available for breadth
- After completing all mandatory + a minimum number of electives (~10 total), users earn a certificate
- Certificate is a milestone, not the goal — post-certification engagement is where behavioral change is reinforced

### Post-Certification: Sustained Engagement
- **Structured spaced repetition**: scenario refreshers, reflection prompts, and behavioral nudges at intervals (1, 7, 14, 28+ days)
- **Community / Info-Chat**: peer exchange, not passive newsletters
- Optional: facilitated virtual sessions (60–90 min) for discussion and role-play

### Outreach & Motivation Channels
- Street promotion campaigns
- Advertising within public transport (posters, screens, ticket machines)
- Direct peer-to-peer outreach among staff
- Integration with ticket purchase flows
- Non-digital media (flyers, break-room materials)

## Key Design Principles (Research-Grounded)

1. **Person-first framing**: Modules lead with the passenger's experience, never with "problems they cause." Avoids activating the dangerousness stereotype.
2. **Contact-based education as core**: Authentic lived-experience stories are the primary mechanism for attitude change (3x more effective than education alone).
3. **Practice over knowledge**: Branching scenarios close the knowing-doing gap that pure e-learning cannot bridge.
4. **No trivializing gamification**: No points, badges, or leaderboards. Engagement comes from meaningful narrative choices and emotional resonance.
5. **Spaced reinforcement over one-shot completion**: Post-training engagement is structured, not passive.
6. **Measure behavior, not just completion**: Long-term success is tracked via behavioral change, not quiz scores.

## App Name & Language

- **Display name**: "OLIM — Awareness Trainer"
- **UI language**: German
- **Branding**: Calming, professional palette — teal/blue-green tones with warm accents

## Demo Modules (ordered by prevalence)

1. **Depression** — most common (~8% 12-month prevalence in DE)
2. **Angststörungen** — second most common (~15% lifetime, ~7% 12-month)
3. **Alkoholabhängigkeit** — ~3% 12-month prevalence, high stigma

Each module has all 4 steps fully playable with realistic ÖPNV scenarios.

## Tech Stack (Prototype)

- **Frontend**: React + TypeScript + Vite
- **Styling**: Tailwind CSS v4
- **Routing**: React Router
- **State**: localStorage only (click-demo, no real auth/backend)
- **Deployment**: Netlify-compatible static build (SPA with _redirects)

## Prototype Scope

Click-demo of the core user journey:
- Mock login screen (any credentials work)
- Dashboard with module overview (3 playable, rest shown as locked/coming soon)
- Each demo module: Overview → Contact Story (placeholder) → Branching Scenario → Reflection Quiz
- Progress tracking (localStorage)
- Certificate screen (unlocked after completing all 3 demo modules)
- Responsive design (mobile-first)

## Out of Scope for Prototype
- Real authentication / backend
- Video content (placeholder cards)
- Full 20 modules (3 demo modules only)
- Spaced repetition system
- Admin panel
- Analytics / behavioral measurement
