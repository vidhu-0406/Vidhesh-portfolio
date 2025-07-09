import React from 'react'
import'./service.css'
import theme2 from '../../../assets/theme2.svg'
import Services_data from '../../../assets/services_data'
import arrow_icon from '../../../assets/arrow_icon.svg'
const service = () => {
  return (
    <div className="service">
      <div className="service-title">
        <h1>My Service</h1>
        <img src={theme2} alt="" />
      </div>
      <div className="service-container">
        {Services_data.map((service,index)=>{
          return <div key={index}className="service-format">
            <h3>{service.s_no}</h3>
            <h2>{service.s_name}</h2>
            <p>{service.s_desc}</p>
            <div className="service-readmore">
              <p>Read More</p>
              <img src={arrow_icon} alt="" />
            </div>
          </div>
        })}
      </div>
    </div>
  )
}

export default service