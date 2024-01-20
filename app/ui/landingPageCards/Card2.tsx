import React, { ReactNode, useEffect, useRef } from "react";
import Eclipse from "@/public/icons/Ellipse 64.svg";
import { Stack, Button } from "@mantine/core";
import Image from "next/image";

interface ButtonProps {
  label: string;
  backgroundColor: string; 
}

interface Card1 {
  header: string;
  subHeader: string;
  buttons1: ButtonProps[];
}

const Card1 = ({ header, subHeader, buttons1 }: Card1) => {
  // Ensure a minimum of three buttons1
  const leftButtons = buttons1.slice(0, Math.max(buttons1.length - 1, 4));
//   const rightButton = buttons1.slice(-1)[0]; // Take the last button for the right
const buttonRef = useRef<HTMLButtonElement>(null);
  return (
    <Stack className="mt-4 w-full shadow-lg border py-6 px-6 relative">
      <div className="text-xl lg:text-2xl">
        <h2 className="text-primary font-bold">{header}</h2>
      </div>
      <div className="text-sm lg:text-sm">
        <p className="text-[#4F4F4F]">{subHeader}</p>
      </div>
      <div className="mt-8 flex">
        {/* Left buttons */}
        {/* <div className="flex-1 flex">
          {leftButtons.map((button, index) => (
            <Button key={index} size="sm" style={{ backgroundColor: button.backgroundColor }} className="mr-2 rounded-full text-black ">
              {button.label}
            </Button>
          ))}
        </div> */}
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
              <Button
                key={index}
                ref={buttonRef} 
                size="sm"
                style={{ backgroundColor: button.backgroundColor }}
                className={`mr-2 rounded-full text-black ${animationClasses}`}
              >
                {button.label}
              </Button>
            );
          })}
        </div>
        {/* Right button */}
        <div>
        <></>
        </div>
      </div>
    </Stack>
  );
};

export default Card1;
