# lending0

A B2B lending platform for small businesses, settling in multiple currencies — fiat and stablecoin.

This README is a working document for refining the idea. Sections marked **[TBD]** are open decisions; sections marked **[?]** are questions to answer before scoping a v1.

---

## 1. One-line pitch

A lending platform that gives small businesses access to working capital denominated in the currency they actually transact in — USD, EUR, local fiat, or stablecoins (USDC/USDT/etc.) — with disbursement and repayment in the same rails.

## 2. Problem

Small businesses, particularly those operating cross-border or in emerging markets, are underserved by traditional lenders:

- Local banks underwrite slowly and often refuse cross-border revenue as collateral.
- Fintech lenders are typically single-currency and single-jurisdiction.
- Businesses earning in stablecoin (web3-native firms, cross-border freelance shops, exporters paid via crypto) have no native borrowing product — they must off-ramp to fiat, borrow, then on-ramp again, eating spread and time.
- FX risk on cross-currency loans is borne unevenly and opaquely.

## 3. Target customer **[?]**

Needs to be narrowed. Candidates:

- **A. Cross-border SMBs in LATAM / SEA** — earning USD or stablecoin, spending local fiat. High pain, harder regulatory path.
- **B. Web3-native businesses** — DAOs, crypto-payroll companies, on-chain merchants. Smaller TAM but cleaner underwriting (on-chain history is legible).
- **C. E-commerce sellers on global platforms** (Shopify, Amazon, Mercado Libre) — multi-currency revenue, predictable cash flow. Crowded space (Stripe Capital, Shopify Capital, Wayflyer).
- **D. Import/export SMBs** — invoice financing across currencies. Historically served by trade finance banks.

**Decision to make:** which segment do we serve at v1? Picking one shapes everything below.

## 4. Product concept

### Loan products **[TBD]**

Possible v1 products (pick one to start):

- Term loan (fixed amount, fixed schedule)
- Revolving line of credit
- Invoice factoring / receivables financing
- Revenue-based financing (% of future revenue)
- Merchant cash advance variant

### Currency dimensions

Each loan has three currency choices that don't have to match:

| Dimension | Examples | Notes |
|---|---|---|
| Disbursement currency | USD, EUR, MXN, USDC, USDT | What the borrower receives |
| Loan-of-record currency | USD, USDC | What the principal is denominated in for accounting and FX |
| Repayment currency | Same as disbursement, or different | Borrower may want to repay in revenue currency |

**FX risk question [?]:** when disbursement, denomination, and repayment currencies differ, who bears the FX risk — borrower, platform, or capital provider? Answer determines pricing model.

## 5. Multi-currency & stablecoin design space

### Stablecoin choice **[TBD]**
- USDC (Circle) — most regulated, USD-only
- USDT (Tether) — largest liquidity, less regulatory clarity
- PYUSD, DAI, others — niche
- v1 should likely support one stablecoin only

### Chains **[TBD]**
- Ethereum mainnet — expensive, deepest liquidity
- Base / Arbitrum / Optimism — cheap, growing SMB usage
- Solana — cheap, fast, different toolchain
- Decision driven by where target customers already hold funds

### Custody **[?]**
- Custodial (we hold borrower stablecoin) — simpler UX, regulatory burden, requires MTL or partner
- Non-custodial (smart contract escrow) — borrower self-custody, more complex UX, smart contract risk
- Hybrid — fiat custodial via banking partner, stablecoin non-custodial

### Fiat rails **[TBD]**
- Banking partner / BaaS (Column, Treasury Prime, Unit, Mercury Treasury)
- Direct ACH / wire integration (long path)
- International: SWIFT, SEPA, local rails per country

### On/off-ramp **[TBD]**
- Bridge, Stripe, Circle, MoonPay, local providers
- Rates and KYB requirements vary widely

## 6. Capital & lending mechanics

### Source of capital **[?]**

- **Balance-sheet lending** — we hold the loan asset. Requires capital, accelerates regulatory burden, owns the unit economics.
- **Marketplace** — match borrowers with third-party lenders (funds, family offices, DeFi pools). Asset-light, takes a fee.
- **DeFi liquidity pool** — borrowers draw from a pooled stablecoin treasury seeded by yield-seekers. Novel but adds smart-contract and depositor-protection complexity.
- **Bank partnership** — originate-and-sell or warehouse line. Slow to set up, scales further.

### Underwriting **[TBD]**
- Traditional: bank statements, credit bureau, accounting integrations (QuickBooks, Xero)
- Alternative: on-chain wallet history, payment processor data (Stripe, Shopify), invoice data
- Hybrid scoring is likely the right answer for cross-border SMBs

### Pricing
- APR built from: cost of capital + FX hedge cost + credit loss provision + opex + margin
- Stablecoin loans likely cheaper than local-fiat loans (lower FX/transfer cost) — should be reflected in the rate sheet

## 7. Regulatory & compliance **[?]**

This is the riskiest dimension and needs early legal input. Initial flags:

- **Lending licenses** — required in most US states for commercial lenders above certain thresholds; varies by jurisdiction
- **Money transmitter licenses (MTL)** — triggered if we hold or move stablecoin on behalf of customers in many US states; FinCEN registration likely required
- **KYB / KYC / AML** — standard, partner with Persona, Alloy, or similar
- **OFAC / sanctions screening** — mandatory; harder for on-chain wallet screening (Chainalysis, TRM)
- **Cross-border lending** — each borrower jurisdiction has its own consumer/commercial credit rules
- **Securities concerns** — if we tokenize loans or offer them to retail capital providers, securities law applies
- **Tax** — interest reporting (1099-INT in US), withholding for cross-border, complicated for stablecoin

**Likely v1 compliance posture:** US-only, B2B-only (no consumer), single state to start, partner-bank for fiat custody, regulated stablecoin (USDC) only, no marketplace/securities exposure.

## 8. Technical architecture **[TBD]**

Nothing decided. Initial sketch of components, to be refined:

- **Borrower app** — application, document upload, dashboard, repayment
- **Underwriting engine** — pulls bank/accounting/on-chain data, runs scoring
- **Loan ledger** — source of truth for principal, interest accrual, fees, payments; handles multi-currency
- **Disbursement service** — fiat (via banking partner) and stablecoin (via custody/contract)
- **Collections / repayment service** — auto-debit, stablecoin pull, dunning
- **Compliance/KYB service** — onboarding, sanctions, ongoing monitoring
- **Capital management** — tracks capital source(s), allocations, hedging positions
- **Admin/ops console** — for our team

Cross-cutting decisions: language/runtime, monorepo vs polyrepo, on-chain components (if any), data warehouse from day one (regulators will ask).

## 9. Risks & honest unknowns

- Regulatory cost can dwarf engineering cost; first hire may need to be compliance, not eng
- Cost of capital determines whether the product is competitive at all — need a credible source before building
- Stablecoin angle is differentiating but narrows the market; pure-fiat competitors are well-funded
- FX hedging across exotic currency pairs is non-trivial and may require a partner
- Smart-contract custody introduces failure modes traditional lenders don't have

## 10. Immediate next steps

1. Pick a target customer segment (Section 3)
2. Pick a v1 loan product (Section 4)
3. Pick capital source approach (Section 6)
4. Get a 30-min legal scoping call to validate the v1 compliance posture (Section 7)
5. Once 1–4 are answered, scope a thin v1 and choose the stack (Section 8)

## 11. Status

Idea stage. No code, no entity, no commitments. This README is the artifact.
# lending0
