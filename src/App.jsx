import "./styles/index.css";
import StartPage from "./pages/StartPage";
import QuizPage from "./pages/QuizPage";
import ResultPage from "./pages/ResultPage";
import { useCallback, useMemo, useState } from "react";
import { fetchQuestions } from "./lib/opentdb";

export default function App() {
  const [currentPage, setCurrentPage] = useState("StartPage");
  const [questions, setQuestions] = useState([]);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const numCorrect = useMemo(() => {
    return questions.reduce((count, q) => {
      const selected = selectedAnswers[q.id];
      return count + (selected === q.correctAnswer ? 1 : 0);
    }, 0);
  }, [questions, selectedAnswers]);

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
    loadQuiz();
  }, [loadQuiz]);

  return (
    <div>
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
        />
      )}
    </div>
  );
}
