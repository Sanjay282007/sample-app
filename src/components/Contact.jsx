import React from 'react';
import './Home.css';


function Contact() {
  return (
    <div className="page-container">
      <h1 className="page-title">Contact Us</h1>
      <div className="content-block">
        <p>Feel free to reach out to us at:</p>
        <ul className="info-list">
          <li><strong>Email:</strong> contact@example.com</li>
          <li><strong>Location:</strong> 123 example Street, JS City</li>
        </ul>
      </div>
    </div>
  );
}

export default Contact;