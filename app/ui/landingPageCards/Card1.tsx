import React, { ReactNode, useEffect, useRef } from "react";
import Eclipse from "@/public/icons/Ellipse 64.svg";
import { Stack, Button } from "@mantine/core";
import Image from "next/image";
import "./animation.css"; 

interface ButtonProps {
  label: string;
  backgroundColor: string; 
}

interface Card {
  header: string;
  subHeader: string;
  buttons: ButtonProps[];
}

const Card = ({ header, subHeader, buttons }: Card) => {
  // Ensure a minimum of three buttons
  const leftButtons = buttons.slice(0, Math.max(buttons.length - 1, 3));
  const rightButton = buttons.slice(-1)[0]; // Take the last button for the right
  const buttonRef = useRef<HTMLButtonElement>(null);
  return (
    <Stack className="mt-4 w-full shadow-lg border py-6 px-6 relative flex flex-wrap">
      <div className="text-xl lg:text-2xl">
        <h2 className="text-primary font-bold">{header}</h2>
      </div>
      <div className="text-sm lg:text-sm w-full">
        <p className="text-[#4F4F4F]">{subHeader}</p>
      </div>
      <div className="mt-8 flex">
        {/* Left buttons */}
        <div className="flex-1 md:flex">
          {leftButtons.map((button, index) => {
            // Animation classes for each button
            const animationClasses = `animate-button-${index + 1}`;
            useEffect(() => {
              const buttonElement = buttonRef.current;
              if (buttonElement) {
                buttonElement.classList.add(animationClasses);
              }
            }, []);

            return (
              <div className="">
                <Button
                  key={index}
                  ref={buttonRef}
                  size="sm"
                  style={{ backgroundColor: button.backgroundColor, width: "fit-content"}}
                  className={`mr-2 rounded-full text-black ${animationClasses}`}
                >
                  {button.label}
                </Button>
              </div>
            );
          })}
        </div>
        {/* Right button */}
        <div>
          <Button size="sm" className={`ml-2 rounded-full text-black animate-button-right`} style={{ backgroundColor: rightButton.backgroundColor }}>
            {rightButton?.label}
          </Button>
        </div>
      </div>
    </Stack>
  );
};

export default Card;
