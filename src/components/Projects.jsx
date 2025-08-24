import React, { useState, useEffect } from 'react';
import styled, { keyframes } from 'styled-components';
import { Github, ExternalLink } from 'lucide-react';

// --- ANIMATIONS ---
const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(50px); }
  to { opacity: 1; transform: translateY(0); }
`;

const pulseGlow = keyframes`
  0%, 100% { box-shadow: 0 0 20px rgba(154, 52, 255, 0.3); }
  50% { box-shadow: 0 0 35px rgba(154, 52, 255, 0.6); }
`;

// --- STYLED COMPONENTS ---
const ProjectsContainer = styled.section`
  padding: 150px 0;
  background-color: #111;
  color: #EAEAEA;
  position: relative;
  overflow: hidden;
`;

const ArtContainer = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 1;
  pointer-events: none;
  opacity: 0.2;
`;

// Re-using the SVG component structure from previous sections
const StyledSVG = styled.svg`
  width: 100%;
  height: 100%;
  .node { animation: ${keyframes`0%,100%{r:3;opacity:.8}50%{r:5;opacity:1}`} 4s ease-in-out infinite; }
  .line { stroke-dasharray: 1000; animation: ${keyframes`0%{stroke-dashoffset:1000}100%{stroke-dashoffset:0}`} 15s linear infinite; }
`;

const SectionTitle = styled.h2`
  font-size: clamp(2rem, 5vw, 3rem);
  font-weight: 700;
  text-align: center;
  margin-bottom: 6rem;
  position: relative;
  color: #EAEAEA;
  z-index: 2;

  &::after {
    content: '';
    position: absolute;
    width: 80px;
    height: 4px;
    background: #9A34FF;
    bottom: -15px;
    left: 50%;
    transform: translateX(-50%);
    border-radius: 2px;
    animation: ${pulseGlow} 3s infinite ease-in-out;
  }
`;

const ProjectsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 2rem;
  position: relative;
  z-index: 2;
