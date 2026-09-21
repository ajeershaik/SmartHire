import { FaInbox } from "react-icons/fa";

function NoData({
  title = "No Data Available",
  message = "There is nothing to display right now.",
}) {
  return (
    <div className="text-center py-5 text-muted">

      <FaInbox size={45} className="mb-3" />

      <h5>{title}</h5>

      <p>{message}</p>

    </div>
  );
}

export default NoData;