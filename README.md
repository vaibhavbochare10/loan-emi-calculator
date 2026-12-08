# Loan EMI Calculator

A small React + Vite loan EMI calculator built as a QA/engineering sample task.

## Features

- Loan amount, annual interest rate and tenure inputs
- Client-side input validation
- Monthly EMI calculation
- Total interest calculation
- Total payment calculation
- INR currency formatting
- Responsive layout
- Accessible labels and validation messages
- Handles 0% interest rate
- No external UI library

## EMI formula

For a monthly interest rate `r`, principal `P`, and tenure `n` months:

`EMI = P × r × (1 + r)^n / ((1 + r)^n - 1)`

For 0% interest:

`EMI = P / n`

## Run locally

Requirements: Node.js 18+

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

## Validation

- Loan amount must be greater than 0.
- Interest rate must be between 0% and 100%.
- Tenure must be a positive whole number of months.
- Results are shown only when the inputs are valid.

## QA considerations

Key scenarios I would test:

1. Valid positive values produce the expected EMI.
2. Zero-interest loans calculate principal divided by tenure.
3. Empty, zero and negative loan amounts are rejected.
4. Negative and over-100% interest rates are rejected.
5. Decimal tenure values are rejected.
6. Very large valid amounts do not break the UI.
7. Input changes recalculate the result immediately.
8. Validation messages are displayed next to the relevant field.
9. The layout remains usable on mobile and desktop.
10. Currency values are formatted consistently in INR.
