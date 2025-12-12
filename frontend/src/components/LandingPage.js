import React from 'react';
import { Link } from 'react-router-dom';


const LandingPage = () => {
    return (
        <div className="container text-center mt-5">
            {/* <div className="jumbotron bg-light p-5">
                <h1 className="display-4">Welcome to CollabTool</h1> */}
                 <div className="bg-gradient bg-light shadow-lg rounded-4 p-5 text-center">
                    <h1 className="display-3 fw-bold text-primary mb-4">
                    Welcome to <span className="text-success">CollabSphere</span>
                    </h1>

                <p className="lead">
                    CollabTool is your go-to platform for seamless real-time collaboration. 
                    Work together on documents, share ideas, and communicate effortlessly with your team.
                </p>
                <hr className="my-4" />
                <p>
                    Whether you're working on a team project or just need to organize your thoughts, 
                    CollabTool offers all the features you need to stay productive.
                </p>
                <div className="mt-4">
                    <Link to="/register" className="btn btn-primary btn-lg me-3">Register</Link>
                    {/* <Link to="/login" className="btn btn-secondary btn-lg">Login</Link> */}
                    <Link to="/login" className="btn btn-success btn-lg">Login</Link>

                </div>
            </div>
        </div>
    );
};






export default LandingPage;
