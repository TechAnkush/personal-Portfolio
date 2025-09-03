import React from 'react'

const Contact = () => {
  return (
  <div style={{marginTop:"70px"}}>
       <br />
        <h1 style={{textAlign:"center"}}>CONTACT US</h1>
        <h6 style={{textAlign:"center"}}>For more information</h6>
        <div className="container form-group">
        <form action="">
            <br />
            <input type="text" id="name" name="name" placeholder="Enter your name" class="form-control" onkeyup="check(name)" />
            <div id="print1"></div>
            <br />
            <input type="email" id="email" name="email" placeholder="Enter your email address" class="form-control" onkeyup="check(email)"/>
            <div id="print2"></div>
            <br />
            <input type="text" id="phone" name="phone" placeholder="Enter your phone number" class="form-control" onkeyup="check(phone)"/>
            <div id="print3"></div>
            <br />
            <textarea name="address" id="address" cols="30" rows="10" placeholder="Enter your current address" onkeyup="check(address)" class="form-control"></textarea>
            <div id="print4"></div>
            <br />
            <button id="submit" class="form-control btn btn-dark" >Submit</button>
            <br /><br />
        </form>
      </div>
   </div>
  )
}

export default Contact;
