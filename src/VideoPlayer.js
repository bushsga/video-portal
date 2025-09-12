// src/VideoPlayer.js
import React, { useState } from 'react';
import { useKindeAuth } from "@kinde-oss/kinde-auth-react";
import './App.css';

const VideoPlayer = () => {
  const { user, isAuthenticated, logout } = useKindeAuth();
  const [currentVideo, setCurrentVideo] = useState(0);

  // Bakery video courses featuring Amislove
  const videoCourses = [
    {
      id: 1,
      title: "Introduction to Baking with Abu jamal",
      description: "Discover the basics of baking and learn how to make delicious treats with Abu jamal.",
      duration: "12:30",
      videoId: "dGcsHMXbSOA" // Replace with your actual YouTube video ID
    },
    {
      id: 2, 
      title: "Perfect Cakes & Pastries",
      description: "Master the art of baking cakes and pastries with expert tips from Abu jamal.",
      duration: "18:45",
      videoId: "6ThXsUwLWvA" // Replace with your actual YouTube video ID
    },
    {
      id: 3,
      title: "Bread Making for Beginners", 
      description: "Learn how to bake soft and tasty bread from scratch with Abu jamal.",
      duration: "15:20",
      videoId: "5XyBkF5KvrY" // Replace with your actual YouTube video ID
    }
  ];

  if (!isAuthenticated) {
    return (
      <div style={{ padding: '2rem', textAlign: 'center' }}>
        <h2>Please log in to access Amislove's bakery courses</h2>
      </div>
    );
  }

  return (
    <div className="video-player-container">
      {/* Header */}
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        marginBottom: '2rem',
        padding: '1rem',
        backgroundColor: 'white',
        borderRadius: '10px',
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
      }}>
        <div>
          <h1>Welcome back, {user.given_name}! 👋</h1>
          <p style={{ color: '#666', margin: 0 }}>Continue learning with Abu jamal's bakery lessons</p>
        </div>
        <button 
          onClick={logout}
          style={{
            padding: '10px 20px',
            backgroundColor: '#ff4757',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer'
          }}
        >
          Logout
        </button>
      </div>

      <div className="video-player-flex">
        {/* Video Player Section */}
        <div className="video-player-main">
          <div style={{
            backgroundColor: '#000',
            borderRadius: '10px',
            overflow: 'hidden',
            marginBottom: '1rem'
          }}>
            {/* REAL YOUTUBE PLAYER */}
            <iframe
              width="100%"
              height="400"
              src={`https://www.youtube.com/embed/${videoCourses[currentVideo].videoId}`}
              title={videoCourses[currentVideo].title}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              style={{ display: 'block' }}
            ></iframe>
          </div>

          {/* Video Info */}
          <div style={{
            backgroundColor: 'white',
            padding: '1.5rem',
            borderRadius: '10px',
            boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
          }}>
            <h2>{videoCourses[currentVideo].title}</h2>
            <p style={{ color: '#666' }}>{videoCourses[currentVideo].description}</p>
          </div>
        </div>

        {/* Course Content Sidebar */}
        <div className="video-player-sidebar">
          <div style={{
            backgroundColor: 'white',
            padding: '1.5rem',
            borderRadius: '10px',
            boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
          }}>
            <h3>Bakery Course Content 🍰</h3>
            <p style={{ color: '#666', marginBottom: '1rem' }}>3 lessons • 46m total</p>
            
            <div style={{ maxHeight: '400px', overflowY: 'auto' }}>
              {videoCourses.map((video, index) => (
                <div 
                  key={video.id}
                  onClick={() => setCurrentVideo(index)}
                  style={{
                    padding: '1rem',
                    marginBottom: '0.5rem',
                    borderRadius: '5px',
                    backgroundColor: index === currentVideo ? '#e6f7ff' : '#f9f9f9',
                    borderLeft: index === currentVideo ? '4px solid #0066cc' : '4px solid transparent',
                    cursor: 'pointer',
                    transition: 'all 0.2s'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <h4 style={{ margin: 0, fontSize: '14px' }}>{video.title}</h4>
                      <p style={{ margin: 0, fontSize: '12px', color: '#666' }}>{video.duration}</p>
                    </div>
                    {index === currentVideo && (
                      <span style={{ 
                        backgroundColor: '#0066cc', 
                        color: 'white', 
                        padding: '2px 8px', 
                        borderRadius: '10px', 
                        fontSize: '12px' 
                      }}>
                        Playing
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Progress */}
            <div style={{ marginTop: '1.5rem', paddingTop: '1rem', borderTop: '1px solid #eee' }}>
              <h4>Your Progress</h4>
              <div style={{ 
                width: '100%', 
                backgroundColor: '#e0e0e0', 
                borderRadius: '10px', 
                height: '8px',
                marginBottom: '0.5rem'
              }}>
                <div style={{ 
                  width: `${((currentVideo + 1) / videoCourses.length) * 100}%`, 
                  backgroundColor: '#0066cc', 
                  height: '100%', 
                  borderRadius: '10px' 
                }}></div>
              </div>
              <p style={{ margin: 0, fontSize: '14px', color: '#666' }}>
                {currentVideo + 1} of {videoCourses.length} lessons completed
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoPlayer;