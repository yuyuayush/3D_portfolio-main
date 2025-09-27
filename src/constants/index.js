import { meta, shopify, starbucks, tesla } from "../assets/images";
import {
    car,
    contact,
    css,
    estate,
    express,
    git,
    github,
    html,
    javascript,
    linkedin,
    mongodb,
    motion,
    mui,
    nextjs,
    nodejs,
    pricewise,
    react,
    redux,
    sass,
    snapgram,
    summiz,
    tailwindcss,
    threads,
    typescript
} from "../assets/icons";

export const skills = [
    {
        imageUrl: css,
        name: "CSS",
        type: "Frontend",
    },
    {
        imageUrl: express,
        name: "Express",
        type: "Backend",
    },
    {
        imageUrl: git,
        name: "Git",
        type: "Version Control",
    },
    {
        imageUrl: github,
        name: "GitHub",
        type: "Version Control",
    },
    {
        imageUrl: html,
        name: "HTML",
        type: "Frontend",
    },
    {
        imageUrl: javascript,
        name: "JavaScript",
        type: "Frontend",
    },
    {
        imageUrl: mongodb,
        name: "MongoDB",
        type: "Database",
    },
    {
        imageUrl: motion,
        name: "Motion",
        type: "Animation",
    },
    {
        imageUrl: mui,
        name: "Material-UI",
        type: "Frontend",
    },
    {
        imageUrl: nextjs,
        name: "Next.js",
        type: "Frontend",
    },
    {
        imageUrl: nodejs,
        name: "Node.js",
        type: "Backend",
    },
    {
        imageUrl: react,
        name: "React",
        type: "Frontend",
    },
    {
        imageUrl: redux,
        name: "Redux",
        type: "State Management",
    },
    {
        imageUrl: sass,
        name: "Sass",
        type: "Frontend",
    },
    {
        imageUrl: tailwindcss,
        name: "Tailwind CSS",
        type: "Frontend",
    },
    {
        imageUrl: typescript,
        name: "TypeScript",
        type: "Frontend",
    }
];

export const experiences = [
    {
        title: "Next.js Developer",
        company_name: "Inecta",
        icon: nextjs,
        iconBg: "#accbe1",
        date: "Jan 2024 - April 2024",
        points: [
            "Developing and maintaining web applications using React.js and other related technologies.",
            "Collaborating with cross-functional teams including designers, product managers, and other developers to create high-quality products.",
            "Implementing responsive design and ensuring cross-browser compatibility.",
            "Participating in code reviews and providing constructive feedback to other developers.",
        ],
    },
    {
        title: "React.js Developer",
        company_name: "Elcanos",
        icon: react,
        iconBg: "#accbe1",
        date: "April 2024 - Dec 2024",
        points: [
            "Developing and maintaining web applications using React.js and other related technologies.",
            "Collaborating with cross-functional teams including designers, product managers, and other developers to create high-quality products.",
            "Implementing responsive design and ensuring cross-browser compatibility.",
            "Participating in code reviews and providing constructive feedback to other developers.",
        ],
    },
    {
        title: "Reactjs Developer",
        company_name: "Safura",
        icon: tesla,
        iconBg: "#fbc3bc",
        date: "Jan 2025 ",
        points: [
            "Developing and maintaining web applications using React.js and other related technologies.",
            "Collaborating with cross-functional teams including designers, product managers, and other developers to create high-quality products.",
            "Implementing responsive design and ensuring cross-browser compatibility.",
            "Participating in code reviews and providing constructive feedback to other developers.",
        ],
    },
    // {
    //     title: "Web Developer",
    //     company_name: "Shopify",
    //     icon: shopify,
    //     iconBg: "#b7e4c7",
    //     date: "Jan 2022 - Jan 2023",
    //     points: [
    //         "Developing and maintaining web applications using React.js and other related technologies.",
    //         "Collaborating with cross-functional teams including designers, product managers, and other developers to create high-quality products.",
    //         "Implementing responsive design and ensuring cross-browser compatibility.",
    //         "Participating in code reviews and providing constructive feedback to other developers.",
    //     ],
    // },
    // {
    //     title: "Full stack Developer",
    //     company_name: "Meta",
    //     icon: meta,
    //     iconBg: "#a2d2ff",
    //     date: "Jan 2023 - Present",
    //     points: [
    //         "Developing and maintaining web applications using React.js and other related technologies.",
    //         "Collaborating with cross-functional teams including designers, product managers, and other developers to create high-quality products.",
    //         "Implementing responsive design and ensuring cross-browser compatibility.",
    //         "Participating in code reviews and providing constructive feedback to other developers.",
    //     ],
    // },
];

