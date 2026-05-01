# Tech & vendor map — lending0

Companion to README §7. For each capability we need, what are the realistic options, what are the tradeoffs, and what should v1 use.

> **Confidence note.** Vendor coverage and pricing change quickly. Treat this as a structured starting point for diligence calls, not a procurement decision. Items I'm less sure about are marked **[verify]**.

---

## How to read this

Each section follows the same shape:

- **What it does** — one line of what the capability is.
- **Vendors** — the credible options with pros/cons.
- **v1 pick** — the one I'd start with and why.

The criteria I weight, in order: (1) is the capability legally required, (2) does the vendor cover our jurisdictions (US + Mexico + USDC on Base for v1), (3) time-to-integrate vs. lift-it-yourself later, (4) price at low volume, (5) ability to swap out without rebuilding.

---

## 1. KYB — verify the borrowing entity

**What it does:** confirms the legal entity exists, is in good standing, classifies its industry, and pulls UBO data from registries. Required by FinCEN CDD + the Corporate Transparency Act.

| Vendor | Pros | Cons |
|---|---|---|
| **Middesk** | Best US coverage (all 50 SoS), good UBO graph, clean API, designed for fintech onboarding. Used by Mercury, Brex, Ramp, Plaid. | US-only. Mexico / LATAM data is thin — we'd need a second vendor for non-US entities. ~$5–15 per check **[verify]**. |
| **Footprint** | KYB + KYC bundled in one SDK + vault for PII, opinionated UX. Cheaper than Middesk at low volume. | Younger company, smaller registry coverage outside US. PII vault is a feature only if we want it. |
| **Baselayer** | KYB-only, very fast (real-time SoS pulls), focused product, good developer experience. | Newer; less reference data than Middesk. Same US-first limitation. |
| **Sumsub** | Global coverage including LATAM registries; KYB + KYC + Travel Rule + monitoring in one platform. Strong outside the US. | Heavier integration, less idiomatic to US fintech patterns; pricing opaque (sales-led). |
| **Trulioo** | Widest country coverage (~195 jurisdictions). Good for international UBO. | Enterprise-feeling, slower integration, priced for larger volumes. |
| **Persona (KYB)** | If we already use Persona for KYC, the KYB add-on shares one workflow + one vault. | KYB module is newer/less mature than Middesk. |

**v1 pick:** **Middesk** for US entities, **Sumsub** for Mexico/LATAM entities. Wrap both behind one internal `kyb.verifyEntity()` so we can swap later. If we do US-only at v1 launch, Middesk alone is enough.

---

## 2. KYC — verify individuals (UBOs and control person)

**What it does:** government ID + selfie/liveness + biometric match + address verification. Plus PEP and adverse media. Required for every UBO ≥25% and the loan signer.

| Vendor | Pros | Cons |
|---|---|---|
| **Persona** | Most flexible workflow builder, good developer experience, used by Square, Robinhood, BlockFi-era fintechs. Strong document coverage internationally. | Pricing tiers are stepped — gets expensive past ~10k checks/month. Workflow flexibility is also a footgun. |
| **Plaid IDV** | If we already use Plaid for bank data, one vendor relationship and one consent surface. Cheaper than Persona at low volume. | IDV product is newer than the bank-data product; document coverage is weaker outside US/CA/UK. |
| **Socure** | Best US fraud signal (huge consortium data); often the lowest false-positive rate. Common in banking. | US-focused. Sales-led, slow procurement, priced for banks. |
| **Onfido** | Strong global document coverage, good liveness, used widely in EU and LATAM. | Older API patterns, and Entrust acquisition (2024) has slowed product velocity. |
| **Sumsub** | Same platform as KYB above; one integration covers both. Strong in LATAM and emerging markets. | Less battle-tested in US fintech. |
| **Stripe Identity** | Trivial to integrate if we're already on Stripe; cheap. | Limited to ID + selfie; no AML/PEP/adverse media; no workflow engine. |
| **Footprint** | KYC + KYB + PII vault in one SDK; good DX. | Younger; smaller customer base. |

