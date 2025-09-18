import React from "react";
const projects = [
  {
    id: 1,
    title: "Portfolio Website",
    description:
      "A responsive personal portfolio built with React and Tailwind CSS, showcasing my skills and projects with smooth animations.",
    tech: ["React.js" , "Tailwind CSS", "JavaScript"],
    image: "https://www.hostinger.com/tutorials/wp-content/uploads/sites/2/2022/04/web-developer-portfolio.webp",
    link: "https://mubarak-frontend-developer.netlify.app/",
  },
  {
    id: 2,
    title: "Hospital Management System",
     
    description:
      "Built a hospital management web app that manages doctors, appointments, and patient records with role-based access.",
      tech: ["React.js" , "Tailwind CSS", "JavaScript"],
    image: "https://absolutecorporatesolutions.com/images/hospital-management-system-in-kenya.jpg",
    link: "https://basic-hospital-management.netlify.app",
  },
  {
    id: 3,
    title: "E-Commerce Shopping Website",
     description:
      "Developed a full-featured e-commerce application with product listing, cart functionality, and authentication system.",
        tech: ["React.js" , "Tailwind CSS", "JavaScript"],
    image: "https://www.vocso.com/blog/wp-content/uploads/2022/02/eCommerce-Website-Features-1920-x-1080.jpg",
    link: "http://masterpiece-collections.netlify.app",
  },
];

const Projects = () => {
  return (
    <div className="bg-gray-50 min-h-screen p-6 md:p-12 font-sans">
      <div className="text-center mb-12 animate-fadeSlideUp">
        <h1 className="text-4xl md:text-6xl font-extrabold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          Projects
        </h1>
        <div className="mt-3 w-24 h-1 mx-auto bg-gradient-to-r from-blue-600 to-purple-600 rounded-full animate-pulse"></div>
        <p className="text-gray-600 mt-6 max-w-2xl mx-auto leading-relaxed capitalize">
          Here are some of the projects I’ve worked on, showcasing my
          <span className="font-semibold text-blue-700"> frontend development</span>{" "}
          and problem-solving skills.
        </p>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <div
            key={project.id}
            className={`animate-fadeSlideUp delay-${index * 200} bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition duration-500`}
          >
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-48 object-cover hover:scale-105 transition duration-500"
            />
            <div className="p-6">
              <h2 className="text-2xl font-bold text-blue-700">
                {project.title}
              </h2>
              <p className="text-gray-800 mt-2">{project.description}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.tech.map((t, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 text-sm bg-gray-300  rounded-full"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-4 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
              >
                View Project
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Projects;
