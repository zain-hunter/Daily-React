import React, { useState } from 'react';

function FilterProject({ PROJECTS_DATA }) {
  // 1. Declare state variable and its setter function
  const [activeTab, setActiveTab] = useState('All');

  // 2. Derive the filtered data based on activeTab
  const filteredProjects = activeTab === 'All' 
    ? PROJECTS_DATA 
    : PROJECTS_DATA.filter(project => project.category === activeTab);

  return (
    <div style={{ padding: '2rem', fontFamily: 'sans-serif', maxWidth: '600px', margin: '0 auto' }}>
      <h2>Project Showcase</h2>
      
      {/* State Inspector Tool */}
      <p style={{ background: '#eee', padding: '0.5rem', borderRadius: '4px' }}>
        <strong>Current State (`activeTab`):</strong> <code>"{activeTab}"</code>
      </p>

      {/* Tabs Section */}
      <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
        {['All', 'Web Dev', 'Data Science'].map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)} // <-- Crucial: updates the state on click
            style={{
              padding: '0.5rem 1.5rem',
              cursor: 'pointer',
              backgroundColor: activeTab === tab ? '#007bff' : '#f0f0f0', // <-- Conditional Styling
              color: activeTab === tab ? '#fff' : '#333',
              border: '1px solid #ccc',
              borderRadius: '4px',
              fontWeight: 'bold',
              transition: 'all 0.2s ease'
            }}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Cards Display Section */}
      <div style={{ display: 'flex', flexDirection: 'col', gap: '1rem' }}>
        {filteredProjects.map(project => (
          <div 
            key={project.id} 
            style={{ 
              padding: '1rem', 
              border: '1px solid #ddd', 
              borderRadius: '8px',
              boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
            }}
          >
            <span style={{ 
              fontSize: '0.75rem', 
              background: project.category === 'Web Dev' ? '#e3f2fd' : '#e8f5e9',
              color: project.category === 'Web Dev' ? '#0d47a1' : '#1b5e20',
              padding: '0.2rem 0.5rem',
              borderRadius: '4px',
              fontWeight: 'bold'
            }}>
              {project.category}
            </span>
            <h3 style={{ margin: '0.5rem 0 0.25rem 0' }}>{project.title}</h3>
            <p style={{ color: '#666', margin: 0, fontSize: '0.9rem' }}>{project.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
export default FilterProject;