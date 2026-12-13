import { projectsData } from "../constants/constants.js";
import ProjectCard from "./ProjectCard";

const Projects = () => (
  <div className="flex flex-col items-center w-full h-fit justify-center space-y-12">
    {projectsData.map((project) => (
      <ProjectCard key={project.id} project={project} />
    ))}
  </div>
);

export default Projects;
