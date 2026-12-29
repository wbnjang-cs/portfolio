import { BrowserRouter, Routes, Route } from 'react-router';
import { ProjectsPage } from './pages/ProjectsPage';
import { AboutPage } from './pages/AboutPage';
import { IndividualProjectPage } from './pages/IndividualProjectPage';
import { NavBar } from './components/Navbar';
import { MainPage } from './pages/MainPage';
import { ImagePage } from './pages/ImagePage';

function App() {

  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<MainPage/>}/>

        <Route element={<NavBar/>}>

          <Route path="/projects" element={<ProjectsPage/>}/>
            <Route path="/projects/:projectname" element={<IndividualProjectPage/>}/>

          <Route path="/about" element={<AboutPage/>}/>
          
          <Route path="/image" element={<ImagePage/>}/>

        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
