
function Box({ title, description, button, icon, color }) {
  return (
    <div className={`box ${color}`}>

      <div className="box-icon">
        {icon}
      </div>

      <h2>{title}</h2>

      <p>{description}</p>

      <button>{button} ↗</button>

    </div>
  );
}

export default Box;
