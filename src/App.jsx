import { useState } from "react";
import "./App.css";

function App() {
  const [num, setNum] = useState("");
  const [result, setResult] = useState("");

  const checkArmstrong = () => {
    const n = Number(num);

    if (num === "") {
      setResult("Please enter a number");
      return;
    }

    let temp = n;
    let sum = 0;
    let digits = num.length;

    while (temp > 0) {
      let r = temp % 10;
      sum += r ** digits;
      temp = Math.floor(temp / 10);
    }

    // special case for 0
    if (n === 0) sum = 0;

    setResult(
      sum === n ? "Armstrong Number" : "Not an Armstrong Number"
    );
  };

  return (
    <>
      <div className="app">
        <h2>Armstrong Number</h2>

        <input
          type="number"
          placeholder="Enter number"
          value={num}
          onChange={(e) => setNum(e.target.value)}
        />

        <button onClick={checkArmstrong}>Check</button>

        <div className="output">{result}</div>
      </div>

      <div className="explanation">
        <h4>What is an Armstrong Number?</h4>
        <p>
          A number is called an Armstrong number if the sum of its digits raised
          to the power of number of digits is equal to the number itself.
        </p>
        <p>Example: 153 = 1³ + 5³ + 3³ = 153</p>
      </div>
    </>
  );
}

export default App;
