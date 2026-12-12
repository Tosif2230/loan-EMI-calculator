import { useState } from "react";
import LoanForm from "./LoanForm";
import LoanResults from "./LoanResults";
import { calculateLoan, validateLoan } from "../loan";

export default function LoanCalculator() {
  const [amount, setAmount] = useState("100000");
  const [rate, setRate] = useState("8.5");
  const [tenure, setTenure] = useState("12");

  const values = { amount, rate, tenure };
  const errors = validateLoan(values);
  const isValid = Object.keys(errors).length === 0;
  const result = isValid ? calculateLoan(values) : null;

  return (
    <section
      className="grid grid-cols-1 overflow-hidden rounded-2xl border border-[#dce3d7] bg-white shadow-[0_12px_32px_#243d350a] min-[641px]:grid-cols-2"
      aria-label="Loan calculator"
    >
      <LoanForm
        amount={amount}
        rate={rate}
        tenure={tenure}
        onAmountChange={setAmount}
        onRateChange={setRate}
        onTenureChange={setTenure}
        errors={errors}
      />
      <LoanResults result={result} />
    </section>
  );
}
