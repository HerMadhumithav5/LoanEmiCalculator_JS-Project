import { useState } from "react";
import "./App.css";
function App() {
  const [amount, setAmount] = useState(0);
  const [rate, setRate] = useState(0);
  const [tenure, setTenure] = useState(0);
  const [output, setOutput] = useState("");

  function emi() {
    if (amount <= 0 || rate <= 0 || tenure <= 0) {
      setOutput("Enter valid inputs");
      return;
    }

    let monthlyRate = rate / (12 * 100);
    let months = tenure * 12;

    let emi =
      (amount * monthlyRate * Math.pow(1 + monthlyRate, months)) /
      (Math.pow(1 + monthlyRate, months) - 1);

    setOutput(`Monthly EMI: ₹${emi.toFixed(2)}`);
  }

  return (
    <>
      <div className="main">
        <h1>Loan EMI Calculator</h1>
        <div className="inner-main">
          <label htmlFor="amount">Loan Amount (₹)</label>
          <input
            type="number"
            name="amount"
            id="amount"
            onInput={(e) => setAmount(e.target.value)}
          />

          <label htmlFor="rate">Interest Rate (% per year)</label>
          <input
            type="number"
            name="rate"
            id="rate"
            onInput={(e) => setRate(e.target.value)}
          />

          <label htmlFor="tenure">Loan Tenure (Years)</label>
          <input
            type="number"
            name="tenure"
            id="tenure"
            onInput={(e) => setTenure(e.target.value)}
          />

          <button onClick={emi}>Calculate EMI</button>
        </div>
        <p id="output">{output}</p>
      </div>
    </>
  );
}
export default App;
