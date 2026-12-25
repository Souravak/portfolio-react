// All site content lives here. Edit this file to update the page.
import tcsLogo from './assets/tcs-logo.webp';
import airpmoLogo from './assets/airpmo-logo.webp';

const CAREER_START = new Date(2023, 9, 1); // October 2023
const yearsOfExperience = Math.floor(
  (Date.now() - CAREER_START.getTime()) / (365.25 * 24 * 60 * 60 * 1000)
);

export const profile = {
  name: 'Sourav A K',
  email: 'souravak211@gmail.com',
  resume:
    'https://drive.google.com/file/d/1qPsseEyVsKrQ2wGc2QeDMsV0f1ZOSqFQ/view?usp=sharing',
  intro: `Software engineer with ${yearsOfExperience}+ years of experience building and maintaining web applications. I develop reusable UI components, integrate REST APIs, and improve application performance for internal and external users.`,
};

export const socials = [
  { label: 'GitHub', href: 'https://github.com/souravak' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/sourav-ak/' },
  { label: 'Instagram', href: 'https://www.instagram.com/s.r.v.a.k' },
  { label: 'YouTube', href: 'https://www.youtube.com/@TheDIVINEcasteR' },
];

export const experience = [
  {
    company: 'Tata Consultancy Services',
    role: 'Associate Software Developer',
    dates: 'Oct 2023 to now',
    logo: tcsLogo,
    text: 'Full-stack development with React and Django: reusable UI components, REST API integration, and ongoing performance improvements, working in Agile teams on production systems.',
  },
  {
    company: 'AirPMO.co',
    role: 'Website UI Developer, internship',
    dates: 'Apr to Sep 2022',
    logo: airpmoLogo,
    text: "Built and maintained the company's website over six months.",
  },
];

export const projects = [
  {
    title: 'Hand-gesture mouse',
    art: 'hand', // animation in components/ProjectArt.jsx
    subtitle: 'Vision-based computer cursor control and authentication using hand',
    text: 'A virtual mouse driven by a webcam, aimed at assisting people with limited mobility. It tracks the hand in real time and turns gestures into smooth cursor movement on standard hardware.',
    tech: ['Python', 'OpenCV', 'MediaPipe', 'PyAutoGUI', 'WMI'],
    link: {
      label: 'View code',
      href: 'https://github.com/Souravak/Virtual-Mouse-Using-Hand-Gestures-2.0',
    },
  },
  {
    title: 'Number plate recognition and parking',
    art: 'plate', // animation in components/ProjectArt.jsx
    subtitle: 'Automatic number plate recognition and parking prediction system',
    text: 'A college web application that logs vehicles in and out by reading their number plates. It flags unauthorized vehicles and alerts when a guest stays past the 15-minute limit.',
    tech: ['Python', 'OpenCV', 'Machine learning', 'JavaScript', 'Firebase'],
    link: {
      label: 'View code',
      href: 'https://github.com/Souravak/ANPRS-Automatic-Number-Plate-Recognitoin-and-Parking-Occupancy-Prediction',
    },
  },
  {
    title: 'TheDIVINEcasteR',
    art: 'channels', // animation in components/ProjectArt.jsx
    subtitle: 'Home for my YouTube channels',
    text: 'A live web app that brings my channels, trending videos and store links together in one place.',
    tech: ['React', 'JavaScript', 'Firebase'],
    link: { label: 'Open the app', href: 'https://souravak.github.io/thedivinecaster/' },
  },
];

export const skills = [
  { group: 'Frontend', items: ['React', 'JavaScript (ES6)', 'HTML5', 'CSS3'] },
  { group: 'Backend', items: ['Django', 'Python', 'REST APIs'] },
  { group: 'Databases', items: ['SQL', 'PostgreSQL', 'MongoDB', 'Firebase'] },
  { group: 'DevOps', items: ['Kubernetes', 'Microsoft Azure'] },
];
