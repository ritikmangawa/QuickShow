# Frontend Revision Notes - QuickShow

## Project Overview
QuickShow is a full-stack movie ticket booking website. 
Features include user authentication, movie exploration, ticket booking, seat selection, and an admin dashboard. 

## Technology and Packages Used
- **React + Vite**: Frontend framework and module bundler.
- **react-router-dom**: For handling URL routing and navigation between pages.
- **lucide-react**: Library for lightweight SVG icons.
- **react-hot-toast**: For displaying clean toast error/success notifications dynamically.
- **react-player**: For playing movie trailers and videos within the app.

## Project Setup & Commands

1. **Initialize the Frontend Project**:
   We used Vite to create a fast React environment named `client` inside the root folder `QUICKSHOW`.
   ```bash
   npm create vite@latest
   # Prompts chosen:
   # Project name: client
   # Framework: React
   # Variant: JavaScript
   ```

2. **Navigate & Install Packages**:
   Move into the directory and install default packages followed by the external libraries required.
   ```bash
   cd client
   npm install
   npm install react-router-dom lucide-react react-hot-toast react-player
   ```

3. **Start the Development Server**:
   ```bash
   npm run dev
   ```

## Folder Structure Strategy
We created specific folders inside `src/` to keep the code organized and scalable:
- `src/pages/`: Contains complete page views.
- `src/components/`: Contains reusable UI building blocks (e.g., Navbar, Footer).
- `src/lib/`: Contains library configurations and helper functions.
- `src/assets/`: Stores images and dummy data configurations for immediate frontend development without a backend.
- `public/`: Stores public static assets like `favicon.svg` and `background_image.png`.

## Step-by-Step Implementation (First 30 Mins recap)

### 1. Cleaning up the Default Vite Template
- Deleted `src/App.css`.
- Cleared the default styles in `src/index.css`.
- Cleared out `src/App.jsx` and created a basic functional component using the `rafce` (React Arrow Function Component Export) snippet snippet provided by VSCode extensions.
- Updated the website title in `index.html` to **"QuickShow | GreatStack"** and linked the new `favicon.svg`.

### 2. Creating Pages
Created the following components inside `src/pages/` using `rafce`:
- `Home.jsx`: The main landing page.
- `MovieDetails.jsx`: Shows specific details and casting info for a particular movie.
- `Movies.jsx`: Displays all available movies to browse.
- `MyBookings.jsx`: Displays the user's past and present booking history.
- `SeatLayout.jsx`: The page interface to choose time and interactive seat selection.
- `Favorite.jsx`: Displays the user's specific favorite movies.

### 3. Creating Global Components
Created the following components inside `src/components/`:
- `Navbar.jsx`: Website navigation header.
- `Footer.jsx`: Website footer layout.

### 4. Setting Up App Routing (`react-router-dom`)
- **`src/main.jsx`**: Wrapped the entire React app with `<BrowserRouter>` to enable client-side routing. Removed React's `<StrictMode>` context.
- **`src/App.jsx`**: Structured the main visual layout.
  - Used `<Routes>` and `<Route>` to explicitly map URLs to previously created page components.
  - Placed `<Navbar />` at the top and `<Footer />` at the bottom so they dynamically appear on all normal user pages.
  - Rendered `<Toaster />` from `react-hot-toast` at the top level for global pop-up notifications access anywhere in the app.
  
**Defined URL Routes**:
- `/` -> `<Home />`
- `/movies` -> `<Movies />`
- `/movies/:id` -> `<MovieDetails />` (*`:id` passes the selected movie ID dynamically via the URL*)
- `/movies/:id/:date` -> `<SeatLayout />` (*Passes dynamic movie ID and chosen Date*)
- `/my-bookings` -> `<MyBookings />`
- `/favorite` -> `<Favorite />`

