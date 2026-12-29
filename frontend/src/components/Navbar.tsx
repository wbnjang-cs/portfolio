import { NavLink, Outlet } from "react-router";


export function NavBar() {
  const underlineActive = ({ isActive }: { isActive: boolean }) =>
                          isActive ? "px-5 font-bold underline underline-offset-8" : 
                          "px-5 hover:underline hover:underline-offset-8";

  const links = [
    { label: "Main", to: "/"},
    { label: "About Me", to: "/about" },
    { label: "Projects", to: "/projects" },
    { label: "Image", to: "/image" },
  ];

  return (
    <div>
      <nav className="flex justify-center divide-x divide-black bg-sky-200 py-5 text-xl font-medium text-black">

        {links.map((link) => (
          <NavLink key={link.to} to={link.to} className={underlineActive}> {link.label} </NavLink>
        ))}
        
      </nav>
      <Outlet/>
    </div>
  )
      
}