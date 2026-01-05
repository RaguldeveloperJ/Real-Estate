import React,{useEffect, useState} from 'react'
import logo from '../assets/logo.svg'
import menu from '../assets/menu_icon.svg'
import Cross from '../assets/cross_icon.svg'
const Navbar = () => {
    const [open,setOpen]=useState(false)

    useEffect(()=>{
        if(open){
            document.body.style.overflow ="hidden"
        }
        else{
            document.body.style.overflow ="auto"
            
        }
        
        return ()=>{
            
            document.body.style.overflow ="auto"
        }
    },[open])
  return (
    <>
      <div className='absolute top-0 left-0 w-full z-10'>
          <div className='container mx-auto flex justify-between items-center py-4 px-6 md:px-20 lg:px-32 bg-transparent'>
            <img src={logo} alt="logo" />
            <ul className='hidden md:flex gap-7 text-white'>
                <a href="#Header" className='menu'>Home</a>
                <a href="#About" className='menu'>About</a>
                <a href="#Projects" className='menu'>Projects</a>
                <a href="#Testimonials" className='menu'>Testimonials</a>

            </ul>
            <button className='hidden md:block bg-white px-8 py-2 rounded-full cursor-pointer'>Signup</button>
            <img src={menu} onClick={()=>setOpen(true)} alt="menu_icon" className=' md:hidden w-7 cursor-pointer' />
          </div>
          <div className={`md:hidden ${open ? 'fixed w-full' :"h-0 w-0"}  right-0 top-0 bottom-0 overflow-hidden bg-white transition-all`}>
            <div className='flex justify-end p-6 cursor-pointer'>
                <img  onClick={()=>setOpen(false)} src={Cross} className='w-6' alt="" />
            </div>
            <ul className=' flex flex-col items-center gap-2 mt-5 px-5 text-lg font-medium'>
                <a onClick={()=>setOpen(false)} href="#Header" className='mobile_view'>Home</a>
                <a onClick={()=>setOpen(false)} href="#About" className='mobile_view'>About</a>
                <a onClick={()=>setOpen(false)} href="#Projects" className='mobile_view'>Projects</a>
                <a onClick={()=>setOpen(false)} href="#Testimonials" className='mobile_view'>Testimonials</a>
            </ul>
          </div>
      </div>
    </>
  )
}

export default Navbar