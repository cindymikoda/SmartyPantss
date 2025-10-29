import "./styles/index.css";
import Button from "./components/Button";

export default function App() {
  return (
    <div>
      <h1>Hello React</h1>
      <Button label="Click me" onClick={() => alert("Button clicked!")} />
      <button style={{ background: "red", color: "white", padding: "10px" }}>
        Test Button
      </button>
    </div>
  );
}
