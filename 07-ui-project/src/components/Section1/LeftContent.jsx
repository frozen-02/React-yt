import React from 'react'
import { ArrowUpRight } from 'lucide-react'


const LeftContent = () => {
  return (
    <div className='h-full w-1/4 justify-between'>
        <h1 className='text-5xl py-10 leading-14 tracking-normal font-bold '>Prospective <br /><span className=''>Customer</span><br />Segmentation</h1>
        <p className='justify-between content-center tracking-wide font-medium'>Lorem ipsum dolor sit amet consectetur adipisicing elit. A ullam adipisci dolorum libero odit aperiam minima reprehenderit corrupti, corporis in quisquam cum facilis eos saepe quae nostrum suscipit sequi officiis.</p>
        <ArrowUpRight className='absolute bottom-4 left-17 w-18 h-18 text-black' />
    </div>
  )
}

export default LeftContent