// Hardcoded scenario data for the prototype. All fictional.

export const borrower = {
  legalName: "Acme Trading SA de CV",
  dba: "Acme Exports",
  country: "Mexico",
  state: "Jalisco",
  ein: "AET-940312-K9A",
  formed: "2019-03-12",
  industry: "Wholesale — specialty foods",
  website: "acme-exports.mx",
  contact: {
    name: "Frankely Diaz",
    role: "CEO & Control Person",
    email: "frankely@acme-exports.mx",
    phone: "+52 33 1234 5678",
  },
};

export const ubos = [
  {
    name: "Frankely Diaz",
    role: "CEO · Control Person",
    ownership: 60,
    status: "Verified",
  },
  {
    name: "María González",
    role: "COO",
    ownership: 30,
    status: "Verified",
  },
  {
    name: "Diego Reyes",
    role: "CFO",
    ownership: 10,
    status: "KYC required",
  },
];

export const bankAccounts = [
  {
    bank: "BBVA México",
    nickname: "Operating · MXN",
    last4: "4471",
    balance: "MX$ 1,284,520",
    avgRevenue6m: "MX$ 4.21M / mo",
  },
  {
    bank: "Mercury (US)",
    nickname: "Receivables · USD",
    last4: "8810",
    balance: "$184,920",
    avgRevenue6m: "$612k / mo",
  },
];

export const wallet = {
  address: "0x9C8a…4f2D",
  chain: "Base",
  balance: "USDC 12,418.55",
  txCount: 142,
  oldestTx: "2022-08-04",
  riskScore: "Low",
};

export const loanOffer = {
  productName: "Cross-border term loan",
  principal: 50000,
  principalCurrency: "USDC",
  termMonths: 12,
  apr: 14.0,
  monthlyPayment: 4517.45,
  totalRepayment: 54209.4,
  originationFee: 750,
  disbursement: {
    asset: "USDC",
    chain: "Base",
    netAmount: 49250,
  },
  repayment: {
    primary: "USDC",
    alternates: ["USD (ACH)", "MXN (SPEI, FX at spot −0.4%)"],
    autopay: true,
    firstPaymentDue: "2026-06-01",
  },
  pricing: [
    { label: "Cost of capital", value: 6.2 },
    { label: "FX hedge cost", value: 1.8 },
    { label: "Credit loss provision", value: 3.0 },
    { label: "Operating cost", value: 1.5 },
    { label: "Margin", value: 1.5 },
  ],
};

export const schedule = [
  { n: 1, due: "2026-06-01", amount: 4517.45, principal: 3934.12, interest: 583.33, status: "Paid" },
  { n: 2, due: "2026-07-01", amount: 4517.45, principal: 3979.99, interest: 537.46, status: "Paid" },
  { n: 3, due: "2026-08-01", amount: 4517.45, principal: 4026.4, interest: 491.05, status: "Due Aug 1" },
  { n: 4, due: "2026-09-01", amount: 4517.45, principal: 4073.37, interest: 444.08, status: "Scheduled" },
  { n: 5, due: "2026-10-01", amount: 4517.45, principal: 4120.88, interest: 396.57, status: "Scheduled" },
  { n: 6, due: "2026-11-01", amount: 4517.45, principal: 4168.95, interest: 348.5, status: "Scheduled" },
  { n: 7, due: "2026-12-01", amount: 4517.45, principal: 4217.59, interest: 299.86, status: "Scheduled" },
  { n: 8, due: "2027-01-01", amount: 4517.45, principal: 4266.79, interest: 250.66, status: "Scheduled" },
  { n: 9, due: "2027-02-01", amount: 4517.45, principal: 4316.57, interest: 200.88, status: "Scheduled" },
  { n: 10, due: "2027-03-01", amount: 4517.45, principal: 4366.93, interest: 150.52, status: "Scheduled" },
  { n: 11, due: "2027-04-01", amount: 4517.45, principal: 4417.88, interest: 99.57, status: "Scheduled" },
  { n: 12, due: "2027-05-01", amount: 4517.45, principal: 4469.42, interest: 48.03, status: "Scheduled" },
];

export const complianceChecks = [
  { label: "Entity verified (Middesk)", status: "pass" as const, detail: "Active · Jalisco RPC" },
  { label: "Beneficial ownership (≥25%)", status: "pass" as const, detail: "2 of 2 verified" },
  { label: "Control person KYC (Persona)", status: "pass" as const, detail: "ID + selfie · 99% match" },
  { label: "OFAC / EU / UK sanctions", status: "pass" as const, detail: "0 hits · monitored daily" },
  { label: "Adverse media", status: "pass" as const, detail: "0 hits" },
  { label: "On-chain wallet screening (TRM)", status: "pass" as const, detail: "Risk: Low · 0 tainted hops" },
  { label: "Industry / MCC review", status: "pass" as const, detail: "Wholesale food · permitted" },
  { label: "Bank cash flow (Plaid · 6mo)", status: "pass" as const, detail: "Avg $612k/mo USD inflows" },
  { label: "Travel Rule readiness", status: "warn" as const, detail: "Counterparty VASP not yet identified" },
];
