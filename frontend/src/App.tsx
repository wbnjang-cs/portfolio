import { BrowserRouter, Routes, Route, Link } from 'react-router';
import { ProjectsPage } from './pages/ProjectsPage';
import { AboutPage } from './pages/AboutPage';
import { IndividualProjectPage } from './pages/IndividualProjectPage';

function App() {
  return (
    <BrowserRouter>
      <nav className="bg-blue-500 text-white">
        <Link to="/about">About Me</Link> | 
        <Link to="/projects">Projects</Link>
      </nav>

      <Routes>
        <Route path="/projects" element={<ProjectsPage/>}/>
          <Route path="/projects/:projectname" element={<IndividualProjectPage/>}/>
        <Route path="/about" element={<AboutPage/>}/>
      </Routes>
    </BrowserRouter>
  )
}

export default App
