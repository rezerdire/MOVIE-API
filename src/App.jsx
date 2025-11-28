import { useState } from 'react'

import './App.css'
import Navbar from './components/Navbar';
import Content from './components/Content';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';

function App() {

  return (
  <div className='min-h-screen text-white'>
    <Navbar />
    <main>
          <Content />
    </main>
      <Footer />
      <ScrollToTop />
  </div>
  );   
  
}

export default App
