import React, { useState } from 'react'

const App = () => {

  const [title, settitle] = useState('')

  const submitHandler = (e) => {
    e.preventDefault()
    console.log('Form Submitted by' , title);
    settitle('')
  }
  return (
    <div>
      <form onSubmit={(e)=>{
        submitHandler(e)
      }}>
        <input className='bg-gray-300 border-2 p-3 mx-4 my-4' 
        type="text" 
        placeholder='Enter your Name'
        value={title}
        onChange={(e) => {
          settitle(e.target.value)
        }}/>
        <button className='bg-gray-300 p-2 rounded-2xl border-2'>Submit</button>
      </form>
    </div>
  )
}

export default App