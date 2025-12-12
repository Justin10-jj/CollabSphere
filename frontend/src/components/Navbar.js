import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Navbar = () => {
    const navigate = useNavigate();
    const userString = localStorage.getItem('user');
    const user = userString?JSON.parse(userString):null;
    console.log(user)

    const handleLogout = () => {
        // Remove user data from local storage
        localStorage.removeItem('user');
        // Redirect to landing page
        navigate('/');
    };

    return (
        <nav className="navbar navbar-expand-lg navbar-light bg-light">
            <div className="container-fluid">
                {/* <Link className="navbar-brand" to="/dashboard">CollabSphere</Link> */}
                <Link 
  className="navbar-brand" 
  to="/dashboard" 
  style={{ 
    color: 'green', 
    fontFamily: 'Verity, sans-serif', 
    fontSize: '2rem',   // adjust size as needed
    fontWeight: 'bold'
  }}
>
  CollabSphere
</Link>


                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div className="collapse navbar-collapse" id="navbarNav">
                    <ul className="navbar-nav me-auto">
                        <li className="nav-item">
                            {/* <Link className="nav-link" to="/dashboard">Dashboard</Link> */}

                            <Link 
  className="nav-link" 
  to="/dashboard" 
  style={{ 
    marginLeft: '15px',   // adds space
    fontSize: '1.2rem',   // slightly bigger than default
    fontWeight: '500'     // medium weight for balance
  }}
>
  Dashboard
</Link>

                        </li>
                    </ul>
                    {user ? (
                        // <ul className="navbar-nav">
                        //     <li className="nav-item">
                        //         <button className="btn btn-link nav-link" onClick={handleLogout}>{user.username}  Logout</button>
                        //     </li>
                        // </ul>


                        // <ul className="navbar-nav">
                        //     <li className="nav-item d-flex align-items-center">
                                
                        //         <span className="nav-link">{user.username}</span>

                                

                        
                        //     <button className="btn btn-link nav-link" onClick={handleLogout}>Logout</button>
                        //     </li>
                        // </ul>

                        <ul className="navbar-nav">
  <li className="nav-item d-flex align-items-center">
    
    {user.profilePhoto && (
  <Link to="/profile">
    <img
      src={user.profilePhoto}
      alt="Profile"
      style={{
        width: '80px',   // increased size
        height: '80px',  // increased size
        borderRadius: '50%',
        marginRight: '10px',
        objectFit: 'cover',
        cursor: 'pointer'
      }}
    />
  </Link>
)}

    
    {/* Username */}
    <span className="nav-link">{user.username}</span>

    {/* Logout button */}
    <button className="btn btn-link nav-link" onClick={handleLogout}>Logout</button>
  </li>
</ul>



                    ) : (
                        <ul className="navbar-nav">
                            <li className="nav-item">
                                <Link className="nav-link" to="/login">Login</Link>
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link" to="/register">Register</Link>
                            </li>
                        </ul>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
