# Next.js + Supabase + Hono Starter Template

A modern, full-stack starter template that combines Next.js 15, Supabase, and Hono for building scalable web applications with excellent developer experience.

## 🚀 Features

- **Next.js 15** - Latest React framework with App Router and Turbopack
- **Supabase** - Open-source Firebase alternative with PostgreSQL backend
- **Hono** - Fast, lightweight web framework for Edge Functions
- **TypeScript** - Full type safety across the stack
- **Tailwind CSS 4** - Modern utility-first CSS framework
- **Edge Functions** - Serverless functions with Hono routing
- **Local Development** - Complete local Supabase setup
- **Authentication** - Built-in auth system with Supabase Auth

## 🏗️ Architecture

```
├── src/                    # Next.js frontend application
│   └── app/               # App Router pages and components
├── supabase/              # Supabase backend configuration
│   ├── functions/         # Edge Functions using Hono
│   ├── migrations/        # Database schema migrations
│   └── _shared/           # Shared utilities and configurations
└── public/                # Static assets
```

## 📋 Prerequisites

- Node.js 18+ 
- npm, yarn, pnpm, or bun
- Supabase CLI
- Git

## 🛠️ Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd nextjs-supabase-hono-starter
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   # or
   bun install
   ```

3. **Install Supabase CLI**
   ```bash
   npm install -g supabase
   # or
   brew install supabase/tap/supabase
   ```

4. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```
   
   Fill in your Supabase project credentials:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
   ```

## 🚀 Getting Started

### 1. Start Local Development

```bash
# Start Next.js development server
npm run dev

# In another terminal, start Supabase locally
supabase start
```

Your application will be available at:
- **Frontend**: http://localhost:3000
- **Supabase Studio**: http://localhost:54323
- **API**: http://localhost:54321
- **Database**: localhost:54322

### 2. Database Setup

The starter includes an initial migration file. To apply it:

```bash
# For local development - apply all migrations
supabase db reset

# For local development - apply only new migrations
supabase migration up

# For remote/production - push migrations to remote database
supabase db push
```

### 3. Edge Functions

Edge Functions are located in `supabase/functions/` and use Hono for routing:

```typescript
// Example: supabase/functions/auth/index.ts
import { Hono } from "jsr:@hono/hono";
import { withCors } from "../../_shared/withCors.ts";

const app = new Hono().basePath(`/auth`);

app.get("/", (c) => c.json({ message: "Auth endpoint" }));
app.post("/login", (c) => c.json({ message: "Login endpoint" }));

Deno.serve(withCors(app));
```

## 🏗️ Project Structure

### Frontend (Next.js)

```
src/
├── app/                   # App Router
│   ├── layout.tsx        # Root layout
│   ├── page.tsx          # Home page
│   └── globals.css       # Global styles
├── components/            # Reusable components
├── lib/                   # Utility functions
└── types/                 # TypeScript type definitions
```

### Backend (Supabase + Hono)

```
supabase/
├── functions/             # Edge Functions
│   ├── auth/             # Authentication endpoints
│   └── api/              # API endpoints
├── migrations/            # Database migrations
├── _shared/               # Shared utilities
│   ├── supabaseClient.ts # Supabase client
│   ├── withCors.ts       # CORS middleware
│   └── cors.ts           # CORS configuration
└── config.toml            # Supabase configuration
```

## 🔧 Development

### Available Scripts

```bash
npm run dev          # Start development server with Turbopack
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
```

### Supabase Commands

```bash
supabase start       # Start local Supabase
supabase stop        # Stop local Supabase
supabase status      # Check status
supabase db reset    # Reset database
supabase functions serve  # Serve functions locally
```

### Adding New Edge Functions

1. **Create a new function directory**
   ```bash
   mkdir supabase/functions/my-function
   cd supabase/functions/my-function
   ```

2. **Create index.ts**
   ```typescript
   import { Hono } from "jsr:@hono/hono";
   import { withCors } from "../../_shared/withCors.ts";

   const app = new Hono().basePath(`/my-function`);

   app.get("/", (c) => c.json({ message: "My function" }));

   Deno.serve(withCors(app));
   ```

3. **Deploy the function**
   ```bash
   supabase functions deploy my-function
   ```

### Database Migrations

1. **Create a new migration**
   ```bash
   supabase migration new my_migration
   ```

2. **Edit the generated SQL file**
   ```sql
   -- Example migration
   CREATE TABLE users (
     id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
     email TEXT UNIQUE NOT NULL,
     created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
   );
   ```

3. **Apply the migration**
   ```bash
   supabase db push
   ```

## 🔐 Authentication

The starter includes Supabase Auth with Edge Functions. Example usage:

```typescript
// Frontend authentication
import { createClient } from '@supabase/supabase-js'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)

// Sign up
const { data, error } = await supabase.auth.signUp({
  email: 'user@example.com',
  password: 'password'
})

// Sign in
const { data, error } = await supabase.auth.signInWithPassword({
  email: 'user@example.com',
  password: 'password'
})
```

## 🌐 API Endpoints

### Edge Functions

- **Auth**: `/functions/v1/auth/*`
- **API**: `/functions/v1/api/*`

### Example API Call

```typescript
const response = await fetch('/functions/v1/auth/', {
  method: 'GET',
  headers: {
    'Authorization': `Bearer ${token}`
  }
})
```

## 🚀 Deployment

### Frontend (Vercel)

1. **Push to GitHub**
2. **Connect to Vercel**
3. **Set environment variables**
4. **Deploy**

### Backend (Supabase)

1. **Link to remote project**
   ```bash
   supabase link --project-ref your-project-ref
   ```

2. **Push migrations**
   ```bash
   supabase db push
   ```

3. **Deploy functions**
   ```bash
   supabase functions deploy
   ```

## 🔧 Configuration

### Supabase Configuration

Edit `supabase/config.toml` to customize:
- Database settings
- Auth configuration
- Storage settings
- Edge function settings

### Next.js Configuration

Edit `next.config.ts` to customize:
- Build settings
- Environment variables
- Redirects and rewrites

## 📚 Learning Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Supabase Documentation](https://supabase.com/docs)
- [Hono Documentation](https://hono.dev)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

If you encounter any issues:
1. Check the [Issues](../../issues) page
2. Search existing discussions
3. Create a new issue with detailed information

---

**Happy coding! 🎉**
