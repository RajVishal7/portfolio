import React from 'react'
import Navbar from './components/Navbar'
import Home from './components/Home'
import Experience from './components/Experinece'
import skills1 from './components/Skills'
import Skills1 from './components/Skills'
import Projects from './components/Projects'
import Contact from './components/Contact'
const App = () => {
 return(
  <>
  <Navbar/>
    <div className='container'>
      <Home/>
      <Experience/>
      <Skills1/>    
      <Projects/>  
      <Contact/>
    </div>
  </>
 )
}

export default App
