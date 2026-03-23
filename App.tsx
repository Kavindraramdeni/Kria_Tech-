import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { WhatWeDo } from './components/WhatWeDo';
import { AboutUs } from './components/AboutUs';
import { Products } from './components/Products';
import { Gallery } from './components/Gallery';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { BackToTopButton } from './components/BackToTopButton';
import { CustomSignsPage } from './components/CustomSignsPage';
import { PersonalizedGiftsPage } from './components/PersonalizedGiftsPage';
import { WhatsAppButton } from './components/WhatsAppButton';
import { DisplayPromotionalPage } from './components/DisplayPromotionalPage';
import { EducationalKidsPage } from './components/EducationalKidsPage';
import { TrendingPage } from './components/TrendingPage';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { ThemeProvider } from './components/ThemeContext';
import { ThemeToggle } from './components/ThemeToggle';

const PageWrapper = ({ children }: { children: React.ReactNode }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -20 }}
    transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
  >
    {children}
  </motion.div>
);

const MainContent = ({ onNavigate }: { onNavigate: (page: string, anchor?: string) => void }) => (
  <main className="flex flex-col gap-0">
    <Hero onNavigate={onNavigate} />
    <WhatWeDo onNavigate={onNavigate} />
    <AboutUs />
    <Products onNavigate={onNavigate} />
    <Gallery />
    <Contact />
  </main>
);

function AppContent() {
  const location = useLocation();
  const navigate = useNavigate();

  const navigateTo = (page: string, anchor = '') => {
    if (page === 'main') {
      navigate('/');
      if (anchor) {
        setTimeout(() => {
          const element = document.querySelector(anchor);
          if (element) element.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    } else {
      navigate(`/${page}`);
    }
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const showMainHeader = ['/', '/trending'].includes(location.pathname);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 text-gray-800 dark:text-gray-100 font-sans selection:bg-indigo-100 dark:selection:bg-indigo-900 selection:text-indigo-900 dark:selection:text-indigo-100 transition-colors duration-300">
      <ScrollProgressBar />
      <ThemeToggle />
      {showMainHeader && <Header onNavigate={navigateTo} currentPage={location.pathname === '/' ? 'main' : 'trending'} />}
      
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={
            <PageWrapper>
              <MainContent onNavigate={navigateTo} />
            </PageWrapper>
          } />
          <Route path="/trending" element={
            <PageWrapper>
              <TrendingPage />
            </PageWrapper>
          } />
          <Route path="/custom-signs" element={
            <PageWrapper>
              <CustomSignsPage onNavigateBack={() => navigate('/')} />
            </PageWrapper>
          } />
          <Route path="/display-promotional" element={
            <PageWrapper>
              <DisplayPromotionalPage onNavigateBack={() => navigate('/')} />
            </PageWrapper>
          } />
          <Route path="/personalized-gifts" element={
            <PageWrapper>
              <PersonalizedGiftsPage onNavigateBack={() => navigate('/')} />
            </PageWrapper>
          } />
          <Route path="/educational-kids" element={
            <PageWrapper>
              <EducationalKidsPage onNavigateBack={() => navigate('/')} />
            </PageWrapper>
          } />
        </Routes>
      </AnimatePresence>
      
      <Footer onNavigate={navigateTo} />
      <WhatsAppButton />
      <BackToTopButton />
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <Router>
        <AppContent />
      </Router>
    </ThemeProvider>
  );
}

export default App;
