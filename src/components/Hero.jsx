import React, { useState, useEffect } from 'react';
import styled, { keyframes, createGlobalStyle } from 'styled-components';
import { ArrowRight } from 'lucide-react';
import Navbar from './Navbar';

// --- Global Style Injection ---
const HeroGlobalStyle = createGlobalStyle`
  /* NEW: CSS Reset for box-sizing */
  *,
  *::before,
  *::after {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  @import url('https://fonts.googleapis.com/css2?family=Bai+Jamjuree:wght@400;600;700&family=Roboto+Mono&display=swap');

  body {
    background-color: #111;
    color: #EAEAEA;
    font-family: 'Bai Jamjuree', sans-serif;
  }
`;

// --- ANIMATIONS ---
const pulse = keyframes`
  0%, 100% { r: 3; opacity: 0.8; }
  50% { r: 5; opacity: 1; }
`;

const shimmer = keyframes`
  0% { stroke-dashoffset: 1000; }
  100% { stroke-dashoffset: 0; }
`;

const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
`;

// --- STYLED COMPONENTS ---
const HeroContainer = styled.section`
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  height: 100vh;
  width: 100%;
  background-color: #111;
  overflow: hidden;
  padding: 0 50px;
`;

const BackgroundText = styled.h1`
  position: absolute;
  font-size: clamp(10rem, 30vw, 25rem);
  font-weight: 700;
  color: rgba(255, 255, 255, 0.03);
  z-index: 1;
  user-select: none;
  pointer-events: none;
`;

const ContentWrapper = styled.div`
  position: relative;
  z-index: 3;
  display: grid;
  grid-template-columns: 1.5fr 1fr;
  align-items: center;
  gap: 2rem;
  width: 100%;
  max-width: 1200px;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
    text-align: center;
  }
`;

const TextContent = styled.div`
  animation: ${fadeIn} 1s ease-out 0.5s backwards;
  background: rgba(17, 17, 17, 0.5);
  backdrop-filter: blur(10px);
  border-radius: 16px;
  padding: 2.5rem;
  border: 1px solid rgba(255, 255, 255, 0.1);
`;

const StatusIndicator = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-family: 'Roboto Mono', monospace;
  font-size: 0.9rem;
  color: #00C2FF;
  margin-bottom: 1rem;

  &::before {
    content: '';
    width: 8px;
    height: 8px;
    background-color: #00C2FF;
    border-radius: 50%;
    box-shadow: 0 0 8px #00C2FF;
  }
`;

const MainHeading = styled.h2`
  font-size: clamp(2.5rem, 5vw, 4.5rem);
  font-weight: 700;
  line-height: 1.1;
  margin-bottom: 1.5rem;
  letter-spacing: -2px;
`;

const Description = styled.p`
  max-width: 450px;
  color: #a0a0a0;
  margin-bottom: 2rem;
  
  @media (max-width: 900px) {
    margin-left: auto;
    margin-right: auto;
  }
`;

const CTAButton = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  background: #9A34FF;
  color: white;
  padding: 1rem 2rem;
  border-radius: 8px;
  text-decoration: none;
  font-weight: 600;
  transition: transform 0.3s, box-shadow 0.3s;
  box-shadow: 0 0 20px rgba(154, 52, 255, 0.5);

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 10px 30px rgba(154, 52, 255, 0.7);
  }
`;

const ArtContainer = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 2;
  pointer-events: none;
`;

const StyledSVG = styled.svg`
  width: 100%;
  height: 100%;

  .node { animation: ${pulse} 4s ease-in-out infinite; }
  .line { stroke-dasharray: 1000; animation: ${shimmer} 15s linear infinite; }
`;

// --- GENERATIVE ART COMPONENT ---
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

  const parallaxX = (mousePosition.x / window.innerWidth - 0.5) * -50;
  const parallaxY = (mousePosition.y / window.innerHeight - 0.5) * -50;

  return (
    <StyledSVG viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#9A34FF" />
          <stop offset="100%" stopColor="#00C2FF" />
        </linearGradient>
      </defs>
      <g style={{ transform: `translate(${parallaxX}px, ${parallaxY}px)`, transition: 'transform 0.5s ease-out' }}>
        {lines.map((line, i) => (
          <line key={i} className="line" x1={line.x1} y1={line.y1} x2={line.x2} y2={line.y2} stroke="url(#lineGradient)" strokeWidth="0.1" strokeOpacity="0.5" style={{ animationDelay: `${line.delay}s` }} />
        ))}
        {nodes.map((node, i) => (
          <circle key={i} className="node" cx={node.x} cy={node.y} fill="#00C2FF" style={{ animationDelay: `${node.delay}s` }} />
        ))}
      </g>
    </StyledSVG>
  );
};

// --- MAIN HERO COMPONENT ---
const Hero = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (event) => {
      setMousePosition({ x: event.clientX, y: event.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <>
      <HeroGlobalStyle />
      <HeroContainer>
        <Navbar />
        <BackgroundText>SQ</BackgroundText>
        <ArtContainer>
          <GenerativeArt mousePosition={mousePosition} />
        </ArtContainer>
        <ContentWrapper>
          <TextContent>
            <StatusIndicator>Available for Work</StatusIndicator>
            <MainHeading>Creative Developer Crafting Digital Experiences</MainHeading>
            <Description>I build immersive and beautiful web applications from front to back-end. Based in Kumasi, Ghana, I specialize in turning complex problems into elegant, user-centric digital solutions.</Description>
            <CTAButton href="#projects">See my works <ArrowRight size={20} /></CTAButton>
          </TextContent>
          <div></div>
        </ContentWrapper>
      </HeroContainer>
    </>
  );
};

export default Hero;
