import { projects_info_dict } from "../data/project_info";
import { useParams } from "react-router";


export function IndividualProjectPage() {
  const {projectname = ""} = useParams();
  const project = projects_info_dict[projectname]
  
  return (
    <h1>{project.name}</h1>
  )
}