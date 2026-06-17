import { motion } from "framer-motion";

const projects = [
  {
    title: "Smart Resume Builder",
    description: "Generate professional resumes with PDF export."
  },
  {
    title: "FitLex Fitness App",
    description: "Gym membership and trainer booking application."
  },
  {
    title: "Social Media Platform",
    description: "Authentication, posts and user profiles."
  },
  {
    title: "Real-Time Chat Application",
    description: "Private messaging using Socket.IO."
  },
  {
    title: "Weather Prediction System",
    description: "Weather forecasting using rule-based algorithms."
  },
  {
    title: "E-Commerce Storefront",
    description: "Product management and shopping features."
  }
];

function Projects() {
  return (
    <section id="projects" className="section">
      <h2>Projects</h2>

      <div className="projects-grid">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            className="project-card"
            whileHover={{ scale: 1.05 }}
          >
            <h3>{project.title}</h3>
            <p>{project.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Projects;