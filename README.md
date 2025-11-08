# Trufe - Pre-Order Platform

A modern, full-stack pre-order platform built with Next.js 16, TypeScript, Tailwind CSS, and Firebase.

## Features

- ✅ User authentication with Firebase Auth
- ✅ Product catalog with dynamic data from Firestore
- ✅ Pre-order submission with quantity or budget options
- ✅ Order tracking dashboard
- ✅ Dark mode enabled by default with theme toggle
- ✅ Client and server-side validation with Zod
- ✅ Rate limiting for security
- ✅ Responsive modern UI

## Tech Stack

- **Frontend**: Next.js 16, React 19, TypeScript
- **Styling**: Tailwind CSS v4, Shadcn/ui
- **Backend**: Next.js API Routes
- **Database**: Firebase Firestore
- **Authentication**: Firebase Auth
- **Form Validation**: Zod, React Hook Form
- **Theme**: Next-themes

## Getting Started

### Installation

1. Clone the repository
2. Install dependencies:
   \`\`\`bash
   npm install
   \`\`\`

3. Copy `.env.example` to `.env.local`

4. Run the development server:
   \`\`\`bash
   npm run dev
   \`\`\`

5. Open [http://localhost:3000](http://localhost:3000)

### Seeding Products

To populate the database with sample products:

\`\`\`bash
npm run seed
\`\`\`

## Project Structure

\`\`\`
src/
├── app/
│   ├── register/         # Registration page
│   ├── catalog/          # Product catalog
│   ├── catalog/[id]/     # Product detail & pre-order
│   ├── my-orders/        # User orders dashboard
│   ├── api/
│   │   ├── register/     # Registration validation
│   │   └── preorder/     # Pre-order validation
│   └── layout.tsx        # Root layout
├── components/
│   ├── navbar.tsx        # Navigation bar
│   ├── product-card.tsx  # Product card component
│   ├── theme-toggle.tsx  # Theme switcher
│   └── theme-provider.tsx # Theme context
├── lib/
│   ├── firebase-config.ts    # Firebase setup
│   ├── validations.ts        # Zod schemas
│   └── rate-limiter.ts       # Rate limiting
├── types/
│   └── index.ts          # TypeScript types
└── scripts/
    └── seed-products.ts  # Database seeder
\`\`\`

## Architecture Decisions

### Server-Side Rendering (SSR) & Static Generation (SSG)
- Pages requiring authentication use SSR to check user state
- Public pages like `/catalog` and `/` are optimized for performance
- Product details are fetched client-side for dynamic updates

### Authentication Flow
- Registration: Client-side Firebase Auth + Firestore profile storage
- Protected routes redirect unauthenticated users to registration
- Session persists using Firebase Auth state

### Data Flow
- Products seeded via Firestore scripts
- Orders stored with user ID for security
- Real-time order updates via Firestore listeners

### Validation
- **Client-side**: Zod schemas for immediate UX feedback
- **Server-side**: API routes validate all inputs again
- **Rate limiting**: Per-IP limits on registration (5/min) and pre-orders (10/min)

## Security & Performance

- ✅ No Firebase secrets in client bundle
- ✅ Rate limiting on all sensitive endpoints
- ✅ Zod validation + server-side checks
- ✅ Proper error handling and user feedback
- ✅ CORS-safe image loading
- ✅ Dark mode reduces eye strain with optimized colors

## What I'd Improve with +1/+3 Days

### +1 Day
- Add email verification with Resend/SendGrid
- Implement order status webhooks
- Add search and filtering to catalog
- Mobile-optimized checkout flow

### +3 Days
- Stripe payment integration for checkout
- Order history export (PDF)
- Admin dashboard for order management
- Real-time notifications with Pusher
- Image upload for user profiles
- Advanced analytics and reporting
- Multi-currency support
- Wishlist/favorites feature

## AI Usage Log

- Used v0 to architect the full Next.js application structure
- Leveraged Zod for type-safe validation schemas
- Implemented Firebase integration patterns from best practices
- Generated Tailwind CSS theme system with semantic tokens
- Created reusable component library with Shadcn/ui

## Environment Variables

See `.env.example` for required Firebase configuration. No additional setup needed - Firebase credentials are pre-configured.

## License

MIT
