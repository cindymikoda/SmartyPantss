import "./styles/index.css";
import StartPage from "./pages/StartPage";
import QuizPage from "./pages/QuizPage";
import ResultPage from "./pages/ResultPage";
import { useCallback, useMemo, useState } from "react";
import { fetchQuestions } from "./lib/opentdb";
import Confetti from "./components/Confetti";

export default function App() {
  // Page router state: StartPage | QuizPage | ResultPage
  const [currentPage, setCurrentPage] = useState("StartPage");
  // Current quiz data (normalized question objects)
  const [questions, setQuestions] = useState([]);
  // Map of questionId -> selected answer text
  const [selectedAnswers, setSelectedAnswers] = useState({});
  // UX state
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  // Bonus confetti trigger (manual)
  const [bonusConfetti, setBonusConfetti] = useState(false);

  // Total correct answers for current selection
  const numCorrect = useMemo(() => {
    return questions.reduce((count, q) => {
      const selected = selectedAnswers[q.id];
      return count + (selected === q.correctAnswer ? 1 : 0);
    }, 0);
  }, [questions, selectedAnswers]);

  // Fetch a new quiz and navigate to QuizPage
  const loadQuiz = useCallback(async () => {
    setLoading(true);
    setError("");
    setSelectedAnswers({});
    try {
      const data = await fetchQuestions({
        amount: 5,
        difficulty: "hard",
        type: "multiple",
      });
      setQuestions(data);
      setCurrentPage("QuizPage");
    } catch (e) {
      setError(e?.message || "Failed to load questions");
      setCurrentPage("StartPage");
    } finally {
      setLoading(false);
    }
  }, []);

  // UI handlers
  const handleStart = useCallback(() => {
    loadQuiz();
  }, [loadQuiz]);

  const handleSelect = useCallback((questionId, answer) => {
    setSelectedAnswers((prev) => ({ ...prev, [questionId]: answer }));
  }, []);

  const handleSubmit = useCallback(() => {
    setCurrentPage("ResultPage");
  }, []);

  const handlePlayAgain = useCallback(() => {
    setBonusConfetti(false);
    loadQuiz();
  }, [loadQuiz]);

  // Fire confetti even if score < total; stays on until Play Again
  const triggerConsolationConfetti = useCallback(() => {
    setBonusConfetti(true);
  }, []);

  return (
    <div>
      {currentPage === "ResultPage" && (
        <Confetti
          isVisible={
            questions.length > 0 &&
            (numCorrect === questions.length || bonusConfetti)
          }
        />
      )}
      {currentPage === "StartPage" && (
        <StartPage onStart={handleStart} loading={loading} error={error} />
      )}
      {currentPage === "QuizPage" && (
        <QuizPage
          questions={questions}
          selectedAnswers={selectedAnswers}
          onSelectAnswer={handleSelect}
          onSubmit={handleSubmit}
          loading={loading}
        />
      )}
      {currentPage === "ResultPage" && (
        <ResultPage
          score={numCorrect}
          total={questions.length}
          questions={questions}
          selectedAnswers={selectedAnswers}
          onPlayAgain={handlePlayAgain}
          onConsolationConfetti={triggerConsolationConfetti}
        />
      )}
    </div>
  );
}
