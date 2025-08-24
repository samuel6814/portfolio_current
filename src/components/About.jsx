import React, { useState, useEffect } from 'react';
import styled, { keyframes } from 'styled-components';
import { Code, Database, BrainCircuit, Palette, Server, AreaChart } from 'lucide-react';

// --- ANIMATIONS ---
const driftIn = keyframes`
  from {
    opacity: 0;
    transform: translate3d(-50px, 50px, 0) rotate(-10deg);
  }
  to {
    opacity: 1;
    transform: translate3d(0, 0, 0) rotate(0deg);
  }
`;

const fadeIn = keyframes`
  from { opacity: 0; }
  to { opacity: 1; }
`;

const pulseGlow = keyframes`
  0%, 100% { box-shadow: 0 0 20px rgba(154, 52, 255, 0.3); }
  50% { box-shadow: 0 0 35px rgba(154, 52, 255, 0.6); }
`;

const pulse = keyframes`
  0%, 100% { r: 3; opacity: 0.8; }
  50% { r: 5; opacity: 1; }
`;

const shimmer = keyframes`
  0% { stroke-dashoffset: 1000; }
  100% { stroke-dashoffset: 0; }
`;


// --- STYLED COMPONENTS ---
const AboutContainer = styled.section`
  padding: 150px 0;
  background-color: #111;
  color: #EAEAEA;
  position: relative;
  overflow: hidden;
  /* MODIFIED: Removed the top border */
`;

const ArtContainer = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 1;
  pointer-events: none;
  opacity: 0.3;
`;

const StyledSVG = styled.svg`
  width: 100%;
  height: 100%;

  .node { animation: ${pulse} 4s ease-in-out infinite; }
  .line { stroke-dasharray: 1000; animation: ${shimmer} 15s linear infinite; }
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

const ContentLayout = styled.div`
  position: relative;
  display: flex;
  justify-content: center;
  align-items: flex-start;
  gap: 2rem;
  z-index: 2;

  @media (max-width: 900px) {
    flex-direction: column;
    align-items: center;
  }
`;

const NarrativePanel = styled.div`
  background: rgba(20, 20, 20, 0.6);
  backdrop-filter: blur(15px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 16px;
  padding: 2.5rem;
  max-width: 500px;
  line-height: 1.8;
  color: #a0a0a0;
  animation: ${driftIn} 1s cubic-bezier(0.25, 1, 0.5, 1) 0.2s backwards;
  
  p { margin-bottom: 1.5rem; }
  strong { color: #00C2FF; font-weight: 600; }
`;

const SkillsMatrix = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1rem;
  max-width: 550px;
  position: relative;
  top: -40px;
  animation: ${fadeIn} 1s ease-out 0.5s backwards;

  @media (max-width: 900px) {
    top: 0;
    grid-template-columns: 1fr;
  }
  @media (max-width: 500px) {
    grid-template-columns: 1fr;
  }
`;

const SkillShard = styled.div`
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  padding: 1.5rem;
  transition: transform 0.3s, box-shadow 0.3s;
  backdrop-filter: blur(5px);

  &:hover {
    transform: translateY(-5px) scale(1.03);
    box-shadow: 0 0 25px rgba(0, 194, 255, 0.3);
    border-color: rgba(0, 194, 255, 0.5);
  }
`;

const CategoryTitle = styled.h3`
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 1.1rem;
  font-weight: 600;
  color: #EAEAEA;
  margin-bottom: 1rem;
`;

const SkillList = styled.ul`
  list-style: none;
  padding-left: 5px;
`;

const SkillItem = styled.li`
  font-family: 'Roboto Mono', monospace;
  font-size: 0.9rem;
  color: #a0a0a0;
  margin-bottom: 0.5rem;
  position: relative;
  padding-left: 20px;

  &::before {
    content: '▹';
    position: absolute;
    left: 0;
    color: #9A34FF;
  }
