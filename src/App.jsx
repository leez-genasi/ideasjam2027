import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Home from './pages/Home/Home';
import Discover from './pages/Discover/Discover';
import Timeline from './pages/Timeline/Timeline';
import Mentors from './pages/Mentors/Mentors';
import Showcase from './pages/Showcase/Showcase';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/discover" element={<Discover />} />
        <Route path="/timeline" element={<Timeline />} />
        <Route path="/mentors" element={<Mentors />} />
        <Route path="/showcase" element={<Showcase />} />
        {/* Fallback to Home */}
        <Route path="*" element={<Home />} />
      </Routes>
    </BrowserRouter>
  );
}
