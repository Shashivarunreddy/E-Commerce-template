# TechStore - Full-Stack E-Commerce Application

A modern, production-ready e-commerce platform built with Next.js 16, PostgreSQL (Neon), and Razorpay integration.

## Features

### Customer Features
- Product browsing with search and filtering by category and price
- Shopping cart with persistent storage
- Secure checkout with Razorpay payment integration
- Order tracking and history
- User account management
- Responsive design for mobile and desktop

### Admin Features
- Comprehensive dashboard with key metrics
- Product inventory management (CRUD operations)
- Order status management
- User management
- Analytics with sales trends and top products
- Real-time order and revenue tracking

## Tech Stack

- **Frontend**: Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4
- **Backend**: Next.js API Routes, Server Actions
- **Database**: PostgreSQL (Neon)
- **Payment**: Razorpay
- **Styling**: Tailwind CSS, shadcn/ui
- **Charts**: Recharts
- **Auth**: Custom JWT-based authentication

## Setup Instructions

### Prerequisites
- Node.js 18+ and npm/yarn
- PostgreSQL database (Neon recommended)
- Razorpay account

### Installation

1. Clone the repository
\`\`\`bash
git clone <repository-url>
cd techstore
\`\`\`

2. Install dependencies
\`\`\`bash
npm install
\`\`\`

3. Set up environment variables
\`\`\`bash
cp .env.example .env.local
# Edit .env.local with your database and Razorpay credentials
\`\`\`

4. Initialize the database
\`\`\`bash
npm run db:init
\`\`\`

5. Run the development server
\`\`\`bash
npm run dev
\`\`\`

Visit `http://localhost:3000` to see the application.

## Admin Access

Default admin credentials (after database initialization):
- Email: admin@example.com
- Password: hashed_password_here (update in database)

Access admin dashboard at `/admin`

## Deployment

### Deploy to Vercel

1. Push code to GitHub
2. Connect repository to Vercel
3. Add environment variables in Vercel dashboard:
   - `DATABASE_URL`
   - `DATABASE_URL_UNPOOLED`
   - `NEXT_PUBLIC_RAZORPAY_KEY`
   - `RAZORPAY_SECRET_KEY`

4. Deploy with `vercel deploy`

## API Endpoints

### Products
- `GET /api/products` - Get all products with filters
- `GET /api/products/[id]` - Get product details

### Cart
- `GET /api/cart` - Get user's cart
- `POST /api/cart` - Add item to cart
- `PUT /api/cart/[id]` - Update cart item
- `DELETE /api/cart/[id]` - Remove from cart

### Orders
- `GET /api/orders` - Get user's orders
- `POST /api/orders` - Create order

### Admin
- `GET/POST/PUT/DELETE /api/admin/products` - Manage products
- `GET/PUT /api/admin/orders` - Manage orders
- `GET /api/admin/users` - Get all users
- `GET /api/admin/analytics` - Get analytics data

## Performance Optimizations

- Server-side rendering for static content
- Client-side data fetching with proper error handling
- Image optimization with Next.js Image component
- Responsive design for optimal mobile experience
- Efficient database queries with proper indexing

## Security

- Password hashing with bcryptjs
- SQL injection protection through parameterized queries
- HTTPS-only deployment recommended
- CSRF protection through SameSite cookies
- Secure headers (X-Content-Type-Options, X-Frame-Options, etc.)

## Contributing

Contributions are welcome! Please follow the existing code style and add tests for new features.

## License

MIT License - feel free to use for personal and commercial projects.
