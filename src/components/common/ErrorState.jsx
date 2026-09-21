import { FaExclamationTriangle } from "react-icons/fa";

function ErrorState({
  title = "Something went wrong",
  message = "We couldn't load the requested data.",
}) {
  return (
    <div className="text-center py-5 text-danger">

      <FaExclamationTriangle
        size={45}
        className="mb-3"
      />

      <h5>{title}</h5>

      <p>{message}</p>

    </div>
  );
}

export default ErrorState;