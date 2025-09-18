import React from "react";
import { FaInstagram, FaGithub, FaLinkedin } from "react-icons/fa";
import { HiOutlineMail } from "react-icons/hi";
import Mubarak from "../assets/Mubarak3.jpg";
import { motion } from "framer-motion";

const LandingPage = () => {
  return (
    <section className="w-full min-h-[91vh] bg-gray-900 text-white flex items-center justify-center px-6 md:px-20 pt-10 md:pt-0">
      <div className="flex flex-col md:flex-row items-center justify-between w-full max-w-7xl gap-10">
        <div className="flex-1 flex justify-center order-1 md:order-2">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative">
            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
              className="absolute inset-0 rounded-full bg-gradient-to-tr from-blue-600 via-purple-500 to-pink-500 blur-3xl opacity-100"
            ></motion.div>
            <motion.img
              src={Mubarak}
              alt="profile"
              className="relative w-60 h-60 md:w-96 md:h-96 rounded-full object-contain bg-white shadow-2xl border-4"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 200 }}/>
          </motion.div>
        </div>
        <div className="flex-1 text-center md:text-left space-y-4 order-2 md:order-1">
          <h3 className="text-lg md:text-xl font-semibold">Hello, It's Me</h3>
          <h1 className="text-3xl md:text-5xl font-bold">
            Mubarak <span className="text-blue-500">Mohamed</span>
          </h1>
          <h2 className="text-xl md:text-2xl">
            And I'm a{" "}
            <span className="text-blue-400 font-semibold">Frontend Developer</span>
          </h2>
          <p className="text-gray-300 max-w-xl mx-auto md:mx-0">
            As a skilled Frontend developer, I am dedicated to turning ideas
            into innovative web applications. Explore my latest projects and
            articles, showcasing my expertise in React.js and web development.
          </p>
          <div className="flex justify-center md:justify-start gap-4 text-lg">
            <a
              href="mailto:mubarak2921@gmail.com"
              className="p-2 rounded-full border border-gray-500 hover:border-green-600 hover:text-green-600 transition">
            <HiOutlineMail />
            </a>
            <a
              href="https://www.instagram.com/smiley_tom_63/?next=%2F"
              target="_blank"
              className="p-2 rounded-full border border-gray-500 hover:border-pink-400 hover:text-pink-400 transition">
              <FaInstagram />
            </a>
            <a
              href="https://github.com/Mubarak2927"
              target="_blank"
              className="p-2 rounded-full border border-gray-500 hover:border-gray-300 hover:text-gray-300 transition">
              <FaGithub />
            </a>
            <a
              href="https://www.linkedin.com/in/mubarak-mohamed-184280338/"
              target="_blank"
              className="p-2 rounded-full border border-gray-500 hover:border-blue-600 hover:text-blue-600 transition">
              <FaLinkedin />
            </a>
          </div>
          <div className="flex gap-3 justify-center md:justify-start">
            <button className="mt-6 px-6 py-2 rounded-full bg-blue-500 hover:bg-blue-800 hover:scale-105 text-white font-medium shadow-lg transition">
              <a href="/Resume">Resume</a>
            </button>
            <button className="mt-6 px-6 py-2 rounded-full bg-blue-500 hover:bg-blue-800 hover:scale-105 text-white font-medium shadow-lg transition">
              <a href="tel:+917397072910">Contact Me</a>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LandingPage;
