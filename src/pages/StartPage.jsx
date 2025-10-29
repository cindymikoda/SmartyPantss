import React from "react";
import Button from "../components/Button";

export default function StartPage() {
  return (
    <div className="start-page">
      <h1>SmartyPants</h1>
      <p>Are you a real smarty pants?</p>
      <p>Test your knowledge and see if you can score 5 out of 5!</p>
      <Button label="Start Quiz" onClick={() => {}} />
    </div>
  );
}
