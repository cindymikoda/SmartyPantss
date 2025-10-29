/**
 * OpenTDB client and helpers
 */
import { decode as decodeEntities } from "html-entities";

const DEFAULT_API_URL = "https://opentdb.com/api.php";

function getApiBaseUrl() {
  const url = import.meta?.env?.VITE_TRIVIA_API_URL;
  return url && typeof url === "string" && url.trim().length > 0
    ? url
    : DEFAULT_API_URL;
}

export function shuffleArray(items) {
  // Shuffle for unbiased randomization
  const array = [...items];
  for (let i = array.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

export function decodeHtml(htmlString) {
  return decodeEntities(htmlString ?? "");
}

export async function fetchQuestions({
  amount = 5,
  difficulty = "easy",
  type = "multiple",
} = {}) {
  // Build request URL using configured or default base
  const base = getApiBaseUrl();
  const url = `${base}?amount=${encodeURIComponent(
    amount
  )}&difficulty=${encodeURIComponent(difficulty)}&type=${encodeURIComponent(
    type
  )}`;

  const response = await fetch(url, { method: "GET" });
  if (!response.ok) {
    throw new Error(`Failed to fetch questions (${response.status})`);
  }
  const data = await response.json();
  if (data?.response_code !== 0 || !Array.isArray(data?.results)) {
    throw new Error("API returned no results");
  }

  // Normalize questions with decoded text and shuffled options
  return data.results.map((q, idx) => {
    const decodedQuestion = decodeHtml(q.question);
    const correct = decodeHtml(q.correct_answer);
    const incorrect = q.incorrect_answers.map(decodeHtml);
    const options = shuffleArray([correct, ...incorrect]);
    return {
      // Local unique id for selections
      id: `${Date.now()}_${idx}`,
      category: q.category,
      difficulty: q.difficulty,
      question: decodedQuestion,
      correctAnswer: correct,
      options,
    };
  });
}
