import Button from "../components/Button";
import Confetti from "../components/Confetti";
import "../styles/components/results.css";

export default function ResultPage({
  score,
  total,
  questions,
  selectedAnswers,
  onPlayAgain,
}) {
  return (
    <div className="result-page">
      <Confetti isVisible={score === total && total > 0} />
      <h1>Quiz Result</h1>
      <p>
        You scored {score} out of {total}!
      </p>

      <div style={{ marginTop: 24 }}>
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

      <div style={{ marginTop: 24 }}>
        <Button label="Play Again" onClick={onPlayAgain} />
      </div>
    </div>
  );
}
