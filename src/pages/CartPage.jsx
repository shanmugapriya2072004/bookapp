import React from 'react'
import { useEffect } from 'react'
import Cart from '../components/Cart'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const CartPage = () => {
   useEffect(()=>{
      window.scrollTo(0,0);
    },[]);
  return (
    <>
    <Navbar/>
    <Cart/>
    <Footer/>
    </>
  )
}

export default CartPage