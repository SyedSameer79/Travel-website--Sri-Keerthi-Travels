# 🚩 SRI KEERTHI TOURS & TRAVELS — PRODUCTION FULL-STACK TRAVEL PLATFORM

**Business**: Sri Keerthi Tours & Travels  
**Location**: D.No. 19-3-13/A, Near RTC Bus Stand, Tirupati, Andhra Pradesh 517501, India  
**Operator / Contact**: Somu (+91 9398610066 / +91 9573058438)  
**Services**: Chauffeur-driven Car Rentals (Dzire, Crysta, Fortuner), 12–26 Seater AC Tempo Travellers, and South India Tour Packages.  
**Payment Architecture**: Direct Offline Payments Only (UPI QR, State Bank of India Net Banking, Tirupati Counter, Pay to Driver) with Private Supabase Receipt Verification.

---

## 🌟 Key Application Architecture

1. **Production React 19 + TypeScript + Vite + Tailwind CSS**:
   - Editorial luxury travel palette: Deep Navy (`#0B192C`), Temple Gold (`#D4AF37`), Amber (`#E85D04`), and 3D card elevation.
   - 100% responsive across mobile (320px–430px), tablet (768px–1024px), and large desktop (1440px+).

2. **Real Supabase Backend (Zero Fake/Silent Fallbacks)**:
   - **PostgreSQL Database**: 15 relational tables with foreign keys and cascade rules.
   - **Database-Generated Reference Numbers**: Sequences and PostgreSQL triggers automatically generate unique booking codes (`SKT-2026-1001`) on insert.
   - **Strict Database-Enforced RLS**: Customers can only view their own bookings and can only cancel `pending` bookings. Non-admins cannot alter payment statuses or view private customer receipts.
   - **Role-Based Admin Authorization**: Admin operations are secured via `user_roles` table and `public.is_admin(auth.uid())` security definer function.

3. **Multi-Step Offline Booking Flow**:
   - Journey selection → Passenger & contact details (10-digit Indian mobile validation) → Fare calculation → Offline payment instructions → Confetti celebration → Instant reference generation & optional receipt upload.

4. **Counter & Vehicle QR Code Generator**:
   - Generates real high-resolution scannable QR codes pointing to `/feedback` using `qrcode.react`.
   - Built-in one-click **Download Printable PNG** feature for vehicle counters and flyer printouts.
   - Admin moderation queue: Customer reviews require operator approval before appearing on the public website.

5. **Customer Dashboard & Admin Console**:
   - **Customer Portal** (`/dashboard`): Trip tracking, status badges, offline payment instructions, receipt uploader, printable travel vouchers, profile preferences.
   - **Admin Operations Console** (`/admin`): Real-time analytics, booking search & filter, driver/chauffeur assignment notes, receipt review & verification, fleet CRUD (Cars, Tempos, Tours), reviews moderation, and central business settings management.

---

## 📁 Final Project Structure

```text
travel-website/
│
├── public/
│   └── ...
│
├── src/
│   ├── components/
│   │   ├── admin/             # AdminSidebar, AdminHeader, StatCard, Modals
│   │   ├── booking/           # QuickBookingWidget, BookingFormModal, ReceiptUploadModal, OfflinePaymentInstructions
│   │   ├── common/            # SEO, LoadingSpinner, ErrorMessage, EmptyState, Badges, Modals, Guards
│   │   ├── feedback/          # FeedbackQRCode, FeedbackCard, FeedbackFormModal
│   │   ├── layout/            # TopBar, Navbar, Footer, FloatingWhatsApp
│   │   ├── tempo/             # TempoCard, TempoFilter
│   │   ├── tours/             # TourCard, TourItineraryTimeline
│   │   └── vehicles/          # VehicleCard, VehicleFilter
│   │
│   ├── contexts/
│   │   ├── AuthContext.tsx    # Supabase Auth, Profile, and Role provider
│   │   └── BusinessContext.tsx# Live company profile, phones, UPI & Bank details
│   │
│   ├── lib/
│   │   └── supabase.ts        # Supabase client & connection validator
│   │
│   ├── pages/
│   │   ├── Home/HomePage.tsx
│   │   ├── Vehicles/VehiclesPage.tsx & VehicleDetailPage.tsx
│   │   ├── TempoTravellers/TempoTravellersPage.tsx & TempoDetailPage.tsx
│   │   ├── Tours/ToursPage.tsx & TourDetailPage.tsx
│   │   ├── About/AboutPage.tsx
│   │   ├── Contact/ContactPage.tsx
│   │   ├── Feedback/FeedbackPage.tsx
│   │   ├── Auth/ (LoginPage, RegisterPage, ForgotPasswordPage, ResetPasswordPage)
│   │   ├── Dashboard/ (CustomerDashboardPage, BookingDetailPage, ProfilePage, CustomerFeedbackPage)
│   │   └── Admin/ (AdminDashboardPage, AdminBookingsPage, AdminVehiclesPage, AdminTempoPage, AdminToursPage, AdminFeedbackPage, AdminEnquiriesPage, AdminSettingsPage)
│   │
│   ├── schemas/               # Zod validation schemas
│   ├── services/              # Supabase data services (Vehicles, Tempos, Tours, Bookings, Payments, Feedback, Enquiries, Settings)
│   ├── types/                 # TypeScript interfaces
│   ├── utils/                 # Currency (₹), Date/Time (Asia/Kolkata), Phone formatters
│   │
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
│
├── supabase/
│   ├── migrations/
│   │   └── 001_initial_schema.sql  # 15 Tables, RLS, Trigger Sequence & Storage Policies
│   └── seed/
│       └── seed.sql                # Authentic Tirupati Fleet, Tempos, Tours, Reviews & Settings
│
├── vercel.json                # Single Page Application (SPA) routing configuration
├── .env.example
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
├── tailwind.config.js
├── postcss.config.js
├── vite.config.ts
└── tsconfig.app.json
```

