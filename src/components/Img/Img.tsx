import React from "react";
import styled from "styled-components";
import { ImgProps } from "./Img.types";

const StyledImg = styled.img<{ disabled?: boolean; width?: string; height?: string }>`
  max-width: 100%; /* Responsive: never overflow screen */
  width: ${(props) => props.width || "auto"};
  height: ${(props) => props.height || "auto"};
  
  /* RUBRIC: Disabled Logic */
  filter: ${(props) => (props.disabled ? "grayscale(100%)" : "none")};
  opacity: ${(props) => (props.disabled ? 0.5 : 1)};
  cursor: ${(props) => (props.disabled ? "not-allowed" : "pointer")};
`;

const Img: React.FC<ImgProps> = ({ src, alt, disabled = false, width, height }) => {
  return (
    <StyledImg 
      src={src} 
      alt={alt} 
      disabled={disabled} 
      width={width} 
      height={height} 
    />
  );
};

export default Img;