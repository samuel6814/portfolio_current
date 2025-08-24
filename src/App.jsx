import React from "react";
import styled from "styled-components";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

const Container = styled.div`
  height: 100vh;
  scroll-snap-type: y mandatory;
  scrollbar-width: none;
  color: white;
  &::-webkit-scrollbar {
    display: none;
  }
`;

const Section = styled.div`
  scroll-snap-align: start; /* Ensures the section aligns on scroll */
`;

const App = () => {
  return (
    <Container>
      
      <Section id="home">
        <Hero />
      </Section>

      <Section>
        <About/>
      </Section>

      <Section>
        <Projects/>
      </Section>
   
      <Section>
        <Contact/>
      </Section>

      <Section>
        <Footer/>
      </Section>

    </Container>
  );
};

export default App;
    