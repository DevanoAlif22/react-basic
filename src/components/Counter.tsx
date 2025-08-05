import { useState } from "react";
function Counter() {
  //   ini state dan hook
  //   count itu state, dan setCount itu function untuk mengubah state
  const [count, setCount] = useState(0);
  const [nama, setNama] = useState("Deva");

  //   membuat custom hooks
  //   biasanya digunakan untuk mengubah state karena event nya kompleks
  

  const handleDecrement = () => {
    setCount((prevCount) => {
      if (prevCount > 0) {
        return prevCount - 1;
      } else {
        alert("Tidak bisa kurang dari 0");
        return 0;
      }
    });
  };
  const handleReset = () => {
    setCount(0);
  };
  const handleNama = () => {
    setNama("Fira");
  };
  const handleIncrement = () => {
    setCount((prevCount) => prevCount + 1);
  };
  return (
    <>
      <button onClick={handleIncrement}>Tambah</button>
      <p>{count}</p>
      <button onClick={handleDecrement}>Kurang</button>
      <button onClick={handleReset}>REset</button>
      <p>{nama}</p>
      <button onClick={handleNama}>Klik</button>
    </>
  );
}

export default Counter;
