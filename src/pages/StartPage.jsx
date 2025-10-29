import React from "react";
import Button from "../components/Button";

export default function StartPage({ onStart, loading, error }) {
  return (
    <div className="start-page">
      <h1>SmartyPants</h1>
      <p>Are you a real smarty pants?</p>
      <p>Test your knowledge and see if you can score 5 out of 5!</p>
      {error && <p style={{ color: "red" }}>{error}</p>}
      {/* Disable start while we fetch questions */}
      <Button
        label={loading ? "Loading..." : "Start Quiz"}
        onClick={onStart}
        disabled={loading}
      />
    </div>
  );
}
