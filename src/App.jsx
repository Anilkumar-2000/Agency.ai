import React from 'react';
import Navbar from './components/Navbar';
import Header from './components/Header';

import './App.css';
import Services from './components/Services';
import LatestWork from './components/LatestWork';
import Team from './components/Team';
import Contact from './components/Contact';
import Footer from './components/Footer';
const App = () => {
  return (
    <div className="app-container">
      <Navbar />
      <Header />
      <Services />
      <LatestWork />
      <Team />
      <Contact />
      <Footer />
    </div>
  );
};

export default App;
