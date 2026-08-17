# AQUA CRISIS

**Pakistan Clean Water Crisis — awareness, storytelling, and action**

**Live site:** [https://aquacrisis.vercel.app/](https://aquacrisis.vercel.app/)  
**Repo:** [https://github.com/daniyal-arqam/AquaCrisis](https://github.com/daniyal-arqam/AquaCrisis)

AQUA CRISIS is a campaign website about unsafe drinking water in Pakistan. It is built as a single, guided experience: first the national emergency, then one household’s day, then the engineering response, and finally a way to pledge support.

The site is not a news article and not a donation portal first. It is a narrative walkthrough. Statistics sit next to a named person. Maps sit next to a filtration kiosk. A calculator sits next to a commitment form. The design stays dark, cyan-lit, and documentary in tone so the subject never feels like a marketing landing page.

---

## The story the site tells

The campaign opens with a hard fact: **29 million Pakistanis drink contaminated water every day.** From there, the page does not stay in the abstract. It asks the visitor to walk a day with **Parveen**, a 34-year-old woman in rural **Tharparkar, Sindh**.

Her story is told in three chapters. Each chapter has a time of day, a distance, a quote in her voice, and a few numbers that make the cost of water fetching concrete.

### Chapter 1: The 4-Kilometer Walk

Before sunrise, Parveen leaves home with two metal *matkas*. The round trip is about **4.2 km** over rocky, unpaved tracks to a brackish open well shared with livestock. She carries roughly **20-22 kg** of water on her head.

> “If I wake up late, the water in the well becomes thick with mud from animals. We drink what is available, even when it tastes like salt and rust.”

This chapter is about labor that never appears in GDP figures: **4.5 hours a day** spent fetching water that is still unsafe to drink.

### Chapter 2: The Unseen Cost

The second chapter turns from the well to the household. Chronic spinal pain is part of Parveen’s life. The heavier cost is paid by her daughter **Ayesha**, 11, who left primary school to help carry water.

> “My daughter wanted to become a teacher. Instead, her hands are calloused from carrying heavy buckets before she has even learned to read fluently.”

Here the site widens the lens: girls out of school, women with chronic injury, families spending a large share of income on waterborne illness. The point is not pity. It is that contaminated water is also a schooling crisis and a women’s health crisis.

### Chapter 3: The Hope: Solar Filtration

The last chapter is set 150 meters from home. In late 2024, a **solar-powered reverse osmosis kiosk** is commissioned in the village. Twelve panels, groundwater extraction, arsenic and salinity stripped out, about **10,000 liters** of drinking water a day. Villagers do not pay per liter.

> “For the first time in my life, my children drink water that doesn’t make them sick. Ayesha is back in class this month.”

The walk drops by about **96%**. Child sickness in the household falls sharply. Chapter 4 is left unwritten on purpose — the site asks the visitor to help write it.

Audio narration is available on each chapter quote (browser text-to-speech), so the story can be heard as well as read.

---

## How the page is structured

The experience is linear. Each section answers the previous one.

| Section | What it does |
| --- | --- |
| **Hero** | States the emergency, with live-feeling metrics (water purified today, active solar RO stations, villages reached) and two paths: join the movement, or read the story. |
| **The Reality in Numbers** | Three expandable cards sourced from PCRWR, UNICEF, and WHO: ~80% of tested sources unsafe, 53,000+ child deaths a year from waterborne disease, 40% of hospital admissions tied to dirty water. |
| **A Walk in Her Shoes** | Parveen’s three chapters, described above. |
| **Solar Hubs Map** | Interactive map of filtration sites across Sindh, Punjab, Balochistan, Khyber Pakhtunkhwa, and Gilgit-Baltistan — active, under construction, or proposed. Each hub shows yield, beneficiaries, and TDS before/after. |
| **Solution Blueprint** | A three-pillar model: IoT water testing and mapping → off-grid solar RO kiosks → local women and youth as operators. |
| **Impact Calculator** | Converts a monthly or one-time pledge into liters of water, children protected, medical savings, and walking hours saved. |
| **Commitment** | Name, contact, support type (monthly donor, advocate, volunteer, corporate sponsor), and an optional dedication. Contact details stay private in Firestore. |
| **AI Water Assistant** | Optional Gemini-powered helper for questions about the crisis and the proposed response. |

A sticky header keeps the crisis line visible: *29 million Pakistanis drink contaminated water every day.*

---

## Why it looks the way it does

The visual language is meant to feel like a field briefing, not a charity brochure.

- Deep navy (`#050B14`) background, cyan accents, Space Grotesk headlines
- Water-ripple canvas behind the hero
- Source badges on every major statistic
- Quotes set as oral testimony, not captions
- Maps and calculators so the visitor can *locate* and *quantify* the response, not only feel it

Data on the site is framed as verifiable national reporting (PCRWR, UNICEF, WHO). The Parveen chapters are documentary-style storytelling: a named, situated day that stands in for the pattern of rural water fetching across Sindh and similar districts.

---

## Tech stack

- **React 19** + **TypeScript** + **Vite**
- **Tailwind CSS** for the campaign UI
- **Firebase / Firestore** for water commitments
- **Google Gemini** (`@google/genai`) for the in-site assistant
- **Express** server for local/production serving and API routes
- Deployed on **Vercel**: [aquacrisis.vercel.app](https://aquacrisis.vercel.app/)

---

## Run locally

**Prerequisite:** Node.js

1. Install dependencies:

   ```bash
   npm install
   ```

2. Copy `.env.example` to `.env.local` and fill in values. Never commit `.env.local`.
   - `GEMINI_API_KEY` — server-only, for the AI water assistant
   - `APP_URL` — e.g. `http://localhost:3000`
   - `VITE_FIREBASE_*` — Firebase web config (see `.env.example`)

3. Start the app:

   ```bash
   npm run dev
   ```

On Vercel, add the same variables in **Project Settings → Environment Variables**. Do not put keys in the repo.

---

## Security (pledges and secrets)

Contact details from **Join the Movement** are private.

| Where | What is stored | Who can see it |
| --- | --- | --- |
| Firestore `commitments` | Name, email, phone, pledge | You, in [Firebase Console](https://console.firebase.google.com/project/amplified-unity-bbcl8/firestore) only |
| Firestore `publicPledges` | Name, city, pledge type, amount, message | Public advocates wall |
| `/api/commitments` | Same as public pledges | No email or phone |

After pulling these rules, **publish them** in Firebase Console → Firestore → **Rules**. GitHub does not apply rules by itself.

Do not commit:

- `.env` / `.env.local`
- `firebase-applet-config.json`
- service-account JSON or `.pem` / `.key` files

`GEMINI_API_KEY` must stay server-side (no `VITE_` prefix). The Firestore schema is in `firebase-blueprint.json`.

---

## Purpose

AQUA CRISIS exists to make Pakistan’s clean-water emergency feel specific: a well at 4:30 AM, a daughter out of school, a solar kiosk 150 meters from home. If the visitor leaves with one image, it should be Parveen’s walk and the fact that the walk does not have to stay that long.

**Visit the live campaign:** [https://aquacrisis.vercel.app/](https://aquacrisis.vercel.app/)
