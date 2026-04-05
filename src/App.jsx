import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Home from './components/Home';
import Register from './components/Register';
import Login from './components/Login';
import Footer from './components/Footer';

function App() {
  const [activeSection, setActiveSection] = useState('home');

  return (
    <div className="d-flex flex-column min-vh-100">
      <Navbar onNavigate={setActiveSection} />
      <main className="flex-grow-1">
        {activeSection === 'home' && (
          <section id="home">
            <Home />
          </section>
        )}
        {activeSection === 'register' && (
          <section id="register" className="mt-5">
            <Register />
          </section>
        )}
        {activeSection === 'login' && (
          <section id="login" className="mt-5">
            <Login />
          </section>
        )}
      </main>
      <Footer />
    </div>
  );
}

export default App;