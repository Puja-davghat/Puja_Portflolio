import React, { useState, useEffect } from 'react';
import api from '../services/api';
import {
  fallbackProfile,
  fallbackProjects,
  fallbackSkills,
  fallbackExperience,
  fallbackEducation,
  fallbackCertificates,
  fallbackPublications
} from '../data/fallbackData';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { Hero } from '../components/sections/Hero';
import { About } from '../components/sections/About';
import { Skills } from '../components/sections/Skills';
import { Projects } from '../components/sections/Projects';
import { Experience } from '../components/sections/Experience';
import { Education } from '../components/sections/Education';
import { Certificates } from '../components/sections/Certificates';
import { Publications } from '../components/sections/Publications';
import { GitHubStats } from '../components/sections/GitHubStats';
import { Contact } from '../components/sections/Contact';

export const Home = () => {
  const [profile, setProfile] = useState(fallbackProfile);
  const [projects, setProjects] = useState(fallbackProjects);
  const [skillsGrouped, setSkillsGrouped] = useState(fallbackSkills);
  const [experience, setExperience] = useState(fallbackExperience);
  const [education, setEducation] = useState(fallbackEducation);
  const [certificates, setCertificates] = useState(fallbackCertificates);

  useEffect(() => {
    // Asynchronously fetch fresh data from API to keep UI updated
    const loadData = async () => {
      try {
        const [profileRes, projectsRes, skillsRes, expRes, eduRes, certRes] = await Promise.allSettled([
          api.get('/profile'),
          api.get('/projects'),
          api.get('/skills'),
          api.get('/experience'),
          api.get('/education'),
          api.get('/certificates')
        ]);

        if (profileRes.status === 'fulfilled' && profileRes.value?.data) {
          setProfile(profileRes.value.data);
        }
        if (projectsRes.status === 'fulfilled' && Array.isArray(projectsRes.value?.data)) {
          setProjects(projectsRes.value.data);
        }
        if (skillsRes.status === 'fulfilled' && skillsRes.value?.data?.grouped) {
          setSkillsGrouped(skillsRes.value.data.grouped);
        }
        if (expRes.status === 'fulfilled' && Array.isArray(expRes.value?.data)) {
          setExperience(expRes.value.data);
        }
        if (eduRes.status === 'fulfilled' && Array.isArray(eduRes.value?.data)) {
          setEducation(eduRes.value.data);
        }
        if (certRes.status === 'fulfilled' && Array.isArray(certRes.value?.data)) {
          setCertificates(certRes.value.data);
        }
      } catch (err) {
        console.info('Using high-fidelity offline fallback dataset.');
      }
    };

    loadData();
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-surface-light dark:bg-surface-dark transition-colors">
      <Navbar />
      <main id="main-content" className="flex-grow">
        <Hero profile={profile} />
        <About profile={profile} />
        <Skills skillsGrouped={skillsGrouped} />
        <Projects projects={projects} />
        <Experience experience={experience} />
        <Education education={education} />
        <Certificates certificates={certificates} />
        <GitHubStats />
        <Contact profile={profile} />
      </main>
      <Footer />
    </div>
  );
};
