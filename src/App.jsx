import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import FirstHome from './components/FirstHome'; // الصفحة الأولى الجديدة (واجهة الزوار العامة)
// import Welcome from './components/Welcome';
// import ScreenThree from './components/ScreenThree';
// import SelectRole from './components/SelectRole';
import Login from './components/Login';
import SignUp from './components/SignUp';
import Home from './components/Home';           // صفحة الهوم الخاصة بالمسافر
import Trips from './components/Trips';
import Map from './components/Map';
import Profile from './components/Profile';
import AirportChat from './components/AirportChat';
import Services from './components/Services';
import AirportAtms from './components/AirportAtms'; // تأكدي من مطابقة اسم المجلد لديكِ
import DiningCafes from './components/DiningCafes';
import BaggageService from './components/BaggageService';

export default function App() {
  const [currentStep, setCurrentStep] = useState('welcome');
  const [selectedRole, setSelectedRole] = useState('traveler');

  return (
    <Router>
      <Routes>
        {/* الصفحة الأولى الجديدة (Landing Page العامة للموقع) */}
        <Route path="/" element={<FirstHome />} />
       
        {/* مسارات الصفحات الرئيسية للموقع كاملة */}
        <Route path="/home" element={<Home />} />
        <Route path="/trips" element={<Trips />} />
        <Route path="/map" element={<Map />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/chat" element={<AirportChat />} />
        <Route path="/services" element={<Services />} />
        <Route path="/atms" element={<AirportAtms />} />
        <Route path="/dining" element={<DiningCafes />} />
        <Route path="/baggage" element={<BaggageService />} />
        {/* مسارات تسجيل الدخول وإنشاء الحساب للأدوار المختلفة */}
        <Route path="/login" element={<Login role="traveler" />} />
        <Route path="/login/fuel" element={<Login role="fuel" />} />
        <Route path="/login/insurance" element={<Login role="insurance" />} />
        
        <Route path="/signup" element={<SignUp role="traveler" />} />
        <Route path="/signup/fuel" element={<SignUp role="fuel" />} />
        <Route path="/signup/insurance" element={<SignUp role="insurance" />} />
        
        
      </Routes>
      
    </Router>
  );
}