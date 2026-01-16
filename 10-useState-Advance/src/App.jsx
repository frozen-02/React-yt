import React, { useState } from 'react'

const App = () => {

  const [num, setnum] = useState({user:'Omkar',age:20 })

  const clicke = () => {
    const newnum = {...num};
    newnum.user = 'Aman'
    newnum.age = 25
    setnum(newnum)

    // setnum(prev => ({prev => (prev+1))

  }
  return (
    <div>
      <h1>{num.user} , {num.age}</h1>
      <button className='bg-gray-200 ' onClick={clicke}>Click</button>
    </div>
  )
}

export default App