import React from 'react'
import'./contact.css'
import theme from '../../../assets/theme2.svg'
import mail_icon from '../../../assets/mail_icon.svg'
import location_icon from '../../../assets/location_icon.svg'
import call_icon from '../../../assets/call_icon.svg'
const contact = () => {
  const onSubmit = async (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);

    formData.append("access_key", "45a3cd36-33d3-4409-88f0-4a4ac660ed1b");

    const object = Object.fromEntries(formData);
    const json = JSON.stringify(object);

    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json"
      },
      body: json
    }).then((res) => res.json());

    if (res.success) {
      alert(res.message);
    }
  };
  return (
    <div className="contact">
      <div className="contact_title">
        <h1>Get in Touch</h1>
        <img src={theme} alt="" />
      </div>
      <div className="contact_section">
        <div className="contact_left">
          <h1>Lets Talk</h1>
          <p>I'm currently avaliable to take on new projects, so feel free to send me a message about anything that you want me to work on. You can contact anytime.</p>
          <div className="contact_details">
            <div className="contact_detail">
              <img src="" alt="" />
               <img src={mail_icon} alt="" />< p>vidheshdhanasekran0406@gmail.com</p>
            </div>
            <div className="contact_detail">
             <img src={call_icon} alt="" /><p>+91 8122060406</p>
            </div>
            <div className="contact_detail">
              <img src={location_icon} alt="" /><p>Pondicherry</p>
            </div>
          </div>
        </div>
        <form onSubmit={onSubmit} className='contact_right'> 
          <label htmlFor>"Your Name"</label>
          <input type="text" placeholder='Enter Your Name' name='name' />
          <label htmlFor>"Your Email"</label>
          <input type="email" placeholder='Enter Your Email' name='email' />
          <label htmlFor>"Enter your Message here"</label>
          <textarea name="messsage" rows="8" placeholder='Enter Your Message'></textarea>
          <button type='submit'className='contact_submit'>Submit Now</button>
        </form>
      </div>
    </div>
  )
}

export default contact