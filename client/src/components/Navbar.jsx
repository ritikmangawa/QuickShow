// --- 1. REACT IMPORTS ---
// useState is a "hook" that lets React remember things (like if a menu is open or closed)
import React, { useState } from 'react'

// Link is like an HTML <a> tag, but it doesn't refresh the page!
// useNavigate is a tool that lets us write code to change the page (e.g., clicking a button)
import { Link, useNavigate } from 'react-router-dom'

// Importing our logo image
import { assets } from '../assets/assets'

// Importing icons from the 'lucide-react' library
import { MenuIcon, SearchIcon, TicketPlus, XIcon } from 'lucide-react'

// Tools from Clerk to handle logins and user profiles
// useClerk A hook that gives access to Clerk methods (like logout, open sign-in, etc.)
// useUser A hook to get the currently logged-in user
//  UserButton A ready-made UI component from Clerk
import { useClerk, useUser, UserButton } from '@clerk/clerk-react'

const Navbar = () => {

  // --- 2. THE "MEMORY" OF THE COMPONENT ---
  // useState(false) means: "The menu is closed (false) when the page first loads."
  // isOpen: The current state (true or false).
  // setIsOpen: The function we call to flip it (e.g., setIsOpen(true)).
  const [isOpen, setIsOpen] = useState(false)

  // --- 3. LOGINS & NAVIGATION ---
  // useUser() gives us an object called 'user'. If they are logged in, it has their data.
  // If they are logged out, 'user' is null.
  const { user } = useUser()
  
  // useClerk() gives us tools, including 'openSignIn', which makes the login popup appear!
  const { openSignIn } = useClerk()

  // We save useNavigate() to a variable so we can use it to teleport the user later
  const navigate = useNavigate()


  // --- 4. THE VISUAL NAVBAR ---
  return (
    // 'fixed top-0' pins the navbar to the top of the screen. 'z-50' makes sure it stays above all other content!
    <div className='fixed top-0 left-0 right-0 z-50 w-full flex items-center justify-between px-6 md:px-16 lg:px-36 py-5'>
      
      {/* --- THE LOGO --- */}
      <Link to='/' className='max-md:flex-1'>
        <img src={assets.logo} alt="Logo" className='w-36 h-auto' />
      </Link>

      {/* --- THE MIDDLE LINKS (Home, Movies, etc.) --- */}
      {/* Notice the huge backtick string (`...`)? That allows us to inject Javascript variables into our CSS! */}
      {/* ${isOpen ? 'max-md:w-full' : 'max-md:w-0'} means: On mobile, if isOpen is true, make it 100% wide. If false, make it 0 wide (hidden). */}
      <div className={`max-md:absolute max-md:top-0 max-md:left-0 max-md:bottom-0 max-md:font-medium max-md:text-lg z-50 flex flex-col md:flex-row items-center max-md:justify-center gap-8 md:px-8 md:py-2 md:rounded-full max-md:bg-black/95 md:border border-gray-300/20 md:bg-white/5 overflow-hidden transition-[width] duration-300 ${isOpen ? 'max-md:w-full' : 'max-md:w-0 md:w-auto'}`}>
      
        {/* The 'X' icon to close the mobile menu. It flips 'isOpen' from true to false! */}
        <XIcon className='md:hidden absolute top-6 right-6 w-6 h-6 cursor-pointer' onClick={()=> setIsOpen(!isOpen)}/>

        {/* When you click a link, it scrolls to the top of the page (scrollTo) and closes the mobile menu (setIsOpen(false)) */}
        <Link onClick={()=> {scrollTo(0,0); setIsOpen(false)}} to='/'>Home</Link>
        <Link onClick={()=> {scrollTo(0,0); setIsOpen(false)}} to='/movies'>Movies</Link>
        <Link onClick={()=> {scrollTo(0,0); setIsOpen(false)}} to='/'>Theaters</Link>
        <Link onClick={()=> {scrollTo(0,0); setIsOpen(false)}} to='/'>Relases</Link>
        <Link onClick={()=> {scrollTo(0,0); setIsOpen(false)}} to='/favorites'>Favorites</Link>
      </div>

      {/* --- THE RIGHT SIDE (Search & Login) --- */}
      <div className='flex items-center gap-8'>
        <SearchIcon className='max-md:hidden w-6 h-6 cursor-pointer'/>
        
        {/* CONDITIONAL RENDERING (The ? and : block) */}
        {/* Syntax: condition ? showThisIfTrue : showThisIfFalse */}
        {
          !user ? (
            // IF NO USER: Show the Login Button. When clicked, run openSignIn from Clerk.
            <button onClick={openSignIn} className='px-4 py-1 sm:px-7 sm:py-2 bg-primary hover:bg-primary-dull transition rounded-full font-medium cursor-pointer'>Login</button>
          ) : (
            // IF YES USER: Show their beautiful Clerk profile picture!
            <UserButton>
              <UserButton.MenuItems>
                {/* Adding a custom dropdown menu item for "My Bookings" */}
                {/* When clicked, it uses `navigate` to teleport them to the /my-bookings page! */}
                <UserButton.Action label="My Bookings" labelIcon={<TicketPlus width={15}/>} onClick={()=> navigate('/my-bookings')}/>
              </UserButton.MenuItems>
            </UserButton>
          )
        }
      </div>

      {/* The Hamburger Menu Icon for Mobile. It flips 'isOpen' to true when clicked! */}
      <MenuIcon className='max-md:ml-4 md:hidden w-8 h-8 cursor-pointer' onClick={()=> setIsOpen(!isOpen)}/>

    </div>
  )
}

export default Navbar