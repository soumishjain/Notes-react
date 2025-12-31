import React, { useState } from 'react'
import Form from './Components/Form'
import Cardlist from './Components/Cardlist'

const App = () => {
  let olddata = [];
  if(localStorage.getItem('userdata')){
    olddata = JSON.parse(localStorage.getItem('userdata'));
  }
  const [notes,setnotes] = useState(olddata)
  return (
    <div className='bg-black w-screen lg:flex gap-10 h-screen'>
      <Form notes={notes} setnotes={setnotes}/>
      <Cardlist notes={notes} setnotes={setnotes}/>
    </div>
  )
}

export default App
