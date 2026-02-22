import React from 'react';
import assets from '../../assets/assets';
import './index.css';
import { motion } from 'framer-motion';

const Services = () => {
  return (
    <div id="services" className="services-main-container">
      <motion.div
        initial={{ x: 200, opacity: 0 }}
        transition={{ duration: 1.5 }}
        whileInView={{ x: 0, opacity: 1 }}
        viewport={{ once: true }}
        className="services-parent-container"
      >
        <div className="services-text-container">
          <h2>How can we help?</h2>
          <p>
            From strategy to execution, we craft digital solutions that move your business forward.
          </p>
        </div>

        <div className="services-cards-container">
          <div className="card-container">
            <img src={assets.ads_icon} />
            <div className="card-text-details-container">
              <p className="card-title">Advertising</p>
              <p className="card-description">
                We turn bold ideas into powerful digital solutions that connect, engage...
              </p>
            </div>
          </div>
          <div className="card-container">
            <img src={assets.marketing_icon} />
            <div className="card-text-details-container">
              <p className="card-title">Content marketing</p>
              <p className="card-description">
                We turn bold ideas into powerful digital solutions that connect, engage and...
              </p>
            </div>
          </div>
          <div className="card-container">
            <img src={assets.content_icon} />
            <div className="card-text-details-container">
              <p className="card-title">Content writing</p>
              <p className="card-description">
                We turn bold ideas into powerful digital solutions that connect...
              </p>
            </div>
          </div>
          <div className="card-container">
            <img src={assets.social_icon} />
            <div className="card-text-details-container">
              <p className="card-title">Social media</p>
              <p className="card-description">
                We turn bold ideas into powerful digital solutions that connect, engage...
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Services;
