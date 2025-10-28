/* TODO: Create button component and use it here
 *  TODO: Create separate styles for quiz page */

export default function QuizPage() {
  return (
    <div className="quiz-page">
      <div className="question">
        <h3>What is the capital of France?</h3>
      </div>
      <div className="answers">
        <button>Answer 1</button>
        <button>Answer 2</button>
        <button>Answer 3</button>
        <button>Answer 4</button>
      </div>
    </div>
  );
}
