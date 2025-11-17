import React from 'react'
import NavBar from './Components/NavBar'
import Left from './Components/Left'
import Right from './Components/Right'

const App = () => {
  return (
    <div className=' h-180 w-290 ml-70 mt-10 p-4  '>
      
      <NavBar/>
      <div className='flex'>
        <Left />
      <Right/>
      </div>
      
    </div>
  )
}

export default App
