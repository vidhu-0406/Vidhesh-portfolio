import React from 'react'
import './hero.css'
import profile1 from '../../../assets/profile1.svg'
const hero = () => {
  return (
    <div className="hero">
      <h1><span>I am VIDHESH,</span>  UI/UX Designer and Frontend React Developer,</h1>
      <p>a crafting intuitive UI/UX and modern web solutions</p>
      <div className="hero-action">

        <a href="/resume port.pdf" target="_blank" rel="noopener noreferrer">
          <div className="hero-resume">My Resume</div>
        </a>

      </div>
    </div>
  )
}

export default hero