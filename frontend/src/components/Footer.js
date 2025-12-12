import React from 'react';
import { Link } from 'react-router-dom';


const Footer = () => {
  return (
    <footer 
      className="bg-light text-dark py-4 mt-5" 
      style={{ fontFamily: "'Poppins', sans-serif", width: "100%" }}
    >
      {/* <div className="container text-center">
        <h5 className="fw-bold mb-3">CollabSphere – Real-Time Collaboration Tool</h5>
        <p className="mb-2">
          Work smarter, together. Share ideas, collaborate on documents, and stay connected in real time.
        </p> */}




        {/* <div className="container text-center">
  <h5 
    className="fw-bold mb-3" 
    style={{ fontFamily: "'Poppins', sans-serif", color: "#000000" }}
  >
    CollabSphere – Real-Time Collaboration Tool
  </h5> */}


  

  <div className="container text-center">
  {/* Heading with Montserrat */}
  <h5 
    className="fw-bold mb-3" 
    style={{ fontFamily: "'Montserrat', sans-serif", color: "#1E3A8A" }}
  >
    CollabSphere – Real-Time Collaboration Tool
  </h5>

  <p 
    className="mb-2" 
    style={{ fontFamily: "'Montserrat', sans-serif", color: "#000000" }}
  >
    Work smarter, together. Share ideas, collaborate on documents, and stay connected in real time.
  </p>



                    

        {/* Quick Links */}
        {/* <div className="mb-3">
          <Link to="/about" className="text-dark me-3 text-decoration-none">About</Link>
          <Link to="/features" className="text-dark me-3 text-decoration-none">Features</Link>
          <Link to="/contact" className="text-dark text-decoration-none">Contact</Link>
        </div> */}

        

        <small className="text-muted">
          © {new Date().getFullYear()} CollabSphere. All rights reserved.
        </small>
      </div>
    </footer>
  );
};

export default Footer;
