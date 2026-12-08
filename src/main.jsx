import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

const INITIAL_VALUES = {
  amount: '500000',
  rate: '8.5',
  tenure: '60',
};

function formatCurrency(value) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(value);
}

function validate({ amount, rate, tenure }) {
  const errors = {};

  if (amount === '' || Number(amount) <= 0) {
    errors.amount = 'Enter a loan amount greater than 0.';
  }

  if (rate === '' || Number(rate) < 0 || Number(rate) > 100) {
    errors.rate = 'Enter an interest rate between 0% and 100%.';
  }

  if (tenure === '' || !Number.isInteger(Number(tenure)) || Number(tenure) <= 0) {
    errors.tenure = 'Enter a whole number of months greater than 0.';
  }

  return errors;
}

function calculateEMI(principal, annualRate, months) {
  const monthlyRate = annualRate / 12 / 100;

  if (monthlyRate === 0) {
    return principal / months;
  }

  return (
    principal *
    monthlyRate *
    Math.pow(1 + monthlyRate, months) /
    (Math.pow(1 + monthlyRate, months) - 1)
  );
}

function App() {
  const [values, setValues] = useState(INITIAL_VALUES);

  const errors = useMemo(() => validate(values), [values]);
  const hasErrors = Object.keys(errors).length > 0;

  const result = useMemo(() => {
    if (hasErrors) return null;

    const amount = Number(values.amount);
    const rate = Number(values.rate);
    const tenure = Number(values.tenure);
    const emi = calculateEMI(amount, rate, tenure);
    const totalPayment = emi * tenure;
    const totalInterest = totalPayment - amount;

    return { emi, totalPayment, totalInterest };
  }, [values, hasErrors]);

  function handleChange(event) {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
  }

  return (
    <main className="page">
      <section className="calculator" aria-labelledby="page-title">
        <div className="header">
          <p className="eyebrow">LOAN CALCULATOR</p>
          <h1 id="page-title">Monthly EMI Calculator</h1>
          <p className="subtitle">
            Estimate your monthly payment and total interest before applying for a loan.
          </p>
        </div>

        <div className="content">
          <form className="form" noValidate>
            <div className="field">
              <label htmlFor="amount">Loan amount (₹)</label>
              <input
                id="amount"
                name="amount"
                type="number"
                min="1"
                step="1000"
                value={values.amount}
                onChange={handleChange}
                aria-invalid={Boolean(errors.amount)}
                aria-describedby={errors.amount ? 'amount-error' : undefined}
              />
              {errors.amount && <p id="amount-error" className="error">{errors.amount}</p>}
            </div>

            <div className="field">
              <label htmlFor="rate">Annual interest rate (%)</label>
              <input
                id="rate"
                name="rate"
                type="number"
                min="0"
                max="100"
                step="0.01"
                value={values.rate}
                onChange={handleChange}
                aria-invalid={Boolean(errors.rate)}
                aria-describedby={errors.rate ? 'rate-error' : undefined}
              />
              {errors.rate && <p id="rate-error" className="error">{errors.rate}</p>}
            </div>

            <div className="field">
              <label htmlFor="tenure">Tenure (months)</label>
              <input
                id="tenure"
                name="tenure"
                type="number"
                min="1"
                step="1"
                value={values.tenure}
                onChange={handleChange}
                aria-invalid={Boolean(errors.tenure)}
                aria-describedby={errors.tenure ? 'tenure-error' : undefined}
              />
              {errors.tenure && <p id="tenure-error" className="error">{errors.tenure}</p>}
            </div>
          </form>

          <aside className="result" aria-live="polite">
            <p className="result-label">Estimated monthly EMI</p>
            <p className="emi">{result ? formatCurrency(result.emi) : '—'}</p>

            <div className="summary">
              <div>
                <span>Total interest</span>
                <strong>{result ? formatCurrency(result.totalInterest) : '—'}</strong>
              </div>
              <div>
                <span>Total payment</span>
                <strong>{result ? formatCurrency(result.totalPayment) : '—'}</strong>
              </div>
            </div>

            <p className="note">
              EMI is calculated using the standard reducing-balance formula. Actual loan
              terms may vary by lender.
            </p>
          </aside>
        </div>
      </section>
    </main>
  );
}

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
