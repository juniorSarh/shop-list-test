import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Register from './pages/register';
import './App.css';


const Home = () => <h1>Home</h1>; 

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </Router>
  );
}

export default App;

