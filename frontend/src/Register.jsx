import React, { useState } from 'react'
import axios from 'axios'
import {useNavigate} from 'react-router'
function Register() {
  const navigate=useNavigate()
  const [data,setdata]=useState({
    email:'',
    password:''
  })
  const handlechange=(e)=>{
    const{name,value}=e.target
    setdata({...data,[name]:value})
  }

  const result=async(e)=>{
    e.preventDefault()
    try{
     const res=await axios.post('http://localhost:3000/login/saves',data)
     if(res.data==="Login success"){
      alert("Login success")
      navigate('/contact')
     }else{
      alert(res.data)
     }
    }catch(error){

    }
  }
 
  return (
    <div>
      <form onSubmit={result}>
        <input name='email' value={data.email} onChange={handlechange}></input><br></br>
        <input name='password' value={data.password} onChange={handlechange}></input><br></br>
        <button>Logi</button>
      </form>
    </div>
  )
}

export default Register