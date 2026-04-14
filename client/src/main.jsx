// --- 1. THE IMPORTS (Bringing in your tools) ---
// We import React rules and the engine to render the app to the screen
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

// Brings in global Tailwind CSS styles
import './index.css'

// Our main application where all our custom code lives
import App from './App.jsx'

// Allows us to have different URLs without refreshing the page
import { BrowserRouter } from 'react-router-dom'

// Clerk is our Authentication tool for handling user logins
import { ClerkProvider } from '@clerk/clerk-react'

// --- 2. THE SECRET KEYS ---
// We bring in our secret Clerk API key from the .env file so hackers can't see it
const PUBLISHABLE_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY

// A safety check: if the key is missing from .env, crash the app and warn us!
if(!PUBLISHABLE_KEY){
    throw new Error('Missing Publishable key')
}

// --- 3. RENDERING THE APP ---
// We find the empty <div id="root"> inside our index.html file 
// and inject our entire React application inside of it.
createRoot(document.getElementById('root')).render(
  // ClerkProvider wraps everything so every page knows who is logged in
  <ClerkProvider publishableKey={PUBLISHABLE_KEY}>
    
    {/* BrowserRouter wraps App so every page can use Links and URLs */}
    <BrowserRouter>
      
      {/* This is the actual visual code we build (Navbar, Pages, Footer) */}
      <App />
      
    </BrowserRouter>
  </ClerkProvider>
)
