import React, { useState, useEffect } from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from 'react-router-dom';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import './App.css';
import Header from './Sections/Header';
import Footer from './Sections/Footer';
import Home from './Pages/Home';
import About from './Pages/About';
import Experience from './Pages/Experience';
import Blog from './Pages/Blog';
import Projects from './Pages/Projects';
import Contact from './Pages/Contact';
import PageNotFound from './Pages/PageNotFound';
import Preloader from './Components/Preloader';
import Particle from './Components/Particle';
import { ScrollProgress, CursorGlow, PageTransition } from './Components/Motion';

const page = (el) => <PageTransition>{el}</PageTransition>;

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait" initial={false}>
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={page(<Home />)} />
        <Route path="/about-me" element={page(<About />)} />
        <Route path="/experience" element={page(<Experience />)} />
        <Route path="/blog" element={page(<Blog />)} />
        <Route path="/projects" element={page(<Projects />)} />
        <Route path="/contact" element={page(<Contact />)} />
        <Route path="*" element={page(<PageNotFound />)} />
      </Routes>
    </AnimatePresence>
  );
}

const getIsMobile = () => (typeof window !== 'undefined' ? window.innerWidth <= 768 : false);

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [isMobile, setIsMobile] = useState(getIsMobile);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    const timeoutId = setTimeout(() => {
      setIsLoading(false);
    }, 1000);

    return () => {
      clearTimeout(timeoutId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
    <div className="relative bg-white dark:bg-h transition-colors duration-300 overflow-hidden">
      {isLoading ? (
        <Preloader />
      ) : (
        <Router>
          <Header />
          <ScrollProgress />
          <CursorGlow />
          <Particle />
          <div id="home-sec" className="pt-16 min-h-screen transition-colors duration-300">
            {isMobile ? (
              <div>
                <Home />
                <About />
                <Experience />
                <Projects />
                <Contact />
              </div>
            ) : (
              <AnimatedRoutes />
            )}
          </div>
          <Footer />
        </Router>
      )}
    </div>
    </MotionConfig>
  );
}

export default App;
