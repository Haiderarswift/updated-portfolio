import React from "react";
import Title from "../layouts/Title";
import {
  projectOne,
  projectTwo,
  projectThree,
  projectFour,
  projectFive,
  projectSix,
} from "../../assets/index";
import ProjectsCard from "./ProjectsCard";

const Projects = () => {
  return (
    <section
      id="projects"
      className="w-full py-20 border-b-[1px] border-b-black"
    >
      <div className="flex items-center justify-center text-center">
        <Title
          title="VISIT MY PORTFOLIO AND KEEP YOUR FEEDBACK"
          des="My Projects"
        />
      </div>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3 xl:gap-14">
        <ProjectsCard
          title="Fancentrale"
          des="Fancentrale is an all-in-one platform where creators share exclusive content, connect with their audience, and grow their brand, while fans enjoy a personalized, interactive experience. From premium posts and live interactions to seamless payments and rewards, Fancentrale brings fans and creators together in one vibrant community, making engagement simple, rewarding, and fun."
          src={projectOne}
          githubLink="https://github.com/Haiderarswift"
          liveLink="https://fancentrale.com"
        />
        <ProjectsCard
          title="Fancentrale Admin"
          des="Fancentrale is an all-in-one platform where creators share exclusive content, connect with their audience, and grow their brand, while fans enjoy a personalized, interactive experience. From premium posts and live interactions to seamless payments and rewards, Fancentrale brings fans and creators together in one vibrant community, making engagement simple, rewarding, and fun."
          src={projectTwo}
          githubLink="https://github.com/Haiderarswift"
          liveLink="https://fan-admin-frontend.vercel.app/admin"
        />
        <ProjectsCard
          title="Solvgard App"
          des="SolveGard is a smart, all-in-one solution hub for managing tasks, solving problems, and boosting productivity. It offers organized workflows, collaboration tools, and secure cloud storage. Whether for personal goals or team projects, SolveGard helps turn challenges into actionable solutions, ensuring clarity, efficiency, and measurable success anytime, anywhere."
          src={projectThree}
          githubLink="https://github.com/Haiderarswift"
          liveLink="https://solvrex.vercel.app/organization/dashboard"
        />
        <ProjectsCard
          title="Notes App"
          des="An intuitive notes app that makes creating, organizing, and finding notes effortless. With smart categorization, quick search, and cloud sync, it ensures your ideas are always accessible. Designed for productivity, it streamlines note-taking and organization, helping you capture, store, and retrieve information anytime, anywhere with ease."
          src={projectFour}
          githubLink="https://github.com/Haiderarswift"
          liveLink="https://notes-website-olive.vercel.app"
        />
        <ProjectsCard
          title="EvictNow App"
          des="A robust portal tailored for higher education institutions.
          It facilitates course scheduling, faculty coordination, student information
          management, and streamlines day-to-day administrative tasks."
          src={projectFive}
          githubLink="https://github.com/Haiderarswift"
          liveLink="https://evictnow-frontend.vercel.app"
        />
        <ProjectsCard
          title="E-Commerce App"
          des="A feature-rich Learning Management System (LMS) designed to enhance
           online education. It offers interactive course
           materials, real-time progress tracking, assessments, and comprehensive reporting
           for educators."
          src={projectSix}
          githubLink="https://github.com/Haiderarswift"
          liveLink="https://e-commerce-website-ten-coral.vercel.app"
        />
      </div>
    </section>
  );
};

export default Projects;
