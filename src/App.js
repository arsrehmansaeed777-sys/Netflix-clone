import React from 'react';

import Header from "./components/Header";
import Hero from "./components/Hero";
import Features from "./components/Features";
import DailyTrending  from "./components/DailyTrending";
import Reasonup from "./components/Reasons";
import FAQ from "./components/Faq";
import Footer from "./components/footer";





function App() {
  return (
    <div style={{ 
      backgroundColor: "black", 
      minHeight: "100vh",
      fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif" 
    }}>
      
       <Header />
      <Hero />
      <Features />
      <DailyTrending />
      <Reasonup />
      <FAQ />
      <Footer /> 
      
      
    </div>
  );
}

export default App;