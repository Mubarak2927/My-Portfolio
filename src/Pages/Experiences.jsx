// Experiences.jsx
import React from "react";
import { Briefcase, Calendar } from "lucide-react";

const experiences = [
  {
    role: "Frontend Developer",
    company: " Digitally AI Tech Solution, Karaikudi",
    duration: "Jul 2025 – Present",
    description:
      "Worked on building responsive web applications using React.js, Tailwind CSS, and JavaScript. Focused on creating smooth UI/UX and solving client issues efficiently.",
  },
  {
     role: "Full Stack Developer Trainee",
    company: "iLife Technology, Trichy",
    duration: " 2024",
    description:
      "Completed an intensive 1-month Full Stack Developer course at iLife Technology, Trichy. Learned HTML, CSS, JavaScript, React.js, Node.js, Express, and MongoDB. Developed mini-projects integrating both frontend and backend.",
  },
];

export default function Experiences() {
  return (
    <section className="w-full min-h-screen bg-gray-900 text-white px-6 md:px-20 py-16">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl md:text-5xl font-bold text-center mb-12">
          My <span className="text-blue-500">Experience</span>
        </h2>
        <div className="relative border-l border-gray-700 pl-6 space-y-12">
          {experiences.map((exp, index) => (
            <div key={index} className="relative">
              <div className="absolute -left-3 top-2 w-6 h-6 rounded-full bg-blue-500 border-4 border-gray-900"></div>

              <div className="bg-gray-800 p-6 rounded-2xl shadow-lg hover:shadow-xl transition">
                <h3 className="text-xl md:text-2xl font-semibold flex items-center gap-2">
                  <Briefcase className="w-5 h-5 text-blue-400" />
                  {exp.role}
                </h3>
                <p className="text-blue-400 font-medium">{exp.company}</p>
                <p className="flex items-center gap-2 text-gray-400 text-sm mt-1">
                  <Calendar className="w-4 h-4" />
                  {exp.duration}
                </p>
                <p className="mt-3 text-gray-300">{exp.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
