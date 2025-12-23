import React from 'react'
import Navbar from './Navbar'
import Footer from './Footer'
import { Outlet } from 'react-router-dom'
import Nested1 from './Nested1'

function Layout() {
  return (
   <>
   <Navbar />
   <Outlet />
   <Footer />
   </>
  )
}

export default Layout