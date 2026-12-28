# ASKME4U Professional 2.0 — Setup

This is a React + Vite + Supabase starter built from your existing ASKME4U concept. It includes a responsive storefront, product search/category filters, Supabase email/password auth, customer cart/checkout (COD), order history, seller product entry, and role-aware dashboard.

## 1. Install the project
Install Node.js 20 LTS or newer from https://nodejs.org/
Unzip this project, open a terminal in the project folder, then run:

```bash
npm install
```

## 2. Create your Supabase project
1. Open https://supabase.com/dashboard
2. Create a new project named `ASKME4U`.
3. Choose a nearby region (Mumbai is a sensible choice for Karnataka users).
4. Save the database password somewhere secure. Do not send it in chat.
5. Open **Project Settings → API** (or **Connect**) and copy the Project URL and publishable/anon key. Never use the `service_role` key in browser code.

## 3. Create database tables and security
1. In Supabase, open **SQL Editor → New query**.
2. Open `supabase/schema.sql` from this project and paste the entire file.
3. Click **Run**.
4. In **Authentication → URL Configuration**, set your Site URL to your Netlify URL (or `http://localhost:5173` while developing) and add both URLs to Redirect URLs.
5. In **Authentication → Providers → Email**, choose whether email confirmation is enabled. For production, keep email confirmation enabled and configure SMTP.

## 4. Connect this website to Supabase
1. In the project folder, copy `.env.example` to a new file named `.env`.
2. Set:
   - `VITE_SUPABASE_URL` = your Supabase Project URL
   - `VITE_SUPABASE_ANON_KEY` = your Supabase publishable/anon key
3. Save the file. Do not commit `.env` to GitHub.
4. Run locally:

```bash
npm run dev
```

5. Open the local URL printed in the terminal (usually http://localhost:5173).

## 5. Create your first admin
1. Register your own account in the website as a Customer.
2. In Supabase → Authentication → Users, copy your user UUID.
3. In SQL Editor, run (replace the UUID):

```sql
update public.profiles
set role = 'admin'
where id = 'PASTE-YOUR-USER-UUID-HERE';
```

Never expose the admin role selector to public signup. This project intentionally does not allow self-registration as admin.

## 6. Approve a seller shop
A seller can register with account type Seller. The shop is created with `is_approved=false`.
After checking the seller, admin can approve it in Supabase Table Editor → `shops` → set `is_approved` to `true`.
Products can be published only after approval.

## 7. Deploy to Netlify
1. Push this folder to a GitHub repository.
2. In Netlify, choose **Add new site → Import an existing project** and connect that repository.
3. Build command: `npm run build`
4. Publish directory: `dist`
5. In Netlify → Site configuration → Environment variables, add:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
6. Trigger a new deploy.
7. Add the Netlify domain to Supabase Authentication URL Configuration.

## Important production work still required
- This starter uses COD only. Do not accept UPI/card payments until a server-side Razorpay integration verifies payment signatures and webhook events.
- Seller approval is performed manually in Supabase Table Editor for this starter.
- Product images currently use public image URLs. Add a Supabase Storage upload flow before allowing seller image uploads.
- Add server-side order validation, stock management, delivery charges/areas, refunds, tax invoices, rate limiting, audit logs, privacy policy, terms, and customer support before public launch.
- Test with separate customer, seller, and admin accounts before accepting real orders.
- The browser anon key is designed to be public when Row Level Security (RLS) is correctly configured. Never put a Supabase service-role key or database password in frontend code.
