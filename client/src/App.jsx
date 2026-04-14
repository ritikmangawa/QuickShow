// --- 1. CORE IMPORTS ---
import React from 'react'

// Tools from React Router to help us change pages without reloading the website
import { Routes, Route, useLocation } from "react-router-dom";

// --- 2. IMPORTING OUR PAGES ---
// Each of these is a different screen a user can visit
import Home from "./pages/Home";
import Movies from "./pages/Movies";
import MovieDetails from "./pages/MovieDetails";
import SeatLayout from "./pages/SeatLayout";
import MyBookings from "./pages/MyBookings";
import Favorite from "./pages/Favorite";

// --- 3. IMPORTING COMPONENTS ---
// These are reusable pieces that show up on multiple screens
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

// A tool that creates little popup notifications (like "Successfully logged in!")
import { Toaster } from "react-hot-toast";


const App = () => {

  // --- 4. CHECKING THE URL PATH ---
  // useLocation lets us look at the current URL (e.g. "localhost:5173/admin/dashboard")
  // We check if it starts with '/admin'. If it does, isAdminRoute becomes True.
  const isAdminRoute = useLocation().pathname.startsWith('/admin')

  // --- 5. BUILDING THE PAGE LAYOUT ---
  // The empty <> and </> are called Fragments. In React, you must always return 
  // exactly ONE parent element. The Fragment acts an invisible wrapper.
  return (
    <>
      {/* Renders our popup notification system in the background */}
      <Toaster />

      {/* CONDITIONAL RENDERING: Notice the && statement. */}
      {/* This translates to: "If we are NOT on an Admin page, show the Navbar" */}
      {/* This hides the normal user navbar when the admin logs into their dashboard! */}
      {!isAdminRoute && <Navbar />}

      {/* --- 6. THE ROUTING SYSTEM --- */}
      {/* We define all the possible URLs for our website here. */}
      <Routes>
        {/* If the URL is just '/' (the main page), show the Home component */}
        <Route path= "/" element = {<Home />} />
        
        {/* If the URL is exactly '/movies', show the Movies component */}
        <Route path="/movies" element={<Movies />} />
        
        {/* DYNAMIC URLS: The ':id' is a variable! */}
        {/* Visiting '/movies/123' will show MovieDetails, and it passes '123' to the page! */}
        <Route path="/movies/:id" element={<MovieDetails />} />
        
        {/* DYNAMIC URLS: Passing both the movie ID and a specific Date! */}
        <Route path="/movies/:id/:date" element={<SeatLayout />} />
        
        <Route path="/my-bookings" element={<MyBookings />} />
        <Route path="/favorite" element={<Favorite />} />
      </Routes>

      {/* Just like to Navbar, we hide the user footer if we are on an admin page */}
      {!isAdminRoute && <Footer />}
    </>
  )
}

export default App
