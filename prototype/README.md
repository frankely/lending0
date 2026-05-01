# lending0 prototype

**Throwaway visual prototype.** Meant to be deleted. Keep the learnings, not the code.

## Run

```
npm install
npm run dev
```

Open http://localhost:3000.

## Flow

1. `/` — landing page with indicative offer.
2. `/apply` — 5-step application: business → owners (KYB/UBO) → bank → wallet → review.
3. `/offer` — customize amount/term, see APR breakdown, accept.
4. `/sign` — review loan agreement, ESIGN-style signature, disburse.
5. `/dashboard` — active loan, schedule, repayment in USDC/USD/MXN.

All data is hardcoded in `lib/data.ts`. No backend, no auth, no persistence.

## What this prototype is for

- Pressure-testing the borrower journey for a cross-border SMB taking a USDC loan.
- Forcing concrete decisions on what fields, screens, and signals exist at each step.
- Surfacing where compliance friction lives in the UX (UBO collection, on-chain screening, multi-currency repayment, e-sign).

## What this prototype is NOT

- A starting point for production code. The state is in-memory, the components are bespoke, the agreement text is illustrative.
- An accurate model of underwriting, pricing, or FX. Numbers are plausible-looking but invented.
