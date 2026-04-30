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

This is the riskiest dimension and needs early legal input. Several of these are non-optional for v1 — we cannot originate a single loan without them.

### 7.1 KYB (Know Your Business) — **must-have, day 1**

Every borrower is a legal entity, not a person. Before any disbursement we must verify the entity exists, is in good standing, and that the humans we're talking to are authorized to bind it.

Required at onboarding:

- **Entity verification** — legal name, formation jurisdiction, EIN/registration number, formation date, registered address, entity type (LLC, C-corp, etc.). Cross-checked against Secretary of State / equivalent registries.
- **Good-standing check** — entity is active, not dissolved, not delinquent on state filings.
- **Beneficial ownership (UBO)** — every individual owning ≥25% of the entity must be identified and KYC'd. Required by FinCEN's Customer Due Diligence (CDD) Rule and the Corporate Transparency Act (CTA, FinCEN BOI reporting).
- **Control person** — the individual signing the loan agreement (often CEO / managing member) is identified and verified separately, even if they own <25%.
- **Authorized signatory verification** — board resolution, operating agreement, or equivalent showing the signer has authority to borrow on behalf of the entity.
- **Industry / MCC classification** — used to flag prohibited industries (cannabis, gambling, adult, unregistered MSBs, sanctioned-sector exposure).
- **Operating evidence** — website, EIN letter, bank statement showing entity is real and trading.

Vendors to evaluate: **Middesk**, **Alloy** (orchestration), **Persona**, **Footprint**, **Sumsub** (international), **Trulioo** (international registries).

### 7.2 KYC on individuals — **must-have, day 1**

Applies to every UBO and every control person.

- **Identity verification (IDV)** — government ID + selfie/liveness, document authenticity check, biometric match. PII captured: legal name, DOB, residential address, SSN/ITIN (US) or passport/national ID (intl).
- **Address verification** — utility bill, bank statement, or vendor-provided data match.
- **PEP screening** — politically exposed persons, foreign and domestic.
- **Adverse media** — negative news screening on UBOs and the entity.
- **Sanctions screening** — see 7.3.

Vendors: **Persona**, **Alloy**, **Plaid IDV**, **Socure**, **Onfido**, **Sumsub**.

### 7.3 AML / sanctions — **must-have, day 1**

- **OFAC SDN + sectoral lists** — every UBO, every control person, the entity itself, and every counterparty wallet. Screened at onboarding **and** continuously (lists update; today's clean borrower can become tomorrow's hit).
- **EU, UK (HMT), UN consolidated lists** — required if we touch any non-US flow.
- **On-chain screening** — every borrower wallet (deposit, repayment, disbursement destination) screened against tainted-fund sources before any stablecoin moves. Required by OFAC Tornado Cash precedent and standard banking-partner expectations. Vendors: **Chainalysis KYT / Reactor**, **TRM Labs**, **Elliptic**.
- **Transaction monitoring** — rules + anomaly detection on disbursements and repayments. SAR-filing capability required if we hold an MSB registration.
- **Travel Rule compliance** — for stablecoin transfers ≥ $3,000 to/from VASPs, originator/beneficiary info must be shared (FinCEN, FATF Recommendation 16). Vendors: **Notabene**, **TRM Travel Rule**.
- **Recordkeeping** — 5-year retention of KYC docs, screening hits, transaction records (BSA requirement).

### 7.4 Lending licenses — **must-have before first loan**

- **State commercial lending licenses** — even B2B lending requires licensing in many states (CA, NY, IL, FL, others). Some states exempt loans above a threshold or to entities only; analysis is state-by-state.
- **Usury caps** — state-specific; some have B2B carveouts (NY excludes commercial loans ≥$2.5M from usury), some don't.
- **Commercial Financing Disclosure laws** — CA, NY, UT, VA, GA require TILA-like disclosures for commercial loans under specified thresholds. Affects UI and contract templates.
- **True lender doctrine** — if we partner with a bank for origination, we still need to demonstrate the bank is the true lender (predominant economic interest test) or risk being treated as the lender ourselves.
- **Path of least resistance for v1:** originate in 1–3 states with the cleanest commercial-lending regimes (e.g., UT, DE), and/or partner with a chartered bank for origination.

### 7.5 Money transmission & stablecoin custody — **must-have if we touch stablecoin**

