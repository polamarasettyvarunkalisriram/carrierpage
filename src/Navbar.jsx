import React, {  useState } from 'react'
import './Navbas.css'
import Popup from 'reactjs-popup';
import { Link } from 'react-router-dom';
const Navbar = () => {
   const [isadmin,setisadmin]=useState({
          username:'',
          password:''
        })
  const handel = (e, close) => {
    e.preventDefault();

    fetch('http://localhost:5000/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(isadmin)
    })
      .then(res => res.json())
      .then(result => {
        console.log(result);

        if (result.success) {
          alert("Login Success");
           localStorage.setItem("isAdmin", "true");
          close(); // close popup
        } else {
          alert("Invalid credentials");
        }
      })
      .catch(err => console.log(err));
  }
    return (
       
        <nav className="row align-items-center p-3 mx-0  sticky-top nav-bg">
            <div className="col-3 fw-bold text-white">
                Carrier Page
            </div>
            <div className="col-6">
                <ul className="d-flex justify-content-center list-unstyled mb-0 text-white fw-bold">
                    <li className="mx-3">
                        <Link to="/" className="text-white text-decoration-none">Home</Link>
                    </li>

                    <li className="mx-3">
                        <Link to="/jobs" className="text-white text-decoration-none">Jobs</Link>
                    </li>

                    <li className="mx-3">
                        <Link to="/companies" className="text-white text-decoration-none">Companies</Link>
                    </li>
                    <li className="mx-3">About</li>
                    <li className="mx-3">Contact</li>
                </ul>
            </div>

          <div className="col-3 text-end">

  <Popup
    trigger={<button className="login-btn">Login</button>}
    modal
    nested
  >
    {(close) => (
      <div className="popup-box">

        <h2 className='text-white'>Login</h2>

        <input className='mb-2' type="text" placeholder="Username" onChange={(e)=>setisadmin({...isadmin,username:e.target.value})} />
        <input type="password" placeholder="Password" onChange={(e)=>setisadmin({...isadmin,password:e.target.value})}/>

        <div className='mt-2 pe-3'>
            <button
            className="btn btn-danger ms-2 fw-bold "
            onClick={close}
          >
            Close
          </button>
          <button className="text-white ms-2 fw-bold wow-btn" onClick={(e)=>handel(e,close)}>Submit</button>

          
        </div>

      </div>
    )}
  </Popup>

</div>

        </nav>
    )
}

export default Navbar