**v1 pick:** **Persona** for the workflow flexibility and US/MX coverage. We'll need PEP + adverse media — buy those from ComplyAdvantage (§3) rather than relying on Persona's add-ons (more expensive, less data).

---

## 3. Sanctions screening, PEP, adverse media

**What it does:** ongoing screening of every UBO, control person, and entity against OFAC SDN, EU consolidated, UK HMT, UN, plus PEP databases and negative news.

| Vendor | Pros | Cons |
|---|---|---|
| **ComplyAdvantage** | Best price/feature ratio for fintechs; strong adverse media; daily-refreshed lists; clean API. Used by Allica, Holvi, many neobanks. | Sales-led, no self-serve, ~$10–25k/yr minimum **[verify]**. |
| **Refinitiv World-Check** | The gold standard, deepest PEP coverage, trusted by big banks. | Expensive ($50k+/yr), slow procurement, dated API. |
| **LexisNexis Bridger** | Bank-grade, deep enterprise data. | Same problems as Refinitiv: cost, integration time. |
| **Sardine** | Risk + fraud + AML in one platform; very modern; behavioral signals are strong. | More fraud-focused than pure sanctions; can be overkill for v1. |
| **Alloy** | Orchestrates other AML data sources rather than being one. Good if we want flexibility. | Adds a layer; we'd still pay for the underlying sources. |

**v1 pick:** **ComplyAdvantage**. Cheaper than the bank-grade options, modern API, covers everything we need at v1 scale. Revisit at series A.

---

## 4. On-chain wallet screening

**What it does:** every wallet address (deposit, repayment destination, counterparty) screened against OFAC sanctioned addresses + tainted-fund clusters before USDC moves. Required by every reputable banking partner and stablecoin partner.

| Vendor | Pros | Cons |
|---|---|---|
| **Chainalysis (KYT for monitoring, Reactor for investigation)** | Industry standard. Banks and regulators trust the brand. Best coverage of EVM + Solana + Bitcoin. | Most expensive (~$30–80k/yr **[verify]**), slow sales process. |
| **TRM Labs** | Comparable coverage to Chainalysis, cleaner API, faster sales cycle. Used by Stripe, Robinhood, Circle. Has Travel Rule product. | Slightly less established with regulators (closing fast). |
| **Elliptic** | Strong for EU customers/regulators; deep DeFi protocol mapping. | Less common in US fintech. |
| **Merkle Science** | Cheaper alternative; good DeFi coverage. | Smaller dataset; less name recognition with banking partners. |

**v1 pick:** **TRM Labs**. Modern, good API, partners with Bridge/Circle, includes Travel Rule. Chainalysis only if a banking partner specifically requires it.

---

## 5. Travel Rule

**What it does:** for stablecoin transfers ≥ $3,000 to/from another VASP, originator + beneficiary identity must be exchanged. Required by FinCEN + FATF Recommendation 16.

| Vendor | Pros | Cons |
|---|---|---|
| **Notabene** | Largest VASP network (1,000+ counterparties). De facto standard. | Pricing tied to volume; not cheap at scale. |
| **TRM Travel Rule** | Bundled with TRM screening — one vendor for AML + Travel Rule. | Smaller VASP network than Notabene. |
| **Sumsub Travel Rule** | Bundled with their KYC/KYB. | Network coverage less than Notabene. |
| **VerifyVASP** | Strong in APAC. | Less relevant for US/LATAM. |

**v1 pick:** **TRM Travel Rule** if we go with TRM for screening (one contract). Switch to **Notabene** if VASP coverage gaps appear.

---

## 6. Bank data / cash-flow underwriting

**What it does:** read-only access to borrower bank accounts to pull 6–24 months of transactions for income/cash-flow underwriting.

