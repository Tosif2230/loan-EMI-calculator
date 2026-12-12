function formatMoney(value) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(value);
}

export default function LoanResults({ result }) {
  return (
    <section
      className="bg-[#edf3e6] p-6.5 min-[641px]:p-8"
      aria-live="polite"
      aria-atomic="true"
    >
      <h2 className="mb-2.5 text-[19px]">
        <i className="mr-1.5 fa-solid fa-chart-pie" aria-hidden="true" /> Your
        repayment summary
      </h2>
      {result ? (
        <>
          <p className="mt-9.5 text-sm">Monthly EMI</p>
          <p className="my-3 text-[clamp(26px,4vw,38px)] font-bold tracking-[-1px] wrap-anywhere">
            {formatMoney(result.emi)}
          </p>
          <p className="text-sm leading-[1.6] text-[#6e7b73]">
            Your estimated monthly payment
          </p>
          <dl className="mt-9">
            <div className="my-5.5 flex flex-wrap justify-between gap-2.5 text-sm">
              <dt>Loan amount</dt>
              <dd className="font-bold">{formatMoney(result.principal)}</dd>
            </div>
            <div className="my-5.5 flex flex-wrap justify-between gap-2.5 text-sm">
              <dt>Total interest</dt>
              <dd className="font-bold">{formatMoney(result.interest)}</dd>
            </div>
            <div className="my-5.5 flex flex-wrap justify-between gap-2.5 border-t border-[#cedbc3] pt-5.5 text-sm">
              <dt>Total repayment</dt>
              <dd className="font-bold">{formatMoney(result.total)}</dd>
            </div>
          </dl>
        </>
      ) : (
        <p className="mt-9.5 leading-[1.8] text-[#607357]">
          Enter valid loan details to see your monthly EMI and total interest.
        </p>
      )}
    </section>
  );
}