export const socialLinks = [
    {
        name: 'Contact',
        iconUrl: contact,
        link: '/contact',
    },
    {
        name: 'GitHub',
        iconUrl: github,
        link: 'https://github.com/yuyuayush',
    },
    {
        name: 'LinkedIn',
        iconUrl: linkedin,
        link: 'https://www.linkedin.com/in/ayush-negi1912/',
    }
];

export const projects = [
  {
    iconUrl: pricewise,
    theme: 'btn-back-red',
    name: 'Gerich Resturent Software',
    description: 'A modern restaurant management web application designed for Gerich, featuring online menu, reservations, and order tracking.',
    link: 'https://yuyuresturent.netlify.app/',
  },
  {
    iconUrl: threads,
    theme: 'btn-back-green',
    name: 'Youtube Clone App',
    description: 'A clone of YouTube with video streaming, search functionality, and user-friendly UI for watching and exploring content.',
    link: 'https://yuyuyoutube.netlify.app/',
  },
  {
    iconUrl: car,
    theme: 'btn-back-blue',
    name: 'Iphone 15 Clone App',
    description: 'A sleek showcase web app replicating the design and features of the iPhone 15, built for interactive product display.',
    link: 'https://yuyuiphone.netlify.app/',
  },
  {
    iconUrl: snapgram,
    theme: 'btn-back-pink',
    name: 'Full Stack Instagram Clone',
    description: 'A full-stack social media application where users can share posts, like, and connect with friends — just like Instagram.',
    link: 'https://yuyuayush.netlify.app/login',
  },
  {
    iconUrl: estate,
    theme: 'btn-back-black',
    name: 'Zoom Clone Application',
    description: 'A video conferencing web app replicating Zoom features, including authentication, meeting rooms, and real-time communication.',
    link: 'https://zoom-clone-iota-five.vercel.app/sign-in?redirect_url=https%3A%2F%2Fzoom-clone-iota-five.vercel.app%2F',
  },
  {
    iconUrl: summiz,
    theme: 'btn-back-yellow',
    name: 'Personal Health Care Application',
    description: 'A health management app for tracking personal health records, fitness routines, and daily wellness monitoring.',
    link: 'https://health-care-app-xi.vercel.app/',
  },
  {
    iconUrl: threads,
    theme: 'btn-back-green',
    name: 'Game Application',
    description: 'An interactive gaming application built for fun and engagement, featuring dynamic gameplay and smooth animations.',
    link: 'https://yuyugame.netlify.app/',
  },
  {
    iconUrl: threads,
    theme: 'btn-back-green',
    name: 'Portfolio Application',
    description: 'A personal portfolio website showcasing projects, skills, and experience with a clean and modern design.',
    link: 'https://portfolio-s2ss-keujlpzrd-yuyuayushs-projects.vercel.app/',
  },
  {
    iconUrl: pricewise,
    theme: 'btn-back-red',
    name: 'Team Lead Software',
    description: 'A task and team management platform for leaders to assign, track, and monitor tasks with drag-and-drop functionality.',
    link: 'https://my-project-phi-blush-61.vercel.app/',
  },
  {
    iconUrl: car,
    theme: 'btn-back-blue',
    name: 'YC Directory Startup',
    description: 'A directory-style platform inspired by Y Combinator, showcasing startup profiles, categories, and quick search access.',
    link: 'https://bandarkikuki.vercel.app/',
  },
  {
    iconUrl: threads,
    theme: 'btn-back-green',
    name: 'Snake Game',
    description: 'A classic Snake Game built with modern web technologies, featuring smooth controls and fun gameplay.',
    link: 'https://yuyusnake.netlify.app/',
  },
];
