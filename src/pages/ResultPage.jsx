/* TODO: Create button component and use it here
 *  TODO: Create separate styles for result page */

export default function ResultPage() {
  return (
    <div className="result-page">
      <h1>Quiz Result</h1>
      <p>You scored 5 out of 5!</p>
      <div className="answers">
        <p>Your answer: </p>
        <p>Correct answer:</p>
      </div>
      <button>Try Again</button> // TODO: Create button component and use it
      here
    </div>
  );
}