`;

const ProjectCard = styled.div`
  background: rgba(20, 20, 20, 0.6);
  backdrop-filter: blur(15px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 16px;
  padding: 2rem;
  transition: transform 0.3s, box-shadow 0.3s;
  will-change: transform; /* Performance optimization */
  animation: ${fadeIn} 0.8s ease-out backwards;

  &:nth-child(2) { animation-delay: 0.2s; }
  &:nth-child(3) { animation-delay: 0.4s; }

  &:hover {
    box-shadow: 0 0 40px rgba(46, 204, 113, 0.3);
    border-color: rgba(46, 204, 113, 0.5);
  }
`;

const ProjectHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
`;

const ProjectTitle = styled.h3`
  font-size: 1.5rem;
  font-weight: 600;
  color: #EAEAEA;
`;

const ProjectLinks = styled.div`
  display: flex;
  gap: 1rem;

  a {
    color: #a0a0a0;
    transition: color 0.3s;
    &:hover { color: #2ECC71; }
  }
`;

const ProjectDescription = styled.p`
  color: #a0a0a0;
  font-size: 0.95rem;
  line-height: 1.7;
  margin-bottom: 1.5rem;
`;

const TechList = styled.ul`
  list-style: none;
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  font-family: 'Roboto Mono', monospace;
  font-size: 0.85rem;
  color: #00C2FF;
`;

const TechItem = styled.li``;

// --- GENERATIVE ART COMPONENT ---
const GenerativeArt = ({ mousePosition }) => {
  const [nodes, setNodes] = useState([]);
  const [lines, setLines] = useState([]);

  useEffect(() => {
    const numNodes = 30;
    const newNodes = Array.from({ length: numNodes }, () => ({ x: Math.random() * 100, y: Math.random() * 100, delay: Math.random() * 4 }));
    const newLines = [];
    for (let i = 0; i < numNodes; i++) {
      for (let j = i + 1; j < numNodes; j++) {
        const dist = Math.hypot(newNodes[i].x - newNodes[j].x, newNodes[i].y - newNodes[j].y);
        if (dist < 30) {
          newLines.push({ x1: newNodes[i].x, y1: newNodes[i].y, x2: newNodes[j].x, y2: newNodes[j].y, delay: Math.random() * 15 });
        }
      }
    }
    setNodes(newNodes);
    setLines(newLines);
  }, []);

  const parallaxX = (mousePosition.x / window.innerWidth - 0.5) * -40;
  const parallaxY = (mousePosition.y / window.innerHeight - 0.5) * -40;

  return (
    <StyledSVG viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="lineGradientProjects" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#9A34FF" />
          <stop offset="100%" stopColor="#2ECC71" />
        </linearGradient>
      </defs>
      <g style={{ transform: `translate(${parallaxX}px, ${parallaxY}px)`, transition: 'transform 0.5s ease-out' }}>
        {lines.map((line, i) => <line key={i} className="line" {...line} stroke="url(#lineGradientProjects)" strokeWidth="0.1" strokeOpacity="0.5" style={{ animationDelay: `${line.delay}s` }} />)}
        {nodes.map((node, i) => <circle key={i} className="node" {...node} fill="#2ECC71" style={{ animationDelay: `${node.delay}s` }} />)}
      </g>
    </StyledSVG>
  );
};

// --- MAIN PROJECTS COMPONENT ---
const Projects = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (event) => setMousePosition({ x: event.clientX, y: event.clientY });
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const handleCardMouseMove = (e, card) => {
    const { left, top, width, height } = card.getBoundingClientRect();
    const x = e.clientX - left - width / 2;
    const y = e.clientY - top - height / 2;
    const rotateX = (y / height) * -3;
    const rotateY = (x / width) * 3;
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.03, 1.03, 1.03)`;
  };

  const handleCardMouseLeave = (card) => {
    card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
  };

  const projectData = [
    {
      title: "Trileon",
      description: "A founder-led digital agency focused on turning impactful ideas into real-world digital products, from immersive websites to complex web platforms.",
      tech: ["React", "Three.js", "Node.js", "Styled-Components", "WordPress", "Drupal"],
      github: "#",
      live: "#"
    },
    {
      title: "SetMyDay",
      description: "A smart productivity platform to help users control daily routines, build lasting habits, and achieve focused, intentional goals with tracking and motivation.",
      tech: ["React", "Styled-Components", "Framer Motion", "TailwindCSS", "ICS Generator"],
      github: "#",
      live: "#"
    },
    {
      title: "Stack N Play",
      description: "A sleek and user-friendly video game discovery and download platform, built for gamers who crave speed, simplicity, and seamless browsing.",
      tech: ["React", "Vite", "REST APIs", "Framer Motion", "Lucide Icons"],
      github: "#",
      live: "#"
    }
  ];

  return (
    <ProjectsContainer id="projects">
      <ArtContainer>
        <GenerativeArt mousePosition={mousePosition} />
      </ArtContainer>
      <SectionTitle>My Projects</SectionTitle>
      <ProjectsGrid>
        {projectData.map((project, index) => (
          <ProjectCard
            key={index}
            onMouseMove={(e) => handleCardMouseMove(e, e.currentTarget)}
            onMouseLeave={(e) => handleCardMouseLeave(e.currentTarget)}
          >
            <ProjectHeader>
              <ProjectTitle>{project.title}</ProjectTitle>
              <ProjectLinks>
                {project.github && <a href={project.github} target="_blank" rel="noopener noreferrer"><Github size={20} /></a>}
                {project.live && <a href={project.live} target="_blank" rel="noopener noreferrer"><ExternalLink size={20} /></a>}
              </ProjectLinks>
            </ProjectHeader>
            <ProjectDescription>{project.description}</ProjectDescription>
            <TechList>
              {project.tech.map((t, i) => <TechItem key={i}>{t}</TechItem>)}
            </TechList>
          </ProjectCard>
        ))}
      </ProjectsGrid>
    </ProjectsContainer>
  );
};

export default Projects;
