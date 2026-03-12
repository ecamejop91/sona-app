# Sona
### AI Interview Practice with a Live Avatar Interviewer

Sona is an AI-powered mock interview platform that simulates realistic job interviews using a live animated interviewer avatar, voice conversation, and AI-generated feedback. Users upload their resume and a job description, complete a 5-question interview, and receive a detailed **Interview Autopsy Report** analysing their responses.

> The goal is to make interview preparation feel like a real conversation — not a form or a chatbot.

---

## Core Concept

Most interview preparation tools today are text-based, generic, and unrealistic. Sona recreates the pressure and pacing of a real interview.

The system analyses your resume and job description, conducts a live interview with an avatar interviewer, and produces a detailed breakdown of your performance.

**Key differentiator — Interview Autopsy**

Instead of generic feedback, users get:
- Moment-level transcript analysis
- Rewritten "Ghost Answer" improvements
- Filler-word heatmaps
- Structured feedback for each question

---

## Demo Flow

1. User lands on homepage
2. Uploads resume + job description
3. Enters AI interview room
4. Completes a 5-question mock interview
5. Receives an Interview Autopsy report

---

## Tech Stack

### Frontend

| Area | Choice |
|---|---|
| Framework | Next.js (React) |
| Styling | Tailwind CSS |
| Component Library | shadcn/ui |
| State Management | React State + Context |

The frontend manages: interview session state, transcript updates, avatar speaking state, question progress, and demo mode.

Next.js was chosen because it allows frontend and backend in the same repository, which accelerates development.

### Backend

| Area | Choice |
|---|---|
| Framework | Next.js API Routes |

Responsibilities:
- Resume processing
- Job description analysis
- Interview orchestration
- Transcript processing
- AI report generation + LLM orchestration

### Database & Authentication

| Area | Choice |
|---|---|
| Authentication | Firebase Auth (Google Sign-In, Email/Password) |
| Database | Firebase Firestore |
| File Storage | Firebase Storage |

**Firestore stores:** users, resumes, interview sessions, transcripts, reports

**Firebase Storage is used for:** resume uploads, job description files, optional audio logs

### AI Engine

| Area | Choice |
|---|---|
| LLM | Google Gemini Flash |

Responsibilities:
- Generate interview questions
- Analyse candidate responses
- Infer interview type
- Produce the Interview Autopsy report
- Generate Ghost Answers

Gemini was chosen for its strong reasoning and lower cost compared to other models.

### Voice Pipeline

| Area | Choice |
|---|---|
| Speech to Text | Whisper API or Deepgram |
| Voice Generation | ElevenLabs |

- STT converts candidate speech into a transcript and feeds it into Gemini
- ElevenLabs generates the interviewer voice and streams spoken responses with natural tone control

### Avatar Layer

| Area | Choice |
|---|---|
| Avatar API | HeyGen Streaming Avatar API |

Responsibilities: render interviewer avatar, lip-sync generated voice, stream avatar video.

**Conversation pipeline:**
```
Gemini → text response → ElevenLabs → voice → HeyGen → animated avatar speaking
```

This produces a Zoom-style AI interviewer experience.

### Real-Time Media

| Area | Choice |
|---|---|
| Protocol | WebRTC (browser-native) |

Used for: microphone capture, audio streaming, avatar video streaming.

---

## Demo Mode

Hackathons require reliable demos. Sona includes a Demo Mode failsafe.

**Enable it:**
```
DEMO_MODE=true
```

**When enabled:**
- No external API calls are made
- Interview questions are loaded from local JSON
- Report is loaded from mock JSON
- Avatar animation still works

**Demo data files:**
```
src/data/demoInterview.json
src/data/demoReport.json
```

**Keyboard shortcut:** `Shift + D`

A **Demo Mode** badge is displayed on screen. This guarantees a perfect recorded demo even if APIs fail.

---

## Interview Autopsy

After the interview, users receive a report analysing their full performance.

### Summary
Displays overall score, main strength, and biggest improvement area.

### Moment-Level Transcript Markup
Transcript lines are colour-coded:
- 🟢 **Green** — strong answer
- 🔴 **Red** — weak answer

Each highlight includes a one-sentence explanation.

> **Example (Green):** *"I led the backend migration for our student platform."*
> Note: Strong ownership and clear responsibility.

### Ghost Answer
The system rewrites the user's weakest response using the **STAR method**, helping them understand how the answer should have been structured.

### Filler Word Heatmap
Counts filler words (`um`, `like`, `you know`) and displays their distribution across interview questions.

### Question-by-Question Breakdown
Each question includes: score, feedback, confidence assessment, and answer structure analysis.

### Action Plan
Final section suggesting targeted improvements, e.g.:
- Tighten answer openings
- Quantify project impact
- Reduce filler words

---

## Core Screens

| Screen | Description |
|---|---|
| Landing Page | Hero, value prop, CTA |
| Authentication | Sign in / Sign up |
| First-Time Onboarding | Resume + job description upload |
| Interview Setup | Role confirmation, settings |
| Dashboard | Past interviews, quick start |
| Interview Room | Live avatar + transcript |
| Interview Processing | Loading / analysis state |
| Interview Autopsy Report | Full performance breakdown |
| Past Reports | History of previous interviews |

### Interview Room Layout

Designed to resemble Zoom / Microsoft Teams.

