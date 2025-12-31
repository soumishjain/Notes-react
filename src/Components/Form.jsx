import React, { useState } from 'react'

const Form = (props) => {
    const submithandler = (e) => {
        e.preventDefault(); 
        if(title.trim() == '') return;
        let arr = [...props.notes]
        arr.push({title,desc});
        props.setnotes(arr);
        localStorage.setItem('userdata',JSON.stringify(arr));
        setTitle('')
        setDesc('')
    }
    const[title,setTitle] = useState('')
    const[desc,setDesc] = useState('')
  return (
    <div className='lg:w-1/2 h-40% lg:h-screen p-10'>
      <form onSubmit={(e) => {
        submithandler(e);
      }} className='text-white flex flex-col items-start gap-5'>
        <h1 className='text-4xl font-bold'>Add Notes</h1>
        <input type="text"
        placeholder='Enter the Task'
        className='text-white border-white border-2 w-[100%] p-2 outline-0 text-lg rounded-lg'
        value={title}
        onChange={(e) => {
            setTitle(e.target.value)
        }}
         onKeyDown={(e) => {
            if(e.key === "Enter") {
                e.preventDefault();
                e.target.form.elements.desc.focus();
            }
        }}
        />
        <textarea
        name='desc'
        placeholder='Enter Description'
        className='text-white border-white border-2 w-[100%] h-30 px-3 py-2 outline-0 text-lg rounded-lg'
        value={desc}
        onChange={(e) => {
            setDesc(e.target.value)
        }}
        onKeyDown={(e) => {
            if(e.key === "Enter") {
                e.preventDefault();
                e.target.form.requestSubmit();
            }
        }}
        ></textarea>
        <button className='text-white border-0 outline-0 bg-red-500 w-[100%] px-3 py-2 rounded-lg font-bold'>Add Note</button>
      </form>
    </div>
  )
}

export default Form
