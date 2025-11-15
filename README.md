# Coreverse Repository Map

Welcome to **Coreverse**, a modern, minimalist blog application built with React and TypeScript. This document serves as a comprehensive guide to the repository's structure, outlining the purpose of each directory and key file to help developers navigate the codebase.

---

## High-Level Directory Structure

```
.
├── index.html              # Main HTML entry point
├── index.tsx               # React application root
├── metadata.json           # Application metadata for SEO
├── App.tsx                 # Top-level component with routing logic
├── types.ts                # TypeScript type definitions
│
├── components/             # Reusable UI components
│   ├── icons/              # SVG icon components
│   └── ...
│
├── contexts/               # React Context providers for global state
│   └── ThemeContext.tsx
│
├── data/                   # Mock data, simulating a backend/CMS
│   ├── articles/           # Individual blog post data files (in Markdown)
│   ├── news/               # Individual daily news highlight files (in Markdown)
│   └── index.ts
│
├── pages/                  # Page-level components
│   ├── Home.tsx
│   ├── Articles.tsx
│   └── ...
│
└── utils/                  # Utility and helper functions
    └── audio.ts
```

---

## File-by-File Breakdown

### Root Directory

| File              | Description                                                                                                                                                             |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `index.html`      | The main HTML file. It loads CDN scripts for React, Tailwind CSS, and Framer Motion, sets up the root `div` for the React app, and includes an anti-FOUC script for theming. |
| `index.tsx`       | The main TypeScript entry point. It renders the root `<App />` component into the DOM and wraps it with the `ThemeProvider`.                                                 |
| `metadata.json`   | Contains the application's name, description, and keywords for SEO and platform integration.                                                                              |
| `App.tsx`         | The top-level component that handles client-side routing based on the URL hash (`#/...`). It orchestrates page transitions with `framer-motion` and lazy-loads pages.      |
| `types.ts`        | A central file for all TypeScript type definitions and interfaces (e.g., `Post`, `PostPreview`, `Comment`) to ensure type safety across the entire application.          |

---

### `components/`

This directory holds all reusable UI components, designed to be modular and self-contained.

| Component                  | Description                                                                                                             |
| -------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| `Header.tsx`               | The main navigation header, including desktop/mobile menus and a category dropdown.                                     |
| `Footer.tsx`               | The site footer with social media links and the accent color picker.                                                    |
| `BlogPostCard.tsx`         | A card component for displaying a preview of a blog post.                                                               |
| `HeroSlider.tsx`           | The main hero slider on the homepage, featuring a few articles with a video background.                                  |
| `DatePickerCalendar.tsx`   | A modal calendar component used on the News page for selecting dates.                                                   |
| `TTSPlayer.tsx`            | A Text-to-Speech player component that uses the browser's native `SpeechSynthesis` API to read article content aloud.   |
| `SearchBar.tsx`            | A simple search input component used on the Articles page.                                                              |
| `CategoryCard.tsx`         | A visual card for displaying a post category with a background image.                                                   |
| `CommentsSection.tsx`      | Manages the state and display of comments for a post, using `localStorage` for persistence.                           |
| `CommentForm.tsx`          | The form for users to submit new comments.                                                                              |
| `CommentList.tsx`          | Renders the list of comments for a post.                                                                                |
| `ReadingProgressBar.tsx`   | A progress bar at the top of the screen that indicates reading progress on a post detail page.                          |
| `ScrollToTopButton.tsx`    | A floating button that appears on scroll, allowing users to quickly return to the top of the page.                      |
| `ThemeToggle.tsx`          | A button to switch between light and dark themes.                                                                       |
| `AccentColorPicker.tsx`    | A component allowing users to change the site's accent color, with selections saved to `localStorage`.                |
| `MarqueeBanner.tsx`        | An animated, infinitely scrolling banner for displaying short messages.                                                 |
| `PurposeSection.tsx`       | A static section on the homepage explaining the blog's mission.                                                         |
| `TopicBubbles.tsx`         | A set of filter buttons (bubbles) for filtering articles by category.                                                   |
| `ShareButton.tsx`          | A button that uses the Web Share API (with a clipboard fallback) to share an article link.                              |
| `FramerEmbed.tsx`          | Example of a simple Framer Motion interactive element.                                                                  |
| `FramerHeroEmbed.tsx`      | An embeddable component for a Framer project, loaded via the Unicorn Studio script.                                     |
| `FeaturedPost.tsx`         | _Currently empty._ Intended for a featured post component.                                                               |

#### `components/icons/`

A dedicated subdirectory for all SVG icon components, keeping them organized and easy to import.
- `ArrowUpIcon.tsx`
- `CalendarIcon.tsx`
- `CheckIcon.tsx`
- `ExternalLinkIcon.tsx`
- `InstagramIcon.tsx`
- `LinkedInIcon.tsx`
- `LoadingIcon.tsx`
- `Logo.tsx`
- `MoonIcon.tsx`
- `PauseIcon.tsx`
- `PlayIcon.tsx`
- `SearchIcon.tsx`
- `ShareIcon.tsx`
- `SunIcon.tsx`
- `TwitterIcon.tsx`

---

### `contexts/`

Contains React Context providers for managing global state.

| File               | Description                                                                                                    |
| ------------------ | -------------------------------------------------------------------------------------------------------------- |
| `ThemeContext.tsx` | Manages the application's theme (light/dark) and accent color, persisting user preferences in `localStorage`. |

---

### `data/`

This directory isolates the application's data, simulating a backend or a static content management system. All content is stored in Markdown (`.md`) files.

| File                      | Description                                                                                                                                                                                                                 |
| ------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `articles/[id].md`        | Each file is a Markdown document with YAML frontmatter for post metadata (title, author, etc.) and the full article content below.                                                                                          |
| `articles/index.ts`       | The main data module for articles. It exports: 1) `posts`: a static array of `PostPreview` objects (without full content) for list pages, and 2) `getPostById`: a function to dynamically fetch and parse a full post markdown file by its ID. |
| `news/[date].md`          | Each file is a Markdown document with YAML frontmatter for the date, containing news highlights for that day.                                                                                                                  |
| `news/index.ts`           | Exports a function to fetch and parse news markdown files, along with a static list of available news dates.                                                                                                                    |

---

### `pages/`

Contains components that represent the main pages of the application, corresponding to different routes.

| Page                | Description                                                                                                |
| ------------------- | ---------------------------------------------------------------------------------------------------------- |
| `Home.tsx`          | The landing page, featuring a hero slider, popular posts, categories, and latest articles.                 |
| `Articles.tsx`      | Displays all articles, with functionality for searching and filtering by category via `TopicBubbles`.      |
| `News.tsx`          | Displays daily news highlights. Features a compact date picker that opens a calendar modal for navigation. |
| `PostDetail.tsx`    | Renders a single blog post, including its content, the `TTSPlayer`, comments section, and related stories. |
| `About.tsx`         | The "About Us" page, with a narrative about the blog and a video background.                               |
| `Support.tsx`       | A page for users to find contact information and support the creator via a dummy UPI QR code.               |

---

### `utils/`

Holds utility functions that can be reused across the application.

| File        | Description                                                                                                         |
| ----------- | ------------------------------------------------------------------------------------------------------------------- |
| `audio.ts`  | Provides helper functions (`decode`, `decodeAudioData`) for processing raw audio data, specifically for the Gemini Text-to-Speech API. This is not currently used by the native browser TTS but is kept for potential future integration with the Gemini API. |