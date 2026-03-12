Sona
AI Interview Practice with a Live Avatar Interviewer
Sona AI is an AI-powered mock interview platform that simulates realistic job interviews using a live animated interviewer avatar, voice conversation, and AI-generated feedback.
Users upload their resume and a job description, complete a 5-question interview, and receive a detailed Interview Autopsy Report analyzing their responses.
The goal is to make interview preparation feel like a real conversation instead of a form or chatbot.
Core Concept
Most interview preparation tools today are:
• text based
• generic
• unrealistic
Sona AI recreates the pressure and pacing of a real interview.
The system analyzes your resume and job description, conducts a live interview with an avatar interviewer, and produces a detailed breakdown of your performance.
Key differentiator:
Interview Autopsy
Instead of generic feedback, users get:
• moment-level transcript analysis
• rewritten "Ghost Answer" improvements
• filler-word heatmaps
• structured feedback for each question
Demo Flow
User lands on homepage
Uploads resume + job description
Enters AI interview room
Completes a 5-question mock interview
Receives an Interview Autopsy report
Tech Stack
Frontend
Framework
Next.js (React)
Styling
Tailwind CSS
Component Library
shadcn/ui
State Management
React State + Context
The frontend manages:
• interview session state
• transcript updates
• avatar speaking state
• question progress
• demo mode
Next.js was chosen because it allows frontend and backend in the same repository, which accelerates hackathon development. 
Vector AI
Backend
Backend framework
Next.js API Routes
Responsibilities
• resume processing
• job description analysis
• interview orchestration
• transcript processing
• AI report generation
The backend also handles LLM orchestration and voice pipeline logic.
Database & Authentication
Authentication
Firebase Auth
Methods
• Google Sign-In
• Email / Password
Database
Firebase Firestore
Firestore stores:
• users
• resumes
• interview sessions
• transcripts
• reports
File Storage
Firebase Storage
Used for
• resume uploads
• job description files
• optional audio logs
AI Engine
LLM
Google Gemini (Gemini Flash)
Responsibilities
• generate interview questions
• analyze responses
• infer interview type
• produce Interview Autopsy report
• generate Ghost Answer
Gemini was chosen because it offers strong reasoning and lower cost compared to other models, making it suitable for hackathon prototypes. 
Vector AI
Voice Pipeline
Speech to Text
Recommended
• Whisper API
or
• Deepgram
Purpose
• convert candidate speech into transcript
• feed transcript into Gemini
Voice Generation
ElevenLabs
Responsibilities
• generate interviewer voice
• stream spoken responses
ElevenLabs provides highly natural speech and emotional tone control. 
Vector AI
Avatar Layer (WOW Factor)
Avatar API
HeyGen Streaming Avatar API
Responsibilities
• render interviewer avatar
• lip-sync generated voice
• stream avatar video
Conversation pipeline
Gemini → text response
ElevenLabs → voice
HeyGen → animated avatar speaking
This produces a Zoom-style AI interviewer experience. 
Vector AI
Real-Time Media
WebRTC
Used for
• microphone capture
• audio streaming
• avatar video streaming
For MVP we rely on browser-native WebRTC instead of running a media server. 
Vector AI
Demo Mode
Hackathons require reliable demos.
Vector AI includes a Demo Mode failsafe.
Environment Variable
DEMO_MODE=true
When enabled
• no external API calls
• interview questions loaded from local JSON
• report loaded from mock JSON
• avatar animation still works
Files
/src/data/demoInterview.json
/src/data/demoReport.json
Shortcut
Shift + D
Badge displayed
Demo Mode
This guarantees a perfect recorded demo even if APIs fail. 
Vector AI
Interview Autopsy (Key Feature)
After the interview, users receive a report analyzing their performance.
Summary
Displays
• overall score
• main strength
• biggest improvement area
Moment-Level Transcript Markup
Transcript lines are highlighted:
Green = strong answer
Red = weak answer
Each highlight includes a one-sentence explanation.
Example
Green
"I led the backend migration for our student platform."
Note
Strong ownership and clear responsibility.
Ghost Answer
The system rewrites the user’s weakest response using the STAR method.
This helps users understand how their answer should have been structured.
Filler Word Heatmap
Counts filler words:
• um
• like
• you know
Displays distribution across interview questions.
Question-by-Question Breakdown
Each question includes:
• score
• feedback
• confidence assessment
• answer structure analysis
Action Plan
Final section suggests improvements
Example
• tighten answer openings
• quantify project impact
• reduce filler words
Core Screens
Landing Page
Authentication
First-Time Onboarding
Interview Setup
Dashboard
Interview Room
Interview Processing Screen
Interview Autopsy Report
Past Reports
Interview Room Layout
Designed to resemble Zoom / Microsoft Teams.
Layout
Left
Avatar interviewer
Right
Live transcript
Top bar
• interview title
• role detected
• question counter
• timer
Bottom controls
• mute
• captions
• end interview
• demo mode badge
Question Sequence
Each interview consists of 5 questions.
Recommended order
warm-up behavioral question
resume-specific question
technical / role question
follow-up question
reflection question
Data Model
Example Firestore structure
users
  userId
    name
    email
    createdAt

interviews
  interviewId
    userId
    role
    jobDescription
    createdAt

transcripts
  transcriptId
    interviewId
    speaker
    text
    timestamp

reports
  reportId
    interviewId
    overallScore
    strengths
    weaknesses
Folder Structure
sona-app
│
├── src
│   │
│   ├── app                          (Next.js App Router)
│   │   ├── layout.js
│   │   ├── page.js                  (Landing Page)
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
│   │   │   └── index.js
│   │   ├── TranscriptPanel
│   │   │   └── index.js
│   │   ├── InterviewControls
│   │   │   └── index.js
│   │   ├── QuestionCard
│   │   │   └── index.js
│   │   └── ReportSections
│   │       ├── index.js
│   │       ├── ReportSummary.js
│   │       ├── TranscriptMarkup.js
│   │       ├── GhostAnswer.js
│   │       ├── FillerWordHeatmap.js
│   │       ├── QuestionBreakdown.js
│   │       └── ActionPlan.js
│   │
│   ├── lib
│   │   ├── gemini
│   │   │   └── index.js
│   │   ├── elevenlabs
│   │   │   └── index.js
│   │   ├── heygen
│   │   │   └── index.js
│   │   ├── firebase
│   │   │   ├── index.js
│   │   │   ├── auth.js
│   │   │   ├── firestore.js
│   │   │   └── storage.js
│   │   └── transcription
│   │       └── index.js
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
Design System
Primary Colors
Vibrant Violet
#6E2CF4
Soft Lilac
#A67CFF
Bright Coral
#FE5A27
These colors were chosen to create a modern AI product feel while still remaining energetic and hackathon-friendly.
Fonts
Recommended font stack
Primary
Inter
Secondary
Satoshi
These fonts give the interface a premium modern SaaS look similar to Stripe or Linear.
Deployment
Hosting
Vercel
Reasons
• seamless Next.js deployment
• automatic scaling
• built-in environment variables
• instant previews
MVP Scope
The hackathon MVP focuses on:
• resume upload
• job description input
• 5-question interview
• avatar interviewer
• voice conversation
• interview autopsy report
Future features
• live coding interviews
• company-specific interview training
• AI career coaching
• mock technical whiteboard
Vision
Sona AI aims to become the most realistic AI interview preparation platform by combining conversational AI, voice interaction, and deep feedback analytics.
Instead of practicing interviews alone, users practice with an AI interviewer that behaves like a real hiring manager.