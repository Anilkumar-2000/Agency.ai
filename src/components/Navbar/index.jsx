import React, { useState, useEffect } from 'react';
import './index.css';

import assets from '../../assets/assets';

const Nabvar = () => {
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  return (
    <nav className="navbar-container">
      <div className="navbar-parent-container">
        <img src={assets.logo} alt="" />
        <div className="nav-links-container-desktop">
          <a className="nav-link" href="#home" onClick={() => setShowMobileMenu(false)}>
            Home
          </a>
          <a className="nav-link" href="#services" onClick={() => setShowMobileMenu(false)}>
            Services
          </a>
          <a className="nav-link" href="#latest-work" onClick={() => setShowMobileMenu(false)}>
            Our work
          </a>
          <a className="nav-link" href="#contact" onClick={() => setShowMobileMenu(false)}>
            Contact us
          </a>
        </div>
        <img
          className="navbar-menu-icon"
          src={assets.menu_icon}
          alt=""
          onClick={() => setShowMobileMenu(true)}
        />
        <button className="connect-btn">
          <a className="nav-btn-link" href="#contact">
            connects
          </a>
          <img src={assets.arrow_icon} />
        </button>
      </div>
      <div className={`${showMobileMenu ? 'show-menu' : 'hide-menu'} nav-links-container-mobile`}>
        <div className="close-icon-container">
          <img
            className="close-icon"
            src={assets.close_icon}
            onClick={() => setShowMobileMenu(false)}
          />
        </div>
        <a className="nav-link" href="#home" onClick={() => setShowMobileMenu(false)}>
          Home
        </a>
        <a className="nav-link" href="#services" onClick={() => setShowMobileMenu(false)}>
          Services
        </a>
        <a className="nav-link" href="#latest-work" onClick={() => setShowMobileMenu(false)}>
          Our work
        </a>
        <a className="nav-link" href="#contact" onClick={() => setShowMobileMenu(false)}>
          Contact us
        </a>
      </div>
    </nav>
  );
};

export default Nabvar;

// import React, { useState } from 'react';
// import { motion, AnimatePresence } from 'framer-motion';
// import './index.css';
// import assets from '../../assets/assets';

// /* =======================
//    VARIANTS
// ======================= */

// const navbarContainer = {
//   hidden: { y: -44, opacity: 0 },
//   show: {
//     y: 0,
//     opacity: 1,
//     transition: {
//       duration: 0.9,
//       ease: 'easeOut',
//     },
//   },
// };

// const menuPanel = {
//   hidden: { x: '100%' },
//   show: {
//     x: 0,
//     transition: {
//       duration: 0.9,
//       ease: 'easeOut',
//     },
//   },
//   exit: {
//     x: '100%',
//     transition: {
//       duration: 0.9,
//       ease: 'easeIn',
//     },
//   },
// };

// const menuLinksContainer = {
//   hidden: {},
//   show: {
//     transition: {
//       staggerChildren: 0.12,
//       delayChildren: 0.2,
//     },
//   },
// };

// const menuLinkItem = {
//   hidden: { opacity: 0, y: 20 },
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

// const Navbar = () => {
//   const [showMobileMenu, setShowMobileMenu] = useState(false);

//   return (
//     <>
//       {/* Navbar */}
//       <motion.nav
//         className="navbar-container"
//         variants={navbarContainer}
//         initial="hidden"
//         animate="show"
//       >
//         <div className="navbar-parent-container">
//           <img src={assets.logo} alt="Logo" />

//           <img
//             className="navbar-menu-icon"
//             src={assets.menu_icon}
//             alt="Menu"
//             onClick={() => setShowMobileMenu(true)}
//           />
//         </div>
//       </motion.nav>

//       {/* Mobile Menu */}
//       <AnimatePresence>
//         {showMobileMenu && (
//           <motion.div
//             className="nav-links-container show-menu"
//             variants={menuPanel}
//             initial="hidden"
//             animate="show"
//             exit="exit"
//           >
//             <motion.div
//               className="close-icon-container"
//               initial={{ opacity: 0 }}
//               animate={{ opacity: 1 }}
//               transition={{ delay: 0.2 }}
//             >
//               <img
//                 className="close-icon"
//                 src={assets.close_icon}
//                 alt="Close"
//                 onClick={() => setShowMobileMenu(false)}
//               />
//             </motion.div>

//             <motion.div variants={menuLinksContainer} initial="hidden" animate="show">
//               {[
//                 { label: 'Home', link: '#home' },
//                 { label: 'Services', link: '#services' },
//                 { label: 'Our work', link: '#latest-work' },
//                 { label: 'Contact us', link: '#contact' },
//               ].map((item) => (
//                 <motion.a
//                   key={item.label}
//                   href={item.link}
//                   className="nav-link"
//                   variants={menuLinkItem}
//                   onClick={() => setShowMobileMenu(false)}
//                 >
//                   {item.label}
//                 </motion.a>
//               ))}
//             </motion.div>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </>
//   );
// };

// export default Navbar;
