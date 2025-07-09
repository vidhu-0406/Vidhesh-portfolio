import React from 'react'
import './hero.css'
import profile1 from '../../../assets/profile1.svg'
const hero = () => {
  return (
    <div className="hero">
      <h1><span>I am VIDHESH,</span> UI/UX designer and fronend react devolper</h1>
      <p>I am Product designer and frontend devolper from india  with 3 yrs of experience</p>
      <div className="hero-action">

        <a href="/resume.pdf" target="_blank" rel="noopener noreferrer">
          <div className="hero-resume">My Resume</div>
        </a>

      </div>
    </div>
  )
}

export default hero