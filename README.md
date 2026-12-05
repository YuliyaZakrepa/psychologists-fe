
# Psychologists
![Landing page](docs/home.png)

### Find and book a psychologist online

Frontend of a web service for finding qualified psychologists in Ukraine. Users can browse and filter specialists, read about their experience and approach, register and log in, save favorites, and send an appointment request by choosing a convenient time.

**Live demo:** [psychologists-fe-sigma.vercel.app](https://psychologists-fe-sigma.vercel.app/)

---

## Features

- **Landing page** with a hero block and a call-to-action leading to the catalog.
- **Catalog of psychologists** (`/psychologists`) with a filter panel, a "Load more" option, and loading, error and empty states.
- **Psychologist details card** with information about the specialist's experience and approach.
- **Appointment request:** a contact form with time selection (`TimeSelect`) sent to the backend.
- **Registration and login** (`/register`, `/login`) displayed in a modal window via a parallel route (`@modal`).
- **Favorites** (`/favorites`) — a private page available to authorized users only; psychologists can be added to or removed from the list.
- **Current user session** loaded through the `users/current` endpoint.
- **Responsive layout:** fluid design from 320px to 1440px with a mobile menu.
- **SEO:** page metadata, Open Graph and Twitter cards, favicon.
- **Custom pages** for errors, loading and 404.

## Tech Stack

- [Next.js](https://nextjs.org/) (App Router, route groups, parallel routes, route handlers) and React
- TypeScript
- CSS Modules and global styles
- [Raty](https://github.com/wbotelhos/raty) for star ratings
- ESLint and Prettier
- Deployment on [Vercel](https://vercel.com/); a separate REST backend is deployed on Render

## Architecture

The browser talks to the app's own route handlers in `app/api/*`, which forward requests to the external backend (`BACKEND_URL`). Access to private pages such as favorites is controlled with `proxy.ts`.

| Route handler            | Purpose                                  |
| ------------------------ | ---------------------------------------- |
| `app/api/auth`           | registration, login, logout, session     |
| `app/api/users/current`  | data of the current user                 |
| `app/api/psychologists`  | list and details of psychologists        |
| `app/api/favorites`      | favorite psychologists of the user       |
| `app/api/appointments`   | appointment requests                     |

## Project Structure

```
app/
├── (public routes)/
│   ├── login/              # login page
│   ├── register/           # registration page
│   └── psychologists/      # catalog of psychologists
├── (private routes)/
│   └── favorites/          # favorites (authorized users only)
├── @modal/                 # parallel route for modal windows
├── api/
│   ├── appointments/
│   ├── auth/
│   ├── favorites/
│   ├── psychologists/
│   └── users/current/
├── layout.tsx              # global layout and metadata
├── page.tsx                # landing page
├── error.tsx               # error boundary
├── loading.tsx             # loading state
├── not-found.tsx           # 404 page
├── globals.css             # global styles
└── icon.svg                # favicon
components/
├── Button, Icon, Loader, Modal
├── Header, MobileMenu, HeroBlock
├── CatalogClient, FilterPanel, PsychologistCard, PsychologistDetailsCard
├── FavoritesClient
├── ContactForm, TimeSelect
├── LoginForm, RegisterForm
├── EmptyState, ErrorMessage
└── providers/              # app-level providers
lib/                        # API clients and helpers
types/                      # TypeScript types
public/                     # static assets
proxy.ts                    # route protection / request proxy
raty.d.ts                   # type declarations for raty-js
```

## Getting Started

### Prerequisites

- Node.js (LTS)
- npm

### Installation

```bash
git clone https://github.com/YuliyaZakrepa/psychologists-fe.git
cd psychologists-fe
npm install
```

### Scripts

```bash
npm run dev      # development server at http://localhost:3000
npm run build    # production build
npm run start    # run the production build
npm run lint     # lint the code
```

## Deployment

The project is deployed on Vercel. To deploy your own copy, import the repository into Vercel, add `BACKEND_URL` and `NEXT_PUBLIC_APP_URL` (set to `https://<your-domain>/api`) in the project environment variables, and deploy.

## Author

Yuliya Zakrepa — [GitHub](https://github.com/YuliyaZakrepa)