| Vendor | Pros | Cons |
|---|---|---|
| **Plaid** | Best US coverage and DX; most users have linked it before; ~$0.30–1.50 per connection per month **[verify]**. | LATAM coverage is sparse. UX of OAuth-style flows has gotten heavier. |
| **MX** | Better data normalization and categorization than Plaid; bank-grade. | Smaller customer base; less consumer trust in the brand. |
| **Finicity (Mastercard)** | Strong in US; tight integration with Mastercard's other data products. | Slower sales cycle; less idiomatic API. |
| **Belvo** | The Plaid of LATAM. Mexico, Brazil, Colombia coverage. | Smaller bank list than incumbents in those markets; OAuth-equivalent UX still rough. |
| **TrueLayer / Tink** | EU PSD2 open banking. | Not relevant for US/LATAM v1. |

**v1 pick:** **Plaid** (US) + **Belvo** (Mexico). Wrap both behind one `bankData.fetchTransactions(userId)` so the underwriter doesn't care which provider supplied the data.

---

## 7. Accounting data

**What it does:** read QuickBooks / Xero / Netsuite to verify revenue, AR, AP. Cleaner signal than bank transactions for some borrowers.

| Vendor | Pros | Cons |
|---|---|---|
| **Codat** | Most accounting platforms covered; lending-specific endpoints (ARR, runway); good DX. | Pricing is per-connection per-month, gets expensive. |
| **Rutter** | Newer, cheaper, similar coverage; covers e-commerce platforms too (Shopify, Amazon). | Smaller customer base; some endpoints less mature. |
| **Merge** | Broadest coverage (HRIS, CRM, accounting in one); good if we expand beyond accounting. | Generalist — accounting depth is shallower than Codat. |
| **Direct (QBO/Xero APIs)** | No vendor markup; complete control. | Each integration is its own multi-week project; OAuth, webhooks, schema drift. |

**v1 pick:** **Rutter**. Cheaper than Codat, covers our likely v1 customers (SMBs on QuickBooks/Xero or Shopify/Amazon).

---

## 8. Wallet infrastructure / stablecoin custody

**What it does:** generate and control a wallet on the borrower's behalf (custodial), or an MPC-secured wallet they co-control (non-custodial-ish), or let them connect their own wallet. The choice has compliance and UX implications.

| Vendor | Pros | Cons |
|---|---|---|
| **Privy** | Embedded wallets — borrower gets a wallet via email/phone, no seed phrase. Great UX for non-crypto-native SMBs. We don't custody. Used by lots of consumer crypto apps. | We're trusting Privy's MPC; if they fail, recovery flows matter. |
| **Turnkey** | API-first wallet primitives; fine-grained policy engine; non-custodial via TEE-secured signing. Used by Bridge, Goldfinch. | More backend work than Privy; less polished embedded UX. |
| **Dynamic** | Multi-chain wallet connect + embedded wallets in one SDK. Good DX. | Newer; less infrastructure depth than Privy/Turnkey. |
| **Fireblocks** | The institutional standard for custody; MPC + policy engine + governance. If a bank partner requires institutional-grade, this is it. | Expensive ($50k+/yr **[verify]**); designed for treasury, not customer wallets. |
| **BitGo / Anchorage / Copper** | Qualified custody — strongest for holding our *own* treasury or platform fees. | Overkill for borrower wallets; built for institutional asset managers. |
| **Crossmint** | Wallets-as-a-service with a fiat on-ramp baked in. | Younger; less proven for lending use cases. |

**Architecture choice first:** do borrowers (a) connect their own wallet, (b) get an embedded wallet we manage UX for, or (c) leave assets in a wallet we custody?

- **(a) Connect-your-own** — cleanest legally (we never custody), worst UX for non-crypto-native SMBs.
- **(b) Embedded** — best UX, we still don't custody (Privy/Turnkey are MPC). Best v1 path for cross-border SMBs.
- **(c) Custody** — triggers MTL almost everywhere; avoid until we have licensing or a partner.

