/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { useState, useEffect, useCallback, type MouseEvent } from "react";
import NavLike from "./NavLike";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  const navLinks = [
    { name: "关于我", href: "#about", id: "about" },
    { name: "我的文章", href: "#articles", id: "articles" },
    { name: "我的生活", href: "#works", id: "works" },
    { name: "联系我", href: "#contact", id: "contact" },
  ];

  const handleScroll = useCallback(() => {
    setScrolled(window.scrollY > 20);

    const sections = ["about", "articles", "works", "contact"];
    const scrollY = window.scrollY + 120;

    let current = "home";
    for (const id of sections) {
      const el = document.getElementById(id);
      if (el && el.offsetTop <= scrollY) {
        current = id;
      }
    }
    setActiveSection(current);
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  const handleNavClick = (e: MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setActiveSection(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-50 flex justify-center p-6 pointer-events-none">
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`pointer-events-auto flex items-center justify-between px-8 py-4 rounded-full transition-all duration-500 border ${
          scrolled
            ? "bg-white/80 backdrop-blur-md border-gray-200/50 shadow-lg w-full max-w-3xl"
            : "bg-transparent border-transparent w-full max-w-7xl"
        }`}
      >
        <div className="flex items-center gap-1">
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, "home")}
            className={`text-2xl font-bold tracking-tighter cursor-pointer ${
              scrolled ? "text-gray-900" : "text-white"
            }`}
          >
            谢泓飞的人生空间
          </a>
          <NavLike scrolled={scrolled} />
        </div>

        <div className="hidden md:flex items-center gap-3">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.id)}
              className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                activeSection === link.id
                  ? scrolled
                    ? "bg-gray-900 text-white shadow-md"
                    : "bg-white text-gray-900 shadow-md"
                  : scrolled
                    ? "text-gray-600 hover:text-gray-900 hover:bg-gray-100"
                    : "text-white/80 hover:text-white hover:bg-white/10"
              }`}
            >
              {link.name}
            </a>
          ))}
        </div>

        <button
          className="md:hidden"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? (
            <X className={scrolled ? "text-gray-900" : "text-white"} />
          ) : (
            <Menu className={scrolled ? "text-gray-900" : "text-white"} />
          )}
        </button>
      </motion.div>

      {isOpen && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="absolute top-24 left-6 right-6 bg-white rounded-3xl p-8 shadow-2xl md:hidden flex flex-col space-y-6 z-50 pointer-events-auto border border-gray-100"
        >
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => {
                 setIsOpen(false);
                 handleNavClick(e, link.id);
               }}
              className="text-2xl font-semibold text-gray-900"
            >
              {link.name}
            </a>
          ))}
        </motion.div>
      )}
    </nav>
  );
}