### 5. Conditional Rendering for Admin Routes
We implemented logic to inherently hide the `Navbar` and `Footer` when an admin is navigating their specific admin dashboard (since an admin panel usually has its own distinct layout or sidebar).
- Utilized the `useLocation()` hook provided by React Router to read current URL pathnames.
- Declared a boolean check: `const isAdminRoute = useLocation().pathname.startsWith('/admin')`.
- Conditionally rendered both layout components: `{ !isAdminRoute && <Navbar /> }` so they only inject to the DOM when not on an admin route.

## Step-by-Step Implementation (Minutes 30 - 65)

### 6. Tailwind CSS Installation & Setup
We configured Tailwind CSS (specifically Vite's new Tailwind integration) for styling.
- **Commands**:
  ```bash
  npm install @tailwindcss/vite tailwindcss
  ```
- **`vite.config.js`**: Imported `tailwindcss` from `@tailwindcss/vite` and added it to the `plugins` array.
- **`index.css`**: Added `@import "tailwindcss";` to inject Tailwind styles natively.

### 7. Global Theming & Google Fonts (`index.css`)
- **Fonts**: Grabbed the **"Outfit"** font embed code from `fonts.google.com` and added it via `@import` at the top of `index.css`. Assigned `font-family: 'Outfit', sans-serif` globally using `* {}`.
- **CSS Variables & Scrollbar Styling**:
  - Created a `@theme` block in CSS to store `primary-color` and `primary-dull-color` variables so they can be reused across the app via Tailwind.
  - Styled the raw HTML scrollbar (`scrollbar-width: thin` and `scrollbar-color`).
  - Switched baseline web-app mode by passing custom dark background color and `color: white` directly over the `body` tag.

### 8. Constructing the `Navbar` component
Built a persistent sticky header featuring our logo, navigation links, and login functionality.
- **Layout**: 
  - Main container uses Tailwind `fixed top-0` etc. to pin it to the top.
  - Divided into 3 segments: Left (Logo), Center (Menu links), Right (Login / Search).
- **Logo Integration**: Displayed `logo` imported dynamically from the `assets.js` file, wrapped in a React Router `Link` component hooked to `/` (Home).
- **Mobile Responsiveness (Hamburger Menu)**:
  - Used `lucide-react` to fetch a `Menu` icon (Hamburger) and `X` icon (Close).
  - Used a React `useState` named `isOpen` strictly for smaller screens (mobile size / `max-md`).
  - Conditioned mobile-header logic using template literals within Tailwind classes. e.g. ``className={`max-md:absolute transition-all ${isOpen ? "w-full" : "w-0"}`}``.
  - Passed `window.scrollTo(0,0)` and `setIsOpen(false)` on every link click so the mobile menu collapses safely upon navigation.

### 9. Integrating Clerk Authentication
We used [Clerk](https://clerk.com/) to implement sophisticated Sign-Up, Log-In, and user management systems instantly.
- **Configuration (Clerk Dashboard)**: Created an app configured with Email signup, Google OAuth, and Phone number SMS/OTP signup. Activated **Multi-session handling** so users can manage multiple logged-in accounts under one browser tab.
- **Commands**:
  ```bash
  npm install @clerk/clerk-react
  ```
- **Environment Variables**:
  - Created a `.env` file containing `VITE_CLERK_PUBLISHABLE_KEY`.
- **Provider Injection (`main.jsx`)**:
  - Grabbed the Environment key and threw an error if missing.
  - Wrapped our `<BrowserRouter>` and entire `<App>` with the `<ClerkProvider>` component and passed it the publishable key.

### 10. Wiring Clerk into the Navbar
Replaced the static 'Login' button with Clerk's dynamic UI tools.
- Accessed the `useUser` and `useClerk` hooks inside `Navbar.jsx`.
- Captured `openSignIn` function to manually launch a sign-up overlay when clicking the explicit 'Login' button.
- Conditioned rendering using a ternary operator: `{ !user ? <button onClick={openSignIn} /> : <UserButton /> }`.
- Configured a custom internal link within Clerk's dropdown using `<UserButton.MenuItems>` mapping to our custom "My Bookings" page (`/my-bookings`) combined with a `lucide-react` ticket icon to give a deeply integrated platform feel.