**v1 pick:** **Privy** for borrower wallets (embedded, non-custodial), **Fireblocks** for our own treasury once we hold any meaningful USDC. Keep the option to fall back to "connect your own wallet" for sophisticated borrowers.

---

## 9. Stablecoin on/off ramp + virtual accounts

**What it does:** turn USD wires/ACH into USDC and back. Provide each borrower a US virtual account number so they can repay via ACH and we receive USDC. This is the keystone vendor for the whole product.

| Vendor | Pros | Cons |
|---|---|---|
| **Bridge** (now Stripe) | The de facto leader. Virtual accounts (ACH/SEPA/wire), USDC + USDT, Base / Solana / Ethereum, KYB on the bank rails handled for us. Stripe acquisition gives long-term credibility. | Premium pricing post-Stripe acquisition. Approval is selective. |
| **Circle Mint + virtual accounts** | Direct issuer of USDC; cleanest legal posture; good for treasury. | Less product depth on virtual accounts than Bridge; slower partner onboarding. |
| **BVNK** | Strong in EU + emerging markets; multi-rail; multi-stablecoin. | Younger US presence; banking partners less familiar. |
| **Conduit** | Cross-border B2B payments using stablecoins (LATAM corridors are their wedge). Already serves SMBs paying suppliers in MX, BR, AR. | Less of a pure infra play — they have their own product opinions baked in. |
| **Brale** | US-licensed stablecoin issuer; good if we ever issue our own. | Overkill if we're just using USDC. |
| **Beam** | Newer entrant; payroll/treasury focus. | Less proven for lending use cases. |

**v1 pick:** **Bridge**. It's what every credible stablecoin-touching fintech is using right now (Ramp, Mercury, Felix Pago, Stripe itself). One vendor handles fiat-in / USDC-out / USDC-in / fiat-out + virtual accounts, which collapses a lot of infrastructure.

---

## 10. Sponsor / partner bank

**What it does:** holds FBO accounts for borrower repayments in fiat; provides ACH/wire originator capability; gives us a regulated home for fiat custody. Required if we touch USD at all.

| Vendor | Pros | Cons |
|---|---|---|
| **Column** | Direct API to a chartered bank; no BaaS middleware tax. Strong fintech ops team. Used by Bridge, Brex, Mercury (in part). | Selective onboarding; needs solid compliance program before they'll sign. |
| **Lead Bank** | Crypto-friendly chartered bank; modern API; aggressive in fintech. | Smaller balance sheet; concentration risk if many fintechs hit limits. |
| **Cross River** | The OG fintech sponsor bank; massive ACH volume. | Higher minimums; consent-order history with regulators (2023). |
| **Grasshopper** | Fintech-native, good with stablecoin-adjacent customers. | Smaller; less name recognition. |
| **Choice / Patriot** | Fintech-friendly; relevant for crypto-touching businesses. | Smaller; less product depth. |

**v1 pick:** **Column** if they accept us; **Lead Bank** as the realistic fallback. Plan for a 3–6 month diligence cycle either way — start the conversation before we have product-market fit, not after.

---

## 11. Payment processor (ACH / wire orchestration)

**What it does:** programmatic ACH debits from borrower bank accounts for fiat repayment, return handling, retry logic. A layer above the sponsor bank.

| Vendor | Pros | Cons |
|---|---|---|
| **Modern Treasury** | Best abstraction over ACH/wire/RTP/FedNow; reconciliation engine; good with multiple bank partners. | Pricier than rolling our own at high volume. |
| **Increase** | Direct API; low-level control; faster to integrate; cheaper. Founder is ex-Stripe. | Less workflow tooling — more glue code on us. |
| **Stripe Treasury / Issuing** | If we already use Stripe, one stack. | US-only; tied to a Stripe-chosen partner bank (Evolve historically — issues). |
| **Moov** | Newer; modular; good DX. | Less proven at lending volumes. |
| **Astra** | Specifically built for ACH automation. | Narrower than Modern Treasury; redundant if we use MT. |

