import React, { useState, useEffect } from "react";

interface TypewriterTextProps {
    sentences: string[];
}

const TypewriterText = ({ sentences }:TypewriterTextProps ) => {
  const [currentSentenceIndex, setCurrentSentenceIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const sentence = sentences[currentSentenceIndex];
    const speed = isDeleting ? 60 : 150; // Adjust speed as needed

    const typeEffect = () => {
      const currentIndex = isDeleting
        ? currentText.length - 1
        : currentText.length + 1;

      const newText = isDeleting
        ? sentence.substring(0, currentIndex)
        : sentence.substring(0, currentIndex);

      setCurrentText(newText);

      if (!isDeleting && newText === sentence) {
        // Start deleting after typing complete sentence
        setTimeout(() => setIsDeleting(true), 2000); // Pause for 2 seconds before deleting
      } else if (isDeleting && newText === "") {
        // Move to the next sentence after deleting complete sentence
        setIsDeleting(false);
        setCurrentSentenceIndex(
          (currentSentenceIndex + 1) % sentences.length
        );
      }
    };

    const typeTimer = setTimeout(typeEffect, speed);

    return () => clearTimeout(typeTimer);
  }, [currentText, currentSentenceIndex, isDeleting, sentences]);

  return <p className="text-[#0b1d23] mt-3 md:mt-6 lg:mt-10 text-3xl md:text-4xl lg:text-6xl font-semibold  md:mb-12 lg:mb-8">{currentText}</p>;
};

export default TypewriterText;
