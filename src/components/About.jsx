import React from 'react';
import './Home.css';

function About() {
  return (
    <div className="page-container">
      <h1 className="page-title">About Us</h1>
      <div className="content-block">
        <p>This is a sample React application demonstrating routing and API integration. It uses React Router for navigation and the Fetch API to retrieve data from a placeholder service.</p>
      </div>
    </div>
  );
}

export default About;