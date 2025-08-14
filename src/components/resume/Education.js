import React from "react";
import { motion } from "framer-motion";
import ResumeCard from "./ResumeCard";

// renamed the component to Education
// This component displays education and job experience in two sections: Education Quality and Job Experience.
const Education = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, transition: { duration: 0.5 } }}
      className="flex flex-col w-full gap-10 lgl:flex-row lgl:gap-20"
    >
      {/* part one */}
      <div>
        <div className="flex flex-col gap-4 py-6 lgl:py-12 font-titleFont">
          <p className="text-sm text-designColor tracking-[4px]">20015 - 2023</p>
          <h2 className="text-3xl font-bold md:text-4xl">Education Quality</h2>
        </div>
        <div className="mt-6 lgl:mt-14 w-full h-[1000px] border-l-[6px] border-l-black border-opacity-30 flex flex-col gap-10">
          <ResumeCard
            title="Bachelor In Computer Science"
            subTitle="Government College University Faisalabad (GCUF) (2019 - 2023)"
            result="3.45/4"
            des="During my Bachelor’s degree in Computer Science at Government College University Faisalabad, I developed a strong foundation in programming, algorithms, data structures, and software engineering principles. The program combined theoretical concepts with practical applications, covering areas such as database management, computer networks, web and mobile application development, and emerging technologies. Through hands-on projects, research work, and collaborative assignments, I honed my problem-solving abilities, analytical thinking, and teamwork skills. This academic journey equipped me with the technical expertise and adaptability needed to excel in the rapidly evolving field of technology."
          />
          <ResumeCard
            title="Intermediate in Computer Science"
            subTitle="Government Post Graduate College of Science (2017 - 2019)"
            result="588/1100"
            des="Completed my Intermediate in Computer Science with a focus on foundational programming, mathematics, and logical problem-solving skills. The coursework provided a strong base in computer fundamentals, algorithms, and data handling, preparing me for advanced studies in technology and software development."
          />
          <ResumeCard
            title="Matriculation"
            subTitle="Madina Public High School (2015 - 2016)"
            result="901/1100"
            des="My secondary school education at Madina Public High School provided me with a solid foundation in various subjects, fostering critical thinking and analytical skills. The curriculum emphasized a well-rounded approach to learning, encouraging participation in extracurricular activities and community service. This holistic educational experience not only prepared me for future academic pursuits but also instilled values of discipline, teamwork, and leadership. The supportive environment and dedicated faculty played a crucial role in shaping my character and aspirations."
          />
        </div>
      </div>
    </motion.div>
  );
};

export default Education;
