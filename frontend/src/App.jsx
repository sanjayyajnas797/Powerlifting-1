import React from 'react'
import Register from './Register'
import {BrowserRouter,Routes,Route} from "react-router"
import Contact from './Contact'
import Home from './Home'
import About from './About'
import End from './End'
import Addition from './contactwithlogger'
import Substract from './propswithlogger'
function App() {
  return (
    <BrowserRouter>
    <Routes>
      <Route path='' element={<Register/>}></Route>
      <Route path='/contact' element={<Contact/>}>
      <Route path='home' element={<Addition someprop="sanjay"/>}></Route>
      <Route path='about' element={<About/>}></Route>
      <Route path='end' element={<Substract/>}></Route>
      </Route>
    </Routes>
    </BrowserRouter>
     
    
  )
}

export default App