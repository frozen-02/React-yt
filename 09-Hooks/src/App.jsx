import React, { useState } from 'react'

const App = () => {

    const [count, setcount] = useState(0)

    function icounter(){
      setcount(count+1)
    }

    function dcounter(){
      setcount(count-1)
    }



  return (
    <div>
      <h1 >The counter is {count}</h1>
      <button onClick={icounter} className='px-5 py-3 bg-gray-300 gap-3 mx-10 my-15 rounded-2xl border-2'>Increase</button>
      <button onClick={dcounter} className='px-5 py-3 bg-gray-300 gap-3 rounded-2xl border-2'>Decrease</button>
    </div>
  )
}

export default App