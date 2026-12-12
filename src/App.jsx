import LoanCalculator from "./components/LoanCalculator";

export default function App() {
  return (
    <main className="mx-auto max-w-235 px-4.5 py-9 min-[641px]:px-6 min-[641px]:pt-16 min-[641px]:pb-8">
      <header className="mb-8">
        <h1 className="my-3.5 text-[30px] tracking-[-1px] min-[641px]:text-[38px]">
          <i className="mr-1.5 fa-solid fa-calculator" aria-hidden="true" />{" "}
          Loan EMI Calculator
        </h1>
        <p className="text-sm leading-[1.6] text-[#6e7b73]">
          Find out what your loan will cost each month.
        </p>
      </header>
      <LoanCalculator />
    </main>
  );
}
