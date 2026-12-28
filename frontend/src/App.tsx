import { BrowserRouter, Routes, Route, Link } from 'react-router';
import { ProjectsPage } from './pages/ProjectsPage';
import { AboutPage } from './pages/AboutPage';

function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/about">About Me</Link> | 
        <Link to="/projects">Projects</Link>
      </nav>

      <Routes>
        <Route path="/projects" element={<ProjectsPage/>}/>
        <Route path="/about" element={<AboutPage/>}/>
      </Routes>
    </BrowserRouter>
  )
}

export default App
