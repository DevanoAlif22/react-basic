import useCounter from "../hooks/useCounter";

function CounterHook() {
  const { count, handleIncrement, handleDecrement, handleReset } = useCounter();
  return (
    <>
      <button onClick={handleIncrement}>Tambah</button>
      <p>{count}</p>
      <button onClick={handleDecrement}>Kurang</button>
      <button onClick={handleReset}>Reset</button>
    </>
  );
}

export default CounterHook;
