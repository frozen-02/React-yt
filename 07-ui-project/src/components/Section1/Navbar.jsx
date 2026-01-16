import React from 'react'
import { CornerDownRight } from 'lucide-react';

const Navbar = () => {
  return (
    <div className='flex items-center justify-between px-18 py-9'>
        <h4 className='bg-black text-white px-6 py-2 rounded-full uppercase tracking-wider'>Target Audience</h4>
        <button className='uppercase bg-gray-200 px-6 py-2 rounded-full tracking-widest text-sm font-semibold'> <CornerDownRight className='inline ml-2 mr-4 w-4 h-4 font-semibold' />Digital Banking Platform </button>
    </div>
  )
}

export default Navbar