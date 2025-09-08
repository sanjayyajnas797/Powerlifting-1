import React from 'react'
import {Link,Outlet}from 'react-router'
function Contact() {
 
  return (
    <div className='one'>
      <ul className='two'>
        <li><Link to='home'>Home</Link></li>
        <li><Link to='about'>About</Link></li>
        <li><Link to='end'>End</Link></li>
      </ul>
      <div className='three'>
        <Outlet/>
      </div>
    </div>
  )
}

export default Contact