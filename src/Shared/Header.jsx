import React, { useState } from "react";
import { TiThMenu } from "react-icons/ti";
import { IoMdClose } from "react-icons/io";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="w-full sticky top-0 z-50">
      <header className="w-full flex justify-between items-center px-6 py-4 bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 text-white shadow-md h-16 md:h-20">
        <div className="flex items-center gap-2">
          <div className="w-12 h-12 flex items-center justify-center rounded-full bg-gradient-to-tr from-blue-500 to-purple-600 text-white font-extrabold text-lg shadow-lg">
            <a href="/">MM</a>
          </div>
          <span className="hidden md:inline font-serif font-semibold text-lg">
            Mubarak Mohamed
          </span>
        </div>
        <nav className="hidden md:flex gap-8 font-medium text-sm">
          {["Home", "About", "Projects", "Experiences"].map((item, i) => (
            <a
              key={i}
              href={`/${item === "Home" ? "" : item}`}
              className="relative group">
              {item}
              <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-blue-500 transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}
        </nav>

        <div className="md:hidden">
          <button onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <IoMdClose size={28} /> : <TiThMenu size={28} />}
          </button>
        </div>
      </header>

      <div
        className={`md:hidden overflow-hidden transition-all duration-500 ease-in-out ${
          menuOpen ? "max-h-96" : "max-h-0"
        }`} >
        <div className="flex flex-col items-center gap-6 py-6 bg-gray-800 text-white shadow-md">
          {["Home", "About", "Projects", "Experiences"].map((item, i) => (
            <a
              key={i}
              href={`/${item === "Home" ? "" : item}`}
              className="text-lg font-medium hover:text-blue-500 transition"
              onClick={() => setMenuOpen(false)}>
              {item}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Header;