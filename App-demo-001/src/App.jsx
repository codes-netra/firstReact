
import './App.css'

import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';

import React from 'react';
import Art from './Art';
import Headn from './Headn';
import Hello from './Hello';
import About from './About';
import LinkBox from './LinkBox';

function App() {
  return (
    <Router>
      {/* 4. Navigation Menu */}



      {/* Page Content Switching */}
      
      <Routes>
        {/*
        <Route path="/" element={<Headn />} />
        <Route path="/about" element={<About />} />
        <Route path="*" element={<h1>404 - Page Not Found</h1>} />
        */}
        
        <Route path="/" element={<LinkBox />} />

      </Routes>
    </Router>
  );
}

export default App;