export function validateLoan({ amount, rate, tenure }) {
  const principal = Number(amount);
  const annualRate = Number(rate);
  const months = Number(tenure);
  const errors = {};

  // Empty strings convert to 0, so check for them before accepting a number.
  if (
    String(amount).trim() === "" ||
    !Number.isFinite(principal) ||
    principal <= 0 ||
    principal > 1000000000
  ) {
    errors.amount = "Enter a loan amount above 0 and up to INR 100 crore.";
  }

  if (
    String(rate).trim() === "" ||
    !Number.isFinite(annualRate) ||
    annualRate < 0 ||
    annualRate > 100
  ) {
    errors.rate = "Interest rate must be between 0 and 100%.";
  }

  if (
    String(tenure).trim() === "" ||
    !Number.isInteger(months) ||
    months < 1 ||
    months > 600
  ) {
    errors.tenure = "Enter 1 to 600 months, using a whole number.";
  }

  return errors;
}

export function calculateLoan(values) {
  const errors = validateLoan(values);
  if (Object.keys(errors).length > 0) {
    throw new RangeError("Invalid loan inputs");
  }

  const principal = Number(values.amount);
  const months = Number(values.tenure);
  const monthlyRate = Number(values.rate) / 100 / 12;
  let emi;

  if (monthlyRate === 0) {
    emi = principal / months;
  } else {
    // Same as 1 - (1 + monthlyRate)^(-months), but accurate near 0% interest.
    const repaymentFactor = -Math.expm1(-months * Math.log1p(monthlyRate));
    emi = (principal * monthlyRate) / repaymentFactor;
  }

  const total = emi * months;
  // Decimal rounding can leave a tiny negative interest value at 0%.
  const interest = Math.max(0, total - principal);

  return { emi, total, principal, interest };
}
