// imports of media icons
import React from "react";
import { FaLinkedinIn, FaGithub } from "react-icons/fa";
import {
  SiTailwindcss,
  SiFigma,
  SiNextdotjs,
  SiJavascript,
  SiMongodb,
  SiNodedotjs,
  SiMysql,
  SiTypescript,
  SiStyledcomponents,
  SiHtml5,
  SiCss3,
  SiReact,
} from "react-icons/si";
const Media = () => {
  return (
    <div className="flex flex-col flex-wrap justify-between gap-6">
      <div>
        <h2 className="mb-4 text-base uppercase font-titleFont">Find me in</h2>
        <div className="flex gap-4">
          <span className="bannerIcon">
            <a
              href="www.linkedin.com/in/muhammad-haider-a14774205"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="bannerIcon">
                <FaLinkedinIn />
              </span>
            </a>
          </span>
          <a
            href="https://github.com/Haiderarswift"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="bannerIcon">
              <FaGithub />
            </span>
          </a>
        </div>
      </div>
      <div>
        <h2 className="mb-4 text-base uppercase font-titleFont">
          BEST SKILL ON
        </h2>
        <div className="flex flex-wrap gap-4">
          <span className="bannerIcon">
            <SiReact />
          </span>
          <span className="bannerIcon">
            <SiNextdotjs />
          </span>
          <span className="bannerIcon">
            <SiTailwindcss />
          </span>
          <span className="bannerIcon">
            <SiFigma />
          </span>
          <span className="bannerIcon">
            <SiJavascript />
          </span>
          <span className="bannerIcon">
            <SiMongodb />
          </span>
          <span className="bannerIcon">
            <SiNodedotjs />
          </span>
          <span className="bannerIcon">
            <SiMysql />
          </span>
          <span className="bannerIcon">
            <SiTypescript />
          </span>
          <span className="bannerIcon">
            <SiStyledcomponents />
          </span>
          <span className="bannerIcon">
            <SiHtml5 />
          </span>
          <span className="bannerIcon">
            <SiCss3 />
          </span>
        </div>
      </div>
    </div>
  );
};

export default Media;
