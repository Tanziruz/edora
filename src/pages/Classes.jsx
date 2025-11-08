import React from "react";
import Subjects from "../components/Subjects";
import Class from "../components/Class";
import ClassHero from "../components/ClassHero";
import Courses from "../components/Courses";
import Results from "../components/Results";
import "./Classes.css";

const Classes = () => {
  return (
    <div className="classes-page">
      <ClassHero />
      <Class />
      <Courses />
      <Results />
      <Subjects />
    </div>
  );
};

export default Classes;
