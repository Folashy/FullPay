import React, { ReactNode, useEffect, useRef } from "react";
import Eclipse from "@/public/icons/Ellipse 64.svg";
import { Stack, Button } from "@mantine/core";
import Image from "next/image";

interface ButtonProps {
  label: string;
  backgroundColor: string; 
}

interface Card2 {
  header: string;
  subHeader: string;
  buttons2: ButtonProps[];
}

const Card2 = ({ header, subHeader, buttons2 }: Card2) => {
  // Ensure a minimum of three buttons2
  const leftButtons = buttons2.slice(0, Math.max(buttons2.length - 1, 3));
  const rightButton = buttons2.slice(-1)[0]; // Take the last button for the right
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
        {/* Left buttons2 */}
        {/* <div className="flex-1 flex">
          {leftButtons.map((button, index) => (
            <Button key={index} size="xs" style={{ backgroundColor: button.backgroundColor }} className="mr-2 rounded-full text-black">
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
              <div className="">
                <Button
                  key={index}
                  ref={buttonRef}
                  size="sm"
                  style={{ backgroundColor: button.backgroundColor, width: "fit-content" }}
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
          <></>
        </div>
      </div>
    </Stack>
  );
};

export default Card2;
