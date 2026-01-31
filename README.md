# EURL APF - Ayadi Porte et Fenêtre

Website for EURL APF, a door and window manufacturing company based in Tlemcen, Algeria.

## Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript
- **Database:** Supabase (PostgreSQL)
- **Styling:** Tailwind CSS + shadcn/ui
- **Internationalization:** next-intl (Arabic, English, French)
- **Deployment:** Vercel

## Features

### Public Website
- Landing page with hero, about, and featured products
- Products listing page
- Product details page
- Contact page with form

### Admin Dashboard
- Authentication via Supabase Auth
- Product management (CRUD)
- Contact messages management
- Social media links management

### Multi-language Support
- Arabic (RTL support)
- English
- French

## Getting Started

### 1. Clone and Install

```bash
cd eurl-apf
pnpm install
```

### 2. Set up Supabase

1. Create a new project at [supabase.com](https://supabase.com)
2. Go to SQL Editor and run the contents of `supabase-schema.sql`
3. Go to Authentication > Users and create an admin user
4. Copy your project URL and anon key

### 3. Environment Variables

Create a `.env.local` file:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 4. Run Development Server

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000)

## Project Structure

```
src/
├── app/
│   ├── [locale]/
│   │   ├── (public)/        # Public pages
│   │   ├── (admin)/         # Admin dashboard
│   │   └── (auth)/          # Login page
│   └── globals.css
├── components/
│   ├── ui/                  # shadcn/ui components
│   ├── layout/              # Header, Footer
│   ├── public/              # Public page components
│   └── admin/               # Admin components
├── i18n/                    # Internationalization config
├── lib/
│   └── supabase/            # Supabase clients
├── messages/                # Translation files (ar, en, fr)
└── types/                   # TypeScript types
```

## Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Import to Vercel
3. Add environment variables
4. Deploy

## Admin Access

After setting up Supabase:
1. Create a user in Supabase Authentication
2. Go to `/login` to access the admin dashboard

## Contact

- **Company:** EURL APF - Ayadi Porte et Fenêtre
- **Location:** Ain-El-Hadjer, Hennaya, Tlemcen - Algeria
- **Phone:** 0560 01 76 37 / 0560 01 76 34 / 0560 01 76 32
- **Email:** ayadiportefenetre@gmail.com
