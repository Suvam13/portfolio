import { FaCode, FaDesktop, FaMicrochip, FaMobile, FaReact, FaBriefcase, FaSchool, FaPalette } from 'react-icons/fa6'
import profileImg from "./profile.jpg"
import kanoonImg from "./kanoon.png"
import sahayakImg from "./sahayak.png"
import qalaImg from "./qala.png"

export const assets = {
    profileImg,
    kanoonImg,
    sahayakImg,
    qalaImg,
}

export const navMenu = ['Home', 'Work', 'Skills', 'About', 'Contact']

export const skillsData = [
    {
        icon: FaReact,
        title: 'Frontend',
        technologies: ['React', 'HTML', 'CSS', 'Tailwind CSS']
    },
    {
        icon: FaPalette,
        title: 'Design',
        technologies: ['Figma', 'UI/UX Design', 'Responsive Design', 'Accessibility']
    },
    {
        icon: FaCode,
        title: 'Programming',
        technologies: ['JavaScript', 'Python', 'C++', 'Arduino']
    },
    {
        icon: FaMicrochip,
        title: 'IoT & Hardware',
        technologies: ['Arduino', 'Sensor Data', 'Fall Detection', 'Wearables']
    },
    {
        icon: FaDesktop,
        title: 'Tools',
        technologies: ['Git', 'Figma', 'Canva', 'Streamlit']
    },
]

export const projectData = [
    {
    title: 'Kanoon Portal',
    description: 'Election Manifesto Analysis Dashboard - Designed majority of UI/UX in Figma for a data-heavy web dashboard with structured data visualization and reusable component patterns.',
    image: assets.kanoonImg,
    tech: ['Figma', 'UI/UX', 'Data Visualization', 'React'],
    date: '12/2025 – 01/2026',
    link: 'https://election.kanoonportal.com/'
},
    {
        title: 'Sahayak',
        description: 'Fall Detection Elderly-care Wristband - IoT-based system using Arduino with responsive caregiver web interface for alerts and health data visualization with focus on accessibility.',
        image: assets.sahayakImg,
        tech: ['Arduino', 'React', 'IoT', 'Health Data'],
        date: '07/2025 – 09/2025'
    },
    {
        title: 'SkillBridge',
        description: 'AI-powered web app built with Python and Streamlit for student support. Designed clean, user-friendly UI with structured layouts for readability of AI-generated content.',
        image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fHByb2plY3R8ZW58MHx8MHx8fDA%3D',
        tech: ['Python', 'Streamlit', 'AI', 'UI Design'],
        date: '07/2025'
    },
    {
        title: 'Qala Art Gallery',
        description: 'Responsive website showcasing art with clean UI, visual hierarchy, and intuitive navigation. Built with HTML, CSS, and Figma with strong CSS fundamentals.',
        image: assets.qalaImg,
        tech: ['HTML', 'CSS', 'Figma', 'Responsive Design'],
        date: '06/2025'
    }
]

export const profileData = [
    {
        icon: FaCode,
        title: 'Skills',
        technologies: ['React', 'JavaScript', 'Python', 'Figma', 'Arduino', 'Tailwind CSS']
    },
    {
        icon: FaSchool,
        title: 'Education',
        technologies: ['BSc (Hons) Computer Science with AI', 'Sunway College (BCU, UK)']
    },
    {
        icon: FaBriefcase,
        title: 'Focus Areas',
        technologies: ['UI/UX Design', 'Frontend Development', 'IoT', 'Data Visualization']
    },
]