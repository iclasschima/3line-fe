# 3line-FE

A Next.js application with Tailwind CSS and shadcn/ui components, featuring a responsive Settings page with User Roles management.

## Features

- **Responsive Design**: Fully responsive layout with desktop sidebar and mobile hamburger menu
- **Settings Page**: Complete settings interface with tabbed navigation
- **User Roles Management**: 
  - Connected email selection
  - Active role selection with visual cards
  - Comprehensive user roles table
- **Modern UI**: Built with shadcn/ui components and Tailwind CSS
- **TypeScript**: Full TypeScript support
- **Testing**: Comprehensive test suite for UI components

## Tech Stack

- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- shadcn/ui components
- Radix UI primitives
- Jest & React Testing Library

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build

```bash
npm run build
```

### Start Production Server

```bash
npm start
```

### Testing

```bash
npm test
```

Run tests in watch mode:

```bash
npm run test:watch
```

## Project Structure

```
3line-FE/
├── app/
│   ├── __tests__/          # Page tests
│   ├── globals.css          # Global styles
│   ├── layout.tsx           # Root layout
│   └── page.tsx             # Settings page
├── components/
│   ├── __tests__/           # Component tests
│   ├── ui/                  # shadcn/ui components
│   │   └── __tests__/       # UI component tests
│   ├── Sidebar.tsx          # Desktop sidebar navigation
│   ├── MobileHeader.tsx     # Mobile header with menu
│   └── UserRoles.tsx        # User roles management
├── lib/
│   └── utils.ts            # Utility functions
└── public/                  # Static assets
```

## Components

### Sidebar
Desktop navigation sidebar with:
- Logo and branding
- Search functionality
- Navigation menu with active state
- New features banner
- User profile section

### MobileHeader
Mobile header with hamburger menu for navigation.

### UserRoles
Complete user roles management section with:
- Email account selection (radio buttons)
- Active role selection (card-based)
- User roles table (responsive)
- Download functionality

## Responsive Breakpoints

- **Mobile**: < 1024px (hamburger menu, simplified table)
- **Desktop**: ≥ 1024px (sidebar, full table)

## Testing

The project includes comprehensive tests for:
- UI components (Button, Tabs, RadioGroup, Checkbox)
- Feature components (Sidebar, MobileHeader, UserRoles)
- Page components (Settings page)

## License

ISC
