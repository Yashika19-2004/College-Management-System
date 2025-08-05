import React, { useEffect, useState } from 'react';
import './style.css'; // Assuming this is your custom CSS file

function Attendance() {
    const [isSideMenuActive, setIsSideMenuActive] = useState(false);
    const [isDarkTheme, setIsDarkTheme] = useState(false);
    const [day, setDay] = useState(new Date().getDay());
    const [timetableData, setTimetableData] = useState({
      Sunday: [],
      Monday: [],
      Tuesday: [],
      Wednesday: [],
      Thursday: [],
      Friday: [],
      Saturday: []
    });
  
    useEffect(() => {
      const handleScroll = () => {
        setIsSideMenuActive(false);
        if (window.scrollY > 0) {
          document.querySelector('header').classList.add('active');
        } else {
          document.querySelector('header').classList.remove('active');
        }
      };
  
      window.addEventListener('scroll', handleScroll);
  
      return () => {
        window.removeEventListener('scroll', handleScroll);
      };
    }, []);
  
    const toggleSideMenu = () => {
      setIsSideMenuActive(!isSideMenuActive);
    };
  
    const toggleTheme = () => {
      setIsDarkTheme(!isDarkTheme);
    };
  
    const setData = (day) => {
      const daylist = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
      // Example mock data
      const mockData = {
        Sunday: [
          { time: "9:00 AM", roomNumber: "101", subject: "Mathematics", type: "Theory" },
          { time: "11:00 AM", roomNumber: "102", subject: "Computer Science", type: "Lab" },
        ],
        Monday: [
          { time: "10:00 AM", roomNumber: "201", subject: "Physics", type: "Theory" },
          { time: "1:00 PM", roomNumber: "202", subject: "Chemistry", type: "Lab" },
        ],
        // Add data for other days as needed
      };
  
      // Set data for the day or handle empty case
      setTimetableData(mockData);
    };
  
    const handleNextDay = () => {
      setDay(day < 6 ? day + 1 : 0);
      setData(day < 6 ? day + 1 : 0);
    };
  
    const handlePrevDay = () => {
      setDay(day > 0 ? day - 1 : 6);
      setData(day > 0 ? day - 1 : 6);
    };
  
    useEffect(() => {
      setData(day); // Initial setup on component mount
    }, [day]);

    

  return (
    <div>
      <header className={isDarkTheme ? 'dark-theme' : ''}>
        <div className="logo" title="University Management System">
          <a href="../index.html">
            <p style={{ fontSize: '28px', fontWeight: 'bold', color: 'black', marginLeft: '0px', textDecoration: 'none' }}>
              <i style={{ color: 'rgba(13, 28, 199, 0.838)', marginRight: '0px' }} className="fa-solid fa-graduation-cap"></i>
              College<span style={{ fontSize: '30px', fontWeight: 'bold', color: 'rgba(13, 28, 199, 0.838)' }}>X</span>
            </p>
          </a>
        </div>
        <div className="navbar">
          <a href="index.html" className="active">
            <span className="material-icons-sharp">home</span>
            <h3>Attendance</h3>
          </a>
          <a href="timetable.html" onClick={(event) => {
  event.preventDefault();
  document.getElementById('timetable').classList.toggle('active');
  setData(day);
  document.querySelector('.timetable div h2').innerHTML = "Today's Timetable";
}}>
  <span className="material-icons-sharp">today</span>
  <h3>Time Table</h3>
</a>

          <a href="Examination.html">
            <span className="material-icons-sharp">grid_view</span>
            <h3>Examination</h3>
          </a>
          <a href="../previous/index.html">
            <span className="material-icons-sharp" onClick={toggleSideMenu} id="login-page">logout</span>
            <h3>Previous Questions</h3>
          </a>
        </div>
        <div id="profile-btn" onClick={toggleSideMenu}>
          <span className="material-icons-sharp">person</span>
        </div>
        <div className="theme-toggler" onClick={toggleTheme}>
          <span className={`material-icons-sharp ${isDarkTheme ? 'active' : ''}`}>light_mode</span>
          <span className={`material-icons-sharp ${isDarkTheme ? '' : 'active'}`}>dark_mode</span>
        </div>
      </header>

      <div className="container">
        <aside className={isSideMenuActive ? 'active' : ''}>
          <div className="profile">
            <div className="top">
              <div className="profile-photo">
                <img src="../dashboard/images.jpg" alt="" />
              </div>
              <div className="info">
                <p><b>Alex</b></p>
                <small className="text-muted">12</small>
              </div>
            </div>
            <div className="about">
              <h5>Course</h5>
              <p>BTech. Computer Science & Engineering</p>
              <h5>Sem-Year-Sec</h5>
              <p>1-1-C</p>
              <h5>DOB</h5>
              <p>29-Feb-2020</p>
              <h5>Contact</h5>
              <p>1234567890</p>
              <h5>Email</h5>
              <p>unknown@gmail.com</p>
              <h5>Father Name</h5>
              <p>Srinu</p>
              <h5>Father Number</h5>
              <a href="tel:+919346572761"><p>1234567780</p></a>
              <h5>Mother Name</h5>
              <p>Indira</p>
              <h5>Mother Number</h5>
              <p>1234567890</p>
              <h5>Address</h5>
              <p>Ghost town Road, New York, America</p>
            </div>
          </div>
        </aside>

        <main>
          <h1>Attendance</h1>
          <div className="subjects">
            <div className="eg">
              <span className="material-icons-sharp">architecture</span>
              <h3>Computer Networks</h3>
              <h2>12/14</h2>
              <div className="progress">
                <svg><circle cx="38" cy="38" r="36"></circle></svg>
                <div className="number"><p>86%</p></div>
              </div>
              <small className="text-muted">Last 24 Hours</small>
            </div>
            <div className="mth">
              <span className="material-icons-sharp">functions</span>
              <h3>Mathematical Engineering</h3>
              <h2>27/29</h2>
              <div className="progress">
                <svg><circle cx="38" cy="38" r="36"></circle></svg>
                <div className="number"><p>93%</p></div>
              </div>
              <small className="text-muted">Last 24 Hours</small>
            </div>
            <div className="cs">
              <span className="material-icons-sharp">computer</span>
              <h3>Computer Architecture</h3>
              <h2>27/30</h2>
              <div className="progress">
                <svg><circle cx="38" cy="38" r="36"></circle></svg>
                <div className="number"><p>81%</p></div>
              </div>
              <small className="text-muted">Last 24 Hours</small>
            </div>
            <div className="cg">
              <span className="material-icons-sharp">dns</span>
              <h3>Database Management</h3>
              <h2>24/25</h2>
              <div className="progress">
                <svg><circle cx="38" cy="38" r="36"></circle></svg>
                <div className="number"><p>96%</p></div>
              </div>
              <small className="text-muted">Last 24 Hours</small>
            </div>
            <div className="net">
              <span className="material-icons-sharp">router</span>
              <h3>Data Structures</h3>
              <h2>25/27</h2>
              <div className="progress">
                <svg><circle cx="38" cy="38" r="36"></circle></svg>
                <div className="number"><p>92%</p></div>
              </div>
              <small className="text-muted">Last 24 Hours</small>
            </div>
          </div>

          <div className="timetable" id="timetable">
            <div>
              <span id="prevDay" onClick={handlePrevDay}>&lt;</span>
              <h2>Today's Timetable</h2>
              <span id="nextDay" onClick={handleNextDay}>&gt;</span>
            </div>
            <table>
              <thead>
                <tr>
                  <th>Time</th>
                  <th>Room Number</th>
                  <th>Subject</th>
                </tr>
              </thead>
              <tbody>
              </tbody>
            </table>
          </div>
            
        </main>

        
        <div class="right">
            <div class="announcements">
                <h2>Announcements</h2>
                <div class="updates">
                    <div class="message">
                        <p> <b>Academic</b> Summer training internship with Live Projects.</p>
                        <small class="text-muted">2 Minutes Ago</small>
                    </div>
                    <div class="message">
                        <p> <b>Co-curricular</b> Global internship oportunity by Student organization.</p>
                        <small class="text-muted">10 Minutes Ago</small>
                    </div>
                    <div class="message">
                        <p> <b>Examination</b> Instructions for Mid Term Examination.</p>
                        <small class="text-muted">Yesterday</small>
                    </div>
                </div>
            </div>

            <div class="leaves">
                <h2>Teachers on leave</h2>
                <div class="teacher">
                    <div class="profile-photo"><img src="../dashboard/images.jpg" alt=""/></div>
                    <div class="info">
                        <h3>The Professor</h3>
                        <small class="text-muted">Full Day</small>
                    </div>
                </div>
                <div class="teacher">
                    <div class="profile-photo"><img src="../dashboard/images.jpg" alt=""/></div>
                    <div class="info">
                        <h3>Lisa Manobal</h3>
                        <small class="text-muted">Half Day</small>
                    </div>
                </div>
                <div class="teacher">
                    <div class="profile-photo"><img src="../dashboard/images.jpg" alt=""/></div>
                    <div class="info">
                        <h3>Himanshu Jindal</h3>
                        <small class="text-muted">Full Day</small>
                    </div>
                </div>
            </div>

        </div>
    </div>

    </div>
  );
}

export default Attendance;
