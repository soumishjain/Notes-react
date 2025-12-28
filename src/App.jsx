import React, { useState } from 'react'
import Form from './Components/Form'
import Cardlist from './Components/Cardlist'

const App = () => {
  const [notes,setnotes] = useState([])
  return (
    <div className='bg-black w-screen lg:flex gap-10 h-screen'>
      <Form notes={notes} setnotes={setnotes}/>
      <Cardlist notes={notes} setnotes={setnotes}/>
    </div>
  )
}

export default App
