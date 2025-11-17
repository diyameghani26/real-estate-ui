import React from 'react'
import { Facebook, Instagram, Twitter, MessageCircle } from "lucide-react";


const Right = () => {
  return (
    <div className='w-2/3  flex ml-4 flex-col'>
      <div className='h-95 w-182  rounded-xl'>
<img src="./image1.jpg" alt="" className='object-cover h-94 w-174' />
      </div>
<div className='flex flex-row   '>
      <div className=' w-90 rounded-xl h-41 mt-14 '>
        <img src="./image3.jpg" alt="" className='object-cover h-38 mt-6 rounded-xl w-80' />
      </div>
       
    <div className="w-80  rounded-xl h-40 mt-20 flex flex-row gap-3 ">

  <div className="rounded-full w- h-10 mt-22 "></div>

  <div className="rounded-full w-10 h-10 bg-black mt-22 flex items-center justify-center">
    <Facebook className="text-white w-5 h-5" />
  </div>

  <div className="rounded-full w-10 h-10 bg-black mt-22 flex items-center justify-center">
    <Instagram className="text-white w-5 h-5" />
  </div>

  <div className="rounded-full w-10 h-10 bg-black mt-22 flex items-center justify-center">
    <Twitter className="text-white w-5 h-5" />
  </div>

  <div className="rounded-full w-10 h-10 bg-black mt-22 flex items-center justify-center">
    <MessageCircle className="text-white w-5 h-5" />
  </div>

</div>
      </div>
    </div>
  )
}

export default Right
