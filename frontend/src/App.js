import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './components/Login';
import Register from './components/Register';
import Dashboard from './components/Dashboard';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import DocumentForm from './components/DocumentForm';
import DocumentDetails from './components/DocumentDetails';
import Profile from './components/Profile';
import LandingPage from './components/LandingPage';


function App() {
    return (
        <Router>
            <Navbar />
            <Routes>
                <Route path="/" element={<LandingPage/>} />
                <Route path="/login" element={<Login/>} />
                <Route path="/register" element={<Register/>} />
                <Route path="/dashboard" element={<Dashboard/>} />
                <Route path="/document/:id" element={<DocumentDetails/>} />
                <Route path="/document/new" element={<DocumentForm />} />

                <Route path="/profile" element={<Profile />} />
            </Routes>
            <Footer/>
           
        </Router>
    );
}

export default App;
