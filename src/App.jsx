import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router'
import Layout from './Layout/Layout'
import LandingPage from './Pages/LandingPage'
import Resume from './Pages/Resume'
import About from './Pages/About'
import Projects from './Pages/Projects'
import Experiences from './Pages/Experiences'

const App = () => {
  return (
   <>
   <BrowserRouter>
   <Routes>
    <Route path='/' element={<Layout/>}>
    <Route path='/'element={<LandingPage/>}/>
    <Route path='/Resume' element={<Resume/>}/>
    <Route path='/About' element={<About/>}/>
    <Route path='/Projects' element={<Projects/>}/>
    <Route path='/Experiences' element={<Experiences/>}/>
    
    
    </Route>
    </Routes>
    </BrowserRouter>
   
   
   
   </>
  )
}

export default App