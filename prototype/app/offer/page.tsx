"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Info } from "lucide-react";
import {
  Card,
  CardBody,
  CardHeader,
  Button,
  KV,
  Divider,
  Badge,
  Stat,
} from "@/components/ui";
import { loanOffer } from "@/lib/data";

export default function Offer() {
  const router = useRouter();
  const [amount, setAmount] = useState(loanOffer.principal);
  const [term, setTerm] = useState(loanOffer.termMonths);

  const apr = loanOffer.apr + (term > 12 ? 0.5 : 0);
  const monthly = (amount * (1 + (apr / 100) * (term / 12))) / term;

  return (
    <main className="max-w-6xl mx-auto px-4 py-10">
      <div className="flex items-baseline justify-between mb-1">
        <h1 className="text-2xl font-semibold tracking-tight">
          You're approved
        </h1>
        <Badge tone="success">Conditional · pending Diego R. KYC</Badge>
      </div>
      <p className="text-sm text-ink-500 mb-8">
        Offer expires in 7 days. Customize the amount and term before signing.
      </p>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader
              title="Customize your loan"
              subtitle="APR adjusts with term length and capital cost."
            />
            <CardBody className="space-y-6">
              <div>
                <div className="flex items-baseline justify-between mb-2">
                  <span className="text-sm font-medium">Principal</span>
                  <span className="text-2xl font-semibold">
                    ${amount.toLocaleString()}{" "}
                    <span className="text-ink-500 text-sm">USDC</span>
                  </span>
                </div>
                <input
                  type="range"
                  min={10000}
                  max={75000}
                  step={1000}
                  value={amount}
                  onChange={(e) => setAmount(parseInt(e.target.value))}
                  className="w-full accent-ink-900"
                />
                <div className="flex justify-between text-xs text-ink-500">
                  <span>$10,000</span>
                  <span>$75,000</span>
                </div>
              </div>
              <Divider />
              <div>
                <div className="flex items-baseline justify-between mb-2">
                  <span className="text-sm font-medium">Term</span>
                  <span className="text-2xl font-semibold">
                    {term} <span className="text-ink-500 text-sm">months</span>
                  </span>
                </div>
                <div className="grid grid-cols-4 gap-2">
                  {[6, 9, 12, 18].map((t) => (
                    <button
                      key={t}
                      onClick={() => setTerm(t)}
                      className={
                        "h-10 rounded-lg border text-sm font-medium " +
                        (term === t
                          ? "bg-ink-900 text-white border-ink-900"
                          : "bg-white text-ink-700 border-ink-200 hover:bg-ink-50")
                      }
                    >
                      {t} mo
                    </button>
                  ))}
                </div>
              </div>
            </CardBody>
          </Card>

          <Card>
            <CardHeader title="Disbursement & repayment" />
            <CardBody>
              <KV k="Disburse to" v="USDC · Base · 0x9C8a…4f2D" mono />
              <KV
                k="Net to wallet (after $750 origination fee)"
                v={`USDC ${(amount - 750).toLocaleString()}`}
                mono
              />
              <KV
                k="Repayment"
                v="USDC primary · USD ACH or MXN SPEI accepted"
              />
              <KV k="Autopay" v="On (1st of each month)" />
              <KV k="First payment" v={loanOffer.repayment.firstPaymentDue} />
            </CardBody>
          </Card>

          <Card>
            <CardHeader title="How we priced this" />
            <CardBody>
              <div className="grid grid-cols-5 gap-2 mb-4">
                {loanOffer.pricing.map((p) => {
                  const pct = (p.value / apr) * 100;
                  return (
                    <div key={p.label}>
                      <div
                        className="h-24 rounded-md bg-brand-100 relative overflow-hidden"
                        title={`${p.label}: ${p.value}%`}
                      >
                        <div
                          className="absolute bottom-0 left-0 right-0 bg-brand-500"
                          style={{ height: `${pct}%` }}
                        />
                      </div>
                      <div className="mt-2 text-xs text-ink-500">{p.label}</div>
                      <div className="text-sm font-medium">{p.value}%</div>
                    </div>
                  );
                })}
              </div>
              <div className="text-xs text-ink-500 flex items-start gap-2">
                <Info className="h-3.5 w-3.5 mt-0.5 shrink-0" />
                FX hedge cost is applied because your repayment may settle in
                MXN. If you repay in USDC only, this drops to 0.4% and the APR
                falls to 12.6%.
              </div>
            </CardBody>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="sticky top-4">
            <CardBody>
              <div className="grid grid-cols-2 gap-4">
                <Stat label="APR" value={`${apr.toFixed(1)}%`} />
                <Stat
                  label="Monthly payment"
                  value={`$${monthly.toFixed(2)}`}
                  hint="USDC · auto-debit"
                />
                <Stat
                  label="Total repayment"
                  value={`$${(monthly * term).toFixed(0)}`}
                />
                <Stat
                  label="Total interest"
                  value={`$${(monthly * term - amount).toFixed(0)}`}
                />
              </div>
              <Divider className="my-5" />
              <Button
                size="lg"
                className="w-full"
                onClick={() => router.push("/sign")}
              >
                Accept and sign <ArrowRight className="h-4 w-4 ml-1" />
              </Button>
              <Button variant="secondary" size="md" className="w-full mt-2">
                Counter terms
              </Button>
              <p className="mt-3 text-xs text-ink-500 text-center">
                You'll review the full agreement before signing.
              </p>
            </CardBody>
          </Card>
        </div>
      </div>
    </main>
  );
}
