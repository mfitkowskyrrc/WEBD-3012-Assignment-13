import React from "react";
import styled from "styled-components";
import { CardProps } from "./Card.types";

const StyledCard = styled.div<{ disabled?: boolean }>`
  border: 1px solid #ddd;
  border-radius: 8px;
  width: 300px; /* Fixed width on desktop */
  overflow: hidden; /* Ensures image doesn't poke out of rounded corners */
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1); /* Subtle drop shadow */
  font-family: sans-serif;
  transition: transform 0.2s ease-in-out;
  
  background-color: ${(props) => (props.disabled ? "#f0f0f0" : "white")};
  opacity: ${(props) => (props.disabled ? 0.6 : 1)};
  cursor: ${(props) => (props.disabled ? "not-allowed" : "pointer")};
  pointer-events: ${(props) => (props.disabled ? "none" : "auto")};

  &:hover {
    transform: ${(props) => (props.disabled ? "none" : "translateY(-5px)")};
    box-shadow: ${(props) => (props.disabled ? "none" : "0 8px 12px rgba(0, 0, 0, 0.15)")};
  }

  @media (max-width: 768px) {
    width: 100%; /* Full width on mobile */
  }
`;

const CardImage = styled.img`
  width: 100%;
  height: 180px;
  object-fit: cover; /* Crops image nicely */
`;

const CardContent = styled.div`
  padding: 16px;
`;

const CardTitle = styled.h3`
  margin: 0 0 8px;
  font-size: 1.25rem;
  color: #333;
`;

const CardText = styled.p`
  margin: 0;
  color: #666;
  line-height: 1.5;
`;

const Card: React.FC<CardProps> = ({ title, content, image, disabled = false }) => {
  return (
    <StyledCard disabled={disabled} data-testid="card">
      {image && <CardImage src={image} alt={title} />}
      <CardContent>
        <CardTitle>{title}</CardTitle>
        <CardText>{content}</CardText>
      </CardContent>
    </StyledCard>
  );
};

export default Card;