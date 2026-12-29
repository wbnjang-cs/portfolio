import { aboutme_info } from "../data/aboutme_info";
import { NavLink } from "react-router";

export function MainPage() {
  return (
    <main>
      <h1>Hi my name is {aboutme_info.name}</h1>
      <div className="flex flex-col">
        <NavLink to="/about">About Me</NavLink>
        <NavLink to="/projects">Projects</NavLink>
      </div>

    </main>
  )
}