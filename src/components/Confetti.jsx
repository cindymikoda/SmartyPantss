import React from "react";
import Confetti from "react-confetti";
import { useWindowSize } from "react-use";

export default function ConfettiComponent({ isVisible }) {
  const { width, height } = useWindowSize();
  return isVisible && <Confetti width={width} height={height} />;
}
