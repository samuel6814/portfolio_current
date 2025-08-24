import React, { useState, useEffect } from 'react';
import styled, { keyframes } from 'styled-components';
import { Download, Menu, X } from 'lucide-react';

// --- ANIMATIONS ---
const fadeInDown = keyframes`
  from {
    opacity: 0;
    transform: translateY(-20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const glitch = keyframes`
  0% { transform: translate(0); }
  20% { transform: translate(-2px, 2px); }
  40% { transform: translate(-2px, -2px); }
  60% { transform: translate(2px, 2px); }
  80% { transform: translate(2px, -2px); }
  100% { transform: translate(0); }
`;

// --- STYLED COMPONENTS ---
const NavContainer = styled.header`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  padding: 1rem 50px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-color: ${props => props.scrolled ? 'rgba(17, 17, 17, 0.8)' : 'transparent'};
  backdrop-filter: blur(10px);
  z-index: 1000;
  transition: background-color 0.3s ease-in-out, border-bottom 0.3s ease-in-out;
  border-bottom: 1px solid ${props => props.scrolled ? 'rgba(255, 255, 255, 0.1)' : 'transparent'};
  animation: ${fadeInDown} 0.8s ease-out;

  @media (max-width: 768px) {
    padding: 1rem 25px;
  }
`;

const Logo = styled.a`
  position: relative;
  color: #EAEAEA;
  text-decoration: none;
  font-size: 1.5rem;
  font-weight: 700;
  font-family: 'Roboto Mono', monospace;
  z-index: 1;

  &:hover {
    animation: ${glitch} 0.2s linear;
  }
`;

const DesktopNav = styled.nav`
  display: flex;
  align-items: center;
  gap: 20px;

  @media (max-width: 768px) {
    display: none;
  }
`;

const NavLink = styled.a`
  position: relative;
  color: #a0a0a0;
  text-decoration: none;
  font-family: 'Roboto Mono', monospace;
  font-size: 0.9rem;
  padding: 10px 5px;
  transition: color 0.3s ease;

  &::after {
    content: '';
    position: absolute;
    width: 100%;
    height: 2px;
    bottom: 0;
    left: 0;
    background-color: #9A34FF;
    transform: scaleX(0);
    transform-origin: bottom right;
    transition: transform 0.3s ease-out;
  }

  &:hover {
    color: #EAEAEA;
  }

  &:hover::after {
    transform: scaleX(1);
    transform-origin: bottom left;
  }
`;

const ResumeButton = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 0.75rem 1.5rem;
  border-radius: 8px;
  background: #9A34FF;
  color: white;
  text-decoration: none;
  font-weight: 600;
  font-size: 0.9rem;
  transition: transform 0.3s, box-shadow 0.3s;
  box-shadow: 0 0 15px rgba(154, 52, 255, 0.4);
  margin-left: 15px;

  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 8px 25px rgba(154, 52, 255, 0.6);
  }
`;

// --- MOBILE NAV ---
const HamburgerButton = styled.button`
  display: none;
  background: none;
  border: none;
  color: #EAEAEA;
  cursor: pointer;
  z-index: 1001;

  @media (max-width: 768px) {
    display: block;
  }
`;

const MobileMenuOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(17, 17, 17, 0.95);
  backdrop-filter: blur(15px);
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  transition: opacity 0.3s ease;
  opacity: ${props => props.isOpen ? 1 : 0};
  pointer-events: ${props => props.isOpen ? 'auto' : 'none'};
  z-index: 1000;
`;

const MobileNavLink = styled.a`
  color: #EAEAEA;
  font-size: 2rem;
  margin: 1.5rem 0;
  text-decoration: none;
  font-weight: 600;
  opacity: 0;
  transform: translateY(20px);
  animation: ${props => props.isOpen ? fadeInDown : 'none'} 0.5s ease forwards;

  &:nth-child(1) { animation-delay: 0.2s; }
  &:nth-child(2) { animation-delay: 0.3s; }
  &:nth-child(3) { animation-delay: 0.4s; }
  &:nth-child(4) { animation-delay: 0.5s; }
`;


// --- NAVBAR COMPONENT ---
const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    // Prevent scrolling when mobile menu is open
    document.body.style.overflow = isMenuOpen ? 'hidden' : 'auto';
  }, [isMenuOpen]);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <>
      <NavContainer scrolled={scrolled}>
        <Logo href="#">SQ</Logo>
        
        <DesktopNav>
          <NavLink href="#about">About</NavLink>
          <NavLink href="#projects">Projects</NavLink>
          <NavLink href="#skills">Skills</NavLink>
          <NavLink href="#contact">Contact</NavLink>
          <ResumeButton href="/resume.pdf" target="_blank" rel="noopener noreferrer">
            Resume <Download size={16} />
          </ResumeButton>
        </DesktopNav>

        <HamburgerButton onClick={toggleMenu}>
          {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </HamburgerButton>
      </NavContainer>

      <MobileMenuOverlay isOpen={isMenuOpen}>
        <MobileNavLink isOpen={isMenuOpen} href="#about" onClick={toggleMenu}>About</MobileNavLink>
        <MobileNavLink isOpen={isMenuOpen} href="#projects" onClick={toggleMenu}>Projects</MobileNavLink>
        <MobileNavLink isOpen={isMenuOpen} href="#skills" onClick={toggleMenu}>Skills</MobileNavLink>
        <MobileNavLink isOpen={isMenuOpen} href="#contact" onClick={toggleMenu}>Contact</MobileNavLink>
      </MobileMenuOverlay>
    </>
  );
};

export default Navbar;
