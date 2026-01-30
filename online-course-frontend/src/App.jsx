import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
// import Home from './pages/Home'
// import CourseDetails from './pages/CourseDetails'
// import Register from './pages/Register'
// import AdminDashboard from './pages/AdminDashboard'
// import MyCourses from './pages/MyCourses'
import Navbar from './components/common/Navbar';
import Footer from './components/common/Footer';
import AppRoutes from './routes/AppRoutes';

function App() {

   const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("user")) || null
  );

  return (
    <>


      <div className="d-flex flex-column min-vh-100 ">
      <Navbar user={user} setUser={setUser} />

      {/* Main content grows to fill remaining space */}
      <div className="container  flex-grow-1 py-5 ">
        <AppRoutes />
      </div>

      {/* Footer will stay at bottom */}
      <Footer />
    </div>
    </>
  )
}

export default App;
