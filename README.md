# MediaQuery

A React media discovery application for searching images, videos, and GIFs. The project demonstrates API integration and centralized state management, with a separate collection view for saved media.

## Features

- Search for media from the home page.
- Browse search results through a results grid.
- Use category tabs to navigate media result types.
- Open a dedicated collection page for saved media.
- Manage application state with Redux Toolkit and React Redux.
- Navigate between pages with React Router.
- Display toast notifications with React Toastify.

## Tech Stack

- React
- Vite
- Tailwind CSS
- Redux Toolkit
- React Redux
- Axios
- React Router
- React Toastify

## Getting Started

### Prerequisites

- Node.js
- npm

### Installation

```bash
git clone https://github.com/mdk4if/MediaQuery-React.git
cd MediaQuery-React
npm install
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`).

## Environment Configuration

The repository contains an `.env` file. Review the API-related configuration expected by the source before running the application. Do not commit private API credentials; place secrets in a local environment file and keep that file out of version control.

## Production Build

```bash
npm run build
npm run preview
```

## Repository

[github.com/mdk4if/MediaQuery-React](https://github.com/mdk4if/MediaQuery-React)
