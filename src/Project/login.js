// src/App.js
import React, { useState } from 'react';
import './App.css'; // Import the CSS file

const App = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    // Handle login logic
    console.log('Logging in with:', { email, password });
  };

  return (
    <div className="login-container">
      <div className="login-form">
        <h1 className="text-center">Login</h1>
        <form onSubmit={(e) => e.preventDefault()}>
          <input
            type="email"
            placeholder="Email"
            className="form-control"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            type="password"
            placeholder="Password"
            className="form-control"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <a href="#" className="forgot-password">Forgot Password?</a>
          <button type="button" className="btn btn-primary" onClick={handleLogin}>
            Login
          </button>
          <p className="text-center">
            Don't have an account?{' '}
            <a href="#" className="signup-link">Signup</a>
          </p>
          <div className="divider">
            <hr />
            <span>Or</span>
            <hr />
          </div>
          <button type="button" className="btn btn-facebook">Login with Facebook</button>
          <button type="button" className="btn btn-google">Login with Google</button>
        </form>
      </div>
    </div>
  );
};

export default App;
