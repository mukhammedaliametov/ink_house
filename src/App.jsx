import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Reproductions from './components/Reproductions';
import NewCollection from './components/NewCollection';
import About from './components/About';
import Footer from './components/Footer';

const App = () => {
  return (
    <>
      <Header />
      <Hero />
      <Reproductions />
      <NewCollection />
      <About />
      <Footer />
    </>
  );
};

export default App;