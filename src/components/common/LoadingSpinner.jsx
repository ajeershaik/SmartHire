import "./LoadingSpinner.css";
import { FaSpinner } from "react-icons/fa";

function LoadingSpinner({ message = "Loading..." }) {
  return (
    <div className="loading-container">
      <FaSpinner className="loading-spinner" />
      <p>{message}</p>
    </div>
  );
}

export default LoadingSpinner;