---

## 🗄️ Supabase Production Setup Guide

Follow these steps to deploy the real backend for Sri Keerthi Travels:

### 1. Create a Supabase Project
1. Log in to [Supabase Dashboard](https://app.supabase.com) and click **New Project**.
2. Name your project (e.g. `sri-keerthi-travels`) and set a strong database password.
3. Choose the region closest to your users (e.g. **India - Mumbai (`ap-south-1`)**).

### 2. Run Database Migrations & Seed Data
1. Navigate to the **SQL Editor** in your Supabase dashboard.
2. Open `supabase/migrations/001_initial_schema.sql` from this repository, paste the entire SQL code, and click **Run**.
3. Next, open `supabase/seed/seed.sql`, paste the script, and click **Run** to populate the initial car fleet, tempo travellers, curated tours, authentic reviews, and business profile.

### 3. Verify Storage Buckets
The migration automatically provisions the required buckets:
- `vehicle-images` (Public)
- `tempo-images` (Public)
- `tour-images` (Public)
- `payment-receipts` (**Private** — Accessible only to the uploading customer and verified administrators)

Verify under **Storage** in the Supabase console that these 4 buckets are listed.

### 4. Configure Supabase Authentication
1. Go to **Authentication** → **URL Configuration**.
2. Set **Site URL** to your production domain (e.g. `https://srikeerthitravels.com` or your Vercel URL).
3. In **Redirect URLs**, add:
   - `http://localhost:5173/**` (for local development)
   - `https://your-project.vercel.app/**`
   - `https://your-project.vercel.app/reset-password`

---

## 👑 First Administrator Setup

To grant administrative access to the first registered user:

1. Register an account on the website via `/register` (e.g., `somu@srikeerthitravels.com`).
2. Go to the **Supabase Dashboard** → **SQL Editor**.
3. Run the following query with your user's email:

```sql
INSERT INTO public.user_roles (user_id, role)
SELECT id, 'admin'
FROM auth.users
WHERE email = 'somu@srikeerthitravels.com'
ON CONFLICT (user_id, role) DO UPDATE SET role = 'admin';
```

4. Refresh your browser or log in again. You will now see the **Admin Panel** link in the navbar and have full access to `/admin`.

---

## 🌐 Local Development & Testing

### 1. Configure `.env`
Create a `.env` file from `.env.example`:
```env
VITE_SUPABASE_URL=https://your-project-ref.supabase.co
VITE_SUPABASE_ANON_KEY=your-supabase-anon-key
VITE_APP_URL=http://localhost:5173
VITE_WHATSAPP_NUMBER=9398610066
```

### 2. Run the Development Server
```bash
npm.cmd run dev
```

### 3. Verify TypeScript Types & Production Build
```bash
npx.cmd tsc --noEmit
npm.cmd run build
```

---

## 🚀 Vercel Deployment Instructions

1. Push your repository to **GitHub**. (Note: `.env` is gitignored; `.env.example` and `vercel.json` are included).
2. Go to [Vercel Dashboard](https://vercel.com) and click **Add New Project**.
3. Import your GitHub repository.
4. Under **Environment Variables**, add:
   - `VITE_SUPABASE_URL` = `https://your-project-ref.supabase.co`
   - `VITE_SUPABASE_ANON_KEY` = `your-supabase-anon-key`
   - `VITE_APP_URL` = `https://your-deployed-domain.vercel.app`
   - `VITE_WHATSAPP_NUMBER` = `9398610066`
5. Click **Deploy**. Vercel will build the project using Vite and handle client-side SPA routing via `vercel.json`.
6. Once deployed, update your Supabase Auth **Site URL** and **Redirect URLs** with your Vercel production URL.

---

## 💳 Offline Payment Handling Workflow for Operators

1. **Customer Places Booking**: The customer selects their vehicle, chooses **UPI / Bank Transfer / Pay at Office / Pay to Driver**, and submits the reservation.
2. **Database Reference Generated**: The database issues a guaranteed reference code (e.g. `SKT-2026-1001`).
3. **Receipt Submission**: If paying via UPI or Bank Transfer, the customer uploads the transaction screenshot on the confirmation screen or from their `/dashboard`.
4. **Operator Verification**: The admin logs into `/admin/bookings`, clicks **Proof**, verifies the transaction against their SBI bank account or UPI statement, and clicks **Approve Receipt & Confirm Booking**.
5. **Driver Assignment**: The operator adds the driver name, mobile number, and vehicle registration number in the booking notes, which immediately reflects on the customer's dashboard.

---

## 📄 License & Business Identity
© Sri Keerthi Tours & Travels, Tirupati, Andhra Pradesh, India.  
Contact: +91 9398610066 / +91 9573058438 (Somu)
