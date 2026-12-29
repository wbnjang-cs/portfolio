import { NavLink, Outlet } from "react-router";


export function NavBar() {
  const underlineActive = ({ isActive }: { isActive: boolean }) =>
                          isActive ? "px-5 font-bold underline underline-offset-8" : 
                          "px-5 hover:underline hover: underline-offset-8";

  return (
    <div>
      <nav className="flex justify-center divide-x divide-black bg-sky-200 py-5 text-xl font-medium text-black">

        <NavLink to="/" className={underlineActive}>Home Page</NavLink>

        <NavLink to="/about" className={underlineActive}>About Me</NavLink>

        <NavLink to="/projects" className={underlineActive}>Projects</NavLink>
        
      </nav>
      <Outlet/>
    </div>
  )
      
}