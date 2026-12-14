import React, { useState } from "react";
import Reveal from "../Components/Reveal";
import PageSectionHeader from "../Components/PageSectionHeader";
import { AnimatePresence, motion } from "framer-motion";
import { TiltCard } from "../Components/Motion";

function Projects() {
  const [selectedCategory, setSelectedCategory] = useState('Web');

  const categories = [
    { id: 1, text: 'Web' },
    { id: 2, text: 'Desktop' },
    { id: 3, text: 'Mobile' },
    { id: 4, text: 'Design' },
  ];

  const projects = [
    { // ----------------------------------------------------------------- Web
      id: 1,
      title: 'Assortment Bible',
      icon: 'globe-outline',
      image: "/Images/Projects/assortment-bible.webp",
      category: 'Web',
      stacks: ["React.js", "Tailwind CSS", "Node.js", "Express.js", "MSSQL"],
      link: '',
    },
    {
      id: 2,
      title: 'Personal Portfolio',
      icon: 'globe-outline',
      image: "/Images/Projects/personal-portfolio.webp",
      category: 'Web',
      stacks: ["React.js", "Tailwind CSS", "Netlify"],
      link: 'https://rainiercondebarbacena.netlify.app/',
    },    
    {
      id: 3,
      title: 'Weather App',
      icon: 'globe-outline',
      image: "/Images/Projects/weather-wise.webp",
      category: 'Web',
      stacks: ["React.js", "Tailwind CSS", "Netlify"],
      link: 'https://rainier-weatherapp.netlify.app/',
    },
    {
      id: 4,
      title: 'TODO List',
      icon: 'globe-outline',
      image: "/Images/Projects/todo-list.webp",
      category: 'Web',
      stacks: ["React.js", "CSS", "Netlify"],
      link: 'https://rainier-todolist.netlify.app/',
    },
    {
      id: 5,
      title: 'Transfer Releasing (Out)',
      icon: 'globe-outline',
      image: "/Images/Projects/online-trfout.webp",
      category: 'Web',
      stacks: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
      link: '',
    },
    {
      id: 6,
      title: 'CCRAS Automation',
      icon: 'globe-outline',
      image: "/Images/Projects/ccras.webp",
      category: 'Web',
      stacks: ["HTML, CSS", "JavaScript", "PHP", "MySQL"],
      link: '',
    },
    {
      id: 7,
      title: 'Online MPV',
      icon: 'globe-outline',
      image: "/Images/Projects/online-mpv.webp",
      category: 'Web',
      stacks: ["HTML, CSS", "JavaScript", "PHP", "MySQL"],
      link: '',
    },
    {
      id: 8,
      title: 'COVIK Tabaco',
      icon: 'globe-outline',
      image: "/Images/Projects/covik-tabaco.webp",
      category: 'Web',
      stacks: ["HTML, CSS", "JavaScript", "JQuery", "PHP", "MySQL"],
      link: '',
    },
    { // ----------------------------------------------------------------- Desktop
      id: 9,
      title: 'Price Verifier - VCO',
      icon: 'desktop-outline',
      image: "/Images/Projects/price-verifier.webp",
      category: 'Desktop',
      stacks: ["VB.NET"],
      link: '',
    },
    {
      id: 10,
      title: 'EJ - PDF to Excel',
      icon: 'desktop-outline',
      image: "/Images/Projects/ej.webp",
      category: 'Desktop',
      stacks: ["VB.NET"],
      link: '',
    },
    {
      id: 11,
      title: 'Smart EOD Utility',
      icon: 'desktop-outline',
      image: "/Images/Projects/smart-eod.webp",
      category: 'Desktop',
      stacks: ["C#", "WinForms"],
      link: '',
    },
    {
      id: 12,
      title: 'Customer Down File Utility',
      icon: 'desktop-outline',
      image: "/Images/Projects/downfile.webp",
      category: 'Desktop',
      stacks: ["C#"],
      link: '',
    },
    {
      id: 13,
      title: 'Salary Deduction Posting',
      icon: 'desktop-outline',
      image: "/Images/Projects/batch-posting.webp",
      category: 'Desktop',
      stacks: ["Laravel", "Batch file"],
      link: '',
    },    
    { // ----------------------------------------------------------------- Mobile
      id: 14,
      title: 'E - Inventory Management System',
      icon: 'phone-portrait-outline',
      image: "/Images/Projects/e-ims.webp",
      category: 'Mobile',
      stacks: [".NET MAUI", "Node.js", "Express.js", "MSSQL"],
      link: '',
    },
    {
      id: 15,
      title: 'Transfer Releasing Android',
      icon: 'phone-portrait-outline',
      image: "/Images/Projects/android-trfout.webp",
      category: 'Mobile',
      stacks: ["C#", "Xamarin"],
      link: '',
    },
    {
      id: 16,
      title: 'Mobile Price Verifier',
      icon: 'phone-portrait-outline',
      image: "/Images/Projects/android-mpv.webp",
      category: 'Mobile',
      stacks: ["C#", "Xamarin"],
      link: '',
    },
    {
      id: 17,
      title: 'Tic Tac Toe Game',
      icon: 'phone-portrait-outline',
      image: "/Images/Projects/tic-tac-toe.webp",
      category: 'Mobile',
      stacks: ["Java", "GUI"],
      link: '',
    }, 
    { // ----------------------------------------------------------------- Design
      id: 18,
      title: 'PRIMOZ Logo',
      icon: 'brush-outline',
      image: "/Images/Projects/primoz-logo.webp",
      category: 'Design',
      stacks: ["Inkscape"],
      link: "/Images/Projects/primoz-logo.svg",
    },
    {
      id: 19,
      title: '60th Birthday Logo',
      icon: 'brush-outline',
      image: "/Images/Projects/60th-bday.webp",
      category: 'Design',
      stacks: ["Inkscape"],
      link: "/Images/Projects/60th-bday.svg",
    },
    {
      id: 20,
      title: 'Game Avatar',
      icon: 'brush-outline',
      image: "/Images/Projects/master-rain.webp",
      category: 'Design',
      stacks: ["Inkscape"],
      link: "/Images/Projects/master-rain.png",
    },
    {
      id: 21,
      title: 'BAPA Logo',
      icon: 'brush-outline',
      image: "/Images/Projects/bapa-logo.webp",
      category: 'Design',
      stacks: ["Inkscape"],
      link: '',
    },
  ]
  
  const isContain = (category) => category === 'Mobile' || category === 'Design';
  const countFor = (category) => projects.filter((p) => p.category === category).length;
  const shown = projects.filter((project) => project.category === selectedCategory);

  const linkLabel = (project) => {
    if (!project.link) return null;
    return project.category === 'Design' ? 'View design' : 'Live demo';
  };

  return (
    <div id="projects-sec" className="relative">
      <div className="min-h-screen pb-16 lg:-mt-16 lg:pt-16 text-h dark:text-white transition-colors duration-300">
        <br /><br />
        <Reveal distance={50}>
          <p className="text-center text-xs font-bold uppercase tracking-[0.2em] text-heat dark:text-pro">Portfolio</p>
          <div className="pt-2">
            <PageSectionHeader
              title="My"
              subtitle="Projects"
              textColor="text-oxford dark:text-b"
              subtextColor="text-heat dark:text-pro"
            />
          </div>
          <p className="mx-auto max-w-xl px-6 pt-3 text-center text-sm sm:text-base text-f dark:text-a">
            Systems I built for real business operations, plus a few side projects and designs.
          </p>
        </Reveal>

        <Reveal distance={30}>
          <div className="flex justify-center px-4 pt-8">
            <div role="tablist" aria-label="Project categories" className="flex justify-center gap-0.5 sm:gap-1 rounded-full border border-aa dark:border-g bg-white/80 dark:bg-g/60 p-1.5 shadow-sm backdrop-blur">
              {categories.map((category) => {
                const active = selectedCategory === category.text;
                return (
                  <button
                    key={category.id}
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(category.text)}
                    className={`relative flex items-center gap-2 rounded-full px-3 sm:px-5 py-2 text-sm font-bold transition-colors duration-300 ${active ? 'text-white' : 'text-f dark:text-a hover:text-oxford dark:hover:text-white'}`}
                  >
                    {active && (
                      <motion.span
                        layoutId="project-tab-pill"
                        className="absolute inset-0 rounded-full bg-oxford dark:bg-c"
                        transition={{ type: 'spring', stiffness: 400, damping: 34 }}
                      />
                    )}
                    <span className="relative">{category.text}</span>
                    <span className={`relative hidden sm:inline rounded-full px-1.5 text-[11px] leading-5 ${active ? 'bg-white/20' : 'bg-aa dark:bg-h'}`}>
                      {countFor(category.text)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-4 sm:px-8 pt-10 md:grid-cols-2 xl:grid-cols-3 lg:gap-8">
          <AnimatePresence mode="popLayout">
            {shown.map((project, i) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 30, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.2 } }}
                transition={{ duration: 0.45, delay: Math.min(i, 8) * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="h-full"
              >
                <TiltCard max={4} className="h-full rounded-2xl">
                  <article className="project-card group flex h-full flex-col overflow-hidden rounded-2xl border border-aa dark:border-g bg-white dark:bg-g shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-heat/40 dark:hover:border-pro/40">
                    <div className={`relative aspect-[16/10] overflow-hidden ${isContain(project.category) ? 'bg-white' : 'bg-aa dark:bg-h'}`}>
                      <img
                        className={`project-img h-full w-full object-cover ${isContain(project.category) ? 'object-center' : 'object-top'}`}
                        src={project.image}
                        alt={`${project.title} screenshot`}
                        loading="lazy"
                      />
                      <span className="absolute left-3 top-3 flex items-center gap-1.5 rounded-full bg-white/90 dark:bg-h/90 px-3 py-1 text-xs font-bold text-oxford dark:text-white shadow-sm backdrop-blur">
                        <ion-icon name={project.icon}></ion-icon>
                        {project.category}
                      </span>
                      {project.link && (
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${linkLabel(project)}: ${project.title}`}
                          className="absolute inset-0 flex items-end justify-end bg-gradient-to-t from-black/50 via-black/0 to-transparent p-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100 focus:opacity-100"
                        >
                          <span className="flex items-center gap-1 rounded-full bg-white px-3 py-1.5 text-xs font-bold text-oxford shadow">
                            {linkLabel(project)}
                            <ion-icon name="arrow-forward-outline"></ion-icon>
                          </span>
                        </a>
                      )}
                    </div>

                    <div className="flex flex-1 flex-col gap-4 p-5">
                      <h2 className="my-name text-lg leading-snug text-h dark:text-white">{project.title}</h2>
                      <ul className="flex flex-wrap gap-1.5" aria-label="Tech stack">
                        {project.stacks.map((stack) => (
                          <li key={stack} className="rounded-full bg-aa dark:bg-h px-2.5 py-1 text-xs font-bold text-g dark:text-a">
                            {stack}
                          </li>
                        ))}
                      </ul>
                      <div className="mt-auto flex items-center justify-between border-t border-aa dark:border-h pt-4 text-sm font-bold">
                        {project.link ? (
                          <a
                            href={project.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="link-arrow flex items-center gap-1.5 text-oxford dark:text-b hover:text-heat dark:hover:text-pro transition-colors duration-300"
                          >
                            {linkLabel(project)}
                            <ion-icon name="open-outline"></ion-icon>
                          </a>
                        ) : (
                          <span className="flex items-center gap-1.5 text-f dark:text-a">
                            <ion-icon name="lock-closed-outline"></ion-icon>
                            Private project
                          </span>
                        )}
                      </div>
                    </div>
                  </article>
                </TiltCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}

export default Projects;
