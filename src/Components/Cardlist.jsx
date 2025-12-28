import React from 'react'
import Card from './Card'

const Cardlist = ({notes,setnotes}) => {
  return (
    <div className='py-10 lg:flex-col lg:justify-start flex lg:w-1/2 gap-5 h-100% justify-center lg:border-l-2 border-amber-50 px-5'>
      <h1 className='text-white font-bold text-4xl hidden lg:block'>Recent Notes</h1>
      <div className='cardlist flex gap-5 flex-wrap w-[85%] overflow-auto lg:justify-start justify-center'>
        {notes.map(function(elem,idx){
        return <Card notes={notes} setnotes={setnotes} elem={elem} idx={idx}/>
      })}
      </div>
    </div>
  )
}

export default Cardlist
