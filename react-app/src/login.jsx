import { useState } from "react";
import { Link } from "react-router-dom";

function Login() {
   const [pwd1,setPwd1] = useState("");
   const [pwd2,setPwd2] = useState("");

   const[same,setSame] = useState(true);

 function handlepwd1(event) {
    setPwd1(event.target.value)
    
 }

 function handlepwd2(event) {
    setPwd2(event.target.value)
    if(pwd1 == event.target.value){
        setSame(true);
    }
    else{
        setSame(false)
    }
 }

 return(
    <>
        {/* NavBar section */}

       <nav className="Nav">
                <h1 className="brand">Dharshu's Restaurant</h1>     
                <div className="navigation">
                    <Link to={"/"}><p>Home</p></Link>
                    <Link to={"/menus"}><p>Menus</p></Link>
                    <Link to={"/login"} ><p>Login</p></Link>
                </div>
            </nav>
        

        <form id="logins" className="my-5" style={{width: "50%", margin: "auto"}}>
            <div className="mb-3">
                <label  className="form-label">Email address</label>
                <input type="email" className="form-control" />
            </div>
            <div className="mb-3">
                <label  className="form-label">Password</label>
                <input type="password" className="form-control" value={pwd1} onChange={handlepwd1} />
            </div>
            <div className="mb-3">
                <label  className="form-label">Password</label>
                <input type="password"  className="form-control" value={pwd2} onChange={handlepwd2} />
            </div>
            <div className="mb-3 form-check">
                <input type="checkbox" className="form-check-input" />
                <label className="form-check-label" >Accept</label>
            </div>
            {!same && <p className="text-danger">match is not found </p>}.
            <button type="submit" className="btn btn-primary">Create Accuount</button>
        </form>


        {/* Footer section */}
        <footer className="footer">
          <div className="footer-content">
            <div className="footer-section">
              <h3>Contact Us</h3>
              <p>Phone: +91-123-456-7890</p>
              <p>Email: info@dharshusrestaurant.com</p>
              <p>Address: 123 Culinary Lane, Mumbai, India</p>
            </div>
            <div className="footer-section">
              <h3>Follow Us</h3>
              <p><a href="https://facebook.com/dharshusrestaurant">Facebook</a></p>
              <p><a href="https://instagram.com/dharshusrestaurant">Instagram</a></p>
              <p><a href="https://twitter.com/dharshusrestaurant">Twitter</a></p>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2025 Dharshu's Restaurant. All rights reserved.</p>
          </div>
        </footer>   
    </>
 )
    
}
export default Login;