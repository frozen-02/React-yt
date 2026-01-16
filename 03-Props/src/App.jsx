import React from 'react'
import Card from './components/Card'

const App = () => {
  return (
    <div className='parent'>      
        <Card user = 'Omkar' age = '20' img = 'https://images.unsplash.com/photo-1761767380566-7a86c3e653a3?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDIzN3xDRHd1d1hKQWJFd3x8ZW58MHx8fHx8'/>
        <Card user = 'Somnath' age = '21' img = 'https://images.unsplash.com/photo-1761577679747-f7a1280c13c9?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDIzNnxDRHd1d1hKQWJFd3x8ZW58MHx8fHx8'/>
                  
    </div>
  )
}

export default App