**v1 pick:** **Increase**. Cheaper, simpler, and the abstraction Modern Treasury sells doesn't pay off until we're at multi-bank scale. Revisit when we add a second sponsor bank.

---

## 12. E-sign + agreement generation

**What it does:** generate the loan agreement from a template + borrower data, collect signatures, store with audit trail compliant with ESIGN / UETA.

| Vendor | Pros | Cons |
|---|---|---|
| **Dropbox Sign (HelloSign)** | Cheapest at our volumes; clean API; ESIGN-compliant audit trail. | Less brand recognition than DocuSign (rarely matters for B2B). |
| **DocuSign** | The default; borrowers will recognize it; deep audit trail. | Most expensive; heavyweight integration. |
| **Anvil** | PDF generation + e-sign + form-flow in one platform; great for templated loan docs. | Smaller; less audit-trail polish than DocuSign. |
| **Inkit** | Document generation focused; good for high-volume contract templating. | Less mature e-sign than competitors. |
| **PandaDoc** | Sales-doc heritage; good editor; strong templating. | Less lending-specific tooling. |

**v1 pick:** **Anvil** for templating + signing in one stack. **Dropbox Sign** if we generate PDFs ourselves and only need signature.

---

## 13. Loan servicing platform

**What it does:** the system of record for outstanding loans — accrual, payment application, late fees, payoff quotes, charge-off, 1098/1099 generation. The least sexy and most consequential piece of the stack.

| Vendor | Pros | Cons |
|---|---|---|
| **LoanPro** | Most-used in the industry; supports complex products; good reporting. | Older UX; slow procurement; expensive. |
| **Peach Finance** | Modern API; built by ex-LendingClub team; flexible product engine. | Younger; smaller customer base. |
| **Canopy Servicing** | Modern stack, multi-product, strong on disclosures and compliance. | Pricier than Peach at low volumes. |
| **Build it ourselves** | Full control; no vendor markup; lets us own the borrower data model end-to-end. | A double-entry ledger + accrual engine + tax forms is 6–12 months of work. Easy to get subtly wrong. |

**v1 pick:** **Peach Finance**. Modern enough to integrate fast, built for lending-as-a-service patterns. Build-it-ourselves only if we're certain our product is so unusual no servicer can model it (it isn't, at v1).

---

## 14. UCC filings (for secured loans + personal guaranties)

**What it does:** files the lien against the borrower's assets; required to be a secured creditor.

| Vendor | Pros | Cons |
|---|---|---|
| **First Corporate Solutions (FCS)** | API-first, fintech-friendly, the modern choice. | Less name recognition with traditional finance counterparties. |
| **CSC** | Industry standard; comprehensive coverage; trusted by banks. | Older API; manual workflows in places. |
| **CT Corporation** | Same league as CSC. | Same downsides. |

**v1 pick:** **FCS**.

---

## 15. Compliance program + SOC 2

**What it does:** continuous control monitoring, evidence collection, vendor risk, SOC 2 Type II audit pathway. Banking partners will require it.

| Vendor | Pros | Cons |
|---|---|---|
| **Vanta** | Largest customer base; widest auditor network; best integrations. | Has gotten pricier; opinionated. |
| **Drata** | Strong UX; good for non-engineers; competitive pricing. | Smaller integration library than Vanta. |
| **Secureframe** | Good middle ground; helpful CSMs. | Slightly less polish than the top two. |

**v1 pick:** **Vanta** or **Drata** — coin flip. Pick whichever account exec gets back fastest.

---

## 16. Data warehouse + analytics

**What it does:** regulators ask for loan tape, vintage curves, default reports. Investors ask for unit economics. We need an analytics warehouse from day one — not a year in.

