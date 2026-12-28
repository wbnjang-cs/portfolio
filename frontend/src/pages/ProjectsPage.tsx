import { Link } from "react-router"
import { projects_info_dict } from "../data/project_info"

export function ProjectsPage() {
  return (
    <div className="flex gap-4 justify-center">
      {Object.keys(projects_info_dict).map((key) => (
        <Link key={key} to={`/projects/${key}`}>{projects_info_dict[key].name}</Link>
      ))}
    </div>
  )
}