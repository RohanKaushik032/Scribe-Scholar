# Scribe & Scholar | Advanced Rhetoric & Literary Inquiry Portal

An interactive study platform and styling suite tailored for **MA English literature scholars** and candidates preparing for **competitive examinations** (such as UGC NET, GATE, GRE Verbal, and Civil Services English).

The application is structured as a **Vercel-ready monorepo** utilizing a React/Vite frontend and a serverless Node.js/Express backend, with dynamic database adapters for local SQLite development and production Supabase PostgreSQL storage.

---

## 🌟 Key Features

### 📖 Rhetoric & Study Hub
- **Insights Dashboard:** Curated guidelines categorized by Academic Writing, Elocution & Speaking, Advanced Vocabulary, and **Competitive Prep** (literary chronology and periodization timeline, reading comprehension transition pivots, precis writing, error-spotting grammar rules).
- **Style Quiz:** A 7-question academic grammar, rhetoric, and literary framework assessment that syncs high scores dynamically to the user's profile.
- **Theory Matrix:** Reference cards detailing core tenets, key terminologies, major theorists, and sample essay applications for major critical theory frameworks (Marxism, Feminism, Postcolonialism, Psychoanalysis, Deconstruction).

### ✍️ Rhetorical Diagnostics (Writing Sandbox)
- Real-time text analysis engine that scans thesis statements or academic abstracts.
- Highlights stylistic weaknesses such as **passive voice**, **nominalizations** (smothered verbs), **wordy phrases**, and **run-on structures**, offering direct active voice alternatives.

### 🔒 Administration & Student Registration Gate
- **Strict Verification State Machine:** New self-registering users default to a `pending` state and are shown a status notice card. Access is blocked until approved by the administrators.
- **Instagram Handle Synchronization:** Encourages aspirants to register using their Instagram handles so peers can connect socially for study groups once the community sync is online.
- **Class Roster Dashboard:** Exclusive control panel for Teachers and Admins (users `admin` and `teacher`) to inspect registered students, view passwords for account recovery, and toggle users between **Approved** and **Blocked** statuses.
- **Security Warning Messages:** Blocked accounts receive a custom notification indicating their credentials are not valid and are not accepted by Instagram.

---

## 🛠️ Project Architecture

```text
Scribe-Scholar/
├── client/              # Frontend Application (React + Vite)
│   ├── src/
│   │   ├── components/  # Page components (AuthPortal, Dashboard, WritingSandbox, etc.)
│   │   └── config.js    # API resolver dynamically routing between dev/production
│   └── package.json
│
├── api/                 # Serverless Backend Functions (Node + Express)
│   ├── index.js         # API Serverless entrypoint
│   ├── db.js            # Unified Database layer (SQLite locally, Supabase in Prod)
│   └── package.json
│
├── vercel.json          # Vercel serverless routing configuration
└── package.json         # Root scripts for monorepo development
```

---

## 💾 Database Configuration

The backend features a **hybrid database adapter** in [db.js](file:///c:/Users/rohan/OneDrive/Desktop/MA_English_project/api/db.js):
- **Local Development**: Runs out-of-the-box on a local file-based **SQLite** database (`api/database.sqlite`). On first boot, tables are created and seeded with default admin and teacher credentials.
- **Production (Vercel)**: Automatically hooks into **Supabase PostgreSQL** via HTTP client queries (`@supabase/supabase-js`) once env vars are set, resolving serverless connection pool limits.

---

## 🚀 Running Locally

1. Install dependencies for the root, frontend, and backend folders:
   ```bash
   npm run install-all
   ```
2. Start the dev server (spins up both client on `http://localhost:5173` and backend API on `http://localhost:5000` concurrently):
   ```bash
   npm run dev
   ```
3. Use the default pre-seeded credentials to log in as admin:
   - **Username:** `admin`
   - **Password:** `admin123`

---

## 🌍 Vercel Deployment

For full instructions on setting up Supabase PostgreSQL tables and hosting the monorepo on Vercel, refer to the detailed [Vercel & Supabase Deployment Guide](file:///c:/Users/rohan/OneDrive/Desktop/MA_English_project/vercel_deployment_guide.md) artifact.
