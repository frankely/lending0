"use client";

import { useState } from "react";
import {
  ArrowDownToLine,
  ArrowUpRight,
  Banknote,
  Wallet,
  CheckCircle2,
  Clock,
  Coins,
  RotateCw,
} from "lucide-react";
import {
  Card,
  CardBody,
  CardHeader,
  Button,
  Stat,
  Badge,
  Divider,
  KV,
} from "@/components/ui";
import { borrower, loanOffer, schedule, wallet } from "@/lib/data";

export default function Dashboard() {
  const [showRepay, setShowRepay] = useState(false);
  const paid = schedule.filter((s) => s.status === "Paid").length;
  const remaining = schedule.length - paid;
  const principalRemaining =
    loanOffer.principal -
    schedule.filter((s) => s.status === "Paid").reduce((a, s) => a + s.principal, 0);
  const pctPaid = (paid / schedule.length) * 100;

  return (
    <main className="max-w-6xl mx-auto px-4 py-10">
      <div className="flex items-baseline justify-between mb-1">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">
            {borrower.dba}
          </h1>
          <p className="text-sm text-ink-500 mt-0.5">
            {borrower.legalName} · {borrower.state}, {borrower.country}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Badge tone="success">
            <CheckCircle2 className="h-3 w-3" /> In good standing
          </Badge>
          <Button variant="secondary" size="sm">
            <RotateCw className="h-3.5 w-3.5 mr-1" /> Refresh
          </Button>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6 mt-8">
        <Card className="lg:col-span-2">
          <CardHeader title="Active loan" subtitle="Term loan · USDC · Base" />
          <CardBody>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <Stat
                label="Principal remaining"
                value={`$${principalRemaining.toFixed(0)}`}
                hint={`of $${loanOffer.principal.toLocaleString()} USDC`}
              />
              <Stat
                label="Next payment"
                value={`$${loanOffer.monthlyPayment.toFixed(2)}`}
                hint="Due Aug 1, 2026"
              />
              <Stat
                label="Payments left"
                value={remaining}
                hint={`${paid} of ${schedule.length} made`}
              />
              <Stat
                label="APR"
                value={`${loanOffer.apr.toFixed(2)}%`}
                hint="Fixed"
              />
            </div>
            <div className="mt-6">
              <div className="flex items-center justify-between text-xs text-ink-500 mb-1.5">
                <span>Repayment progress</span>
                <span>
                  {paid} / {schedule.length}
                </span>
              </div>
              <div className="h-2 rounded-full bg-ink-100 overflow-hidden">
                <div
                  className="h-full bg-brand-500"
                  style={{ width: `${pctPaid}%` }}
                />
              </div>
            </div>
            <div className="mt-6 flex gap-3">
              <Button onClick={() => setShowRepay((v) => !v)}>
                <Coins className="h-4 w-4 mr-1.5" /> Make a payment
              </Button>
              <Button variant="secondary">
                <ArrowDownToLine className="h-4 w-4 mr-1.5" /> Request payoff
                quote
              </Button>
              <Button variant="ghost">
                <ArrowUpRight className="h-4 w-4 mr-1.5" /> Request top-up
              </Button>
            </div>

            {showRepay && <RepayPanel />}
          </CardBody>
        </Card>

        <Card>
          <CardHeader title="Disbursement" />
          <CardBody>
            <div className="text-3xl font-semibold font-mono">
              {loanOffer.disbursement.netAmount.toLocaleString()}
            </div>
            <div className="text-sm text-ink-500">
              USDC received · {loanOffer.disbursement.chain}
            </div>
            <Divider className="my-4" />
            <KV k="Tx hash" v="0xa12f…c904" mono />
            <KV k="Confirmed" v="Apr 30, 2026 · 14:22 UTC" />
            <KV k="To wallet" v={wallet.address} mono />
            <KV k="Origination fee" v="USDC 750.00" mono />
            <Button variant="ghost" size="sm" className="mt-3 w-full">
              View on Basescan <ArrowUpRight className="h-3.5 w-3.5 ml-1" />
            </Button>
          </CardBody>
        </Card>
      </div>

      <div className="grid lg:grid-cols-3 gap-6 mt-6">
        <Card className="lg:col-span-2">
          <CardHeader
            title="Payment schedule"
            right={<Badge tone="muted">Autopay on</Badge>}
          />
          <CardBody className="px-0 pt-0">
            <table className="w-full text-sm">
              <thead className="text-left text-xs uppercase tracking-wide text-ink-500 border-b border-ink-100">
                <tr>
                  <th className="px-5 py-2 font-medium">#</th>
                  <th className="px-5 py-2 font-medium">Due</th>
                  <th className="px-5 py-2 font-medium text-right">Amount</th>
                  <th className="px-5 py-2 font-medium text-right">Principal</th>
                  <th className="px-5 py-2 font-medium text-right">Interest</th>
                  <th className="px-5 py-2 font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {schedule.map((s) => (
                  <tr key={s.n} className="border-b border-ink-100 last:border-0">
                    <td className="px-5 py-2.5 text-ink-500">{s.n}</td>
                    <td className="px-5 py-2.5">{s.due}</td>
                    <td className="px-5 py-2.5 text-right font-mono">
                      ${s.amount.toFixed(2)}
                    </td>
                    <td className="px-5 py-2.5 text-right font-mono text-ink-500">
                      ${s.principal.toFixed(2)}
                    </td>
                    <td className="px-5 py-2.5 text-right font-mono text-ink-500">
                      ${s.interest.toFixed(2)}
                    </td>
                    <td className="px-5 py-2.5">
                      {s.status === "Paid" && (
                        <Badge tone="success">
                          <CheckCircle2 className="h-3 w-3" /> Paid
                        </Badge>
                      )}
                      {s.status.startsWith("Due") && (
                        <Badge tone="warn">
                          <Clock className="h-3 w-3" /> {s.status}
                        </Badge>
                      )}
                      {s.status === "Scheduled" && (
                        <Badge tone="muted">{s.status}</Badge>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardBody>
        </Card>

        <div className="space-y-6">
          <Card>
            <CardHeader title="Connected accounts" />
            <CardBody className="space-y-3">
              <AcctRow
                icon={<Wallet className="h-4 w-4" />}
                primary="Base · 0x9C8a…4f2D"
                secondary="USDC 12,418.55"
              />
              <AcctRow
                icon={<Banknote className="h-4 w-4" />}
                primary="BBVA México · ••4471"
                secondary="MXN auto-debit standby"
              />
              <AcctRow
                icon={<Banknote className="h-4 w-4" />}
                primary="Mercury · ••8810"
                secondary="USD ACH standby"
              />
            </CardBody>
          </Card>

          <Card>
            <CardHeader title="Documents" />
            <CardBody className="space-y-2 text-sm">
              <DocRow name="Promissory Note" date="Apr 30, 2026" />
              <DocRow name="Commercial Financing Disclosure" date="Apr 30, 2026" />
              <DocRow name="UCC-1 (Delaware)" date="Apr 30, 2026" />
              <DocRow name="Personal Guaranty — F. Diaz" date="Apr 30, 2026" />
            </CardBody>
          </Card>
        </div>
      </div>
    </main>
  );
}

function RepayPanel() {
  const [method, setMethod] = useState<"USDC" | "USD" | "MXN">("USDC");
  const amount = loanOffer.monthlyPayment;
  const fxNote =
    method === "MXN"
      ? "Settles at spot −0.40%. Estimated MX$ 76,180."
      : method === "USD"
      ? "ACH debit · 1–2 business day clearing."
      : "USDC pulled from connected Base wallet · settles in seconds.";
  return (
    <div className="mt-6 rounded-xl border border-ink-200 bg-ink-50 p-5">
      <div className="flex items-baseline justify-between">
        <div className="font-medium">Make payment #3</div>
        <div className="text-sm text-ink-500">Due Aug 1, 2026</div>
      </div>
      <div className="mt-3 grid grid-cols-3 gap-2">
        {(["USDC", "USD", "MXN"] as const).map((m) => (
          <button
            key={m}
            onClick={() => setMethod(m)}
            className={
              "h-12 rounded-lg border text-sm font-medium " +
              (method === m
                ? "bg-ink-900 text-white border-ink-900"
                : "bg-white text-ink-700 border-ink-200 hover:bg-ink-100")
            }
          >
            Pay in {m}
          </button>
        ))}
      </div>
      <div className="mt-4 flex items-end justify-between">
        <div>
          <div className="text-xs text-ink-500">Amount</div>
          <div className="text-2xl font-semibold font-mono">
            ${amount.toFixed(2)}
          </div>
          <div className="text-xs text-ink-500 mt-1">{fxNote}</div>
        </div>
        <Button>Confirm payment</Button>
      </div>
    </div>
  );
}

function AcctRow({
  icon,
  primary,
  secondary,
}: {
  icon: React.ReactNode;
  primary: string;
  secondary: string;
}) {
  return (
    <div className="flex items-center gap-3">
      <div className="h-8 w-8 rounded-lg bg-ink-100 text-ink-700 flex items-center justify-center">
        {icon}
      </div>
      <div className="flex-1 min-w-0">
        <div className="text-sm font-medium truncate">{primary}</div>
        <div className="text-xs text-ink-500">{secondary}</div>
      </div>
    </div>
  );
}

function DocRow({ name, date }: { name: string; date: string }) {
  return (
    <div className="flex items-center justify-between">
      <div>{name}</div>
      <div className="text-xs text-ink-500">{date}</div>
    </div>
  );
}
