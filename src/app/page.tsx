"use client";

import FooterComponent from "@/components/footer/FooterComponent";
import EducationComponent from "@/components/landing-page/education/EducationComponent";
import ExperienceComponent from "@/components/landing-page/experience/ExperienceComponent";
import HeadingWithSubtitle from "@/components/landing-page/HeadingWithSubtitle";
import MainContent from "@/components/landing-page/MainContent";
import ProjectComponent from "@/components/landing-page/projects/ProjectComponent";
import SkillComponent from "@/components/landing-page/skills/SkillComponent";
import Navbar from "@/components/navbar/Navbar";
import ResumeModal from "@/components/ResumeModal";
import { useSectionTracking } from "@/hooks/useSectionTracking";
import { useRef, useState } from "react";

export default function Home() {
  const homeSection = useRef<HTMLDivElement>(null!);
  const educationSection = useRef<HTMLDivElement>(null!);
  const experienceSection = useRef<HTMLDivElement>(null!);
  const skillsSection = useRef<HTMLDivElement>(null!);
  const projectSection = useRef<HTMLDivElement>(null!);
  const [resumeOpen, setResumeOpen] = useState(false);

  useSectionTracking();

  return (
    <div className="flex flex-col">
      <Navbar
        refs={{
          homeSection: homeSection,
          educationSection: educationSection,
          experienceSection: experienceSection,
          skillsSection: skillsSection,
          projectSection: projectSection,
        }}
        onViewResume={() => setResumeOpen(true)}
      />
      <div ref={homeSection}></div>
      <MainContent onViewResume={() => setResumeOpen(true)} />
      <div className="h-[70px]"></div>
      <HeadingWithSubtitle
        heading="Education"
        sectionScroll={educationSection}
        sectionName="education"
        subTitle="Uncover my academic strengths"
      />
      <EducationComponent />
      <HeadingWithSubtitle
        heading="Experience"
        subTitle="Explore my professional milestones"
        sectionScroll={experienceSection}
        sectionName="experience"
      />

      <ExperienceComponent />

      <HeadingWithSubtitle
        heading="Skills & Abilities"
        subTitle="Explore the expertise I bring to the table"
        sectionScroll={skillsSection}
        sectionName="skills"
      />
      <SkillComponent />
      <HeadingWithSubtitle
        heading="Projects"
        subTitle="Some of my Work"
        sectionScroll={projectSection}
        sectionName="projects"
      />
      <ProjectComponent />
      <FooterComponent
        refs={{
          homeSection: homeSection,
          educationSection: educationSection,
          experienceSection: experienceSection,
          skillsSection: skillsSection,
          projectSection: projectSection,
        }}
      />
      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}
