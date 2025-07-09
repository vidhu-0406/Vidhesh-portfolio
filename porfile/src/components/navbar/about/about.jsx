import React from 'react'
import'./About.css'
import theme2 from '../../../assets/theme2.svg'
import profile from '../../../assets/profile 2.svg'
const About = () => {
  return (
    <div className="about">
        <div className="about-title">
            <h1>About me</h1>
            <img src={theme2} alt="" />
        </div>
        <div className="about-section">
            <div className="about-left">
                <img src={profile} alt="" />
            </div>
            <div className="about-right">
                <div className="about-para">
                    <p>I'm a passionate front-end developer with a strong focus on UI/UX design.  </p>
                    <p>I love building responsive, user-friendly web interfaces using React and modern web technologies.</p>
                    </div>
                    <div className="about-skills">
                        <div className="about-skill"><p>UI/UX</p><hr style={{width:"60%"}}/></div>
                        <div className="about-skill"><p>HTML & CSS</p><hr style={{width:"40%"}}/></div>
                        <div className="about-skill"><p>JAVA SCRIPT</p><hr style={{width:"30%"}}/></div>
                        <div className="about-skill"><p>PYTHON</p><hr style={{width:"50%"}}/></div>
                    </div>
            </div>
        </div>
        <div className="about-achieve">
            <div className="about-achieved">
                <h1>2</h1>
                <p>Years of Experience</p>
            </div>
            <hr />
              <div className="about-achieved">
                <h1>3</h1>
                <p>Projects Compeleted</p>
            </div>
            <hr />
              <div className="about-achieved">
                <h1>2</h1>
                <p>Internship</p>
            </div>
        </div>
    </div>
  )
}

export default About