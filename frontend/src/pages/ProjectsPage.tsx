import { Link } from "react-router"
import { projects_info_dict } from "../data/project_info"

export function ProjectsPage() {
  return (
    <main>
      <h1 className="text-4xl sm:text-6xl font-bold text-center mt-10">Projects</h1>
      
      <div className="max-w-4xl mx-auto px-4 py-8 grid gap-4 sm:grid-cols-2">
        {Object.entries(projects_info_dict).map(([key, project]) => (
          <Link
            key={key}
            to={`/projects/${key}`}
            className="flex flex-col rounded-xl min-h-48 sm:min-h-64 border border-gray-200 transition hover:bg-blue-100 hover:border-blue-400 hover:shadow-md"
          >
            <h2 className="text-2xl sm:text-4xl font-semibold text-center border-b border-gray-400 p-5">{project.name}</h2>
            <p className="px-4 my-auto text-xl text-gray-700 line-clamp-3 text-center">{project.shortDescription}</p>
          </Link>
        ))}
      </div>

    </main>

  )
}