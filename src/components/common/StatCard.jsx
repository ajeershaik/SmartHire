import "./StatCard.css";

function StatCard({
  title,
  value,
  icon,
  color = "#0d6efd",
}) {
  return (
    <div className="stat-card">

      <div className="stat-card-icon"
        style={{ background: color }}
      >
        {icon}
      </div>

      <div className="stat-card-content">

        <h6>{title}</h6>

        <h2>{value}</h2>

        <small className="text-success">
          ▲ 12% this month
        </small>

      </div>

    </div>
  );
}

export default StatCard;