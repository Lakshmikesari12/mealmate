import React from 'react';
import { Routes, Route } from 'react-router-dom';
import LandingPage from './LandingPage';
import PlanIntroPage from './PlanIntroPage';
import RegisterPage from './RegisterPage';
import LoginPage from './LoginPage';
import DashboardPage from './DashboardPage';
// import ProfilePage from './ProfilePage';
import ProfilePage from './ProfilePage';



function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/PlanIntroPage" element={<PlanIntroPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/dashboard" element={<DashboardPage />} />
      {/* <Route path='/profile' element={<ProfilePage />} /> */}
     <Route path="/profile" element={<ProfilePage />} />

    </Routes>
  );
}

export default App;