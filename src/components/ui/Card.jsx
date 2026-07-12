function Card({ title, children }) {
  return (
    <div className="card shadow-sm border-0">

      {title && (
        <div className="card-header bg-white">
          <h4 className="mb-0">{title}</h4>
        </div>
      )}

      <div className="card-body">
        {children}
      </div>

    </div>
  );
}

export default Card;