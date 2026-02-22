import React, { useState } from 'react';
import assets from '../../assets/assets';
import { motion } from 'framer-motion';
import { useForm } from '@formspree/react';
import { TiTick } from 'react-icons/ti';

import './index.css';

const Contact = () => {
  const [state, handleSubmit] = useForm('maqdpazn');

  if (state.succeeded) {
    return (
      <motion.div
        initial={{ y: -200, opacity: 0 }}
        transition={{ duration: 1.5 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        className="contact-responce-container"
      >
        <div>
          <TiTick className="tick-sign" />
        </div>
        <h3>Email Sent Successfully</h3>
        <p>Thanks for contacting us. We’ll respond within 24 hours.</p>
      </motion.div>
    );
  }

  return (
    <div id="contact" className="contact-main-container">
      <motion.div
        initial={{ x: -200, opacity: 0 }}
        transition={{ duration: 1.5 }}
        whileInView={{ x: 0, opacity: 1 }}
        viewport={{ once: true }}
        className="contact-parent-container"
      >
        <div className="contact-text-details-container">
          <h2>Reach out to us</h2>
          <p>Ready to grow your brand? Let’s connect and build something exceptional together.</p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="form-container"
          action="https://formspree.io/f/maqdpazn"
          method="POST"
        >
          <div className="name-email-input-container">
            <div className="input-container">
              Your Name
              <div>
                <img src={assets.person_icon} />
                <input
                  type="text"
                  name="name"
                  className="input-element"
                  placeholder="Enter your Name"
                  required
                />
              </div>
            </div>
            <div className="input-container">
              Email Id
              <div>
                <img src={assets.email_icon} />
                <input
                  type="email"
                  name="email"
                  className="input-element"
                  placeholder="Enter your email-id"
                  required
                />
              </div>
            </div>
          </div>
          <div className="message-container">
            Message
            <textarea
              className="text-area-element"
              name="message"
              placeholder="Enter your message"
              required
            ></textarea>
          </div>
          <button className="submit-btn" type="submit">
            Submit <img src={assets.arrow_icon} />{' '}
          </button>
        </form>
      </motion.div>
    </div>
  );
};

export default Contact;
