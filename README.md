# Next.js Sample Project

This is a sample Next.js project designed to help you learn the fundamental concepts of the Next.js framework.

## Getting Started

First, install the dependencies:

```bash
npm install
```

Then, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Project Structure

```
nextLearn/
├── components/          # Reusable React components
│   └── Header.js       # Navigation header component
├── pages/              # File-based routing (each file becomes a route)
│   ├── _app.js         # Custom App component (wraps all pages)
│   ├── index.js        # Home page (/)
│   └── about.js        # About page (/about)
├── styles/             # CSS files and modules
│   ├── globals.css     # Global styles
│   ├── Home.module.css # CSS module for Home page
│   ├── About.module.css# CSS module for About page
│   └── Header.module.css# CSS module for Header component
├── package.json        # Project dependencies and scripts
├── next.config.js      # Next.js configuration
└── README.md          # This file
```

## Key Next.js Concepts Demonstrated

- **File-based Routing**: Pages are automatically routed based on file names
- **CSS Modules**: Scoped CSS for components
- **Built-in Components**: Head, Link, Image components
- **Automatic Code Splitting**: Each page is automatically code-split
- **SEO Optimization**: Built-in Head component for meta tags

## Available Scripts

- `npm run dev` - Starts the development server
- `npm run build` - Builds the app for production
- `npm start` - Runs the built app in production mode
- `npm run lint` - Runs ESLint for code quality

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial
