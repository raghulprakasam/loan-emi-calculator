# Loan EMI Calculator

A small beginner-friendly React app that calculates a loan's monthly EMI, total interest, and total repayment.

## Features

- Loan amount, annual interest rate, and tenure inputs
- Basic input validation
- EMI calculation using the standard reducing-balance formula
- Handles a 0% interest rate
- Displays values in Indian Rupees (INR)
- Responsive, simple layout

## Run locally

1. Install [Node.js](https://nodejs.org/).
2. Extract this project folder.
3. Open a terminal inside the project folder.
4. Install dependencies:

   ```bash
   npm install
   ```

5. Start the development server:

   ```bash
   npm run dev
   ```

6. Open the local URL shown in the terminal (usually `http://localhost:5173`).

## EMI formula

For a non-zero monthly interest rate:

`EMI = P × r × (1 + r)^n / ((1 + r)^n - 1)`

- `P` = loan principal
- `r` = monthly interest rate (annual rate / 12 / 100)
- `n` = total number of monthly payments (years × 12)

For 0% interest, EMI = principal / number of months.

## Example

For a loan of ₹500,000 at 8.5% annual interest for 5 years, the app calculates the monthly EMI and total interest automatically.

## Tech stack

- React
- JavaScript
- CSS
- Vite
