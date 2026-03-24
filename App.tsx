
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Projects from './pages/Projects';
import Resume from './pages/Resume';
import AdminDashboard from './pages/AdminDashboard';
import { PortfolioData } from './types';
import { INITIAL_DATA } from './constants';

type Page = 'home' | 'projects' | 'resume' | 'admin';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [portfolioData, setPortfolioData] = useState<PortfolioData>(INITIAL_DATA);

  // Persistence logic (Server-side)
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('/api/portfolio');
        if (response.ok) {
          const parsed = await response.json();
          if (Object.keys(parsed).length > 0) {
            setPortfolioData({
              ...INITIAL_DATA,
              ...parsed,
              homeConfig: {
                ...INITIAL_DATA.homeConfig,
                ...(parsed.homeConfig || {})
              }
            });
          } else {
            // If DB is empty, initialize it with INITIAL_DATA
            await handleDataUpdate(INITIAL_DATA);
          }
        }
      } catch (e) {
        console.error("Failed to load portfolio data from server", e);
      }
    };
    fetchData();
  }, []);

  const handleDataUpdate = async (newData: PortfolioData) => {
    setPortfolioData(newData);
    try {
      await fetch('/api/portfolio', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newData)
      });
    } catch (e) {
      console.error("Failed to save portfolio data to server", e);
    }
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home data={portfolioData} onNavigate={setCurrentPage} />;
      case 'projects':
        return <Projects data={portfolioData} />;
      case 'resume':
        return <Resume data={portfolioData} />;
      case 'admin':
        return <AdminDashboard data={portfolioData} onUpdate={handleDataUpdate} />;
      default:
        return <Home data={portfolioData} />;
    }
  };

  return (
    <div className="min-h-screen bg-black selection:bg-white/20 selection:text-white">
      <Navbar onNavigate={setCurrentPage} currentPage={currentPage} />
      
      <main>
        {renderPage()}
      </main>
      
      {/* Background Decor */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none -z-50 overflow-hidden">
        <div className="absolute top-[20%] left-[10%] w-[500px] h-[500px] bg-white/5 blur-[150px] rounded-full" />
        <div className="absolute bottom-[10%] right-[5%] w-[400px] h-[400px] bg-white/5 blur-[120px] rounded-full" />
      </div>
    </div>
  );
};

export default App;
