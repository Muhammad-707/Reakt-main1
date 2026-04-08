import React from 'react'

import img1 from "./assets/Frame (5).png"

import img2 from "./assets/Rectangle.png"
import img3 from "./assets/Rectangle (1).png"
import img4 from "./assets/Rectangle (2).png"
import img5 from "./assets/Rectangle (3).png"
import img6 from "./assets/Rectangle (4).png"
import img7 from "./assets/Rectangle (5).png"
import img8 from "./assets/Rectangle (6).png"

import img9 from "./assets/Frame (7).png"
import img10 from "./assets/Frame (8).png"
import img11 from "./assets/Frame (9).png"
import img12 from "./assets/Frame (10).png"
import img13 from "./assets/Frame (11).png"
import img14 from "./assets/Frame (12).png"
import img15 from "./assets/Frame (13).png"

import img16 from "./assets/Frame (6).png"

import img17 from "./assets/Rectangle (7).png"
import img18 from "./assets/Rectangle (8).png"
import img19 from "./assets/Rectangle (9).png"

import img20 from "./assets/Frame (14).png"
import img21 from "./assets/Frame (15).png"
import img22 from "./assets/Rectangle (10).png"
import img23 from "./assets/Frame (21).png"
import img24 from "./assets/Frame (17).png"
import img25 from "./assets/Frame (18).png"
import img26 from "./assets/Frame (22).png"
import img27 from "./assets/Frame (20).png"

