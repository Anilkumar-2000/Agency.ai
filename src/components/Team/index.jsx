import React from 'react';
import './index.css';

import { teamData } from '../../assets/assets';
import { motion } from 'framer-motion';

const Team = () => {
  return (
    <div className="team-main-container">
      <motion.div
        initial={{ x: 200, opacity: 0 }}
        transition={{ duration: 1.5 }}
        whileInView={{ x: 0, opacity: 1 }}
        viewport={{ once: true }}
        className="team-parent-container"
      >
        <div className="team-text-container">
          <h2>Meet the team</h2>
          <p>A passionate team of digital experts dedicated to your brand’s success.</p>
        </div>

        <div className="team-members-container">
          {teamData.map((member, index) => (
            <div key={index} className="team-member-card">
              <img src={member.image} className="team-member-image" />
              <div className="team-member-text-details">
                <span className="team-member-name">{member.name}</span>
                <span className="team-member-title">{member.title}</span>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default Team;
