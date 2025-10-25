"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  FaLinkedinIn,
  FaFacebook,
  FaTwitter,
  FaInstagram,
} from "react-icons/fa";
import useMenuAnim from "@/hooks/useMenuAnim";
import FadeInDown from "@/components/ui/FadeInDown";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { menuRef, leftColRef, rightColRef, isAnimating } = useMenuAnim({
    isMenuOpen,
  });

  const toggleMenu = () => {
    // Prevent toggle during animation
    if (isAnimating) return;
    setIsMenuOpen((prev) => !prev);
  };

  return (
    <>
      <header className="mix-blend-difference pointer-events-none fixed top-0 left-0 w-full z-50 font-sans py-6 bg-transparent text-white">
        <div className="w-[90%] sm:w-[calc(100%-2rem)] mx-auto flex justify-between items-center">
          <FadeInDown>
            <Link href="/" className="pointer-events-auto">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                id="Ebene_1"
                width="176.39mm"
                height="130.4mm"
                viewBox="0 0 500 369.64"
                className="size-12"
              >
                <defs>
                  <style
                    dangerouslySetInnerHTML={{ __html: ".cls-1{fill:#fff;}" }}
                  />
                </defs>
                <path
                  className="cls-1"
                  d="M278.03,37.04c-.19,86.28-.39,172.55-.58,258.83-21.45-.04-42.9-.08-64.35-.13-.14-30.8-.28-61.6-.43-92.41-46.21,55.43-92.42,110.87-138.64,166.3H0C92.68,258.77,185.35,147.91,278.03,37.04Z"
                />
                <path
                  className="cls-1"
                  d="M499.76,369.64h-73.77c-43.32-58.61-86.64-117.23-129.96-175.84C339.37,129.21,382.71,64.61,426.06.02c24.65,0,49.29-.02,73.94-.02-43.41,64.98-86.82,129.97-130.22,194.95,43.33,58.23,86.66,116.46,129.98,174.68Z"
                />
              </svg>
            </Link>
          </FadeInDown>

          <FadeInDown>
            <button
              onClick={toggleMenu}
              className="relative pointer-events-auto cursor-pointer w-8 h-8 flex flex-col items-center justify-center gap-1 group z-50"
              aria-label="Toggle menu"
              disabled={isAnimating}
            >
              {/* Top Line */}
              <span
                className={`block w-8 h-0.5 bg-white transition-all duration-300 ease-in-out origin-center ${
                  isMenuOpen ? "rotate-45 translate-y-[3px]" : ""
                }`}
              />
              {/* Bottom Line */}
              <span
                className={`block w-8 h-0.5 bg-white transition-all duration-300 ease-in-out origin-center ${
                  isMenuOpen ? "-rotate-45 -translate-y-[3px]" : ""
                }`}
              />
            </button>
          </FadeInDown>
        </div>
      </header>

      <div
        ref={menuRef}
        className={`font-sans fixed z-40 top-0 left-0 w-full h-screen bg-black overflow-hidden transition-all duration-500 ease-in-out ${
          isMenuOpen ? "pointer-events-auto" : "pointer-events-none"
        }`}
        style={{ clipPath: "inset(0 0 100% 0)" }} // Initially hidden
      >
        <div className="grid py-[6rem] items-center h-full">
          <div className="flex max-md:flex-col w-[90%] max-w-7xl md:w-4/5 mx-auto justify-between md:p-5">
            {/* Left Column: Pages and Social Links */}
            <div
              ref={leftColRef}
              className="max-md:flex-1 text-[clamp(2.4rem,calc(0.65rem+5.6vw),5.2rem)] flex flex-col gap-[.15em] md:gap-[.35em]"
            >
              <a
                href="/"
                className="max-md:mt-auto cursor-pointer leading-tight md:leading-none font-[590] text-white transition-all duration-500 ease hover:tracking-[.5rem] hover:text-[#e06100]"
              >
                Home
              </a>
              <a
                href="/projects"
                className="cursor-pointer leading-tight md:leading-none font-[590] text-white transition-all duration-500 ease hover:tracking-[.5rem] hover:text-[#e06100]"
              >
                Projects
              </a>
              <a
                href="/contact"
                className="cursor-pointer leading-tight md:leading-none font-[590] text-white transition-all duration-500 ease hover:tracking-[.5rem] hover:text-[#e06100]"
              >
                Contact
              </a>
              <div className="flex text-[clamp(2.4rem,calc(0.65rem+5.6vw),5.2rem)] md:text-lg gap-4 mt-[.6em] max-md:gap-[5vw]">
                <a
                  href="#"
                  className="cursor-pointer text-white p-2 max-md:text-[.5em] transition-colors duration-500 ease hover:bg-white hover:text-black"
                  aria-label="LinkedIn"
                >
                  <FaLinkedinIn />
                </a>
                <a
                  href="#"
                  className="cursor-pointer text-white p-2 max-md:text-[.5em] transition-colors duration-500 ease hover:bg-white hover:text-black"
                  aria-label="Facebook"
                >
                  <FaFacebook />
                </a>
                <a
                  href="#"
                  className="cursor-pointer text-white p-2 max-md:text-[.5em] transition-colors duration-500 ease hover:bg-white hover:text-black"
                  aria-label="Twitter"
                >
                  <FaTwitter />
                </a>
                <a
                  href="#"
                  className="cursor-pointer text-white p-2 max-md:text-[.5em] transition-colors duration-500 ease hover:bg-white hover:text-black"
                  aria-label="Instagram"
                >
                  <FaInstagram />
                </a>
              </div>
            </div>

            {/* Right Column: Image */}
            <div
              ref={rightColRef}
              className="max-md:mt-[max(2rem,5vh)] max-md:min-h-[10.375rem] max-md:max-h-[25vh] max-md:flex-1 md:w-1/2 relative rounded overflow-hidden"
            >
              <img
                src="/images/Image-menu.webp"
                alt="Example"
                className="w-full h-full object-cover object-center absolute top-0 left-0"
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
