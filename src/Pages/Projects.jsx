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
  
  const stackButtonClick = (category) => {
    setSelectedCategory(category);
  };

  return (
    <div id="projects-sec" className="relative">
      <div className="min-h-screen pb-8 lg:-mt-16 lg:pt-16 font-bold text-h dark:text-white transition-colors duration-300">
        <br /><br />
        <Reveal distance={50}>
          <PageSectionHeader  
            icon="bug"
            title="My"
            subtitle="Projects"
            textColor="text-oxford dark:text-b"
            subtextColor="text-heat dark:text-pro"
          />
        </Reveal>
        <br />
        <div className="grid place-content-center">
          <Reveal distance={50}>
            <div className="w-fit md:px-8 xs:px-2 py-2 flex md:gap-8 xs:gap-1 justify-center rounded-lg">
              {categories.map((category) => (
                <button
                key={category.id}
                onClick={() => stackButtonClick(category.text)}
                className={`relative pb-1 px-4 xs:px-2 cursor-pointer transition-colors duration-300 ${selectedCategory === category.text ? 'text-heat dark:text-pro' : 'text-g dark:text-a font-medium hover:text-heat dark:hover:text-pro'}`} >
                  {category.text}
                  {selectedCategory === category.text && (
                    <motion.span
                      layoutId="project-tab-underline"
                      className="absolute left-0 right-0 -bottom-0.5 h-0.5 rounded-full bg-heat dark:bg-pro"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    />
                  )}
                </button>
              ))}
            </div>
          </Reveal>
        </div>
        <div className="grid xl:grid-cols-3 lg:grid-cols-2 xs:grid-cols-1 gap-10 py-10 md:px-40 sm:px-20 p-4 md:mb-10">
          <AnimatePresence mode="popLayout">
          {projects.filter((project) => selectedCategory === null || project.category === selectedCategory).map((project, i) => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, y: 30, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.2 } }}
              transition={{ duration: 0.45, delay: Math.min(i, 8) * 0.06, ease: [0.16, 1, 0.3, 1] }}
            >
              <TiltCard max={5} className="rounded-lg">
              <div className="rounded-lg form-shadow group bg-oxford dark:bg-g text-white overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <div className="flex gap-4 items-center px-6 py-3">
                  <ion-icon name={project.icon} class="text-xl"></ion-icon>
                  <h1 className="my-name">{project.title}</h1>
                  {/* <h1 className="my-name">{project.title.split(' ').slice(0, -1).join(' ')} <span className="text-pro">{project.title.split(' ').slice(-1)}</span></h1> */}
                </div>
                <div className="relative">
                  <div className="absolute z-10 flex flex-col h-full w-1/2 bg-oxford dark:bg-g px-6 py-3 -translate-x-full group-hover:-translate-x-0 ease-in-out transition-all duration-300">
                    <h1 className="my-name text-sm text-aa">Tech Stack: </h1>
                    <ul className="text-xs font-normal text-a list-disc px-4 flex-auto">
                      {project.stacks.map((stack, index) => (
                        <li key={index}>{stack}</li>
                      ))}
                    </ul>
                    <div className="flex gap-2 text-pro">
                      <ion-icon name="link-outline"></ion-icon>
                      {project.link ? (
                        <h1 className="text-xs font-normal border-b-2">
                          <a href={project.link} target="_blank" rel="noopener noreferrer">
                            View
                          </a>
                        </h1>
                      ) : (
                        <p className="text-xs font-normal text-gray-500">Not Available</p>
                      )}
                    </div>
                  </div>
                  <div className="overflow-hidden">
                    <img className="project-img" src={project.image} alt={project.title} loading="lazy" />
                  </div>
                </div>
              </div>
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