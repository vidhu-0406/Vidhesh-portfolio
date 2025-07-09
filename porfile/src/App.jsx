import React from 'react'
import Navbar from './components/navbar/navbar'
import Hero from './components/navbar/hero/hero'
import About from './components/navbar/about/about'
import Service from './components/navbar/service/service'
import Contact from './components/navbar/contact/contact'
const App = () => {
  return (
    <div>
      <Navbar/>
      <Hero/>
      <About/>
      <Service/>
      <Contact/>
    </div>
  )
}

export default App