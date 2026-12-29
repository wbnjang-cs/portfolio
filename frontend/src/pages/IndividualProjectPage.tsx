import { projects_info_dict } from "../data/project_info";
import { useParams, Link } from "react-router";



export function IndividualProjectPage() {
  //grab the project object using name from route
  const {projectname = ""} = useParams();
  const project = projects_info_dict[projectname]
  
  //if there is an error show error message
  if (!project) return <h1 className="p-6 text-center">Project not found</h1>;

  return (
    <main className="max-w-3xl mx-auto px-4 py-8">
      <Link to="/projects" className="text-sm text-gray-700 hover:underline">← Return To All projects</Link>

      <div className="mt-4 border-b-2 pb-4">
        <h1 className="text-4xl sm:text-5xl font-bold">{project.name}</h1>
        <p className="mt-3 text-gray-600">{project.startDate} to {project.endDate}</p>
      </div>

      <p className="mt-6 text-lg leading-relaxed">{project.description}</p>

      <p className="mt-8 text-2xl font-semibold">Tech Stack</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {project.techStack.map((tech) => (
          <span key={tech} className="rounded-full bg-blue-50 px-3 py-1 text-sm text-blue-700">{tech}</span>
        ))}
      </div>

      <h2 className="mt-8 text-2xl font-semibold">Highlights</h2>
      
      <ul className="mt-3 list-disc pl-5 space-y-2">
        {project.bulletPoints.map((b) => <li key={b}>{b}</li>)}
      </ul>

      <a href={project.github} target="_blank" rel="noreferrer"
        className="mt-8 inline-block rounded-lg bg-gray-900 px-4 py-2 text-white hover:bg-gray-700">
        View on GitHub
      </a>
    </main>
  );
}