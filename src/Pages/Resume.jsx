import React, { useRef } from "react";
import { motion } from "framer-motion";
import { useReactToPrint } from "react-to-print";

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8 } },
};

const Resume = () => {
  const resumeRef = useRef();
  const handleDownload = useReactToPrint({
    content: () => resumeRef.current,
    documentTitle: "Resume",
  });

  const skills = [
    { name: "HTML5", img: "https://fr.w3docs.com/uploads/media/book_gallery/0001/02/849d4286475e04155fd5f21861f16f53db95ac72.png" },
    { name: "CSS3", img: "https://cdn.freebiesupply.com/logos/thumbs/2x/css-3-logo.png" },
    { name: "Tailwind CSS", img: "https://michael-duke.github.io/Portfolio/images/tailwindcss.png" },
    { name: "React.js", img: "https://www.pngall.com/wp-content/uploads/15/React-Logo-PNG-Images.png" },
    { name: "JavaScript", img: "https://cdn.iconscout.com/icon/free/png-512/javascript-2038874-1720087.png" },
    { name: "GitHub", img: "https://pngimg.com/uploads/github/github_PNG20.png" },
    { name: "Bootstrap", img: "https://icons.getbootstrap.com/assets/img/icons-hero.png" },
    { name: "Canva", img: "https://static.vecteezy.com/system/resources/previews/048/759/334/non_2x/canva-transparent-icon-free-png.png" },
    { name: "Figma", img: "https://www.pngall.com/wp-content/uploads/13/Figma-Logo-PNG-Cutout.png" },
  ];

  return (
    <main className="px-4 md:px-20 py-8 md:py-12 font-sans bg-gray-50">
      <div
        ref={resumeRef}
        className="bg-white p-6 md:p-12 rounded-lg shadow-lg space-y-12"
      >
        <motion.section
          id="about"
          className="text-center space-y-6"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={fadeInUp}
        >
          <motion.h1
            className="text-3xl md:text-6xl font-extrabold bg-clip-text text-transparent"
            style={{
              backgroundImage: "linear-gradient(to bottom left, #2563eb, #9333ea)",
            }}
          >
            Frontend Developer
          </motion.h1>
          <motion.p className="max-w-2xl mx-auto text-gray-700 leading-relaxed text-sm md:text-base">
            Frontend Developer with strong skills in HTML, CSS, Tailwind CSS,
            React.js, and JavaScript. Passionate about building modern,
            responsive, and user-friendly web applications.
          </motion.p>
        </motion.section>
        <motion.section
          id="education"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={fadeInUp}
        >
          <h2 className="text-2xl md:text-3xl font-bold mb-6 border-l-4 pl-3 border-purple-600">
            Education
          </h2>
          <motion.div
            className="p-6 rounded-xl shadow-md hover:shadow-xl transition duration-300"
            whileHover={{ scale: 1.02 }}
          >
            <h3 className="font-semibold text-lg text-purple-700">
              Shanmuganathan Engineering College
            </h3>
            <p className="mt-2 text-gray-700 text-sm md:text-base">
              Bachelor of Engineering in CSE | Year of Completion: 2025 | CGPA:
              7.57/10
            </p>
          </motion.div>
        </motion.section>
        <motion.section
          id="experience"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={fadeInUp}
        >
          <h2 className="text-2xl md:text-3xl font-bold mb-6 border-l-4 pl-3 border-blue-600">
            Experience
          </h2>
          <motion.div
            className="p-6 rounded-xl shadow-md hover:shadow-xl transition duration-300"
            whileHover={{ scale: 1.02 }}
          >
            <h3 className="font-semibold text-lg text-blue-700">
              Digitally AI Tech Solution, Karaikudi (Present - 2025)
            </h3>
            <p className="mt-2 text-gray-700 text-sm md:text-base">
              Creative and detail-oriented Front-End Developer with experience
              designing, developing, and maintaining responsive websites and
              applications. Built a fully responsive e-commerce web app
              simulating an online shopping experience.
            </p>
          </motion.div>
        </motion.section>
      <motion.section
  id="skills"
  initial="hidden"
  whileInView="show"
  viewport={{ once: true }}
  variants={fadeInUp}
>
  <h2 className="text-2xl md:text-3xl font-bold mb-6 border-l-4 pl-3 border-yellow-500">
    Technical Skills
  </h2>
  <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 gap-4 text-gray-800">
    {skills.map((skill, i) => (
      <motion.li
        key={i}
        className="p-3 rounded-lg shadow hover:shadow-xl hover:scale-105 transition flex flex-col items-center justify-center text-center"
        whileHover={{ rotate: 1 }}
      >
        <img
          src={skill.img}
          alt={skill.name}
          className="w-12 h-12 md:w-16 md:h-16 object-contain"
        />
        <span className="text-xs md:text-sm mt-2">{skill.name}</span>
      </motion.li>
    ))}
  </ul>
</motion.section>
        <motion.section
          id="projects"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={fadeInUp}
        >
          <h2 className="text-2xl md:text-3xl font-bold mb-6 border-l-4 pl-3 border-green-600">
            Projects
          </h2>
          <motion.div
            className="p-6 rounded-xl shadow-md hover:shadow-xl transition duration-300"
            whileHover={{ scale: 1.02 }}
          >
            <h3 className="font-semibold text-lg text-green-700">
              Hospital Management
            </h3>
            <p className="mt-2 text-gray-700 text-sm md:text-base">
              Developed a responsive hospital management website using{" "}
              <span className="font-bold">React.Js, Tailwind, and JavaScript</span>.
            </p>
            <a
              className="text-blue-600 underline hover:text-blue-700"
              href="https://basic-hospital-management.netlify.app"
              target="_blank"
              rel="noreferrer"
            >
              Website Link ↗
            </a>

            <h3 className="font-semibold text-lg pt-5 text-green-700">
              E-Commerce Shopping Website
            </h3>
            <p className="mt-2 text-gray-700 text-sm md:text-base">
              Created a basic shopping website using{" "}
              <span className="font-bold">React.Js, Tailwind, and JavaScript</span>.
            </p>
            <a
              className="text-blue-600 underline hover:text-blue-700"
              href="http://masterpiece-collections.netlify.app"
              target="_blank"
              rel="noreferrer"
            >
              Website Link ↗
            </a>

            <h3 className="font-semibold pt-5 text-lg text-green-700">
              Diabetic Retinopathy Detection
            </h3>
            <p className="mt-2 text-gray-700 text-sm md:text-base">
              Built a CNN-based model for detecting and grading diabetic
              retinopathy from retinal images.
            </p>
          </motion.div>
        </motion.section>
        <motion.section
          id="achievements"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={fadeInUp}
        >
          <h2 className="text-2xl md:text-3xl font-bold mb-6 border-l-4 pl-3 border-red-600">
            Achievements & Certifications
          </h2>
          <ul className="list-disc pl-6 text-gray-700 space-y-3 text-sm md:text-base">
            {[
              "Fullstack Development Challenge – Novi Tech (2025)",
              "Data Analytics Masterclass – Novi Tech (2025)",
              "Power BI Workshop (2025)",
              "Full Stack Development Internship – Ilife Technologies (2024)",
              "IBM SkillsBuild Chatbot Project (2024)",
              "AI + Sustainability Readiness Program with IBM (2024)",
              "HackerRank SQL (Basic, Intermediate, Advanced)",
              "Robotics & IoT Internships and Workshops",
            ].map((achieve, i) => (
              <motion.li
                key={i}
                whileHover={{ x: 5 }}
                className="hover:text-blue-600 transition"
              >
                {achieve}
              </motion.li>
            ))}
          </ul>
          <br />
          {/* <div className="flex justify-center">
            <button
              onClick={handleDownload}
              className="bg-blue-600 px-6 py-2 rounded-lg text-white hover:bg-blue-800 hover:scale-105 transition-all"
            >
              Download Resume
            </button>
          </div> */}
        </motion.section>
      </div>
    </main>
  );
};

export default Resume;
