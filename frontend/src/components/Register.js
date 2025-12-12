import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './Register.css';

const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [profilePhoto, setProfilePhoto] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      // ✅ Validate file type and size
      const validTypes = ['image/jpeg', 'image/png', 'image/jpg'];
      if (!validTypes.includes(file.type)) {
        setError('Only JPG or PNG images are allowed.');
        return;
      }
      if (file.size > 2 * 1024 * 1024) { // 2MB limit
        setError('File size must be less than 2MB.');
        return;
      }

      const reader = new FileReader();
      reader.onloadend = () => setProfilePhoto(reader.result); // base64 string
      reader.readAsDataURL(file);
    }
  };

  const validateForm = () => {
    if (!name || name.length < 3) {
      setError('Username must be at least 3 characters long.');
      return false;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError('Please enter a valid email address.');
      return false;
    }
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

  if (!passwordRegex.test(password)) {
    setError(
      'Password must be at least 8 characters long and include uppercase, lowercase, number, and special character.'
    );
    return false;
  }
    return true;
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setError('');

    if (!validateForm()) return; // ✅ stop if validation fails

    try {
      const { data } = await axios.post('http://localhost:5000/api/auth/register', {
        name,
        email,
        password,
        profilePhoto
      });

      localStorage.setItem('token', data.token);
      navigate('/login');
    } catch (error) {
      if (error.response?.data?.message) {
        setError(error.response.data.message);
      } else {
        setError('An unexpected error occurred. Please try again later.');
      }
    }
  };

  return (
    <div className="register-container">
      <h2>Register</h2>
      <form onSubmit={handleRegister}>
        <div className="mb-3">
          <label htmlFor="name" className="form-label">Username</label>
          <input
            type="text"
            className="form-control"
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>
        <div className="mb-3">
          <label htmlFor="email" className="form-label">Email address</label>
          <input
            type="email"
            className="form-control"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div className="mb-3">
          <label htmlFor="password" className="form-label">Password</label>
          <input
            type="password"
            className="form-control"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        <div className="mb-3">
          <label htmlFor="profilePhoto" className="form-label">Profile Photo</label>
          <input
            type="file"
            className="form-control"
            id="profilePhoto"
            onChange={handleFileChange}
          />
        </div>
        <button type="submit" className="btn btn-primary">Register</button>
      </form>
      {error && <p className="text-danger mt-3">{error}</p>}
      <p>Already have an account? <a href="/">Login</a></p>
    </div>
  );
};

export default Register;