`;

// --- GENERATIVE ART COMPONENT (from Hero) ---
const GenerativeArt = ({ mousePosition }) => {
  const [nodes, setNodes] = useState([]);
  const [lines, setLines] = useState([]);

  useEffect(() => {
    const numNodes = 40;
    const newNodes = Array.from({ length: numNodes }, () => ({
      x: Math.random() * 100,
      y: Math.random() * 100,
      delay: Math.random() * 4,
    }));

    const newLines = [];
    for (let i = 0; i < numNodes; i++) {
      for (let j = i + 1; j < numNodes; j++) {
        const dist = Math.hypot(newNodes[i].x - newNodes[j].x, newNodes[i].y - newNodes[j].y);
        if (dist < 25) {
          newLines.push({
            x1: newNodes[i].x, y1: newNodes[i].y,
            x2: newNodes[j].x, y2: newNodes[j].y,
            delay: Math.random() * 15,
          });
        }
      }
    }
    setNodes(newNodes);
    setLines(newLines);
  }, []);

  // MODIFIED: Added parallax calculation
  const parallaxX = (mousePosition.x / window.innerWidth - 0.5) * -50;
  const parallaxY = (mousePosition.y / window.innerHeight - 0.5) * -50;

  return (
    <StyledSVG viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="lineGradientAbout" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#9A34FF" />
          <stop offset="100%" stopColor="#FF34B3" />
        </linearGradient>
      </defs>
      {/* MODIFIED: Added transform style for parallax effect */}
      <g style={{ transform: `translate(${parallaxX}px, ${parallaxY}px)`, transition: 'transform 0.5s ease-out' }}>
        {lines.map((line, i) => (
          <line key={i} className="line" x1={line.x1} y1={line.y1} x2={line.x2} y2={line.y2} stroke="url(#lineGradientAbout)" strokeWidth="0.1" strokeOpacity="0.5" style={{ animationDelay: `${line.delay}s` }} />
        ))}
        {nodes.map((node, i) => (
          <circle key={i} className="node" cx={node.x} cy={node.y} fill="#FF34B3" style={{ animationDelay: `${node.delay}s` }} />
        ))}
      </g>
    </StyledSVG>
  );
};


const About = () => {
  // MODIFIED: Added mouse position tracking state and effect
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (event) => {
      setMousePosition({ x: event.clientX, y: event.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <AboutContainer id="about">
      <ArtContainer>
        {/* MODIFIED: Passed mousePosition as a prop */}
        <GenerativeArt mousePosition={mousePosition} />
      </ArtContainer>
      <SectionTitle>About Me</SectionTitle>
      <ContentLayout>
        <NarrativePanel>
          <p>As a <strong>Full-Stack Developer</strong> with over three years of hands-on experience, I thrive on building high-performance web applications and scalable digital platforms. My journey in tech is driven by a passion for transforming complex challenges into clean, maintainable code and elegant user experiences.</p>
          <p>Currently pursuing a BSc in Mathematics at <strong>Kwame Nkrumah University of Science and Technology</strong>, I combine a strong analytical foundation with modern development practices. I'm proficient across the stack, from crafting responsive interfaces with <strong>React</strong> and <strong>Next.js</strong> to building robust back-end systems with <strong>Node.js</strong> and <strong>Python</strong>.</p>
          <p>I'm particularly fascinated by the potential of <strong>Large Language Models (LLMs)</strong> and enjoy architecting advanced, AI-driven systems. Whether it's containerizing applications with Docker or diving deep into data analytics, I am committed to continuous learning and delivering solutions that make a tangible impact.</p>
        </NarrativePanel>
        <SkillsMatrix>
          <SkillShard><CategoryTitle><Code size={20} color="#00C2FF" /> Front-End</CategoryTitle><SkillList><SkillItem>React & Next.js</SkillItem><SkillItem>JavaScript (ES6+)</SkillItem><SkillItem>Tailwind CSS</SkillItem></SkillList></SkillShard>
          <SkillShard><CategoryTitle><Database size={20} color="#00C2FF" /> Back-End</CategoryTitle><SkillList><SkillItem>Node.js & Express</SkillItem><SkillItem>Python & PHP</SkillItem><SkillItem>RESTful APIs</SkillItem></SkillList></SkillShard>
          <SkillShard><CategoryTitle><BrainCircuit size={20} color="#00C2FF" /> LLMs & AI</CategoryTitle><SkillList><SkillItem>RAG Pipelines</SkillItem><SkillItem>LangChain</SkillItem><SkillItem>Prompt Engineering</SkillItem></SkillList></SkillShard>
          <SkillShard><CategoryTitle><Server size={20} color="#00C2FF" /> DevOps</CategoryTitle><SkillList><SkillItem>Docker</SkillItem><SkillItem>CI/CD Pipelines</SkillItem><SkillItem>Git & GitHub</SkillItem></SkillList></SkillShard>
          <SkillShard><CategoryTitle><Palette size={20} color="#00C2FF" /> UI/UX Design</CategoryTitle><SkillList><SkillItem>Figma</SkillItem><SkillItem>User-Centric Design</SkillItem><SkillItem>Responsive Layouts</SkillItem></SkillList></SkillShard>
          <SkillShard><CategoryTitle><AreaChart size={20} color="#00C2FF" /> Data Analysis</CategoryTitle><SkillList><SkillItem>Python (NumPy)</SkillItem><SkillItem>R & MATLAB</SkillItem><SkillItem>Data Visualization</SkillItem></SkillList></SkillShard>
        </SkillsMatrix>
      </ContentLayout>
    </AboutContainer>
  );
};

export default About;
