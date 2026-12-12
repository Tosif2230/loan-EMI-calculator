const inputClasses =
  "w-full rounded-[7px] border border-[#cdd7c8] bg-[#fbfcf9] p-3 text-[#243d35] focus:outline-2 focus:outline-offset-2 focus:outline-[#497558] aria-invalid:border-[#b63d35]";

export default function LoanForm({
  amount,
  rate,
  tenure,
  onAmountChange,
  onRateChange,
  onTenureChange,
  errors,
}) {
  return (
    <form
      className="p-6.5 min-[641px]:p-8"
      onSubmit={(event) => event.preventDefault()}
      noValidate
    >
      <h2 className="mb-2.5 text-[19px]">Loan details</h2>
      <p className="mb-6.5 text-sm leading-[1.6] text-[#6e7b73]">
        Enter your loan amount, interest rate and repayment period.
      </p>

      <label className="mb-2 block text-sm font-bold" htmlFor="amount">
        <i
          className="mr-1.5 w-4 text-center fa-solid fa-indian-rupee-sign"
          aria-hidden="true"
        />{" "}
        Loan amount (INR)
      </label>
      <input
        className={inputClasses}
        id="amount"
        type="number"
        min="0.01"
        max="1000000000"
        step="any"
        value={amount}
        onChange={(event) => onAmountChange(event.target.value)}
        aria-invalid={Boolean(errors.amount)}
        aria-describedby="amount-error"
      />
      <p
        id="amount-error"
        className="mt-1.5 mb-3.5 min-h-4.5 text-xs leading-normal text-[#a9332c]"
      >
        {errors.amount}
      </p>

      <label className="mb-2 block text-sm font-bold" htmlFor="rate">
        <i
          className="mr-1.5 w-4 text-center fa-solid fa-percent"
          aria-hidden="true"
        />{" "}
        Annual interest rate (%)
      </label>
      <input
        className={inputClasses}
        id="rate"
        type="number"
        min="0"
        max="100"
        step="any"
        value={rate}
        onChange={(event) => onRateChange(event.target.value)}
        aria-invalid={Boolean(errors.rate)}
        aria-describedby="rate-error"
      />
      <p
        id="rate-error"
        className="mt-1.5 mb-3.5 min-h-4.5 text-xs leading-normal text-[#a9332c]"
      >
        {errors.rate}
      </p>

      <label className="mb-2 block text-sm font-bold" htmlFor="tenure">
        <i
          className="mr-1.5 w-4 text-center fa-solid fa-calendar-days"
          aria-hidden="true"
        />{" "}
        Loan tenure (months)
      </label>
      <input
        className={inputClasses}
        id="tenure"
        type="number"
        min="1"
        max="600"
        step="1"
        value={tenure}
        onChange={(event) => onTenureChange(event.target.value)}
        aria-invalid={Boolean(errors.tenure)}
        aria-describedby="tenure-error"
      />
      <p
        id="tenure-error"
        className="mt-1.5 mb-3.5 min-h-4.5 text-xs leading-normal text-[#a9332c]"
      >
        {errors.tenure}
      </p>
      <p className="text-xs leading-[1.6] text-[#6e7b73]">
        12 months = 1 year. Results update as you type.
      </p>
    </form>
  );
}
