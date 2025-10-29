import Button from "../components/Button";
import LoadingSpinner from "../components/LoadingSpinner";
import "../styles/components/quiz.css";

export default function QuizPage({
  questions,
  selectedAnswers,
  onSelectAnswer,
  onSubmit,
  loading,
}) {
  // All questions must have a selected answer before submission
  const allAnswered =
    questions.length > 0 && questions.every((q) => selectedAnswers[q.id]);

  return (
    <div className="quiz-page">
      {loading && <LoadingSpinner />}
      {!loading &&
        questions.map((q) => (
          <div key={q.id} className="quiz-question">
            <h3 className="quiz-question-title">{q.question}</h3>
            <div className="quiz-answers">
              {q.options.map((opt) => {
                const isSelected = selectedAnswers[q.id] === opt;
                return (
                  <button
                    key={opt}
                    onClick={() => onSelectAnswer(q.id, opt)}
                    className={`quiz-answer-button${
                      isSelected ? " selected" : ""
                    }`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      {!loading && questions.length > 0 && (
        <div className="quiz-submit" style={{ marginTop: 24 }}>
          <Button
            label={allAnswered ? "Submit" : "Select answers to continue"}
            onClick={onSubmit}
            disabled={!allAnswered}
          />
        </div>
      )}
    </div>
  );
}
