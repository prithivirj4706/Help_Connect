import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Layout/Header.jsx';
import Footer from './components/Layout/Footer.jsx';
import Home from './pages/Home.jsx';
import Services from './pages/Services.jsx';
import ServiceDetail from './pages/ServiceDetail.jsx';
import Profile from './pages/Profile.jsx';
import Messages from './pages/Messages.jsx';
import AISkillMatcher from './pages/AISkillMatcher.jsx';
import VideoConsultation from './pages/VideoConsultation.jsx';
import CollaborativeWorkspace from './pages/CollaborativeWorkspace.jsx';
import SkillAssessment from './pages/SkillAssessment.jsx';
import ProgressTracking from './pages/ProgressTracking.jsx';

function App() {
  return (
    <div className="App">
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/service/:id" element={<ServiceDetail />} />
          <Route path="/profile/:id" element={<Profile />} />
          <Route path="/messages" element={<Messages />} />
          <Route path="/ai-matcher" element={<AISkillMatcher />} />
          <Route path="/video-consultation" element={<VideoConsultation />} />
          <Route path="/workspace" element={<CollaborativeWorkspace />} />
          <Route path="/assessment" element={<SkillAssessment />} />
          <Route path="/progress" element={<ProgressTracking />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
