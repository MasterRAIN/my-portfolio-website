import React, { useState, useEffect, useMemo } from 'react';
import { NavLink } from 'react-router-dom';
import Reveal from '../Components/Reveal';
import { Link } from 'react-scroll';

const getIsMobile = () => (typeof window !== 'undefined' ? window.innerWidth <= 768 : false);

const RESUME_PATH = '/Assets/Barbacena, Rainier C. - Resume.pdf';

const stats = [
  { value: '4+', label: 'Years Experience' },
  { value: '20+', label: 'Projects Built' },
  { value: '3', label: 'Platforms: Web, Desktop, Mobile' },
];

const socials = [
  { name: 'LinkedIn', icon: 'logo-linkedin', link: 'https://www.linkedin.com/in/rainier-barbacena' },
  { name: 'GitHub', icon: 'logo-github', link: 'https://github.com/MasterRAIN' },
];

const primaryBtn =
  'know-more w-60 sm:w-auto flex items-center justify-center gap-2 rounded-full bg-oxford hover:bg-oxf-hover text-white px-8 py-3 font-bold dark:bg-g dark:hover:bg-h border border-oxford dark:border-g transition-colors duration-300';
const secondaryBtn =
  'know-more w-60 sm:w-auto flex items-center justify-center gap-2 rounded-full bg-white hover:bg-aa text-oxford px-8 py-3 font-bold border border-oxford dark:bg-h dark:text-white dark:border-a dark:hover:bg-g transition-colors duration-300';

function Home() {
  const [currentJobIndex, setCurrentJobIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(getIsMobile);

  const JobTitles = useMemo(
    () => ["Full Stack Development", "Mobile Development", "Desktop Development"],
    []
  );

  useEffect(() => {
    const intervalId = setInterval(() => {
      setCurrentJobIndex((prevIndex) => (prevIndex + 1) % JobTitles.length);
    }, 4000);

    return () => clearInterval(intervalId);
  }, [JobTitles.length]);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const projectsLabel = (
    <>
      View Projects
      <ion-icon
        name={isMobile ? 'arrow-down-circle-outline' : 'arrow-forward-circle-outline'}
        class="text-xl icon-move transition-all ease-in-out duration-300"
      ></ion-icon>
    </>
  );

  return (
    <div className="relative w-full lg:h-full lg:py-10 lg:px-10 xs:py-10 xs:px-5 text-black dark:text-white">
      {/* Soft accent glow behind the hero */}
      <div
        aria-hidden="true"
        className="hero-glow pointer-events-none absolute left-1/2 top-24 -translate-x-1/2 w-[36rem] h-[36rem] max-w-full rounded-full"
      ></div>

      <div className="relative">
        <Reveal distance={-20}>
          <div className="flex justify-center">
            <span className="flex items-center gap-2 rounded-full border border-pers/40 bg-pers/10 px-4 py-1.5 text-sm font-bold text-pers">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-pers opacity-75"></span>
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-pers"></span>
              </span>
              Open to work
            </span>
          </div>
        </Reveal>

        <div className="grid place-content-center pt-6 pb-4">
          <div className="profile-ring rounded-full p-1">
            <img
              className="w-48 h-48 sm:w-56 sm:h-56 rounded-full border-4 border-white dark:border-h object-cover"
              src="/Images/my_pic.webp"
              alt="Rainier Conde Barbacena"
            />
          </div>
        </div>

        <div className="sm:flex justify-center gap-3 xs:text-center md:text-6xl sm:text-5xl xs:text-4xl font-black sm:pt-4 sm:pb-3 my-name transition-colors duration-300">
          <span><Reveal distance={50}>Hi, My name is </Reveal></span>
          <span className="text-heat dark:text-pro transition-colors duration-300"><Reveal axis="x">Rainier</Reveal></span>
        </div>

        <div className="sm:flex justify-center gap-3 xs:text-center md:text-3xl sm:text-2xl xs:text-lg transition-colors duration-300">
          <span><Reveal axis="x" distance={50}>I am into</Reveal></span>
          <span key={currentJobIndex} className="text-oxford dark:text-b font-black transition-colors duration-300">
            <Reveal distance={-50}>
              {JobTitles[currentJobIndex]}
            </Reveal>
          </span>
        </div>

        <Reveal distance={30} delay={0.1}>
          <p className="mx-auto max-w-2xl text-center text-base sm:text-lg text-f dark:text-a pt-5 leading-relaxed">
            I build web, desktop and mobile apps that automate real business processes, from
            React &amp; Node.js systems to C# / Xamarin tools used in retail operations.
          </p>
        </Reveal>

        <Reveal distance={30} delay={0.2}>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-3 pt-8">
            {isMobile ? (
              <Link to="projects-sec" spy={true} smooth={'easeInOutQuart'} duration={1000} offset={-50}>
                <button className={primaryBtn}>{projectsLabel}</button>
              </Link>
            ) : (
              <NavLink to="/projects">
                <button className={primaryBtn}>{projectsLabel}</button>
              </NavLink>
            )}
            <a href={RESUME_PATH} target="_blank" rel="noopener noreferrer" className={secondaryBtn}>
              Download Resume
              <ion-icon
                name="download-outline"
                class="text-xl icon-move transition-all ease-in-out duration-300"
              ></ion-icon>
            </a>
          </div>
        </Reveal>

        <Reveal distance={30} delay={0.3}>
          <div className="flex justify-center gap-4 pt-6">
            {socials.map((social) => (
              <a
                key={social.name}
                href={social.link}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.name}
                title={social.name}
                className="grid place-content-center w-11 h-11 rounded-full border border-a text-2xl text-oxford dark:text-white hover:text-heat dark:hover:text-pro hover:border-heat dark:hover:border-pro hover:-translate-y-1 transition-all duration-300"
              >
                <ion-icon name={social.icon}></ion-icon>
              </a>
            ))}
          </div>
        </Reveal>

        <Reveal distance={30} delay={0.4}>
          <div className="mx-auto grid max-w-3xl grid-cols-3 gap-3 sm:gap-5 pt-10 pb-24 md:pb-10">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-aa dark:border-g bg-white/70 dark:bg-g/60 backdrop-blur px-3 py-4 sm:py-5 text-center shadow-sm hover:-translate-y-1 hover:shadow-md transition-all duration-300"
              >
                <div className="my-name text-2xl sm:text-4xl text-heat dark:text-pro">{stat.value}</div>
                <div className="pt-1 text-xs sm:text-sm text-f dark:text-a font-bold">{stat.label}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </div>
  );
}

export default Home;
