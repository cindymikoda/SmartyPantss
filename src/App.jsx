import "./styles/index.css";
import StartPage from "./pages/StartPage";
import QuizPage from "./pages/QuizPage";
import ResultPage from "./pages/ResultPage";
import { useState } from "react";

const [currentPage, setCurrentPage] = useState("StartPage");

export default function App() {
  return (
    <div>
      <h1>Hello React</h1>
      {currentPage === "StartPage" && <StartPage />}
      {currentPage === "QuizPage" && <QuizPage />}
      {currentPage === "ResultPage" && <ResultPage />}
    </div>
  );
}
