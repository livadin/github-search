# 🔍 GitHub User Search

![React](https://img.shields.io/badge/react-%2320232a.svg?style=for-the-badge&logo=react&logoColor=%2361DAFB)
![TypeScript](https://img.shields.io/badge/typescript-%23007ACC.svg?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/vite-%23646CFF.svg?style=for-the-badge&logo=vite&logoColor=white)
![Zustand](https://img.shields.io/badge/zustand-%2320232a.svg?style=for-the-badge&logo=react)

A clean, responsive, and robust React application that allows users to search for GitHub profiles and view their basic information. Developed as a test assignment for **Dewais**.


---

## ✨ Key Features & Architectural Decisions

While the UI is simple, the application is built with production-ready standards in mind:

- **Race-Condition Prevention:** Implemented `AbortController` in the API layer. If a user triggers a new search while the previous one is still pending, the old request is automatically cancelled.
- **Request Optimization:** The global store checks the current state and blocks duplicate API calls if the user searches for the exact same username twice in a row.
- **Graceful Error Handling:** Properly handles `404 Not Found` responses from the GitHub API and displays user-friendly error messages.
- **State Management:** Used **Zustand** for lightweight, boilerplate-free, and predictable global state management.
- **Style Isolation:** Used **CSS Modules** to prevent global class name collisions and ensure modular component styling.
- **Accessibility (A11y):** The application features semantic HTML, `aria-live` for loading states, `role="alert"` for errors, and proper `<form>` semantics optimized for mobile devices (`type="search"`).
- **Strict Type Safety:** Configured with strict TypeScript rules (`strictTypeChecked`) to catch potential bugs at compile time.

---

## 🛠 Tech Stack

- **Core:** React 19, TypeScript
- **State Management:** Zustand
- **Styling:** CSS Modules (Vanilla CSS)
- **Bundler:** Vite
- **Code Quality:** ESLint (Strict Type-Aware Rules)

---

## 🚀 Getting Started

To get a local copy up and running, follow these simple steps.

### Prerequisites
Make sure you have Node.js installed (v18+ recommended).

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/livadin/github-search.git
   ```
2. Navigate into the project directory:
   ```bash
   cd github-search
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Run the development server:
   ```bash
   npm run dev
   ```
5. Open [http://localhost:5173](http://localhost:5173) in your browser to view it.

## 📂 Project Structure

```
src/
 ┣ api/                 # Network layer (fetch logic & typings)
 ┃ ┗ githubApi.ts
 ┣ components/          # Isolated UI components
 ┃ ┣ SearchForm.tsx
 ┃ ┗ UserCard.tsx
 ┣ store/               # Global state management
 ┃ ┗ useUserStore.ts
 ┣ App.tsx              # Main application layout & declarative rendering
 ┣ App.module.css       # Scoped styles for the main app
 ┣ index.css            # Global CSS reset and variables
 ┗ main.tsx             # Entry point
```

## 👤 Author

**Danil Vilcauskas**

- **GitHub:** [https://github.com/livadin](https://github.com/livadin)
- **LinkedIn:** [https://www.linkedin.com/in/danylo-vilchauskas-64019530a//](https://www.linkedin.com/in/danylo-vilchauskas-64019530a/)
- **Email:** danylo.vilchauskas@gmail.com