import React from 'react';
import img2 from '../images/hotel.png';
import img1 from '../images/img2.png';
import Ankush from '../images/Ankush.png';

const Projects = () => {
  return (
    
    <div style={{marginTop:"95px"}}>
      <h1 style={{textAlign:"center", marginBottom:"20px"}}>PROJECTS</h1>
      <div className="container">
        <div className="row">
        <div className="col-lg-6">
                <img src={img1} alt="" style={{height:"320px", width:"100%"}}  />
            </div>

                <div className="col-lg-6" style={{backgroundColor:"whitesmoke"}}>
                    <h3 style={{backgroundColor:"#212529", color:"white",fontWeight:"bold",textAlign:"center"}}>Project details</h3>
                    <h6>Intern, Mern Stack</h6>
                        Solitare Infosys Private Limited May 2022 - July 2022
                      <ul style={{margin:"0px"}}>
                        <li>developed user intefaces with HTML5, CSS and modern Javascript frameworks which improves user
                        satisfaction</li><br />
                        <li>developed object-oriented code in Node Js</li><br />
                        <li>Learned multiple design patterns and their imact on application</li><br />
                        <li>designed and developed web application using Javascript and BootStrap framework to increase target
                        audience engagement
                        </li>
                    </ul>

                </div>
           
        </div>
<br /><br />
         <div className="row">
            <div className="col-lg-6">
                <img src={img2} alt="" style={{height:"320px", width:"100%"}}  />
            </div>
            <div className="col-lg-6" style={{backgroundColor:"whitesmoke"}}>
                    <h3 style={{backgroundColor:"#212529",color:"white",fontWeight:"bold",textAlign:"center"}}>Project details</h3>
                    <h6>Hotel Management</h6>
                      <ul style={{margin:"0px"}}>
                        <li>developed user intefaces with HTML5, CSS and modern Javascript frameworks which improves user
                        satisfaction</li><br />
                        <li>developed object-oriented code in Node Js</li><br />
                        <li>Learned multiple design patterns and their imact on application</li><br />
                        <li>designed and developed web application using Javascript and BootStrap framework to increase target
                        audience engagement
                        </li>
                    </ul>

                </div>
        </div>
<br /><br />
         <div className="row">
         <div className="col-lg-6">
            <div className="image">
            <img src={Ankush} alt="" style={{height:"320px", width:"100%"}} />
            </div>
            </div>
         <div className="col-lg-6" style={{backgroundColor:"whitesmoke"}}>
                    <h3 style={{backgroundColor:"#212529",color:"white",fontWeight:"bold",textAlign:"center"}}>Project details</h3>
                    <h6>E-Commerce Website, React JS</h6>
                        Summer Traning 3rd year 
                      <ul style={{margin:"0px"}}>
                        <li>developed user intefaces with HTML5, CSS and modern Javascript frameworks which improves user
                        satisfaction</li><br />
                        <li>developed object-oriented code in Node Js</li><br />
                        <li>Learned multiple design patterns and their imact on application</li><br />
                        <li>designed and developed web application using Javascript and BootStrap framework to increase target
                        audience engagement
                        </li>
                    </ul>

                </div>


         
        </div>       
    </div>
    <br />
    </div>
    
  )
}

export default Projects
