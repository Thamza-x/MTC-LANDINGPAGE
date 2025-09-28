import React from 'react';
import Navigation from './components/Navigation';
import Header from './components/Header';
import About from './components/About';
import ImageSwiper from './components/ImageSwiper';
import Events from './components/Events';
import JoinUs from './components/JoinUs';
import FloatingShapes from './components/FloatingShapes';

function App() {
  return (
    <div className="min-h-screen bg-black relative overflow-x-hidden">
      <FloatingShapes />
      <Navigation />
      <Header />
      <About />
      <ImageSwiper />
     
      <JoinUs />
    </div>
  );
}

export default App;