export default function App() {
  return (
    <>
      <div className='top'>
        <div style={{ display: 'flex', alignItems: 'center', gap: '40px' }}>
          <img src={img1} alt="" />
          <select>
            <option>Products</option>
            <option>Products</option>
            <option>Products</option>
            <option>Products</option>
          </select>
          <p>Pricing</p>
          <p>Partners</p>
          <select>
            <option>Company</option>
            <option>Company</option>
            <option>Company</option>
            <option>Company</option>
          </select>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '30px' }}>
          <button style={{ border: 'none', padding: '12px 10px', backgroundColor: 'transparent', }}>Sign In</button>
          <button style={{ backgroundColor: '#0A61F7', color: 'white', padding: '12px 10px', width: '160px', border: 'none', borderRadius: '10px' }}>Request Demo</button>
        </div>
      </div>

      <div className='main'>
        <img className='img2' src={img2} alt="" />
        <img className='img3' src={img3} alt="" />
        <img className='img4' src={img4} alt="" />
        <img className='img5' src={img5} alt="" />
        <img className='img6' src={img6} alt="" />
        <img className='img7' src={img7} alt="" />
        <img className='img8' src={img8} alt="" />
        <div className='m1'>
          <p style={{ color: '#657085' }}>People operations platform</p>
          <h1>For HR people who <br /> do everything.</h1>
          <button style={{ backgroundColor: '#0A61F7', color: 'white', padding: '12px 10px', width: '160px', border: 'none', borderRadius: '10px' }}>Request Demo</button>
        </div>
      </div>

      <div className='main2'>
        <p style={{ color: '#657085' }}>people operations platform</p>
        <h1 style={{ margin: '10px 0' }}>Swingvy makes it easy toonboard, pay, insure <br /> and support</h1>

        <div className='m2'>
          <div style={{ display: 'flex', flexDirection: 'column', rowGap: '10px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', backgroundColor: '#EAF3FF', width: '300px', padding: '10px', borderRadius: '10px' }}><img src={img9} alt="" /> <h3>HR Hub</h3></div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', backgroundColor: '#FFF8E4', width: '300px', padding: '10px', borderRadius: '10px' }}><img src={img10} alt="" /> <h3>Leave</h3></div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', backgroundColor: '#FFF3EF', width: '300px', padding: '10px', borderRadius: '10px' }}><img src={img11} alt="" /> <h3>Time</h3></div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', backgroundColor: '#E2FBF2', width: '300px', padding: '10px', borderRadius: '10px' }}><img src={img12} alt="" /> <h3>Claims</h3></div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', backgroundColor: '#F1F1FC', width: '300px', padding: '10px', borderRadius: '10px' }}><img src={img13} alt="" /> <h3>Payroll</h3></div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', backgroundColor: '#F3E5F5', width: '300px', padding: '10px', borderRadius: '10px' }}><img src={img14} alt="" /> <h3>Benefits</h3></div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', backgroundColor: '#FFE5ED', width: '300px', padding: '10px', borderRadius: '10px' }}><img src={img15} alt="" /> <h3>Mobile</h3></div>
          </div>
          <div>
            <img src={img16} alt="" />
            <div style={{ display: 'flex', gap: '10px', margin: '15px 0' }}><h2 style={{ color: '#0A61F7' }}>HR Hub.</h2><h2>Modern HR software that puts people first.</h2></div>
            <button style={{ backgroundColor: '#0A61F7', color: 'white', padding: '12px 10px', width: '130px', border: 'none', borderRadius: '10px' }}>Learn More</button>
          </div>
        </div>
      </div>

      <div className='main3'>
        <div>
          <p style={{ color: '#657085', }}>People central</p>
          <h1 style={{ margin: '10px 0' }}>Bring your people together <br /> in one place.</h1>
        </div>
        <div className='m3'>
          <div style={{ display: 'flex', flexDirection: 'column', rowGap: '10px' }}>
            <img style={{ width: '200px' }} src={img17} alt="" />
            <h2 style={{ color: '#0A61F7' }}>FOR CEO</h2>
            <p>Streamline your people operations <br /> with ease while reducing operating <br /> costs.</p>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', rowGap: '10px' }}>
            <img style={{ width: '200px' }} src={img18} alt="" />
            <h2 style={{ color: '#0A61F7' }}>FOR HR</h2>
            <p>Automate your HR workflow so you <br /> can focus on keeping your team <br /> happy and healthy.</p>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', rowGap: '10px' }}>
            <img style={{ width: '200px' }} src={img19} alt="" />
            <h2 style={{ color: '#0A61F7' }}>FOR EMPLOYEES</h2>
            <p>Give your people easy access to the <br /> right information so everyone stays <br /> in sync.</p>
          </div>
        </div>
      </div>

      <div className='main4'>
        <div className='m4'>
          <div style={{ display: 'flex', flexDirection: 'column', rowGap: '20px', marginTop: '30px' }}>
            <p>SWINGVY IS PSG APPROVED</p>
            <h1>Get up to 80% funding when <br /> you choose Swingvy</h1>
            <p>Swingvy is an IMDA approved digital solution <br /> provider. Speak to the team today for a quote and <br /> learn how you can get Swingvy with 80% of the <br /> cost covered.</p>
            <button style={{ backgroundColor: 'white', padding: '12px 10px', width: '130px', border: 'none', borderRadius: '10px' }}>Learn More</button>
          </div>
          <div>
            <img className='img20' src={img20} alt="" />
          </div>
        </div>
      </div>

      <div className='main5'>
        <p style={{ color: '#657085' }}>Meet our Customers</p>
        <h1 style={{ marginBottom: "20px" }}>Supporting 9,000 growing companies to <br /> manage their HR.</h1>
        <img src={img21} alt="" />
      </div>

      <hr />

      <div className='main6'>
        <div className='m61'>
          <p style={{ color: 'our mission' }}>Our mission</p>
          <h1>We help SMEs to create <br /> empowering workplaces <br /> for their teams.</h1>
          <div className='m6'>
            <div>
              <p>9,000 small businesses <br /> and counting.</p>
              <p>94% of customers are <br /> likely to recommend <br /> Swingvy.</p>
            </div>
            <div>
              <p>200k employees are <br /> actively using Swingvy.</p>
              <p>90% of customers told <br /> us switching to Swingvy <br /> is easy.</p>
            </div>
          </div>
        </div>
        <img src={img22} alt="" />
      </div>

      <hr />

      <div className='main7'>
        <p style={{ color: '#657085' }}>Our Investors</p>
        <img className='img23' src={img23} alt="" />
      </div>

      <hr />

      <div className='main8'>
        <div className="m8">
          <div style={{ display: 'flex', flexDirection: 'column', rowGap: '20px' }}>
            <p>People matter, not paper</p>
            <h1>Simplify HR management <br /> and payroll with Swingvy.</h1>
            <p>Request a demo of the Swingvy platform and:</p>
            <p>∙ Learn how you can get 80% funding with the PSG Grant</p>
            <p>∙ Get free access to try the Swingvy platform for yourself</p>
            <p>∙ Get access to Swingvy's mobile HR app</p>
            <h3>“Swingvy HR platform took care of the tedious HR <br /> tasks and gave us the freedom to focus on other <br /> parts of our business.</h3>
            <p>CK Changr, Founder & CEO</p>
            <p>Oxwhite</p>
            <img style={{ width: '500px' }} src={img24} alt="" />
          </div>
          <div className='m81'>
            <h3>Help us get to know you better</h3>
            <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
              <input type="text" placeholder='Full Name' />
              <input type="text" placeholder='Work email' />
            </div>
            <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
              <input type="text" placeholder='Phone number' />
              <input type="text" placeholder='Company' />
            </div>
            <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
              <input type="text" placeholder='Company Size' />
              <input type="text" placeholder='Full Name' />
            </div>
            <button style={{ backgroundColor: '#0A61F7', color: 'white', padding: '12px 10px', width: '160px', border: 'none', borderRadius: '10px' }}>Request Demo</button>
          </div>
        </div>
      </div>

      <div className='main9'>
        <div className="m9">
          <div style={{display:'flex', flexDirection:'column', rowGap:'20px'}}>
            <img style={{width:'200px'}} src={img1} alt="" />
            <h3 style={{ color: '#0A61F7' }}>People Operations Platform</h3>
            <h3>The people platform for payroll, <br /> benefits, claims and much more.</h3>
            <img src={img25} alt="" />
          </div>
          <div style={{display:'flex', justifyContent: 'space-between' , width:'60%'}}>
            <div style={{display:'flex', flexDirection:'column', rowGap:'20px'}}>
              <h3 style={{ color: '#657085' }}>Products</h3>
              <div style={{display:'flex', alignItems:'center',gap:'10px'}}><img src={img9} alt="" /><p>HR Hub</p></div>
              <div style={{display:'flex', alignItems:'center',gap:'10px'}}><img src={img10} alt="" /><p>Leave</p></div>
              <div style={{display:'flex', alignItems:'center',gap:'10px'}}><img src={img11} alt="" /><p>Time</p></div>
              <div style={{display:'flex', alignItems:'center',gap:'10px'}}><img src={img12} alt="" /><p>Claims</p></div>
              <div style={{display:'flex', alignItems:'center',gap:'10px'}}><img src={img13} alt="" /><p>Payroll</p></div>
              <div style={{display:'flex', alignItems:'center',gap:'10px'}}><img src={img14} alt="" /><p>Benefits</p></div>
              <div style={{display:'flex', alignItems:'center',gap:'10px'}}><img src={img15} alt="" /><p>Mobile</p></div>
            </div>
            <div style={{display:'flex', flexDirection:'column', rowGap:'20px'}}>
              <h3 style={{ color: '#657085' }}>Resources</h3>
              <p>Library</p>
              <p>Blog</p>
              <p>Help Center</p>
              <p>Pricing</p>
            </div>
            <div style={{display:'flex', flexDirection:'column', rowGap:'20px'}}>
              <h3 style={{ color: '#657085' }}>Сompany</h3>
              <p>About Us</p>
              <p>Customers</p>
              <p>Contact Us</p>
              <p>Press</p>
              <p>Careers</p>
              <p>Partners</p>
            </div>
            <div style={{display:'flex', flexDirection:'column', rowGap:'20px'}}>
              <h3 style={{ color: '#657085' }}>legal</h3>
              <p>Terms of Service</p>
              <p>Privacy Policy</p>
              <p>Security</p>
            </div>
          </div>
        </div>
        <hr style={{margin:'50px 120px'}}/>
        <div className='m91'>
          <div style={{display:'flex', flexDirection:'column', rowGap:'20px'}}>
            <div style={{display:'flex',alignItems:'center',gap:'10px'}}>
              <img src={img26} alt="" />
              <h3 style={{color:'#657085'}}>COUNTRY</h3>
            </div>
            <select>
              <option>Tajikistan</option>
              <option>Tajikistan</option>
              <option>Tajikistan</option>
              <option>Tajikistan</option>
            </select>
          </div>
          <div style={{display:'flex', flexDirection:'column', rowGap:'20px'}}>
            <h3 style={{color:'#657085'}}>CONTACT US</h3>
            <p>Contact Sales</p>
            <p>support@swingvy.com</p>
            <p>partnership@swingvy.com</p>
          </div>
          <div style={{display:'flex', flexDirection:'column', rowGap:'20px'}}>
            <h3 style={{color:'#657085'}}>Swingvy © 2020</h3>
            <img src={img27} alt="" />
          </div>
        </div>
      </div>
    </>
  )
}
