const View = ({ count, increment, decrement, showMessage, text }) => {
  return (
    <div>
      <button onClick={decrement}>-</button>
      <span style={{ margin: "0 15px" }}>{count}</span>
      <button onClick={increment}>+</button>

      {showMessage && <p>{text}</p>}
    </div>
  );
};

export default View;
