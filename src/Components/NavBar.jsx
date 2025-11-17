import React from 'react'

const NavBar = () => {
  return (
    <div className='w-full p-8  h-20 bg-white flex items-center justify-between flex-row mb-3'>
      <p className='font-bold text-xl'>RETAWE</p>

     <div className='flex gap-6 font-semibold text-gray-600'>    
    <p>HOME</p>
      <p>ABOUT US</p>
      <p>SERVICES</p>
      <p>BLOG</p>
      <p>CONTACT US</p>    
    </div> 

     <button className='rounded-full border-2 border-zinc-400 px-4 py-1 font-bold '>Register Now</button>
    </div>
  )
}

export default NavBar
