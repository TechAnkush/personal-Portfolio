import React from 'react';
import html from '../images/html.png';
import CSS from '../images/CSS.png';
import Javascript from '../images/Javascript.png';
import java from '../images/java.png';
import react from '../images/react.png';
import Node from '../images/Node.png';
import Express from '../images/expresslogo.png';
import Mongodb from '../images/MongoDB.png';


const Skill = () => {
  return (
    <div>
      <h1 style={{marginTop:"75px",textAlign:"center"}}>SKILLS</h1>

      <div className='container' style={{display:"flex", flexDirection:"column", gap:"5px", justifyContent:"space-evenly"}}>
              <div className="row">
                          <div className="col-lg-3" style={{marginBottom:"5px"}}>
                            <img src={html} alt="" style={{width:'230px',height:"230px",border:"2px solid black",justifyContent:""}}/>
                            </div>

                            <div className="col-lg-3" style={{marginBottom:"5px"}}>
                            <img src={CSS} alt="" style={{width:'230px',height:"230px",border:"2px solid black"}}/>
                          </div>

                          <div className="col-lg-3" style={{marginBottom:"5px"}}>
                            <img src={Javascript} alt="" style={{width:'230px',height:"230px",border:"2px solid black"}}/>
                          </div>

                          <div className="col-lg-3" style={{marginBottom:"5px"}}>
                            <img src={react} alt="" style={{width:'230px',height:"230px",border:"2px solid black"}}/>
                          </div>
              </div>
<br />
              <div className="row">
                          <div className="col-lg-3" style={{marginBottom:"5px"}}>
                            <img src={Node} alt="" style={{width:'230px',height:"230px",border:"2px solid black",justifyContent:""}}/>
                            </div>

                            <div className="col-lg-3" style={{marginBottom:"5px"}}>
                            <img src={Express} alt="" style={{width:'230px',height:"230px",border:"2px solid black",justifyContent:""}}/>
                            </div>

                            <div className="col-lg-3" style={{marginBottom:"5px"}}>
                            <img src={Mongodb} alt="" style={{width:'230px',height:"230px",border:"2px solid black",justifyContent:""}}/>
                            </div>

                            <div className="col-lg-3" style={{marginBottom:"5px"}}>
                            <img src={java} alt="" style={{width:'230px',height:"230px",border:"2px solid black"}}/>
                          </div>

              </div>
        </div>

    
    
    </div>
  )
}
export default Skill;
