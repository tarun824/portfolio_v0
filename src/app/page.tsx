"use client";

import FooterComponent from "@/components/footer/FooterComponent";
import EducationComponent from "@/components/landing-page/education/EducationComponent";
import ExperienceComponent from "@/components/landing-page/experience/ExperienceComponent";
import HeadingWithSubtitle from "@/components/landing-page/HeadingWithSubtitle";
import FAQComponent from "@/components/landing-page/FAQComponent";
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
  const faqSection = useRef<HTMLDivElement>(null!);
  const [resumeOpen, setResumeOpen] = useState(false);

  useSectionTracking();

  return (
    <div className="flex flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-[#4FC3F7] focus:px-4 focus:py-2 focus:font-inter-sans focus:text-sm focus:font-semibold focus:text-black"
      >
        Skip to main content
      </a>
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
      <main id="main-content">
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
        <HeadingWithSubtitle
          heading="FAQ"
          subTitle="Quick answers about my work and experience"
          sectionScroll={faqSection}
          sectionName="faq"
        />
        <FAQComponent />
      </main>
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