- **FinCEN MSB registration** — required if we accept and transmit stablecoin on behalf of customers. ~6-week registration; biennial renewal.
- **State MTLs** — needed in ~49 states to move customer funds. Cost: $5–20M and 18–36 months for full coverage. **Workarounds for v1:** (a) partner with a licensed entity (Bridge, Brale, Privy + Bridge, Squads, Fireblocks-as-a-service); (b) non-custodial smart-contract escrow so we never hold customer assets; (c) limit to states where we hold licenses or rely on bank-partner exemption.
- **NYDFS BitLicense** — separate, expensive, and slow. Avoid NY for stablecoin v1 unless using a licensed partner.
- **Reserve / custody requirements** — vary by state; some require segregated accounts, surety bonds, minimum net worth.
- **GENIUS Act / federal stablecoin framework** — track ongoing US legislation; v1 architecture should be flexible enough to adapt.

### 7.6 Banking, payments & data partners — **must-have, day 1**

- **Sponsor/partner bank** — for fiat disbursement, repayment ACH/wire, and FBO accounts. Candidates: **Column**, **Lead Bank**, **Grasshopper**, **Cross River**. Diligence is bidirectional and slow (3–6 months).
- **Card/ACH processor** — if we offer ACH debit for repayment: **Stripe**, **Modern Treasury**, **Moov**, **Increase**.
- **Stablecoin rails** — **Bridge** (USDC/USDT on/off-ramp + virtual accounts), **Circle Mint**, **BVNK**, **Conduit**.
- **Bank data aggregation** — **Plaid**, **MX**, **Finicity** for cash-flow underwriting.
- **Accounting integrations** — **Codat**, **Rutter**, direct QuickBooks/Xero APIs.

### 7.7 Loan documentation & servicing — **must-have, day 1**

- **Loan agreement template** — drafted by qualified counsel per jurisdiction. Includes promissory note, security agreement (if collateralized), personal guaranty (typical for SMB), UCC-1 filing process.
- **Disclosures** — APR, total cost of credit, payment schedule, prepayment terms; per-state CFDL where applicable.
- **E-sign + audit trail** — ESIGN Act / UETA compliant. Vendors: **Docusign**, **Dropbox Sign**, **Inkit**.
- **UCC filings** — for secured loans; vendors like **First Corporate Solutions**, **CSC**.
- **Servicing system** — accrual, payment application, late fees, payoff quotes, 1098/1099 tax forms, charge-off workflow. Build vs. buy: **Peach Finance**, **LoanPro**, **Canopy** are credible buy options.
- **Collections & default** — dunning workflow, FDCPA-aware (even though B2B is largely exempt, best practice), charge-off policy, recovery process. Plan for 5–10% loss rate as a starting assumption.

### 7.8 Tax & reporting — **must-have, year 1**

- **1098 / 1099-INT** — interest paid/received reporting; due Jan 31 each year.
- **W-9 / W-8 collection** at onboarding.
- **State tax nexus** — originating in a state likely creates nexus.
- **Cross-border withholding** — if we ever lend to non-US entities, US withholding on interest applies unless a treaty exemption is documented (W-8BEN-E).
- **Stablecoin tax treatment** — interest paid in stablecoin is still ordinary income; basis tracking required.

### 7.9 Information security & data — **must-have trajectory**

- **SOC 2 Type II** — banking and capital partners will require it before signing material agreements. Plan for ~9 months of evidence collection. Use **Vanta**, **Drata**, or **Secureframe**.
- **GLBA Safeguards Rule** — applies to any financial institution handling consumer (and increasingly small-business) data.
- **State data-breach notification laws** — 50-state patchwork; notification timelines as short as 30 days.
- **Encryption at rest + in transit**, key management (KMS / HSM), least-privilege access, audit logging — table stakes.
- **Wallet key management** — if we custody stablecoin, MPC or HSM-backed signing is required (**Fireblocks**, **Copper**, **BitGo**, **Turnkey**, **Privy**).

### 7.10 Insurance — **must-have before first loan**

- **E&O / Professional liability**
- **Cyber liability**
- **Crime / fidelity bond** (especially if we handle customer funds)
- **D&O** (board / investor expectation)
- **Surety bonds** for state lending and MTL licenses

### 7.11 Compliance program & people — **must-have, day 1 of operating**

- **Written AML/BSA program** — board-approved policy, designated BSA Officer, annual independent audit, training program.
- **Compliance officer** — likely the first hire after a technical co-founder. Cannot be outsourced for material decisions, even if augmented by consultants.
- **OFAC/Sanctions policy**, **Customer Identification Program (CIP)**, **CDD policy**, **Vendor risk policy**, **Incident response plan**, **Records retention policy** — written, version-controlled, reviewed annually.

### 7.12 Likely v1 compliance posture

US-only, B2B-only (no consumer), originate in 1–3 friendly states, partner-bank for fiat custody, regulated stablecoin (USDC) only via a licensed partner (Bridge/Circle), no marketplace/securities exposure, single-product, single-currency-of-record (USD).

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
