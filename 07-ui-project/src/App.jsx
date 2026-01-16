import React from 'react'
import Section1 from './components/Section1/Section1'
import Section2 from './components/Section2/Section2'


const App = () => {

  const users = [
    {
      img:'https://plus.unsplash.com/premium_photo-1733342568708-6c771fc27bbd?q=80&w=1021&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      intro:'Lorem ipsum dolor, sit amet consectetur adipisicing elit. Exercitationem, provident.',
      tag:'Satisfied'

    },
    {
      img:'https://images.unsplash.com/photo-1498758536662-35b82cd15e29?q=80&w=2576&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      
      intro:'Lorem ipsum dolor, sit amet consectetur adipisicing elit. Exercitationem, provident.',
      tag:'Satisfied'
    },
    {
      img:'https://images.unsplash.com/photo-1600275669439-14e40452d20b?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      intro:'Lorem ipsum dolor, sit amet consectetur adipisicing elit. Exercitationem, provident.',
      tag:'Satisfied'
    },
    {
      img:'https://images.unsplash.com/photo-1600275669439-14e40452d20b?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      intro:'Lorem ipsum dolor, sit amet consectetur adipisicing elit. Exercitationem, provident.',
      tag:'Satisfied'
    }
  ]
  return (
    <div>    
        <Section1 users = {users}/>
        <Section2 />
    </div>
  )
}

export default App