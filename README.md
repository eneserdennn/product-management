# Product Management

A modern React application for product management with a clean UI and robust features.

## Features

- Product listing and management
- React-based frontend with TypeScript
- Redux Toolkit for state management
- Ant Design UI components
- Internationalization (i18next)
- Form validation with Formik and Yup
- Mock JSON server for development

## Tech Stack

- **Frontend**: React 19, TypeScript
- **State Management**: Redux Toolkit
- **Routing**: React Router v7
- **UI Framework**: Ant Design
- **Styling**: SASS
- **Build Tool**: Vite
- **Form Handling**: Formik with Yup validation
- **Mock Backend**: JSON Server

## Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- Yarn package manager

### Installation

1. Clone the repository

2. Install dependencies
```bash
yarn install
```

3. Start the development server with mock API
```bash
yarn start
```

This will:
- Start the Vite development server for the React application
- Run the mock JSON server on port 3001


## Project Structure

```
product-management/
├── public/           # Static assets
├── src/
│   ├── assets/       # Images, fonts, etc.
│   ├── components/   # Reusable UI components
│   ├── constants/    # Application constants
│   ├── languages/    # i18n translation files
│   ├── mock/         # Mock data for development
│   ├── pages/        # Application pages/views
│   ├── service/      # API service layer
│   ├── store/        # Redux store setup
│   ├── styles/       # SASS stylesheets
│   ├── validation/   # Form validation schemas
│   ├── App.tsx       # Main application component
│   └── main.tsx      # Application entry point
├── index.html        # HTML template
└── package.json      # Project dependencies and scripts
```