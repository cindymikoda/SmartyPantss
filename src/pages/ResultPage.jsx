import Button from "../components/Button";
import "../styles/components/results.css";

export default function ResultPage({
  score,
  total,
  questions,
  selectedAnswers,
  onPlayAgain,
  onConsolationConfetti,
}) {
  return (
    <div className="result-page">
      {/* Review of all questions with answer highlighting */}
      <div className="check-answers">
        {questions?.map((q) => (
          <div key={q.id} className="result-item">
            <h3 className="result-question-title">{q.question}</h3>
            <div className="result-options">
              {q.options.map((opt) => {
                const isCorrect = opt === q.correctAnswer;
                const isSelected = selectedAnswers?.[q.id] === opt;
                return (
                  <span
                    key={opt}
                    className={`result-badge${
                      isCorrect
                        ? " correct"
                        : isSelected
                        ? " wrong-selected"
                        : ""
                    }`}
                  >
                    {opt}
                  </span>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <div className="final-result">
        <h1>Quiz Result</h1>
        <p>
          You scored {score} out of {total}!
        </p>
        <div style={{ display: "flex", gap: 8, justifyContent: "center" }}>
          <Button label="Play Again" onClick={onPlayAgain} />
          <Button
            label="Consolation Confetti"
            onClick={onConsolationConfetti}
          />
        </div>
      </div>
    </div>
  );
}
