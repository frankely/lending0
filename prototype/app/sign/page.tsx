"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle2, FileText, ShieldCheck, Loader2 } from "lucide-react";
import {
  Card,
  CardBody,
  CardHeader,
  Button,
  Divider,
  Badge,
} from "@/components/ui";
import { borrower, loanOffer } from "@/lib/data";

export default function Sign() {
  const router = useRouter();
  const [signature, setSignature] = useState("");
  const [agreed, setAgreed] = useState({
    terms: false,
    disclosure: false,
    autopay: false,
  });
  const [signing, setSigning] = useState(false);

  const allAgreed = Object.values(agreed).every(Boolean) && signature.trim().length >= 4;

  function handleSign() {
    setSigning(true);
    setTimeout(() => router.push("/dashboard"), 1500);
  }

  return (
    <main className="max-w-5xl mx-auto px-4 py-10">
      <h1 className="text-2xl font-semibold tracking-tight">
        Sign your loan agreement
      </h1>
      <p className="text-sm text-ink-500 mt-1 mb-8">
        ESIGN Act / UETA compliant. Audit trail recorded.
      </p>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader
              title="Promissory Note & Loan Agreement"
              right={<Badge tone="muted">v1 · 2026-04-30</Badge>}
            />
            <CardBody className="prose prose-sm max-w-none text-ink-700 max-h-[480px] overflow-y-auto">
              <p>
                <strong>BORROWER:</strong> {borrower.legalName} ({borrower.dba}),
                a Mexican {borrower.country === "Mexico" ? "Sociedad Anónima de C.V." : "entity"} with
                tax identification {borrower.ein}.
              </p>
              <p>
                <strong>LENDER:</strong> lending0 Capital, LLC, a Delaware
                limited liability company.
              </p>
              <p>
                <strong>1. Principal &amp; Disbursement.</strong> Lender agrees
                to disburse to Borrower the principal amount of USDC{" "}
                <strong>${loanOffer.principal.toLocaleString()}</strong> (the
                "Principal") on the Disbursement Date, less an origination fee
                of USDC {loanOffer.originationFee}, to the wallet designated by
                Borrower on the Base network.
              </p>
              <p>
                <strong>2. Interest.</strong> The Principal shall bear simple
                interest at an annual percentage rate of{" "}
                <strong>{loanOffer.apr.toFixed(2)}%</strong> (the "APR"),
                calculated on the daily outstanding principal balance.
              </p>
              <p>
                <strong>3. Repayment.</strong> Borrower shall repay the Principal
                and accrued interest in {loanOffer.termMonths} consecutive monthly
                installments of USDC{" "}
                <strong>{loanOffer.monthlyPayment.toFixed(2)}</strong>, with the
                first installment due on{" "}
                {loanOffer.repayment.firstPaymentDue}. Borrower may prepay in
                whole or in part at any time without penalty.
              </p>
              <p>
                <strong>4. Currency.</strong> Loan-of-record currency is USD.
                Disbursement is in USDC on Base. Repayment may be made in USDC,
                USD via ACH, or MXN via SPEI. FX is applied at the published
                spot rate on the date of receipt, less 0.40%.
              </p>
              <p>
                <strong>5. Personal guaranty.</strong> Each individual identified
                as a control person provides a limited recourse personal
                guaranty up to {Math.round(loanOffer.principal * 0.25).toLocaleString()} USDC.
              </p>
              <p>
                <strong>6. Events of default.</strong> Failure to make any
                installment within 10 days of its due date; insolvency, dissolution,
                or assignment for the benefit of creditors; material breach of
                representations.
              </p>
              <p>
                <strong>7. Compliance.</strong> Borrower represents it is not on
                the OFAC SDN list, EU consolidated list, or UK HMT list, and that
                no UBO or control person is so listed. Borrower will notify
                Lender of any change in beneficial ownership ≥10% within 5
                business days.
              </p>
              <p>
                <strong>8. Governing law.</strong> Delaware. Disputes resolved
                by binding arbitration administered by JAMS.
              </p>
              <p className="text-ink-500 text-xs mt-6">
                This is a prototype agreement. Final document drafted by counsel.
              </p>
            </CardBody>
          </Card>

          <Card>
            <CardHeader title="Required acknowledgments" />
            <CardBody className="space-y-3">
              <Check
                checked={agreed.terms}
                onChange={(v) => setAgreed((s) => ({ ...s, terms: v }))}
                label="I have read and agree to the Promissory Note & Loan Agreement above."
              />
              <Check
                checked={agreed.disclosure}
                onChange={(v) => setAgreed((s) => ({ ...s, disclosure: v }))}
                label={`I acknowledge the Commercial Financing Disclosure: APR ${loanOffer.apr.toFixed(
                  2
                )}%, total cost of credit USDC ${(
                  loanOffer.totalRepayment - loanOffer.principal
                ).toFixed(2)}, prepayment permitted without penalty.`}
              />
              <Check
                checked={agreed.autopay}
                onChange={(v) => setAgreed((s) => ({ ...s, autopay: v }))}
                label="I authorize autopay from the connected wallet on the 1st of each month and I have, or will maintain, sufficient USDC for each installment."
              />
            </CardBody>
          </Card>

          <Card>
            <CardHeader
              title="Signature"
              subtitle={`Type your full legal name to sign as ${borrower.contact.name}.`}
            />
            <CardBody>
              <input
                value={signature}
                onChange={(e) => setSignature(e.target.value)}
                placeholder="Type your full legal name"
                className="w-full h-14 px-4 text-2xl font-serif italic rounded-lg border border-ink-200 bg-white focus:outline-none focus:ring-2 focus:ring-ink-900/10 focus:border-ink-700"
              />
              <div className="mt-3 text-xs text-ink-500 flex items-center gap-2">
                <ShieldCheck className="h-3.5 w-3.5" />
                Signed at IP 187.190.•••.42 · device fingerprint captured ·
                timestamped on chain
              </div>
            </CardBody>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="sticky top-4">
            <CardBody>
              <div className="flex items-center gap-2 text-sm font-medium">
                <FileText className="h-4 w-4" /> Loan summary
              </div>
              <Divider className="my-3" />
              <Row k="Principal" v={`USDC ${loanOffer.principal.toLocaleString()}`} />
              <Row k="Term" v={`${loanOffer.termMonths} months`} />
              <Row k="APR" v={`${loanOffer.apr.toFixed(2)}%`} />
              <Row k="Monthly" v={`USDC ${loanOffer.monthlyPayment.toFixed(2)}`} />
              <Row k="Total interest" v={`USDC ${(loanOffer.totalRepayment - loanOffer.principal).toFixed(2)}`} />
              <Row k="Origination fee" v={`USDC ${loanOffer.originationFee}`} />
              <Row k="Net to wallet" v={`USDC ${loanOffer.disbursement.netAmount.toLocaleString()}`} bold />
              <Divider className="my-3" />
              <Button
                size="lg"
                className="w-full"
                disabled={!allAgreed || signing}
                onClick={handleSign}
              >
                {signing ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" /> Disbursing
                    USDC…
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="h-4 w-4 mr-2" /> Sign &amp;
                    disburse
                  </>
                )}
              </Button>
              <p className="mt-3 text-xs text-ink-500 text-center">
                USDC arrives in your wallet within ~30 seconds of signing.
              </p>
            </CardBody>
          </Card>
        </div>
      </div>
    </main>
  );
}

function Check({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  label: string;
}) {
  return (
    <label className="flex items-start gap-3 cursor-pointer">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="mt-0.5 h-4 w-4 accent-ink-900"
      />
      <span className="text-sm text-ink-700">{label}</span>
    </label>
  );
}

function Row({
  k,
  v,
  bold,
}: {
  k: string;
  v: string;
  bold?: boolean;
}) {
  return (
    <div className="flex justify-between py-1.5 text-sm">
      <span className="text-ink-500">{k}</span>
      <span className={"font-mono " + (bold ? "font-semibold text-ink-900" : "text-ink-900")}>
        {v}
      </span>
    </div>
  );
}
