function Square({ value, onClick }) {
  return (
    <button className={value === "X" ? "x" : value === "O" ? "o" : ""} onClick={onClick}>
        {value}
    </button>
  );
}

export default Square;