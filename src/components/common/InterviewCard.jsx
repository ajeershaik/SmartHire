function InterviewCard({ interview }) {
  return (
    <div className="card shadow-sm border-0 mb-3">
      <div className="card-body">

        <h5>{interview.company}</h5>

        <p className="mb-1">
          {interview.role}
        </p>

        <p className="mb-1">
          📅 {interview.date}
        </p>

        <p>
          🕒 {interview.time}
        </p>

      </div>
    </div>
  );
}

export default InterviewCard;