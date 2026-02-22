import React from 'react';
import assets from '../../assets/assets';
import './index.css';

const Footer = () => {
  return (
    <div className="footer-main-container">
      <div className="footer-parent-container">
        <div className="logo-description-and-links-container">
          <div className="footer-logo-and-para">
            <img src={assets.logo} alt="" className="footer-logo" />
            <p>
              From strategy to execution, we craft digital solutions that move your business
              forward.
            </p>
          </div>
          <ul className="footer-links-container">
            <a className="footer-link" href="#home">
              Home
            </a>
            <a className="footer-link" href="#service">
              Services
            </a>
            <a className="footer-link" href="#latest-work">
              Our work
            </a>
            <a className="footer-link" href="#contact">
              Contact us
            </a>
          </ul>
        </div>
        <div className="subscribe-news-letter-and-input-container">
          <div className="footer-subscribe-and-input-container">
            <p>Subscribe to our newsletter</p>
            <p>The latest news, articles, and resources, sent to your inbox weekly.</p>
            <div className="footer-input-and-button">
              <input type="text" placeholder="Enter your email-id" />
              <button>Submit</button>
            </div>
          </div>
        </div>
      </div>
      <div className="footer-copy-right-container">
        <span>Copyright 2025 © agency.ai - All Right Reserved.</span>
        <div className="footer-icons-container">
          <img src={assets.facebook_icon} />
          <img src={assets.twitter_icon} />
          <img src={assets.instagram_icon} />
          <img src={assets.linkedin_icon} />
        </div>
      </div>
    </div>
  );
};

export default Footer;
