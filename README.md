# User Dashboard

Simple user dashboard built with Next.js, TypeScript and Tailwind CSS. Fetches users from JSONPlaceholder API and lets you add, search, and delete users locally.

## Features
- Display users from API
- Search by name or email
- User details page
- Add new user with form
- Delete user with confirmation
- Dark/Light mode
- Smooth animations
- Loading skeletons
- Responsive design
- Form validation (React Hook Form + Zod)
- Toast notifications

## Tech Stack
- Next.js 15
- TypeScript
- Tailwind CSS v4
- Shadcn/UI
- Zustand (State management)
- React Query (API handling)
- Axios
- React Hook Form + Zod
- Framer Motion (Animations)
- React Toastify
- React Loading Skeleton

## Getting Started

```bash
# Install dependencies
npm install

# Copy env file
cp .env.local

# Run dev server
npm run dev
```

Open `http://localhost:3000` in your browser.

## Usage
- **View users**: All users loaded from API
- **Search**: Type name or email to filter
- **Add user**: Click Add User → Fill form
- **Delete user**: Click trash icon on user card
- **User details**: Click on any user card
- **Theme toggle**: Top-right button

## Project Structure
```
src/
├── app/                        # Pages & co-located components
│   ├── components/            # Dashboard components
│   ├── user/[id]/components/  # User detail components
│   └── api/                   # Axios config & API methods
├── components/                # Shared components
├── hooks/                     # Custom hooks
├── store/                     # Zustand stores
└── types/                     # TypeScript types
```

## Build

```bash
npm run build
npm start
```

## License
MIT
