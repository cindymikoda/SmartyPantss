import React from "react";
import Confetti from "react-confetti";
import { useWindowSize } from "react-use";

// Full-viewport confetti that renders behind page content
export default function ConfettiComponent({ isVisible }) {
  const { width, height } = useWindowSize();
  if (!isVisible) return null;
  return (
    <Confetti
      width={width}
      height={height}
      numberOfPieces={400}
      recycle={true}
      style={{ position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none" }}
    />
  );
}
