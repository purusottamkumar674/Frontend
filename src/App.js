import React from 'react';
import './App.css';
import Navbar from './components/Navbar';
import HeaderSection from './components/HeaderSection';
import TechSection from './components/TechSection';
import MarqueeSection from './components/MarqueeSection';
import RoadSection from './components/RoadSection';
import ServicesSection from './components/ServicesSection';
import MithilaStory from './components/MithilaStory';
import JourneySection from './components/JourneySection';
import FoundersSection from './components/FoundersSection';
import TrainingSection from './components/TrainingSection';
import CommunitySection from './components/CommunitySection';

function App() {
  return (
    <div className="App">
      <Navbar />
      <div style={{ height: '100px' }}></div>
      <HeaderSection />
      <TechSection />
      <MarqueeSection />
      <RoadSection />
      <ServicesSection />
      <MithilaStory />
      <JourneySection />
      <FoundersSection />
      <TrainingSection />
      <CommunitySection />
    </div>
  );
}

export default App;