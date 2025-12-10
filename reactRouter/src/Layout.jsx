import React from 'react'
import Header from './components/Header/Header.jsx'
import Footer from './components/Footer/Footer.jsx'
import Home from './components/Home/Home.jsx'
import {Outlet} from 'react-router-dom'

function Layout() {
  return (
    <div>
        <Header/>
        <Outlet/>
        <Footer/>
        
    </div>
  )
}

export default Layout;