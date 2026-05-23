import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import CharacterList from './CharacterList';
import CharacterDetail from './CharacterDetail';
import CharacterForm from './CharacterForm';
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  return (
    <Router>
      <div style={{ backgroundColor: '#121212', minHeight: '100vh', color: 'white' }}>
        <header className="marvel-header d-flex justify-content-between align-items-center px-5 py-3 mb-5">
          <Link to="/" className="marvel-title text-decoration-none fs-1">THE AVENGERS</Link>
          <Link to="/crear" className="btn btn-danger btn-reclutar fw-bold fs-5 px-4 py-2 shadow-lg">+ Reclutar Héroe</Link>
        </header>
        
        <Routes>
          <Route path="/" element={<CharacterList />} />
          <Route path="/personaje/:id" element={<CharacterDetail />} />
          <Route path="/crear" element={<CharacterForm />} />
          <Route path="/editar/:id" element={<CharacterForm />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
