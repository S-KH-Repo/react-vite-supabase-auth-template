# React + Vite + Supabase Auth Template

Starter template for a React (Vite + TypeScript) SPA with:

- Supabase email/password authentication
- AuthProvider + useAuth hook
- ProtectedRoute (React Router v6)
- Tailwind CSS + shadcn/ui

## Setup

1. Install dependencies

npm install

2. Create environment file

cp .env.example .env.local

3. Fill in `.env.local`

- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`

4. Run the app

npm run dev

## Routes

- `/auth/login`
- `/auth/signup`
- `/dashboard` (protected)
