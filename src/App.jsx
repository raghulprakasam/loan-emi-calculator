import React, { useState } from "react";


function App() {
  const [amount, setAmount] = useState("");
  const [rate, setRate] = useState("");
  const [years, setYears] = useState("");
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);

  function calculateEMI(event) {
    event.preventDefault();
    setError("");
    setResult(null);

    const principal = Number(amount);
    const annualRate = Number(rate);
    const tenureYears = Number(years);

    // Basic input validation
    if (!amount || !rate || !years) {
      setError("Please fill in all three fields.");
      return;
    }

    if (principal <= 0 || annualRate < 0 || tenureYears <= 0) {
      setError("Enter a positive loan amount and tenure. Interest rate cannot be negative.");
      return;
    }

    const monthlyRate = annualRate / 12 / 100;
    const months = tenureYears * 12;

    let emi;

    // When interest is 0%, divide the loan equally across all months.
    if (monthlyRate === 0) {
      emi = principal / months;
    } else {
      const power = Math.pow(1 + monthlyRate, months);
      emi = (principal * monthlyRate * power) / (power - 1);
    }

    const totalPayment = emi * months;
    const totalInterest = totalPayment - principal;

    setResult({
      emi: emi,
      totalInterest: totalInterest,
      totalPayment: totalPayment
    });
  }

  function formatRupees(value) {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 2
    }).format(value);
  }

  return (
    <main className="page">
      <section className="calculator">
        <h1>Loan EMI Calculator</h1>
        <p className="intro">Enter your loan details to estimate your monthly payment.</p>

        <form onSubmit={calculateEMI}>
          <label htmlFor="amount">Loan amount (₹)</label>
          <input
            id="amount"
            type="number"
            min="1"
            step="any"
            placeholder="Example: 500000"
            value={amount}
            onChange={(event) => setAmount(event.target.value)}
          />

          <label htmlFor="rate">Annual interest rate (%)</label>
          <input
            id="rate"
            type="number"
            min="0"
            step="any"
            placeholder="Example: 8.5"
            value={rate}
            onChange={(event) => setRate(event.target.value)}
          />

          <label htmlFor="years">Loan tenure (years)</label>
          <input
            id="years"
            type="number"
            min="0.1"
            step="any"
            placeholder="Example: 5"
            value={years}
            onChange={(event) => setYears(event.target.value)}
          />

          <button type="submit">Calculate EMI</button>
        </form>

        {error && <p className="error" role="alert">{error}</p>}

        {result && (
          <div className="results" aria-live="polite">
            <h2>Your loan summary</h2>
            <p><span>Monthly EMI</span><strong>{formatRupees(result.emi)}</strong></p>
            <p><span>Total interest</span><strong>{formatRupees(result.totalInterest)}</strong></p>
            <p><span>Total payment</span><strong>{formatRupees(result.totalPayment)}</strong></p>
          </div>
        )}
        <p className="note">This is an estimate. Actual lender charges and payment schedules may differ.</p>
      </section>
    </main>
  );
}

export default App;
