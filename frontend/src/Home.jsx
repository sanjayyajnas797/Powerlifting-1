import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { setusers } from './slice/userslice'

function Home() {
    const dispatch=useDispatch()
    const [form,setform]=useState({
        name:'',
        age:''
    })
    const handlechange=(e)=>{
        const {name,value}=e.target
        setform({...form,[name]:value})
    }
    const result=(e)=>{
        e.preventDefault()
       console.log(form)
       alert("added")
       dispatch(setusers(form))
       setform({
        name:'',
        age:''
       })
    }
   
        
    
  return (
    <div>
     <form onSubmit={result}>
        <input name='name' value={form.name} onChange={handlechange}></input><br></br>
        <input name='age' value={form.age} onChange={handlechange}></input><br></br>
        <button>Add</button>
     </form>
    </div>
  )
}

export default Home