| Zone | Content |
|---|---|
| Left | Avatar interviewer (HeyGen stream) |
| Right | Live transcript panel |
| Top bar | Interview title, role detected, question counter, timer |
| Bottom controls | Mute, captions, end interview, demo mode badge |

### Question Sequence

Each interview consists of 5 questions in this order:

1. Warm-up behavioral question
2. Resume-specific question
3. Technical / role question
4. Follow-up question
5. Reflection question

---

## Data Model

```
users
  └── userId
        ├── name
        ├── email
        └── createdAt

interviews
  └── interviewId
        ├── userId
        ├── role
        ├── jobDescription
        └── createdAt

transcripts
  └── transcriptId
        ├── interviewId
        ├── speaker
        ├── text
        └── timestamp

reports
  └── reportId
        ├── interviewId
        ├── overallScore
        ├── strengths
        └── weaknesses
```

---

## Folder Structure

```
sona-app
│
├── src
│   │
│   ├── app                          (Next.js App Router)
│   │   ├── layout.js
│   │   ├── page.js                  (Landing Page)
│   │   ├── fonts/                   (Local font files)
│   │   ├── dashboard
│   │   │   └── page.js
│   │   ├── interview
│   │   │   └── page.js
│   │   ├── report
│   │   │   └── page.js
│   │   ├── onboarding
│   │   │   └── page.js
│   │   └── api                      (Next.js API Routes)
│   │       ├── generateQuestions
│   │       │   └── route.js
│   │       ├── analyzeAnswer
│   │       │   └── route.js
│   │       ├── generateReport
│   │       │   └── route.js
│   │       └── resumeParser
│   │           └── route.js
│   │
│   ├── components
│   │   ├── AvatarTile
│   │   ├── TranscriptPanel
│   │   ├── InterviewControls
│   │   ├── QuestionCard
│   │   └── ReportSections
│   │       ├── ReportSummary.js
│   │       ├── TranscriptMarkup.js
│   │       ├── GhostAnswer.js
│   │       ├── FillerWordHeatmap.js
│   │       ├── QuestionBreakdown.js
│   │       └── ActionPlan.js
│   │
│   ├── lib
│   │   ├── gemini
│   │   ├── elevenlabs
│   │   ├── heygen
│   │   ├── firebase
│   │   │   ├── auth.js
│   │   │   ├── firestore.js
│   │   │   └── storage.js
│   │   └── transcription
│   │
│   ├── data
│   │   ├── demoInterview.json
│   │   └── demoReport.json
│   │
│   └── styles
│       └── globals.css
│
├── public
├── next.config.mjs
├── jsconfig.json
└── README.md
```

---

## Design System

### Colors

The primary palette is a violet scale registered as `brand` in Tailwind. Use it anywhere with `bg-brand-{shade}`, `text-brand-{shade}`, `border-brand-{shade}`, etc.

| Shade | Hex | Tailwind Class |
|---|---|---|
| 50 | `#F5F3FF` | `brand-50` |
| 100 | `#EBE8FF` | `brand-100` |
| 200 | `#DAD4FF` | `brand-200` |
| 300 | `#BFB2FF` | `brand-300` |
| 400 | `#A086FF` | `brand-400` |
| 500 | `#8356FC` | `brand-500` |
| **600** | **`#6E2CF4`** | **`brand-600` — primary** |
| 700 | `#6421E0` | `brand-700` |
| 800 | `#541BBC` | `brand-800` |
| 900 | `#46189A` | `brand-900` |
| 950 | `#290D68` | `brand-950` |

**Usage examples:**
```jsx
<button className="bg-brand-600 hover:bg-brand-700 text-white">Get Started</button>
<p className="text-brand-400">Subtle accent text</p>
<div className="border border-brand-200 bg-brand-50">Card</div>
```

**In CSS:**
```css
background-color: var(--color-brand-600);
color: var(--color-brand-400);
```

Additional accent colors:

| Name | Hex |
|---|---|
| Soft Lilac | `#A67CFF` |
| Bright Coral | `#FE5A27` |

These colors create a modern AI product feel while remaining energetic.

### Fonts

| Role | Font |
|---|---|
| Primary (UI, body, headings) | **Archivo** — variable, sans-serif |
| Secondary (accent headings, editorial) | **Instrument Serif** |

Font files are stored locally in `src/app/fonts/` and loaded via `next/font/local` in `src/app/layout.js`. Two CSS variables are exposed on the `<html>` element:

```css
--font-archivo
--font-instrument-serif
```

**Using in Tailwind:**
```jsx
<p className="font-sans">Body copy in Archivo</p>
<h2 className="font-serif">Accent heading in Instrument Serif</h2>
```

**Using in CSS:**
```css
font-family: var(--font-archivo);
font-family: var(--font-instrument-serif);
```

---

## Deployment

| Area | Choice |
|---|---|
| Hosting | Vercel |

Reasons: seamless Next.js deployment, automatic scaling, built-in environment variables, instant preview URLs.

---

## MVP Scope

**In scope for hackathon MVP:**
- Resume upload
- Job description input
- 5-question AI interview
- Avatar interviewer
- Voice conversation
- Interview Autopsy report

**Future features:**
- Live coding interviews
- Company-specific interview training
- AI career coaching
- Mock technical whiteboard

---

## Vision

Sona aims to become the most realistic AI interview preparation platform by combining conversational AI, voice interaction, and deep feedback analytics. Instead of practising interviews alone, users practise with an AI interviewer that behaves like a real hiring manager.
