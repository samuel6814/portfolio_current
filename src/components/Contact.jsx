import React, { useState, useEffect } from 'react';
import styled, { keyframes } from 'styled-components';
import { Github, Linkedin, Mail } from 'lucide-react';

// --- ANIMATIONS ---
const fadeIn = keyframes`
  from { opacity: 0; transform: scale(0.9); }
  to { opacity: 1; transform: scale(1); }
`;

const pulseGlow = keyframes`
  0%, 100% { box-shadow: 0 0 20px rgba(154, 52, 255, 0.3); }
  50% { box-shadow: 0 0 35px rgba(154, 52, 255, 0.6); }
`;

// --- STYLED COMPONENTS ---
const ContactContainer = styled.section`
  padding: 150px 0;
  background-color: #111;
  color: #EAEAEA;
  position: relative;
  overflow: hidden;
  text-align: center;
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

const StyledSVG = styled.svg`
  width: 100%;
  height: 100%;
  .node { animation: ${keyframes`0%,100%{r:3;opacity:.8}50%{r:5;opacity:1}`} 4s ease-in-out infinite; }
  .line { stroke-dasharray: 1000; animation: ${keyframes`0%{stroke-dashoffset:1000}100%{stroke-dashoffset:0}`} 15s linear infinite; }
`;

const ContentWrapper = styled.div`
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  align-items: center;
  animation: ${fadeIn} 1s ease-out;
`;

const SectionTitle = styled.h2`
  font-size: clamp(2rem, 5vw, 3rem);
  font-weight: 700;
  margin-bottom: 1.5rem;
`;

const Subtitle = styled.p`
  color: #a0a0a0;
  max-width: 500px;
  margin-bottom: 3rem;
  line-height: 1.7;
`;

const EmailButton = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  background: #9A34FF;
  color: white;
  padding: 1.2rem 2.5rem;
  border-radius: 8px;
  text-decoration: none;
  font-weight: 600;
  font-size: 1.1rem;
  transition: transform 0.3s, box-shadow 0.3s;
  box-shadow: 0 0 20px rgba(154, 52, 255, 0.5);
  margin-bottom: 4rem;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 10px 30px rgba(154, 52, 255, 0.7);
  }
`;

const SocialLinks = styled.div`
  display: flex;
  gap: 2rem;
  margin-bottom: 4rem;

  a {
    color: #a0a0a0;
    transition: color 0.3s, transform 0.3s;
    &:hover {
      color: #FFD700;
      transform: translateY(-3px);
    }
  }
`;

const FooterInfo = styled.div`
  font-family: 'Roboto Mono', monospace;
  font-size: 0.9rem;
  color: #a0a0a0;
`;


// --- GENERATIVE ART COMPONENT ---
const GenerativeArt = ({ mousePosition }) => {
  const [nodes, setNodes] = useState([]);
  const [lines, setLines] = useState([]);

  useEffect(() => {
    const numNodes = 25;
    const newNodes = Array.from({ length: numNodes }, () => ({ x: Math.random() * 100, y: Math.random() * 100, delay: Math.random() * 4 }));
    const newLines = [];
    for (let i = 0; i < numNodes; i++) {
      for (let j = i + 1; j < numNodes; j++) {
        const dist = Math.hypot(newNodes[i].x - newNodes[j].x, newNodes[i].y - newNodes[j].y);
        if (dist < 35) {
          newLines.push({ x1: newNodes[i].x, y1: newNodes[i].y, x2: newNodes[j].x, y2: newNodes[j].y, delay: Math.random() * 15 });
        }
      }
    }
    setNodes(newNodes);
    setLines(newLines);
  }, []);

  const parallaxX = (mousePosition.x / window.innerWidth - 0.5) * -30;
  const parallaxY = (mousePosition.y / window.innerHeight - 0.5) * -30;

  return (
    <StyledSVG viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="lineGradientContact" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#9A34FF" />
          <stop offset="100%" stopColor="#FFD700" />
        </linearGradient>
      </defs>
      <g style={{ transform: `translate(${parallaxX}px, ${parallaxY}px)`, transition: 'transform 0.5s ease-out' }}>
        {lines.map((line, i) => <line key={i} className="line" {...line} stroke="url(#lineGradientContact)" strokeWidth="0.1" strokeOpacity="0.5" style={{ animationDelay: `${line.delay}s` }} />)}
        {nodes.map((node, i) => <circle key={i} className="node" {...node} fill="#FFD700" style={{ animationDelay: `${node.delay}s` }} />)}
      </g>
    </StyledSVG>
  );
};


// --- MAIN CONTACT COMPONENT ---
const Contact = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [time, setTime] = useState('');

  useEffect(() => {
    const handleMouseMove = (event) => setMousePosition({ x: event.clientX, y: event.clientY });
    window.addEventListener('mousemove', handleMouseMove);

    const timer = setInterval(() => {
      const gmtTime = new Date().toLocaleTimeString('en-US', { timeZone: 'GMT', hour12: true, hour: '2-digit', minute: '2-digit' });
      setTime(gmtTime);
    }, 1000);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      clearInterval(timer);
    };
  }, []);

  return (
    <ContactContainer id="contact">
      <ArtContainer>
        <GenerativeArt mousePosition={mousePosition} />
      </ArtContainer>
      <ContentWrapper>
        <SectionTitle>Get In Touch</SectionTitle>
        <Subtitle>
          I'm currently open to new opportunities and collaborations. Whether you have a question or just want to say hi, my inbox is always open. Let's build something amazing together.
        </Subtitle>
        <EmailButton href="mailto:samuelquaigraine6814@gmail.com">
          <Mail size={22} /> Say Hello
        </EmailButton>
        <SocialLinks>
          <a href="#" target="_blank" rel="noopener noreferrer"><Github size={28} /></a>
          <a href="#" target="_blank" rel="noopener noreferrer"><Linkedin size={28} /></a>
        </SocialLinks>
        <FooterInfo>
          {time && `Local Time: ${time} — Kumasi, GH`}
        </FooterInfo>
      </ContentWrapper>
    </ContactContainer>
  );
};

export default Contact;
