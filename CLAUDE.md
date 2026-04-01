# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

GOSI Questions & Answers is a **static, client-side quiz platform** with bilingual support (English/Arabic). No build system, package manager, or compilation step exists. All logic is vanilla HTML/CSS/JavaScript.

## Running Locally

Serve with any static file server — opening HTML files directly in a browser may restrict sessionStorage/localStorage behavior:

```bash
python -m http.server 8000
# or
npx serve .
```

Entry point: `index.html` → `quiz.html` → `result.html`. Admin panel: `dashboard.html`.

## Architecture

### Page Flow
1. **index.html** — Registration form. Validates phone via Supabase to prevent duplicates. Stores `{name, phone}` in `sessionStorage` as `quizSession`.
2. **quiz.html** — Renders 10 questions paginated (3/page from `questions.js`). Saves answers to `sessionStorage`. On submit, scores and writes result to Supabase `participants` table, then stores pass/fail in `sessionStorage` as `quizResult`.
3. **result.html** — Reads `quizResult` from sessionStorage and displays pass/fail (passing = 7/10). Clears session.
4. **dashboard.html** — Admin login + results management. Superadmin credentials hardcoded; additional admin accounts in `localStorage` (`quizAdmins`).

### Data Layer
- **Supabase** (CDN-loaded): `participants` table for quiz results and phone deduplication. Credentials (project URL + anon key) are embedded inline in `index.html`, `quiz.html`, and `dashboard.html`.
- **sessionStorage**: Active quiz session and result handoff between pages.
- **localStorage**: Admin accounts, language preference, local participant fallback.

### questions.js
Central question bank. Key exports:
- `QUESTIONS` — array of 10 items with `{text, textAr, options, optionsAr, answer}` where `answer` is a 0-based index.
- `QUESTIONS_PER_PAGE = 3`
- `PASSING_SCORE = 7`

Modify this file to change quiz content, passing threshold, or page size.

### Bilingual / RTL Support
Language toggle (EN/AR) is stored in `localStorage` as `quizLang`. Arabic mode switches `dir="rtl"` on the document. All user-facing strings have both `text` and `textAr` variants. Option labels use A/B/C/D (EN) or أ/ب/ج/د (AR).

### Admin Dashboard
- Superadmin credentials: hardcoded in `dashboard.html` (~line 231–233).
- Additional admins: created/managed via the dashboard UI, stored in `localStorage`.
- Only superadmin can manage other admin accounts.
- Features: filter/search results, bulk delete, CSV export, gift status tracking.

## Key Files

| File | Purpose |
|------|---------|
| `questions.js` | Question bank + quiz config constants |
| `style.css` | Full design system (colors, components, layout) |
| `index.html` | Registration + phone validation |
| `quiz.html` | Paginated quiz interface |
| `result.html` | Score display |
| `dashboard.html` | Admin panel (login, results, user management) |

## Styling

- Navy `#00004E` / Green `#00BF00` / white text
- Custom font: PingAR LT (loaded from `/fonts/`) — Arabic-compatible
- Mobile-first, max-width 480px content area, fixed header/footer
- Supabase SDK loaded via CDN: `https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2`
