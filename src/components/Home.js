import React from 'react'
import img1 from '../images/img1.png';
import {Link} from 'react-router-dom';


const Home = () => {
  return (
     <div className='container' style={{marginTop:"86px"}}>
      <div className="row" style={{backgroundColor:"whitesmoke"}}>
        <div className='col-lg-6'>
           <div style={{display:"block", margin:"auto", width:"375px"}}>
           <h1 style={{paddingTop:"3px"}}>Hii,</h1>
            <h1>Am,ANKUSH SINGH</h1>
        <p style={{wordBreak:"break-all"}}>Self-independent, reliable and firendly individual who works hard
                to achieve her goals. Adaptable quickly and oragnized well, interested in learning the latest web and software 
                technologies quickly. Able to work in teams as well as individually . My future goal is to 
                become a senior full-stack developer.</p>
        <Link to="/Contact"><button className="btn btn-outline-dark">Contact Me</button></Link>
           </div>
        </div>

        <div className='col-lg-6'>
          <img src={img1} alt='' style={{width:"24vw",height:"24vw",borderRadius:"100%",marginTop:"15px",marginLeft:"20px"}}/>
          
        </div>
     </div>
     </div>
  )
}

export default Home;
