import React, { useState } from 'react';
import './components/style.css'; // Assuming you have your CSS styles imported here
import Attendance from './components/Attendance';
import TimeTable from './components/TimeTable';
import Examination from './components/Examination';
import PreviousQuestions from './components/PreviousQuestions';
import Profile from './components/Profile';

function App() {
  const [currentPage, setCurrentPage] = useState('attendance'); // Default page

  const renderPage = () => {
    switch (currentPage) {
      case 'attendance':
        return <Attendance navigateToPage={setCurrentPage} />;
      case 'timetable':
        return <TimeTable navigateToPage={setCurrentPage} />;
      case 'examination':
        return <Examination navigateToPage={setCurrentPage} />;
      case 'previousQuestions':
        return <PreviousQuestions navigateToPage={setCurrentPage} />;
      case 'profile':
        return <Profile navigateToPage={setCurrentPage} />;
      default:
        return <Attendance navigateToPage={setCurrentPage} />;
    }
  };

  return (
    <div className="App">
      {/* Header */}
      <header>
        <div className="logo">
          <a href="#">
            <p style={{ fontSize: '28px', fontWeight: 'bold', color: 'black', marginLeft: '0px', textDecoration: 'none' }}>
              <i style={{ color: 'rgba(13, 28, 199, 0.838)', marginRight: '0px' }} className="fa-solid fa-graduation-cap"></i>
              College<span style={{ fontSize: '30px', fontWeight: 'bold', color: 'rgba(13, 28, 199, 0.838)' }}>X</span>
            </p>
          </a>
        </div>
        <div className="navbar">
          <a href="#" onClick={() => setCurrentPage('attendance')}>
            <span className="material-icons-sharp">home</span>
            <h3>Attendance</h3>
          </a>
          <a href="#" onClick={() => setCurrentPage('timetable')}>
            <span className="material-icons-sharp">today</span>
            <h3>Time Table</h3>
          </a>
          <a href="#" onClick={() => setCurrentPage('examination')}>
            <span className="material-icons-sharp">grid_view</span>
            <h3>Examination</h3>
          </a>
          <a href="././public/previous/index.html">
            <span className="material-icons-sharp">logout</span>
            <h3>Previous Questions</h3>
          </a>
        </div>
        <div className="theme-toggler">
          <span className="material-icons-sharp active">light_mode</span>
          <span className="material-icons-sharp">dark_mode</span>
        </div>
      </header>

      {/* Main Content */}
      <main style={{ margin: '0' }}>
        {renderPage()}
      </main>
    </div>
  );
}

export default App;
