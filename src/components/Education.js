import React from 'react';
import img1 from '../images/ptu.png';
import img2 from '../images/logo37b.png';
import img3 from '../images/pseb_logo.png';
// import {Link} from 'react-router-dom';


const Portfolio = () => {
  return (
    <div style={{marginTop:"95px"}}>
      <h1 style={{textAlign:"center"}}>EDUCATION</h1>
      
    <div className="container-fluid flex row" style={{justifyContent:"space-evenly",marginTop:"20px"}}>
    <div className="card" style={{width: "18rem", marginBottom:"20px"}}>
            <img src={img1} className="card-img-top" alt="" style={{height:"14rem",width:"12rem",marginLeft:"30px",marginTop:"5px"}}/>
                  <div className="card-body">
                    <h5 className="card-title">Chandigarh Group of College Landran</h5>
                    <p className="card-text">Master of Computer Application</p>
                    <p className="card-text">Batch : 2023 - 2025</p>
                    <p className="card-text">CGPA : 8.75 </p>
                  </div>
          </div>


            <div className="card" style={{width: "18rem", marginBottom:"20px"}}>
            <img src={img1} className="card-img-top" alt="" style={{height:"14rem",width:"12rem",marginLeft:"30px",marginTop:"5px"}}/>
                  <div className="card-body">
                    <h5 className="card-title">Chandigarh Group of College Landran</h5>
                    <p className="card-text">Bachlor of Computer Application</p>
                    <p className="card-text">Batch : 2020 - 2023</p>
                    <p className="card-text">CGPA : 8.00 </p>
                  </div>
          </div>

          <div className="card" style={{width: "18rem", marginBottom:"20px"}}>
            <img src={img2} className="card-img-top" alt="" style={{height:"14rem", width:"12rem", marginTop:"6px", marginLeft:"30px"}} />
                  <div className="card-body">
                    <h5 className="card-title">GMSSS 37-B chd</h5>
                    <p className="card-text">year : 2019 - 2020</p>
                    <p className="card-text">percent : 54</p>
                    {/* <p className="card-text">Some quick example text to build on the card title and make up the bulk of the card's content.</p> */}
                    {/* <Link to="#" className="btn btn-primary">Go somewhere</Link> */}
                  </div>
          </div>

          <div className="card" style={{width: "18rem", marginBottom:"20px"}}>
            <img src={img3} className="card-img-top" alt="" />
                  <div className="card-body">
                    <h5 className="card-title">Vikram public High School Kharar Mohali</h5>
                    <p className="card-text">year : 2017 - 2018</p>
                    <p className="card-text">percent : 65</p>
                  </div>
          </div>
    </div>
    </div>
  )
}

export default Portfolio
