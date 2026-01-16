import React from 'react'

const App = () => {

  function btnclicked(){
    console.log("Button is clicked");
    
  }

  return (
    <div onClick={btnclicked}>App</div>
  )
}

export default App