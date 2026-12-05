# brain2heart.org — Full Site Content & Asset Inventory

> Captured 5 December 2026 from the live site (`https://brain2heart.org`), including every reachable page, the rendered text, the original image assets, and the site's font/colour tokens.
> This document is a working copy of the site's content for a rebuild or redesign. Text in blockquotes is verbatim from the site; notes in *italics* are observations, not site copy.

---

## 1. At a glance

| | |
|---|---|
| **Name** | brain2heart |
| **Tagline** | educate. empower. |
| **What it is** | Student-led, fiscally-sponsored 501(c)(3) non-profit founded April 2023 |
| **Focus** | Global health awareness, health/medicine education, mentorship for middle & high schoolers |
| **Audience** | Middle/high school students, parents, schools, chapter leads, volunteers, donors |
| **Reach (site claims)** | 17 states · 12 countries · 120–130+ members · 11 chapter locations |
| **Recognition** | Finalist, global Citizen Entrepreneurship Competition (top 13 project) |
| **Email** | brain2heartorg@gmail.com |
| **Social** | [LinkedIn](https://www.linkedin.com/company/brain2heart/) · [Instagram](http://instagram.com/brain2heartorg) |
| **Donate** | https://donate.hackplus.org/brain2heart-donate |
| **Platform** | Next.js (App Router, Turbopack), Tailwind, deployed on Vercel-style hosting |
| **Pages live** | `/` `/about` `/mentorship` `/chapters` `/meet` `/join` `/partner` `/jeopardy` `/donate` `/contact` `/blogs` |
| **Pages broken** | `/faq` (404) · `/placeholder` (404, used as the CTA target on the homepage) |

---

## 2. Brand & visual system

### Logo

![brain2heart logo](assets/photos/brain2heartlogo.61912955.webp)

Serif lowercase "brain" and "heart" in hot pink, split by an oversized, ornate ampersand-style numeral **2**. Soft pink glow behind the mark. Reads elegant and editorial rather than clinical.

### Typography

| Role | Font | Notes |
|---|---|---|
| Display / headings | **Cormorant** (serif) | High-contrast, literary, slightly old-world |
| Body / UI | **Outfit** (sans) | Geometric, modern, friendly |
| Fallbacks | system sans / system mono | — |

### Colour tokens found in the production CSS

| Hex | Where it reads |
|---|---|
| `#c32aa3` | Social/brand pink (also the Instagram/LinkedIn button colour) |
| `#f4e6e5` | Blush page wash |
| `#fdd3e1` | Light pink (logo glow, accents) |
| `#ddb0b1` | Dusty rose |
| `#e3e3db` | Warm stone / sage-neutral |
| `#6a7973` | Muted green-grey (supporting text / panels) |
| `#f9fafb` | Off-white background |
| `#000000` | Ink |

*The palette is already a soft, warm neutral set — blush, dusty rose, stone, muted green-grey — which is unusual and worth keeping in any redesign.*

### Voice & tone

- Earnest, first-person plural ("we", "our"), mission-forward.
- Short declarative fragments used as display headlines: "educate. empower.", "get involved.", "OUR impact.", "OUR CHAPTERS".
- Occasional lowercase styling for headlines; lots of periods for rhythm.
- Data-backed appeals (NIH statistics) mixed with personal quotes.

### Motion / decoration used today

- Infinite marquee text strips (`ABOUT US. ABOUT US.`, `17 States • 12 Countries • 120+ Members •`).
- Floating images (`float-right` portrait photos on About and Mentorship).
- Full-bleed animated GIF backgrounds on the homepage and footer (`/city.gif`, `/hands.gif`, `/emailfooter.gif`).
- Circular (`rounded-full`) team headshots.

---

## 3. Home page (`/`)

### Hero

> **educate. empower.**
>
> Our world starts with the youth. It is crucial to hone education and empowerment within the younger generations of our world today, so we can work towards being more equitable in the future.

CTA: **About Us** → `/about`

*Visual: full-viewport animated city GIF background, oversized serif headline, soft pink wash.*

### Featured event card — April Jeopardy Tournament Fundraiser

> Are you interested in participating in a Jeopardy Tournament with your friends? We have planned a Jeopardy tournament for middle and high schoolers to participate in! The money from the tournament will be used for brain2heart to continue the mentorship programs (in-person and virtual) for free.
>
> **Date:** April 12, 2025
> **Time:**
> - 10:00 AM – 1:30 PM EST **(HS)**
> - 4:00 PM EST – 7:30 PM EST **(MS)**
> **Cost:**
> - Pay at https://brain2heart.org/donate and email brain2heartorg@gmail.com to confirm payment.

CTA: **More Information** → `/placeholder` *(broken)*

*This event is from 2025 and is still the homepage's lead story — a strong signal the homepage needs a "current" content model (events, blog, impact stats).*

### Get involved

> **get involved.**
>
> **Our Mentorship Program** · **Join/Create a Chapter!** · **Join Our Team!**

*All three buttons point to `/placeholder` and 404. This is the single most damaging content bug on the site — the three primary conversion paths are dead.*

### Founder quote

![Group photo of brain2heart students holding handmade signs](assets/photos/brain2heartgroup.aab1d4b3.webp)

> "As someone who found it difficult to learn about health and medicine due to the scarcity of accessible resources, I wish to help students overcome the challenges they may encounter when trying to acquire knowledge about health and medicine, especially due to the limited availability of free learning resources."
>
> — **Sumin Yoon, Co-Founder & Co-President**

### Impact strip

> **OUR impact.**
>
> 17 States • 12 Countries • 120+ Members •

*(Repeats as a marquee. About page says "130+ members/students" — see inconsistencies.)*

### Mailing list

> **Stay in the loop.**
> Sign up for our mailing list to receive the latest updates regarding new events, blogs, and more!
>
> Email Address → **SIGN UP** → "Thank you!"

---

## 4. About (`/about`)

### Intro

> **ABOUT US.**
>
> We're brain2heart: a student led fiscally-sponsored 501(c)(3) non-profit organization founded in April 2023—by high school students, for high school students. brain2heart aspires to spread awareness about global health issues, educate young students on topics associated with health and medicine, and help bridge the gap between students and medical opportunities/experience.
>
> We strive to make a long lasting impact on the growing influence of the health industry across the country, while fostering a close-knit community within students that have a spike for various passions.

![Students in a science classroom](assets/photos/class.1bcad7e4.webp)

### Our mission

> In our society, the amount of children who live in underdeveloped communities with a lack of education has only increased. At the same time, our world has reaped the consequences of global health issues, which is changing day by day. We are in dire need of change to the current status quo. Together, brain2heart aims to spread health and medical awareness to unprivileged students and connect students to such opportunities.
>
> As a result, we empower students to take initiative: for themselves, and for the wellbeing of our future.

### Our Impact & Recognitions

- Finalist of global Citizen Entrepreneurship Competition (top 13 project)
- Reached 12 countries, 17 states, 130+ members/students
- 3 local chapters in New York, Pittsburgh, and Memphis
- Organized fundraisers for skin cancer and lung cancer

![Students making holiday crafts at a long table](assets/photos/art.5351c4d4.webp)

*The "3 local chapters" line is stale — the Chapters page lists 11 locations, including Alexandria, Egypt.*

---

## 5. Mentorship Program (`/mentorship`)

### Overview

> **Our Mentorship Program**
>
> The Brain2Heart Mentorship Program offers a unique learning opportunity for middle school students (and high school students) interested in the fields of healthcare and medicine. Students would engage in a 1:1 or team learning session with a dedicated mentor and have access to previous lesson recordings as well as Q&A sessions with professionals.
>
> Our mentors are mainly knowledgeable students that have taken college-level courses and will conduct weekly sessions with mentees via Zoom while providing a safe and interactive learning environment. Our program is completely free of cost to all participants as we put the educational opportunities of today's youth as the foundation point of Brain2Heart.

![Zoom slide titled "Chemical Equations" with a mentor on camera](assets/photos/chemicalequations.2d4e6f19.png)

### Program details

- **Spring Semester Sign-up deadline:** February 28th, 2025
- **Spring Semester Duration:** Starts on March 7th, 2025. End date will depend on the speed mentees and mentors work through the curriculum.
- **Flexible Schedule:** Mentees and mentors will be able to choose how often they will meet.
- **Learning Format:** Online via Zoom
- **Mentorship Safety:** All learning sessions are recorded by mentors and reviewed by our administration team, ensuring mentee safety and providing a resource for mentees to refer back to if needed.
- **Session Types:** 1:1 and Group Sessions

### Curriculum — first five units

1. Introduction to and Overview of Medicine
2. Basic Concepts of Biology
3. Basic Concepts of Chemistry
4. Introduction to Anatomy & Physiology
5. Basic First Aid

**Resource:** [Mentorship Program Information Document](https://docs.google.com/document/d/1BhZ0A6cWia2mL_NpORMaklBKMiqxy5S1gBobmg-i2p0/edit?tab=t.0)

### Become a mentee

> Sign up now to become a student! (Scroll more for mentor application)
> → [Become a Mentee!](https://docs.google.com/forms/d/e/1FAIpQLSeyxsPubHYL8DLhkDIdvcM5W-TFEByv0jd1xuJw3SRJ_RurOA/closedform)

### Become a mentor

> A mentor in brain2heart is someone who dedicates their time to help teach students about health and medicine. Through Zoom, mentors will have 1:1 or group sessions with students. Mentors will have their lessons created for them; they will just have to make sure that they are teaching their mentee effectively.
>
> Mentors will be able to receive volunteer hours and potentially receive the Presidential Volunteer Service Award (PVSA) if eligible (60% of hours must come from brain2heart).
>
> → [Become a Mentor!](https://docs.google.com/forms/d/e/1FAIpQLSeF_TbvRBWQye3SbxpgQVI0LKY8v85bWXfgJkMr1dHfRWS7hQ/closedform)

*Both application forms are Google Forms marked "closedform" — the 2025 spring cohort has closed, and there is no "next cohort" messaging on the page.*

---

## 6. Chapters (`/chapters`)

### Intro

> **OUR CHAPTERS**
>
> **every student deserves to make impact**
>
> At brain2heart, we believe in starting small, so our community can create remarkable change in healthcare education and awareness. Our chapters serve to be the small, but almighty atomic habits that piece us together as an organization, from all walks of life around the world.
>
> Join us in making a difference by joining or starting your local chapter (scroll more for details). In doing so, you may be able to help reach many young students' aspirations in the future. One chapter has the potential to impact so many young students, so let us start without hesitation.
>
> Scroll to learn more about our chapters and how to create a chapter!

### Chapter locations

| Chapter | Location | Type |
|---|---|---|
| Pittsburgh | Pittsburgh, PA | City Chapter |
| Memphis | Memphis, TN | City Chapter |
| San Diego | San Diego, CA | City Chapter |
| Brevard County | Brevard County, FL | County Chapter |
| Long Island | Long Island, NY | Regional Chapter |
| Chicago | Chicago, IL | City Chapter |
| Waynesville | Waynesville, MO | City Chapter |
| South Brunswick | South Brunswick, NJ | City Chapter |
| Alexandria | Alexandria, Egypt | City Chapter |
| Warrensburg | Warrensburg, MO | City Chapter |
| Rochester | Rochester, MN | City Chapter |

*Each card is labelled "`{name}` — City Chapter — `[name] Chapter Page`" and has no working destination; the template placeholders (`{name}`) are visible in the rendered text. Also note the list has grown to 11 while About still says 3.*

### Create a chapter

> There are many young students who lack the resources to learn more about their interests and aspirations in health/medicine. This seemingly insignificant setback can have major effects in their future. In fact, according to the [NIH](https://pmc.ncbi.nlm.nih.gov/articles/PMC9662240/), the percentage of medical school students with families in the highest quintile of household income has not fallen below 48% since the 1980s.
>
> On the other hand, the percentage of medical school students with families in the lowest quintile of household income has not risen above 5.5%. To bridge this gap, we have initiated our mentorship program, which is now available in-person with our chapters.
>
> Our chapters are typically partnered with the areas' local libraries or schools for the mentorship program. Chapters will have a lot of autonomy when it comes to how it will function, lead its mentorship program, etc.

**Steps to making a chapter**

1. **STEP 1** — Contact brain2heartorg@gmail.com to propose a chapter for your local area
2. **STEP 2** — There will be an online meeting set up by brain2heart to discuss details
3. **STEP 3** — Your chapter will be approved!

### Chapter imagery

City-skyline photography, one per chapter, displayed as circular crops:

| Chapter | File |
|---|---|
| Pittsburgh | `assets/photos/chapter-pittsburgh.webp` |
| Memphis | `assets/photos/chapter-memphis.webp` |
| San Diego | `assets/photos/chapter-san-diego.webp` |
| Brevard County | `assets/photos/chapter-brevard-county.webp` |
| Long Island | `assets/photos/chapter-long-island.webp` |
| Chicago | `assets/photos/chapter-chicago.webp` |
| Waynesville | `assets/photos/chapter-waynesville.webp` |
| South Brunswick | `assets/photos/chapter-south-brunswick.webp` |
| Alexandria | `assets/photos/chapter-alexandria.webp` |
| Warrensburg | `assets/photos/chapter-warrensburg.webp` |
| Rochester | `assets/photos/chapter-rochester.webp` |

![Pittsburgh skyline at dusk](assets/photos/chapter-pittsburgh.webp)

---

## 7. Meet the Team (`/meet`)

### Executive Board

| Name | Role |
|---|---|
| Sumin Yoon | Co-Founder, President |
| Sunny Han | Vice President |
| Samhita Jani | Head of Finances |
| Thulashini Chinnappan | Secretary |
| Cristina Sofia | Head of Social Media |
| Priyasha Sinha | Co-Head of Social Media |
| Keira Crasta | Head of Education |

### Regional Directors

| Name | Region |
|---|---|
| Sumin Yoon | Co-Founder, President *(listed again)* |
| Keira Crasta | Memphis Director |
| Sunny Han | Brevard Director |
| Ethan Hu | Pittsburgh Director |
| Anish Ramachandruni | Pittsburgh Director |
| Esther Lee | Triangle Area Director |
| Juliet Choi | San Diego Director / Waynesville Director |
| Claire Lee | San Diego Director |
| Jessica Joy | Long Island Director |
| Brahmani Sanakkayala | Chicago Director |
| Vrinda Tadepalli | Chicago Director |
| Anum Khan | Frisco Director |
| Anjali Nalla | Phoenix Director |

*Every card has a "Read Bio" affordance, but the bios are loaded in a client-side modal and are not present in the served HTML — worth capturing/fixing in a rebuild. Some headshots use a placeholder image (`blank.webp`). LinkedIn organisation note: the team grid repeats itself because of the marquee animation.*

---

## 8. Join Our Team (`/join`)

> **Join Our Team!**
>
> If you are interested in joining one or more of the departments in brain2heart, feel free to apply! All departments are connected with each other, and department members help us make articles, infographics, designs, instagram posts, tiktok videos, and more! All department members will also have the opportunity to receive volunteer hours and qualify for the PVSA, as long as 60% of the hours are from brain2heart.

| Department | Copy |
|---|---|
| **DESIGN** | Skilled in graphic design? Help our organization grow by creating designs for our social media posts! |
| **WRITING** | If researching topics and writing is your strong suit, then join our writing/research team! As a writer/researcher, you'll be researching health-related topics and write articles for our website. |
| **OUTREACH** | Are you interested in outreach? If so, make a difference by growing our organization! The outreach team will focus on reaching out to schools & organizations to expand our organization. |
| **VIDEO** | If you like editing videos, then the video creation department may be for you! As a member of the video creation department, you will create original videos for various platforms. |

CTA: [Application!](https://docs.google.com/forms/d/e/1FAIpQLSdCrz9VTgWTM4zHg-dbsU5Jqc9MNk-K5dcUXHW7W1qP_KQmGg/closedform) *(again marked closed)*

*PVSA = Presidential Volunteer Service Award; the 60% rule is stated twice across the site (Join + Mentorship).*

---

## 9. Partner With Us (`/partner`)

> **Partner With Us**
>
> We recognize that not all schools have access to funding and resources, and we strive to provide the same opportunities for underfunded schools just as much as large schools provide. In fact, according to the National Institute of Health (NIH), at least 48% of all medical students come from families in the highest 20% of household income since the 1980s, while the percentage of students from the lowest 20% of household income has never risen above 5.5%.
>
> We hope to provide schools with learning opportunity for students (remote and in-person if there is a chapter nearby), funding, and more!

### School Partnership Eligibility

- **Who:** Any middle and high school located in the U.S!
- We will consider the school's need based on the context of the school and the area (average test scores, school rankings in county, etc).

**Resources**

- [Partnership Guidelines](https://docs.google.com/document/d/10SOpYxm9yCLRYWg9WV8SALgz9eI91XMw_l6ONl9Yzyg/edit?tab=t.0=h.16qofkbqxcbl)
- [Partnership Application](https://docs.google.com/document/d/1sqeNlL8VWVu2W0nzPygVT_mj9py6NCoc8KitkKLtbP4/edit?tab=t.0=h.qamyxarblgh1)

*Note: these are Google Doc links rather than forms — friction worth removing.*

---

## 10. April Jeopardy Tournament Fundraiser (`/jeopardy`)

### Intro

> Brain2heart has organized a jeopardy tournament to encourage learning to students and raise funds to continue our mentorship programs! If you're a middle schooler or high schooler interested in participating with friends, consider signing up!
>
> → [High School Sign Up](https://docs.google.com/forms/d/e/1FAIpQLSeyxsPubHYL8DLhkDIdvcM5W-TFEByv0jd1xuJw3SRJ_RurOA/closedform)
> → [Middle School Sign Up](https://docs.google.com/forms/d/e/1FAIpQLSeyxsPubHYL8DLhkDIdvcM5W-TFEByv0jd1xuJw3SRJ_RurOA/closedform)

### Event facts

| | |
|---|---|
| **Date** | April 12, 2025 |
| **Platform** | Zoom |
| **Format** | Single elimination |
| **Team size** | 2–4 players |
| **Cost** | $5 per team ($1.25 per person if 4 on a team) |
| **Prize** | $10 gift card per person on the winning team |
| **Sign-up deadline** | March 29, 2025 |
| **Refunds** | No refunds (limited team spots) |

### Schedule

**High School — 10:00 AM–1:30 PM EST**

- 10:00–10:15 — Opening
- 10:15–11:15 — First Game
- 11:15–12:15 — Second Game
- 12:15–1:15 — Final Game
- 1:15–1:30 — Closing

**Middle School — 4:00–7:30 PM EST**

- 4:00–4:15 — Opening
- 4:15–5:15 — First Game
- 5:15–6:15 — Second Game
- 6:15–7:15 — Final Game
- 7:15–7:30 — Closing

### Topics & resources

**Round 1:** Biology · Chemistry · Mental Health · Healthy Lifestyle · Health Professions
**Round 2:** Anatomy · Medical Specialties · Basic First Aid · Diseases · Medical Spelling
**Round 3:** Medical Technology/Innovations · Medicine & Drugs · Medical Specialties · Diseases · Nutrition

**Covered by the brain2heart curriculum:** Biology, Chemistry, Anatomy, Specialties, First Aid, Medical Technology/Innovations, Nutrition, Healthy Lifestyle, Health Professions, Diseases, Medicine & Drugs
**Not (fully) covered:** Mental Health ([NIMH](https://www.nimh.nih.gov/health/topics)), Healthy Lifestyle, Health Professions, Diseases, Medical Spelling ([MedlinePlus](https://medlineplus.gov/encyclopedia.html), for over-preparation), Medicine & Drugs
**Curriculum folder:** [Google Drive](https://drive.google.com/drive/folders/1d0oO1G0RZQ2qDyXdTa5RsGHegGCpY9hl)

---

## 11. Donate (`/donate`)

> **Donate.**
>
> [Donate Page](https://donate.hackplus.org/brain2heart-donate)
>
> *Embedded iframe:* `https://donate.hackplus.org/brain2heart-donate/embed`

- Third-party donation processing via **Hack+** (`donate.hackplus.org`).
- A cart link (`/cart`, count 0) is visible in the header on this page.

---

## 12. Contact (`/contact`)

> **Contact us.**
>
> Hello there! If you have any questions, concerns, or just want to say hi, you can! Shoot us an email at brain2heartorg@gmail.com or send us a quick message by filling out the information below!

Form fields: **First Name**, **Last Name**, **Email (required)**, **Message (required)**.
No mailing address or phone number is published.

---

## 13. Blogs (`/blogs`)

The page exists and is in the main nav, but the served HTML contains **no post titles, excerpts or listings** — only the global header/footer and the newsletter block. Pressing "Our Blogs" currently leads to an empty page.

---

## 14. Global navigation & footer

### Main navigation

- Home
- About Us → `/about`
- Meet the Team → `/meet`
- Our Chapters → `/chapters`
- **Get Involved** (dropdown)
  - Our Mentorship Program → `/mentorship`
  - Join Our Team → `/join`
  - Partner With Us → `/partner`
- Jeopardy Fundraiser → `/jeopardy`
- Our Blogs → `/blogs`
- Donate → `/donate`
- Contact → `/contact`

### Footer

**brain2heart** · Organization
- About Us
- Our Mentorship Program
- Our Chapters

**Help**
- FAQ *(→ `/faq`, which 404s)*
- Contact
- Donate

**Socials:** email (`brain2heartorg@gmail.com`), LinkedIn, Instagram
**Newsletter:** "Stay in the loop." email capture, repeated on every page.

---

## 15. Asset library

All originals were downloaded from `https://brain2heart.org/_next/static/media/` and are stored in `assets/photos/`.

| File | What it shows |
|---|---|
| `brain2heartlogo.61912955.webp` | Primary logo — serif "brain 2 heart" in pink, 2500×1250 |
| `brain2heartgroup.aab1d4b3.webp` | Group of six students outdoors holding hand-painted "support brain2heart" signs |
| `class.1bcad7e4.webp` | Students seated at lab benches in a school science classroom |
| `art.5351c4d4.webp` | Students making holiday ornaments/crafts around a long table (mugs, scissors, beads) |
| `art2.490b0874.png` | Tighter crop of the same craft-table scene |
| `brainthingy.16935843.webp` | Anatomical brain model on a stand, blurred lab background |
| `chemicalequations.2d4e6f19.png` | Screenshot of a Zoom mentorship lesson on chemical equations/photosynthesis |
| `stiftung.7f79ec20.webp` | Stiftung Entrepreneurship partner logo |
| `chapter-*.webp` (11) | City skyline photo for each chapter (Pittsburgh, Memphis, San Diego, Brevard County, Long Island, Chicago, Waynesville, South Brunswick, Alexandria, Warrensburg, Rochester) |
| `deco-city.gif` / `deco-hands.gif` / `deco-emailfooter.gif` | Animated homepage and footer backgrounds (13 MB city loop; left on the live site, not archived here for repo weight) |

### Key photos

![Anatomical brain model](assets/photos/brainthingy.16935843.webp)

![Students making crafts](assets/photos/art2.490b0874.png)

![Zoom lesson on chemical equations](assets/photos/chemicalequations.2d4e6f19.png)

![Stiftung Entrepreneurship logo](assets/photos/stiftung.7f79ec20.webp)

---

## 16. Content & technical issues found

**Broken or dead links**
1. `/faq` is in the footer but returns **404**.
2. `/placeholder` is used for all three homepage CTAs (Mentorship Program, Join/Create a Chapter, Join Our Team) and returns **404**.
3. `/about-us` (linked from the footer on `/donate`) returns **404**; the live page is `/about`.
4. `/blogs` renders an empty page.
5. Chapter cards render literal template placeholders (`{name}`) and have no chapter page.

**Stale content**
6. The homepage still leads with the **April 12, 2025** Jeopardy tournament; both sign-up deadlines (Mar 29, 2025) and the spring mentorship deadline (Feb 28, 2025) are long past.
7. Impact numbers disagree: **120+ members** (home) vs **130+ members/students** (about); **3 chapters** (about) vs **11 locations** (chapters).
8. Mentorship/team/join application forms are Google Forms in "closed" state with no next-cohort CTA.

**Craft & accessibility**
9. Alt text is generic or templated: `"art"`, `"class"`, `"group"`, `"brainthingy"`, `"{name}"` — screen readers get nothing useful.
10. Homepage and footer use multi-megabyte animated GIFs (13 MB city background) — heavy on mobile and a Core Web Vitals risk.
11. Meta description is just `"organization"`; title is `"brain2heart"` on every page (no per-page titles/OG tags).
12. No privacy policy or named fiscal sponsor is published, despite being a fiscally-sponsored 501(c)(3) collecting donations.

---

## 17. Suggested structure for a rebuild

A calm, trust-building site for this organisation needs fewer, deeper pages:

1. **Home** — one-sentence mission, one current program/event, one impact number set, one primary CTA ("Become a mentee / Start a chapter").
2. **About** — story, mission, fiscal sponsorship, team, recognitions.
3. **Programs** — Mentorship (mentee + mentor paths), Chapters (map/list), School Partnerships.
4. **Get involved** — one page with three clear tracks: Learn (mentee), Volunteer (mentor/team), Lead (chapter).
5. **Impact / Blog** — one combined "stories & updates" feed so neither page is empty.
6. **Donate** — simple explanation of where money goes + embedded processor.
7. **Contact** — email, form, socials, FAQ accordion (fix the 404).

Global: newsletter capture in the footer only (not repeated on every page), a real FAQ, per-page metadata, descriptive alt text, and a single content source for stats/events so numbers stay in sync.
