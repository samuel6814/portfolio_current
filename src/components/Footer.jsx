import React from 'react';
import styled from 'styled-components';
import { Github, Linkedin } from 'lucide-react';

// --- STYLED COMPONENTS ---
const FooterContainer = styled.footer`
  padding: 2rem 50px;
  background-color: #111;
  color: #a0a0a0;
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-family: 'Roboto Mono', monospace;
  font-size: 0.9rem;
  border-top: 1px solid rgba(255, 255, 255, 0.1);

  @media (max-width: 768px) {
    flex-direction: column;
    gap: 1rem;
    padding: 1.5rem 25px;
  }
`;

const Copyright = styled.div``;

const SocialLinks = styled.div`
  display: flex;
  gap: 1.5rem;

  a {
    color: #a0a0a0;
    transition: color 0.3s, transform 0.3s;
    &:hover {
      color: #FFD700; /* Gold hover from contact section */
      transform: translateY(-3px);
    }
  }
`;

// --- FOOTER COMPONENT ---
const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <FooterContainer>
      <Copyright>
        &copy; {currentYear} Quaigraine Samuel. All Rights Reserved.
      </Copyright>
      <SocialLinks>
        <a href="#" target="_blank" rel="noopener noreferrer"><Github size={22} /></a>
        <a href="#" target="_blank" rel="noopener noreferrer"><Linkedin size={22} /></a>
      </SocialLinks>
    </FooterContainer>
  );
};

export default Footer;
