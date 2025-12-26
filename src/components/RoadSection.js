import React from 'react';
import './AgileWorkflow.css';

const AgileWorkflow = () => {
  const milestones = [
    {
      id: 1,
      position: 'milestone-1',
      icon: 'B',
      label: 'Business Requirements Document',
      color: '#d9534f',
      top: true
    },
    {
      id: 2,
      position: 'milestone-2',
      icon: 'S',
      label: 'Scope Of Work',
      color: '#a45fff',
      top: false
    },
    {
      id: 3,
      position: 'milestone-3',
      icon: 'T',
      label: 'Team Allocation',
      color: '#0275d8',
      top: true
    },
    {
      id: 4,
      position: 'milestone-4',
      icon: 'D',
      label: 'Design',
      color: '#f0ad4e',
      top: false
    },
    {
      id: 5,
      position: 'milestone-5',
      icon: 'D',
      label: 'Development & Testing',
      color: '#5cb85c',
      top: true
    },
    {
      id: 6,
      position: 'milestone-6',
      icon: '🚀',
      label: 'Deployments & Deliverables',
      color: '#f38d4f',
      top: false
    }
  ];

  const cars = [
    { id: 1, color: '#ff4757', delay: '0s' },
    { id: 2, color: '#1e90ff', delay: '-1s' },
    { id: 3, color: '#2ed573', delay: '-2s' },
    { id: 4, color: '#ffa502', delay: '-3.5s' },
    { id: 5, color: '#5352ed', delay: '-5s' },
    { id: 6, color: '#ff6348', delay: '-6s' },
    { id: 7, color: '#00d2d3', delay: '-7.5s' },
    { id: 8, color: '#ff9f43', delay: '-9s' },
    { id: 9, color: '#f368e0', delay: '-10s' },
    { id: 10, color: '#17c0eb', delay: '-12s' }
  ];

  const renderMilestone = (milestone) => (
    <div key={milestone.id} className={`milestone ${milestone.position}`}>
      {milestone.top ? (
        <>
          <div 
            className="milestone-icon" 
            style={{ backgroundColor: milestone.color }}
          >
            {milestone.icon}
          </div>
          <div 
            className="milestone-line" 
            style={{ backgroundColor: milestone.color }}
          />
          <div 
            className="milestone-label" 
            style={{ color: milestone.color }}
          >
            {milestone.label}
          </div>
        </>
      ) : (
        <>
          <div 
            className="milestone-label" 
            style={{ color: milestone.color }}
          >
            {milestone.label}
          </div>
          <div 
            className="milestone-line" 
            style={{ backgroundColor: milestone.color }}
          />
          <div 
            className="milestone-icon" 
            style={{ backgroundColor: milestone.color }}
          >
            {milestone.icon}
          </div>
        </>
      )}
    </div>
  );

  const renderCar = (car) => (
    <div
      key={car.id}
      className="car"
      style={{
        backgroundColor: car.color,
        animationDelay: car.delay
      }}
    />
  );

  return (
    <div className="workflow-container">
      <h1 className="workflow-title">Our Agile Workflow</h1>
      <p className="workflow-subtitle">Follow our streamlined process for success</p>

      <div className="road-container">
        <svg className="road-svg" viewBox="0 0 1200 300" preserveAspectRatio="none">
          <path 
            id="road-border" 
            d="M-10,150 C200,150 200,50 400,50 S600,150 800,150 S1000,250 1200,250" 
          />
          <path 
            id="road-path" 
            d="M-10,150 C200,150 200,50 400,50 S600,150 800,150 S1000,250 1200,250" 
          />
          <path 
            id="road-center-line" 
            d="M-10,150 C200,150 200,50 400,50 S600,150 800,150 S1000,250 1200,250" 
          />
        </svg>

        {cars.map(renderCar)}
      </div>

      {milestones.map(renderMilestone)}
    </div>
  );
};

export default AgileWorkflow;