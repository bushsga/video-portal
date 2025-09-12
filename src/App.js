import React, { useState } from 'react';
import { KindeProvider, useKindeAuth } from "@kinde-oss/kinde-auth-react";
import VideoPlayer from './VideoPlayer';
import './App.css';

function AppContent() {
  const { login, register, logout, user, isAuthenticated } = useKindeAuth();
  const [currentView, setCurrentView] = useState('home'); // 'home' or 'videos'

  // Bakery courses by Amislove
  const courses = [
    { id: 1, title: "Introduction to Baking", instructor: "Abu jamal", price: "$29.99", description: "Start your baking journey with Abu jamal and learn the essentials." },
    { id: 2, title: "Cakes & Pastries Masterclass", instructor: "Abu jamal", price: "$39.99", description: "Master the art of cakes and pastries with hands-on lessons." },
    { id: 3, title: "Bread Making for Beginners", instructor: "Abu jamal", price: "$34.99", description: "Bake soft, delicious bread from scratch with Abu jamal guidance." },
  ];

  // Show Video Player if on that view
  if (currentView === 'videos') {
    return <VideoPlayer />;
  }

  // Show Homepage
  return (
    <div className="App">
      {/* Header */}
      <header className="app-header">
        <div className="logo">
          <span role="img" aria-label="bakery">🍞</span> Abu jamal Bakery Academy
        </div>
        <div className="auth-actions">
          {!isAuthenticated ? (
            <>
              <button className="btn primary" onClick={() => register()}>Sign Up</button>
              <button className="btn" onClick={() => login()}>Sign In</button>
            </>
          ) : (
            <>
              <span className="welcome">Welcome, {user?.given_name}!</span>
              <button className="btn primary" onClick={() => setCurrentView('videos')}>My Courses</button>
              <button className="btn" onClick={() => logout()}>Log out</button>
            </>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <h1>Unlock Your Baking Potential with Abu jamal</h1>
        <p>Join our exclusive online bakery courses and learn from the best. Whether you’re a beginner or looking to master advanced recipes, Abu jamal’s step-by-step lessons will guide you to delicious results.</p>
        {!isAuthenticated && (
          <button className="btn primary large" onClick={() => register()}>Get Started</button>
        )}
      </section>

      {/* Courses */}
      <section className="course-list">
        {courses.map((course) => (
          <div key={course.id} className="course-card">
            <h2>{course.title}</h2>
            <p className="instructor">By: {course.instructor}</p>
            <p className="description">{course.description}</p>
            <p className="price">{course.price}</p>
            <button className="btn enroll" onClick={() => setCurrentView('videos')}>
              {isAuthenticated ? "Start Learning" : "Preview"}
            </button>
          </div>
        ))}
      </section>
    </div>
  );
}

// This wraps your entire app with Kinde authentication
function App() {
  return (
    <KindeProvider
      clientId="fd972a23650b4ad89db085719103b6dd"
      domain="https://bushagatestapp1234.kinde.com"
      redirectUri="http://localhost:3000"
      logoutUri="http://localhost:3000"
    >
      <AppContent />
    </KindeProvider>
  );
}

export default App;
