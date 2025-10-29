import "../styles/components/button.css";

// Generic button with optional disabled state
export default function Button({ label, onClick, disabled = false }) {
  return (
    <button
      className="button"
      onClick={onClick}
      disabled={disabled}
      aria-disabled={disabled}
    >
      {label}
    </button>
  );
}