| Vendor | Pros | Cons |
|---|---|---|
| **BigQuery** | Cheap at low volume (often free); pay-as-you-go; strong SQL. | Less idiomatic if our app DB is Postgres. |
| **Snowflake** | Best multi-vendor data sharing; strong governance; what investors recognize. | Pricier at low volume. |
| **Postgres + dbt** | Free; same DB as the app at v1; minimal new infra. | Doesn't scale for analytics past mid-millions of rows. |
| **Looker / Hex / Mode** | BI tooling on top of the warehouse. **Hex** is best for ad-hoc analysis; **Looker** for scheduled dashboards. | Pick one; don't overpay for two. |

**v1 pick:** **Postgres + dbt** (already there) → **BigQuery** as soon as we have first 100 loans. **Hex** for analytics.

---

## 17. The platform itself (the code we write)

**What it does:** the borrower-facing app, internal ops console, underwriting service, ledger, integration glue.

| Choice | Pros | Cons |
|---|---|---|
| **Next.js + TypeScript + Tailwind** (this prototype) | Fastest path; one language across UI and API; massive talent pool; works on Vercel/Cloudflare/AWS. | Next.js convention churn; SSR + Edge complexity if we need it. |
| **Cloudflare Workers + Hono** for backend | Cheap, fast, good for webhook fan-out and stablecoin event handling. Deploys in seconds. | Cold-start of Postgres connections; some Node libraries don't run on Workers. |
| **Postgres** (Neon / Supabase / RDS) | Boring, correct, what every fintech stack actually runs. **Neon** is best for branching dev DBs. | None at our scale. |
| **Temporal** for orchestration | Best-in-class for long-running workflows (KYB → underwriting → disbursement → repayment). Avoids the "cron jobs + retry queue" mess. | Operational overhead; adds infra. |
| **Inngest** as a lighter alternative to Temporal | Easier to set up; serverless-native. | Less battle-tested for financial workflows. |

**v1 pick:** **Next.js (UI) + Cloudflare Workers + Hono (API) + Neon Postgres + Inngest** for workflows. Move to Temporal at the first sign of scale pain.

---

## Consolidated v1 stack

| Layer | Vendor |
|---|---|
| KYB | Middesk (US) + Sumsub (MX) |
| KYC (IDV) | Persona |
| Sanctions / PEP / adverse media | ComplyAdvantage |
| On-chain screening | TRM Labs |
| Travel Rule | TRM Travel Rule |
| Bank data | Plaid (US) + Belvo (MX) |
| Accounting data | Rutter |
| Borrower wallets | Privy |
| Treasury custody | Fireblocks |
| Stablecoin on/off ramp + virtual accounts | Bridge |
| Sponsor bank | Column (target) / Lead Bank (fallback) |
| ACH orchestration | Increase |
| E-sign + doc gen | Anvil |
| Loan servicing | Peach Finance |
| UCC filings | FCS |
| SOC 2 / compliance | Vanta |
| Warehouse + BI | Postgres + dbt → BigQuery; Hex |
| App | Next.js + Cloudflare Workers + Hono + Neon Postgres + Inngest |

**Estimated SaaS cost at v1 (first 100 loans, monthly):** ~$8–15k/mo, dominated by Bridge, ComplyAdvantage, TRM, and the sponsor bank's monthly minimum **[verify]**. Wallet infrastructure (Privy) and dev infra (Cloudflare, Neon) are <$200/mo combined at this scale.

---

## What to do before signing anything

1. **Talk to two banks before three vendors.** Sponsor bank choice constrains everything else (Column accepts X stablecoin partners, Lead Bank accepts Y). Decide here first.
2. **Get Bridge or Circle on a call.** Whichever signs us shapes the rest of the on-chain stack.
3. **Pick an underwriting customer profile.** Different customers → different bank-data + accounting vendors. Belvo for Mexican SMBs is non-negotiable; Plaid+Rutter for US e-commerce is non-negotiable.
4. **Run a 30-min call with Vanta or Drata.** The SOC 2 trajectory determines what controls we bake into the platform from week one.
5. **Ask each shortlisted vendor:** (a) fintech reference customers we can call, (b) MSA template, (c) data residency, (d) DPA, (e) what their *own* compliance posture is.
