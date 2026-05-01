import Link from "next/link";
import { ArrowRight, Globe2, Wallet, ShieldCheck, Zap } from "lucide-react";
import { Card, CardBody } from "@/components/ui";

export default function Landing() {
  return (
    <main className="max-w-6xl mx-auto px-4 py-16">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-medium px-2.5 py-1 rounded-full bg-brand-50 text-brand-700 mb-6">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-500" />
            Now lending in USDC on Base
          </div>
          <h1 className="text-5xl font-semibold tracking-tight text-ink-900 leading-[1.05]">
            Working capital
            <br />
            in the currency
            <br />
            you actually use.
          </h1>
          <p className="mt-6 text-lg text-ink-500 max-w-md">
            Cross-border SMB loans denominated and disbursed in USD, EUR, MXN,
            or USDC. Same rails in. Same rails out. No off-ramp tax.
          </p>
          <div className="mt-8 flex gap-3">
            <Link
              href="/apply"
              className="inline-flex items-center gap-2 h-12 px-5 rounded-lg bg-ink-900 text-white font-medium hover:bg-ink-700"
            >
              Apply for funding <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/dashboard"
              className="inline-flex items-center h-12 px-5 rounded-lg border border-ink-200 bg-white font-medium hover:bg-ink-50"
            >
              See an example loan
            </Link>
          </div>
          <p className="mt-4 text-xs text-ink-500">
            Soft check only · 2 minutes · No impact to credit
          </p>
        </div>

        <div className="relative">
          <Card className="rotate-[1.5deg]">
            <CardBody>
              <div className="flex items-center justify-between">
                <div className="text-xs uppercase tracking-wide text-ink-500">
                  Indicative offer
                </div>
                <span className="text-xs text-brand-700 bg-brand-50 px-2 py-0.5 rounded-full">
                  Pre-qualified
                </span>
              </div>
              <div className="mt-4 flex items-baseline gap-2">
                <div className="text-4xl font-semibold">$50,000</div>
                <div className="text-ink-500">USDC · 12 mo</div>
              </div>
              <div className="mt-1 text-sm text-ink-500">
                14.0% APR · $4,517.45 / mo
              </div>
              <div className="mt-5 grid grid-cols-3 gap-2 text-xs">
                <div className="rounded-md bg-ink-50 px-2 py-1.5">
                  <div className="text-ink-500">Disburse</div>
                  <div className="font-medium">USDC · Base</div>
                </div>
                <div className="rounded-md bg-ink-50 px-2 py-1.5">
                  <div className="text-ink-500">Repay</div>
                  <div className="font-medium">USDC or MXN</div>
                </div>
                <div className="rounded-md bg-ink-50 px-2 py-1.5">
                  <div className="text-ink-500">FX risk</div>
                  <div className="font-medium">Hedged</div>
                </div>
              </div>
            </CardBody>
          </Card>
          <Card className="absolute -bottom-6 -left-6 w-[260px] -rotate-[3deg]">
            <CardBody>
              <div className="flex items-center gap-2 text-xs text-ink-500">
                <ShieldCheck className="h-3.5 w-3.5 text-brand-600" /> Compliance
              </div>
              <div className="mt-2 text-sm font-medium">
                KYB · UBO · OFAC · TRM
              </div>
              <div className="mt-1 text-xs text-ink-500">
                9 of 9 checks passed
              </div>
            </CardBody>
          </Card>
        </div>
      </div>

      <div className="mt-24 grid md:grid-cols-4 gap-6">
        {[
          {
            icon: <Globe2 className="h-5 w-5" />,
            title: "Multi-currency",
            body: "Disburse, denominate, and repay in different currencies. We hedge the leg you don't.",
          },
          {
            icon: <Wallet className="h-5 w-5" />,
            title: "Stablecoin-native",
            body: "USDC on Base. Disbursement in minutes, not days.",
          },
          {
            icon: <ShieldCheck className="h-5 w-5" />,
            title: "Real underwriting",
            body: "Bank cash flow, on-chain history, and accounting data — combined.",
          },
          {
            icon: <Zap className="h-5 w-5" />,
            title: "Fast",
            body: "Apply in 2 minutes. Decision in under an hour for clean files.",
          },
        ].map((f) => (
          <Card key={f.title}>
            <CardBody>
              <div className="h-9 w-9 rounded-lg bg-brand-50 text-brand-700 flex items-center justify-center">
                {f.icon}
              </div>
              <div className="mt-4 font-semibold">{f.title}</div>
              <div className="mt-1 text-sm text-ink-500">{f.body}</div>
            </CardBody>
          </Card>
        ))}
      </div>

      <footer className="mt-24 pt-8 border-t border-ink-100 text-xs text-ink-500 flex justify-between">
        <span>lending0 · prototype</span>
        <span>
          B2B only · originated in select states · USDC custody via licensed
          partner
        </span>
      </footer>
    </main>
  );
}
