import React from 'react'
import { useEffect } from 'react'
import Contact from '../components/Contact'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const ContactPage = () => {
   useEffect(()=>{
      window.scrollTo(0,0);
    },[]);
  return (
    
    <>
    <Navbar/>
    <Contact/>

    <Footer/>
    </>
  )
}

export default ContactPage