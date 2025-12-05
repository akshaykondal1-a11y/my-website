import { useState } from 'react';
import Navbar from './components/Navbar';
import HomePage from './components/HomePage';
import CoursesPage from './components/CoursesPage';
import AboutPage from './components/AboutPage';
import ContactPage from './components/ContactPage';
import CadetshipPage from './components/CadetshipPage';
import OfficerTrainingPage from './components/OfficerTrainingPage';
import STCWCoursesPage from './components/STCWCoursesPage';
import OffshoreCoursesPage from './components/OffshoreCoursesPage';
import { Footer } from './components/Footer';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage setCurrentPage={setCurrentPage} />;
      case 'courses':
        return <CoursesPage />;
      case 'cadetship':
        return <CadetshipPage />;
      case 'officer-training':
        return <OfficerTrainingPage />;
      case 'stcw':
        return <STCWCoursesPage />;
      case 'offshore':
        return <OffshoreCoursesPage />;
      case 'about':
        return <AboutPage />;
      case 'contact':
        return <ContactPage />;
      default:
        return <HomePage setCurrentPage={setCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} />
      {renderPage()}
      <Footer setCurrentPage={setCurrentPage} />
    </div>
  );
}