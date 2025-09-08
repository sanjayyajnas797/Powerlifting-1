import React from 'react'
import { useSelector } from 'react-redux'

function End() {
    const user=useSelector((state)=>state.userinfo.users)
    console.log(user)
  return(
    <div>
        
            {user.map((u,index)=>(
                <ul key={index}>
                    <li>{u.name}</li>
                    <li>{u.age}</li>
                </ul>
            ))}
        
    </div>
  )
    
  }

export default End