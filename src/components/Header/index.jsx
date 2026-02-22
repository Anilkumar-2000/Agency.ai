import React from 'react';
import assets from '../../assets/assets';
import Navbar from '../Navbar';
import { company_logos } from '../../assets/assets';
import './index.css';
import { motion } from 'framer-motion';

const Header = () => {
  return (
    <motion.div
      initial={{ opacity: 1, y: -200 }}
      transition={{ duration: 1.5 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="header-main-container"
    >
      <div id="home" className="header-parent-container">
        <div className="trusted-people-container">
          <img src={assets.group_profile} />
          <span>Trusted by 10k+ people</span>
        </div>

        <div className="header-heading-and-description">
          <h1>
            Turning imagination into <span>digital</span> impact.
          </h1>
          <p>
            Creating meaningful connections and turning big ideas into interactive digital
            experiences.
          </p>
          <img className="hero-img" src={assets.hero_img} />
        </div>

        <div className="partner-companies-container">
          <div className="partner-companies-sub-container"></div>
          <p>Trusted by Leading Companies</p>
          <div className="company-logo-container">
            {company_logos.map((companyLogo, index) => (
              <img key={index} src={companyLogo} cl />
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Header;

// import React from 'react';
// import assets, { company_logos } from '../../assets/assets';
// import Navbar from '../Navbar';
// import { motion } from 'framer-motion';
// import './index.css';

// /* =======================
//    VARIANTS (Industry-grade)
// ======================= */

// const pageContainer = {
//   hidden: {},
//   show: {
//     transition: {
//       staggerChildren: 0.18,
//       delayChildren: 0.4,
//     },
//   },
// };

// const fadeUp = {
//   hidden: {
//     opacity: 0,
//     y: 28,
//   },
//   show: {
//     opacity: 1,
//     y: 0,
//     transition: {
//       duration: 0.6,
//       ease: 'easeOut',
//     },
//   },
// };

// const heroImage = {
//   hidden: {
//     opacity: 0,
//     scale: 0.96,
//   },
//   show: {
//     opacity: 1,
//     scale: 1,
//     transition: {
//       duration: 0.8,
//       ease: 'easeOut',
//     },
//   },
// };

// const logoContainer = {
//   hidden: {},
//   show: {
//     transition: {
//       staggerChildren: 0.1,
//     },
//   },
// };

// const logoItem = {
//   hidden: {
//     opacity: 0,
//     y: 16,
//   },
//   show: {
//     opacity: 1,
//     y: 0,
//     transition: {
//       duration: 0.4,
//       ease: 'easeOut',
//     },
//   },
// };

// /* =======================
//    COMPONENT
// ======================= */

// const Header = () => {
//   return (
//     <>
//       <Navbar />

//       <motion.section
//         id="home"
//         className="header-main-container"
//         variants={pageContainer}
//         initial="hidden"
//         animate="show"
//       >
//         {/* Trusted Badge */}
//         <motion.div className="trusted-people-container" variants={fadeUp}>
//           <img src={assets.group_profile} alt="Trusted users" />
//           <span>Trusted by 10k+ people</span>
//         </motion.div>

//         {/* Heading & Description */}
//         <div className="header-heading-and-description">
//           <motion.h1 variants={fadeUp}>
//             Turning imagination into <span>digital</span> impact.
//           </motion.h1>

//           <motion.p variants={fadeUp}>
//             Creating meaningful connections and turning big ideas into interactive digital
//             experiences.
//           </motion.p>

//           <motion.img src={assets.hero_img} className="hero-img" variants={heroImage} alt="Hero" />
//         </div>

//         {/* Company Logos */}
//         <motion.div className="partner-companies-container" variants={fadeUp}>
//           <p>Trusted by Leading Companies</p>

//           <motion.div className="company-logo-container" variants={logoContainer}>
//             {company_logos.map((logo, index) => (
//               <motion.img key={index} src={logo} alt="Company logo" variants={logoItem} />
//             ))}
//           </motion.div>
//         </motion.div>
//       </motion.section>
//     </>
//   );
// };

// export default Header;
