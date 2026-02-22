import React from 'react';
import './index.css';
import assets from '../../assets/assets';

import { motion } from 'framer-motion';

const LatestWork = () => {
  return (
    <div id="latest-work" className="latest-work-main-container">
      <motion.div
        initial={{ x: -200, opacity: 0 }}
        transition={{ duration: 1.5 }}
        whileInView={{ x: 0, opacity: 1 }}
        viewport={{ once: true }}
        className="latest-work-parent-container"
      >
        <div className="latest-work-text-details">
          <h2>Our latest work</h2>
          <p>
            Browse our portfolio of innovative digital projects that showcase creativity,
            performance, and results.
          </p>
        </div>
        <div className="latest-works-wraper-container">
          <div className="latest-work-container">
            <img src={assets.work_mobile_app} className="latest-work-image" />
            <div>
              <p className="latest-work-title">Mobile app marketing</p>
              <p className="latest-work-description">
                We turn bold ideas into powerful digital solutions that connect...
              </p>
            </div>
          </div>
          <div className="latest-work-container">
            <img src={assets.work_dashboard_management} className="latest-work-image" />
            <div>
              <p className="latest-work-title">Dashboard management</p>
              <p className="latest-work-description">
                We turn bold ideas into powerful digital solutions that connect...
              </p>
            </div>
          </div>
          <div className="latest-work-container">
            <img src={assets.work_fitness_app} className="latest-work-image" />
            <div>
              <p className="latest-work-title">Fitness app promotion</p>
              <p className="latest-work-description">
                We turn bold ideas into powerful digital solutions that connect...
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default LatestWork;
