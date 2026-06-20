const Card = ({ title, children }) => {
  return (
    <div className="bg-white rounded shadow p-4 h-95 flex flex-col">
      <div className="font-semibold mb-3">{title}</div>

      <div className="flex-1">
        {children}
      </div>
    </div>
  );
};

export default Card;