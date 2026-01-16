import React from 'react'
import { MoveRight } from 'lucide-react';   

const RightCardContent = (props) => {
  return (
    <div>
        <div className='absolute top-0 left-0 h-full w-full p-10 flex flex-col justify-between '>
            <h2 className='bg-white rounded-full p-2 w-12 h-12 justify-center flex text-2xl font-bold'>{props.id+1}</h2>
            <div>
                <p className='text-white text-2xl mb-16 font-medium'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Optio, iure?</p>
                <div className='flex justify-between'>
                    <button className='text-black text-2xl flex rounded-full items-center bg-blue-300 p-5 h-5 '>{props.tag}</button>
                    <button className='items-center text-black rounded-full inline justify-between p-2 bg-blue-300 '><MoveRight /></button>
                </div>

            </div>
        </div>
    </div>
  )
}

export default RightCardContent