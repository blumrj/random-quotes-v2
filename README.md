# Random Quote Generator

A minimal, modern quote generator built with **React + Vite**.
This project fetches quotes from a public API and displays them with a dynamic UI featuring animated gradients, a 3D-hover effect, and a glass-style quote card.

The app supports both real API requests and local mocking using **MSW**, making it easy to test and develop without relying on external services.

Deployed live on **Netlify**: [Random Quote Generator](https://marijas-random-quote-generator.netlify.app/)  

---

## Features

- Fetch random quotes from an API 
- Loading + error states
- Optional MSW (Mock Service Worker) integration 
- Responsive design for mobile and desktop 
- Clean component structure with a reusable custom hook
- Persistent state with local storage  

---

## Tech Stack

- **React** (with Vite)  
- **Typescript**
- **React Hooks** (custom hooks for fetching + localStorage)
- **TailwindCSS + DaisyUI**  for styling 
- **MSW (Mock Service Worker)** for API mocking in development
- **Netlify** for deployment  

---

## Getting Started

1. Clone the repo:
```bash
  git clone https://github.com/marija/random-quote-generator.git
```
2. Install dependencies:
```bash
  npm install
```
3. Run the app locally:
```bash
  npm run dev
```

## Purpose of this project

This app was built to practice:

- Typing components and hooks in TypeScript
- API requests and state management with React hooks
- Organizing utility functions and hooks cleanly
- TailwindCSS + DaisyUI design techniques
- Setting up preview mocking with MSW
- Deploying Vite + React apps on Netlify with environment variables
