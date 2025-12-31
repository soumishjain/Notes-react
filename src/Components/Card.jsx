import React from 'react'

const Card = ({notes , setnotes ,elem ,idx}) => {
  return (
    <div className='h-[240px] w-[280px] px-9 py-3 gap-3 flex flex-col justify-between border-2 border-white rounded-2xl bg-[url(https://i.pinimg.com/736x/89/87/be/8987be01d4c8ff5b66880fbd7a7d832e.jpg)] bg-cover bg-center'>
    <h1 className='text-3xl underline break-words capitalize font-bold'>{elem.title}</h1>
    <p className='align-self-start h-[70%] break-words overflow-y-auto  font-medium'>{elem.desc}</p>
    <button onClick={() => {
        let arr = [...notes]
        arr.splice(idx,1)
        setnotes(arr);
        localStorage.setItem('userdata',JSON.stringify(arr));
    }} className='w-[110%] active:scale-95 bg-red-600 rounded-sm text-white font-bold py-[3px]'>Delete</button>
    </div>
  )
}

export default Card
