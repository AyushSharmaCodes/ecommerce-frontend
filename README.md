# Cow Welfare E-Commerce Platform

A production-grade, frontend-only e-commerce platform for cow-welfare products with both Customer and Admin portals.

## 🚀 Features

- **Multi-language Support**: English, Hindi, Bengali, Kannada, Punjabi, Tamil, Telugu, Marathi
- **Customer Portal**:
  - Product browsing with filters and search
  - Shopping cart and checkout flow
  - User profile and address management
  - Event registration
  - Blog and gallery viewing
  - Donation system

- **Admin Portal**: (In progress)
  - Product CRUD operations
  - Event management
  - Blog management
  - Gallery management
  - Order tracking

- **Design System**:
  - Warm terracotta primary color (earthy, cow-related)
  - Fresh sage green secondary (organic, nature)
  - Golden amber accent (traditional, premium)
  - Fully responsive design
  - Smooth animations and transitions
  - Accessible components (WCAG AA baseline)

## 🛠️ Tech Stack

- **Framework**: React 18 + TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS with custom design tokens
- **UI Components**: shadcn/ui (Radix UI primitives)
- **State Management**: Zustand
- **Data Fetching**: TanStack Query (React Query)
- **Routing**: React Router v6
- **Internationalization**: i18next + react-i18next
- **Forms**: React Hook Form + Zod
- **Icons**: Lucide React
- **HTTP Client**: Axios

## 📦 Installation

```bash
# Clone the repository
git clone <YOUR_GIT_URL>

# Navigate to project directory
cd <YOUR_PROJECT_NAME>

# Install dependencies
npm install

# Start development server
npm run dev
```

## 🔧 Environment Setup

Create a `.env` file based on `.env.example`:

```bash
# Backend API Configuration
VITE_API_BASE_URL=http://localhost:8080/api

# Feature Flags
VITE_ENABLE_MOCK_SERVER=true
```

## 🔌 Backend Integration

The frontend is ready to integrate with your Spring Boot microservices backend. All API endpoints are defined in `src/lib/api.ts`:

### API Endpoints Mapping

```typescript
// Authentication
POST /api/auth/login
POST /api/auth/register
POST /api/auth/verify-otp

// Products
GET /api/products
GET /api/products/:id
POST /api/products (admin)
PUT /api/products/:id (admin)
DELETE /api/products/:id (admin)

// Events
GET /api/events
GET /api/events/:id
POST /api/events/:id/register

// Orders
POST /api/orders
GET /api/orders
GET /api/orders/:id
PUT /api/orders/:id/status (admin)

// And more...
```

### Request/Response Examples

**Login Request:**
```json
POST /api/auth/login
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Login Response:**
```json
{
  "token": "jwt-token-here",
  "user": {
    "id": "user-id",
    "name": "John Doe",
    "email": "user@example.com",
    "role": "customer",
    "addresses": []
  }
}
```

**Get Products Request:**
```
GET /api/products?page=1&category=Dairy&q=milk&sort=newest
```

**Get Products Response:**
```json
{
  "data": [
    {
      "id": "1",
      "title": "Pure Cow Milk",
      "description": "Fresh organic cow milk",
      "price": 60,
      "images": ["url1", "url2"],
      "category": "Dairy",
      "tags": ["organic", "fresh"],
      "createdAt": "2025-01-01T00:00:00Z",
      "rating": 4.8,
      "inventory": 100
    }
  ],
  "pagination": {
    "page": 1,
    "total": 50,
    "perPage": 12
  }
}
```

### Switching from Mock to Real Backend

1. Update `.env` file:
   ```
   VITE_API_BASE_URL=https://your-backend-api.com/api
   VITE_ENABLE_MOCK_SERVER=false
   ```

2. The axios instance in `src/lib/api.ts` automatically:
   - Adds JWT token to all requests
   - Handles 401 (unauthorized) responses
   - Provides consistent error handling

3. Update API calls in components to use real endpoints instead of mock functions in `src/lib/mockData.ts`

## 🎨 Design Tokens

All design tokens are defined in `src/index.css`:

```css
--primary: 20 60% 45%;        /* Terracotta brown */
--secondary: 120 25% 45%;     /* Sage green */
--accent: 38 85% 55%;         /* Golden amber */
--background: 35 25% 96%;     /* Warm cream */
```

## 🌍 Language Support

Currently implemented:
- English (en)
- Hindi (hi)

Add more languages by creating translation files in `src/i18n/locales/`:
- `bn.json` (Bengali)
- `kn.json` (Kannada)
- `pa.json` (Punjabi)
- `ta.json` (Tamil)
- `te.json` (Telugu)
- `mr.json` (Marathi)

## 📁 Project Structure

```
src/
├── assets/           # Images and static assets
├── components/       # Reusable UI components
│   ├── layout/      # Navbar, Footer
│   └── ui/          # shadcn/ui components
├── i18n/            # Internationalization
│   └── locales/     # Translation files
├── lib/             # Utilities and API
│   ├── api.ts       # Axios instance & endpoints
│   ├── mockData.ts  # Mock data for development
│   └── utils.ts     # Helper functions
├── pages/           # Page components
├── store/           # Zustand stores
│   ├── authStore.ts
│   └── cartStore.ts
└── types/           # TypeScript interfaces
```

## 🧪 Testing

```bash
# Run tests (to be implemented)
npm run test

# Run E2E tests (to be implemented)
npm run test:e2e
```

## 🚢 Build & Deploy

```bash
# Production build
npm run build

# Preview production build
npm run preview
```

## 📝 Development Notes

### NEW Tag Logic
Products show a "NEW" badge for 3 months from their `createdAt` date. This is computed on the frontend in `src/lib/mockData.ts`.

### Scroll-to-Top
All route changes automatically scroll to top via the `ScrollToTop` component in `App.tsx`.

### Cart Persistence
Cart data persists in localStorage via Zustand's persist middleware.

### Admin Access
Admin routes are determined by user role. Example: `admin@example.com` logs in as admin in mock mode.

## 🔐 Security Notes

- Never commit `.env` files
- JWT tokens are stored in localStorage (auth-storage)
- All forms use validation (React Hook Form + Zod)
- API requests include CORS and auth headers

## 📚 Additional Resources

- [React Documentation](https://react.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [shadcn/ui](https://ui.shadcn.com/)
- [TanStack Query](https://tanstack.com/query)
- [i18next](https://www.i18next.com/)

## 🤝 Contributing

This is a production project. Follow these guidelines:
- Use semantic commit messages
- Create feature branches
- Write tests for new features
- Update documentation

## 📄 License

Copyright © 2025 Cow Welfare. All rights reserved.
