function ApplicationCard({ application }) {
  return (
    <div className="card shadow-sm border-0 mb-3">
      <div className="card-body">

        <h5>{application.role}</h5>

        <h6 className="text-muted">
          {application.company}
        </h6>

        <p>
          Applied :
          {" "}
          {application.appliedDate}
        </p>

        <span
          className={`badge ${
            application.status === "Rejected"
              ? "bg-danger"
              : application.status === "Applied"
              ? "bg-warning text-dark"
              : "bg-success"
          }`}
        >
          {application.status}
        </span>

      </div>
    </div>
  );
}

export default ApplicationCard;