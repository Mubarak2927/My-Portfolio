import React from "react";
import Mubarak1 from "../assets/Mubarak3.jpg";

const About = () => {
  return (
    <div className="bg-gray-50 min-h-screen p-6 md:p-12 font-sans">
      <div className="text-center mb-12 animate-fadeSlideUp">
        <h1 className="text-4xl md:text-6xl font-extrabold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          About Me
        </h1>
        <div className="mt-3 w-24 h-1 mx-auto bg-gradient-to-r from-blue-600 to-purple-600 rounded-full animate-pulse"></div>
        <p className="text-gray-600 mt-6 max-w-2xl mx-auto leading-relaxed">
          I’m a passionate <span className="font-semibold text-blue-700">Frontend Developer</span> who loves creating responsive, user-friendly, and visually stunning web applications. 
          Always eager to learn new technologies and improve my skills.
        </p>
      </div>
      <div className="animate-fadeSlideUp delay-200 flex flex-col md:flex-row items-center gap-8 bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition duration-500">
        <img
  src={Mubarak1}
  alt="Profile"
  className="w-40 h-40 md:w-100 md:h-50 object-contain bg-white rounded-full transform hover:scale-110 transition duration-500 shadow-lg"
/>

        <div>
          <h2 className="text-3xl font-bold text-blue-700">Mubarak Mohamed</h2>
          <p className="text-gray-700 mt-3 leading-relaxed">
               I’m a <span className="font-medium text-blue-700">Frontend Developer</span> specializing in building responsive, fast, and visually engaging web 
              applications. Skilled in{" "}<span className="font-medium text-blue-600"> HTML, CSS, JavaScript, React, and Tailwind CSS
            </span>, I focus on creating smooth user interfaces and seamless user experiences. My goal is to craft clean, modern designs while ensuring 
             performance, accessibility, and cross-browser compatibility.</p>
        </div>
      </div>
      <div className="grid md:grid-cols-3 gap-8 mt-16">
        <div className="animate-fadeSlideUp  bg-white p-6 rounded-xl shadow-lg hover:scale-105 hover:shadow-xl transition duration-500 border-l-4 border-purple-500">
          <h3 className="text-xl font-semibold text-purple-600">🎓 Education</h3>
          <p className="text-gray-700 mt-3">
            B.E in Computer Science and Engineering at{" "}
            <span className="font-semibold">Shanmuganathan Engineering College</span>, 2025.
          </p>
        </div>
        <div className="animate-fadeSlideUp bg-white p-6 rounded-xl shadow-lg hover:scale-105 hover:shadow-xl transition duration-500 border-l-4 border-blue-500">
          <h3 className="text-xl font-semibold text-blue-600">💼 Experience</h3>
          <p className="text-gray-700 mt-3">
            Frontend Developer at{" "}
            <span className="font-semibold text-blue-700">
              Digitally AI Tech Solution
            </span>
            , Karaikudi. Built responsive web apps and worked on real-world
            projects with focus on performance and design.
          </p>
        </div>
        <div className="animate-fadeSlideUp  bg-white p-6 rounded-xl shadow-lg hover:scale-105 hover:shadow-xl transition duration-500 border-l-4 border-green-500">
          <h3 className="text-xl font-semibold text-green-600">
            🚀 Career Interests
          </h3>
          <ul className="text-gray-700 mt-3 list-disc pl-5 space-y-2">
            <li>Frontend Developer</li>
            <li>Full Stack Developer</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default About;
