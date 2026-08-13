# LeAaO Customer App

A mobile-first grocery & daily essentials ordering app. Customers pick a
service location, enter their phone number, type their order in plain
language, share their delivery address (and optionally GPS), and track
status through to delivery.

**Stack:** React + Vite + Tailwind, backed by Supabase (Postgres) as the
central database shared with the Manager and Rider apps. No native app,
no install — it's a normal website that works in any mobile browser.

---

## Part 1 — Create the central database (5 minutes, on your phone)

1. Open **supabase.com** in your phone's browser, sign up for a free
   account, and create a **New project**. Pick any name and password
   (save the password somewhere) and wait ~2 minutes for it to spin up.
2. In the left menu, open **SQL Editor** → **New query**.
3. Open the file `supabase/schema.sql` from this project, copy its
   entire contents, paste into the SQL editor, and tap **Run**.
   This creates the `locations` and `orders` tables, seeds the four
   starter locations, and locks down permissions.
4. Go to **Project Settings → API**. You'll need two values from this
   page in Part 3:
   - **Project URL** (looks like `https://xxxx.supabase.co`)
   - **anon public** key (a long string)

Your Manager and Rider apps should later be pointed at this **same**
project so all three apps share one live set of orders.

---

## Part 2 — Put the code on GitHub (from your phone, no computer)

1. Open **github.com** in your browser and sign up / log in.
2. Tap **+ → New repository**. Name it `leaao-customer-app`, keep it
   **Public** or **Private** (either works), and tap **Create repository**.
3. On the empty repo page, tap **uploading an existing file**.
4. Select every file and folder from this project (your phone's file
   picker can usually select multiple files at once — do it in a couple
   of batches if needed: root files first, then `src/`, then `supabase/`).
5. Scroll down and tap **Commit changes**.

*(If your phone lets you install the GitHub app, that also works and
is sometimes easier for uploading a whole folder.)*

---

## Part 3 — Deploy it live (from your phone, no CLI, no build step)

1. Open **netlify.com** (or **vercel.com** — both work the same way)
   and sign up using your GitHub account.
2. Tap **Add new site → Import an existing project** (Netlify) or
   **New Project** (Vercel).
3. Choose **GitHub**, authorize it, and select the `leaao-customer-app`
   repository.
4. Build settings — these should be auto-detected as a Vite app, but
   confirm:
   - **Build command:** `npm run build`
   - **Publish / output directory:** `dist`
5. Before deploying, add your environment variables (there's an
   "Environment variables" section on this same screen):
   - `VITE_SUPABASE_URL` → your Project URL from Part 1
   - `VITE_SUPABASE_ANON_KEY` → your anon public key from Part 1
6. Tap **Deploy**. The platform builds the app on its own servers —
   nothing runs on your phone. In 1–2 minutes you'll get a live link
   like `https://leaao-customer-app.netlify.app`.

That link is your live app. Open it on any phone's browser — Chrome,
Safari, whatever — no install required. Share it with customers, or
add it to a home screen icon via the browser's "Add to Home Screen"
option if you want it to feel app-like (still just a website underneath).

Any time you edit files on GitHub, Netlify/Vercel automatically rebuilds
and redeploys within a minute or two — no redeploy steps needed.

---

## Adding real phone verification (recommended before real launch)

Right now a customer's "my orders" list is filtered by whatever phone
number they type — there's no proof they own that number. For a pilot
this is usually fine, but before handling real customer data at scale:

1. In Supabase, go to **Authentication → Providers** and enable
   **Phone** (you'll need to connect an SMS provider like Twilio —
   Supabase's docs walk through this).
2. Replace the phone-entry screen's plain text input with Supabase's
   `signInWithOtp({ phone })` + `verifyOtp(...)` flow.
3. Update the `orders` RLS policy in `supabase/schema.sql` from
   `using (true)` to `using (mobile = auth.jwt() ->> 'phone')` so the
   database itself enforces that customers can only ever read their
   own orders, not just the app's UI.

This is the one piece intentionally left as a follow-up, since it
requires an SMS provider account and cost decision that's yours to make.

---

## Local development (optional, needs a computer)

```bash
npm install
cp .env.example .env   # fill in your Supabase URL + anon key
npm run dev
```

## Project structure

```
index.html              entry HTML, mobile viewport meta tags
src/main.jsx             React root
src/App.jsx               all screens: location, phone, order, status, history
src/lib/supabaseClient.js  Supabase connection
src/lib/db.js              data functions (locations, orders, session)
src/index.css              Tailwind + fonts
supabase/schema.sql         database tables + security policies
```
