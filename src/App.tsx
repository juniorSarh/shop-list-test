import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Register from './pages/register';
import './App.css'


// Eye-catching Shopping List Landing Page Component
const Home: React.FC = () => {
  return (
    <div className='container'>
      <header className='header'>
        <div className='logo'>🛒 SmartCart</div>
        <nav>
          <Link to="/register" className='navLink'>Create Account</Link>
        </nav>
      </header>

      <main className='hero'>
        <h1 className='title'>
          Never Forget an Item <span className='highlight'>Again</span>
        </h1>
        <p className='subtitle'>
          The ultra-minimalist, lightning-fast shopping list assistant that stays synced across all your devices.
        </p>

        <div className='ctaGroup'>
          <button className='primaryButton'>Get Started Free</button>
          <Link to="/register" className='secondaryButton'>Sign Up with Email</Link>
        </div>

        <div className='previewCard'>
          <h3 className='cardTitle'>🍎 Weekly Groceries</h3>
          <ul className='list'>
            <li className='listItem'>
              <input type="checkbox" defaultChecked className='checkbox' /> 
              <del className='crossed'>Oat milk</del>
            </li>
            <li className='listItem'>
              <input type="checkbox" className='checkbox' /> 
              <span>Fresh avocados</span>
            </li>
            <li className='listItem'>
              <input type="checkbox" className='checkbox' /> 
              <span>Organic coffee beans</span>
            </li>
          </ul>
        </div>
      </main>

      <footer className='footer'>
        <p>© 2026 SmartCart App. All rights reserved.</p>
      </footer>
    </div>
  );
};

// Main App Component typed with React.FC
const App: React.FC = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </Router>
  );
};


export default App;
