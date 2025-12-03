import React from "react";
import styled from "styled-components";
import { HeroImageProps } from "./HeroImage.types.tsx";

const HeroContainer = styled.div<{ disabled?: boolean; src: string }>`
  width: 100%;
  height: 300px; /* Fixed height for a banner look */
 
  background-image: url(${(props) => props.src});
  background-size: cover; /* Ensures image covers the whole box */
  background-position: center; /* Centers the image */
 
  display: flex;
  align-items: center;
  justify-content: center;

  opacity: ${(props) => (props.disabled ? 0.5 : 1)};
  filter: ${(props) => (props.disabled ? "grayscale(100%)" : "none")};
  cursor: ${(props) => (props.disabled ? "not-allowed" : "default")};

  @media (max-width: 768px) {
    height: 200px; /* Shrink height on mobile */
  }
`;

const HeroText = styled.h1<{ disabled?: boolean }>`
  font-family: Helvetica, Arial, sans-serif;
  font-size: 3rem;
  font-weight: bold;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.7); /* Black shadow to make text readable */
  
  color: ${(props) => (props.disabled ? "#cccccc" : "#ffffff")};

  @media (max-width: 768px) {
    font-size: 1.5rem; /* Smaller text on mobile */
  }
`;

const HeroImage: React.FC<HeroImageProps> = ({ src, text, disabled = false }) => {
  return (
    <HeroContainer src={src} disabled={disabled} data-testid="hero-container">
      {text && <HeroText disabled={disabled}>{text}</HeroText>}
    </HeroContainer>
  );
};

export default HeroImage;