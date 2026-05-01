"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Building2,
  Banknote,
  Wallet,
  FileCheck2,
  Users,
  CheckCircle2,
  Circle,
  AlertCircle,
  Loader2,
  Plus,
} from "lucide-react";
import {
  Card,
  CardBody,
  CardHeader,
  Button,
  Field,
  Input,
  Select,
  Badge,
  KV,
  Divider,
} from "@/components/ui";
import { borrower, ubos, bankAccounts, wallet, complianceChecks } from "@/lib/data";

const steps = [
  { key: "business", label: "Business", icon: Building2 },
  { key: "owners", label: "Owners (KYB)", icon: Users },
  { key: "bank", label: "Bank", icon: Banknote },
  { key: "wallet", label: "Wallet", icon: Wallet },
  { key: "review", label: "Review", icon: FileCheck2 },
] as const;

type StepKey = (typeof steps)[number]["key"];

export default function Apply() {
  const router = useRouter();
  const [stepIdx, setStepIdx] = useState(0);
  const step = steps[stepIdx].key;

  return (
    <main className="max-w-5xl mx-auto px-4 py-10">
      <div className="flex items-baseline justify-between mb-8">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Apply for funding</h1>
          <p className="text-sm text-ink-500 mt-1">
            5 steps · saves automatically · ~6 minutes
          </p>
        </div>
        <Badge tone="info">Soft check only</Badge>
      </div>

      <Stepper current={stepIdx} />

      <div className="mt-8">
        {step === "business" && <BusinessStep />}
        {step === "owners" && <OwnersStep />}
        {step === "bank" && <BankStep />}
        {step === "wallet" && <WalletStep />}
        {step === "review" && <ReviewStep />}
      </div>

      <div className="mt-8 flex items-center justify-between">
        <Button
          variant="secondary"
          disabled={stepIdx === 0}
          onClick={() => setStepIdx((i) => Math.max(0, i - 1))}
        >
          Back
        </Button>
        {stepIdx < steps.length - 1 ? (
          <Button onClick={() => setStepIdx((i) => i + 1)}>Continue</Button>
        ) : (
          <Button onClick={() => router.push("/offer")}>
            Submit application
          </Button>
        )}
      </div>
    </main>
  );
}

function Stepper({ current }: { current: number }) {
  return (
    <ol className="flex items-center gap-2 overflow-x-auto">
      {steps.map((s, i) => {
        const Icon = s.icon;
        const done = i < current;
        const active = i === current;
        return (
          <li key={s.key} className="flex items-center gap-2">
            <div
              className={
                "h-9 w-9 rounded-full flex items-center justify-center border " +
                (done
                  ? "bg-brand-500 border-brand-500 text-white"
                  : active
                  ? "bg-ink-900 border-ink-900 text-white"
                  : "bg-white border-ink-200 text-ink-500")
              }
            >
              {done ? <CheckCircle2 className="h-4 w-4" /> : <Icon className="h-4 w-4" />}
            </div>
            <span
              className={
                "text-sm " + (active ? "font-medium text-ink-900" : "text-ink-500")
              }
            >
              {s.label}
            </span>
            {i < steps.length - 1 && (
              <span className="w-8 h-px bg-ink-200 mx-1" />
            )}
          </li>
        );
      })}
    </ol>
  );
}

function BusinessStep() {
  return (
    <Card>
      <CardHeader
        title="Tell us about your business"
        subtitle="We'll cross-check this against the registry of your country of formation."
      />
      <CardBody className="grid md:grid-cols-2 gap-5">
        <Field label="Legal name">
          <Input defaultValue={borrower.legalName} />
        </Field>
        <Field label="DBA / trade name">
          <Input defaultValue={borrower.dba} />
        </Field>
        <Field label="Country of formation">
          <Select defaultValue={borrower.country}>
            <option>Mexico</option>
            <option>United States</option>
            <option>Colombia</option>
            <option>Brazil</option>
            <option>Singapore</option>
          </Select>
        </Field>
        <Field label="State / province">
          <Input defaultValue={borrower.state} />
        </Field>
        <Field label="Tax ID / RFC / EIN" hint="Format depends on jurisdiction">
          <Input defaultValue={borrower.ein} />
        </Field>
        <Field label="Date formed">
          <Input type="date" defaultValue={borrower.formed} />
        </Field>
        <Field label="Industry">
          <Select defaultValue={borrower.industry}>
            <option>Wholesale — specialty foods</option>
            <option>E-commerce</option>
            <option>Logistics / freight</option>
            <option>Software / services</option>
            <option>Manufacturing</option>
          </Select>
        </Field>
        <Field label="Website">
          <Input defaultValue={borrower.website} />
        </Field>
      </CardBody>
      <Divider />
      <CardBody className="bg-ink-50 rounded-b-xl flex items-center gap-3 text-sm text-ink-700">
        <CheckCircle2 className="h-4 w-4 text-brand-600" />
        We pulled <strong className="font-semibold mx-1">RPC Jalisco</strong>
        — entity is <strong className="font-semibold mx-1">active</strong>, in good
        standing.
      </CardBody>
    </Card>
  );
}

function OwnersStep() {
  return (
    <Card>
      <CardHeader
        title="Beneficial owners & control person"
        subtitle="Required by FinCEN CDD and the Corporate Transparency Act. We collect everyone with ≥25% ownership plus the person signing the loan."
        right={
          <Button variant="secondary" size="sm">
            <Plus className="h-4 w-4 mr-1" /> Add owner
          </Button>
        }
      />
      <CardBody>
        <ul className="divide-y divide-ink-100">
          {ubos.map((u) => (
            <li key={u.name} className="py-4 flex items-center gap-4">
              <div className="h-10 w-10 rounded-full bg-ink-100 flex items-center justify-center text-sm font-medium">
                {u.name
                  .split(" ")
                  .map((p) => p[0])
                  .slice(0, 2)
                  .join("")}
              </div>
              <div className="flex-1">
                <div className="font-medium">{u.name}</div>
                <div className="text-xs text-ink-500">{u.role}</div>
              </div>
              <div className="text-sm text-ink-500 w-20">{u.ownership}%</div>
              <div>
                {u.status === "Verified" ? (
                  <Badge tone="success">
                    <CheckCircle2 className="h-3 w-3" /> Verified
                  </Badge>
                ) : (
                  <Badge tone="warn">
                    <AlertCircle className="h-3 w-3" /> Action needed
                  </Badge>
                )}
              </div>
            </li>
          ))}
        </ul>
      </CardBody>
      <Divider />
      <CardBody className="bg-ink-50 rounded-b-xl text-sm text-ink-700">
        <div className="flex items-center gap-2">
          <Loader2 className="h-4 w-4 animate-spin text-ink-500" />
          Persona will email{" "}
          <strong className="font-semibold mx-1">Diego Reyes</strong> a KYC
          link. You can submit and proceed; we'll wait on Diego before final
          approval.
        </div>
      </CardBody>
    </Card>
  );
}

function BankStep() {
  return (
    <Card>
      <CardHeader
        title="Connect your bank accounts"
        subtitle="We use 6 months of cash flow to size your offer. We never see credentials."
      />
      <CardBody>
        <ul className="divide-y divide-ink-100">
          {bankAccounts.map((b) => (
            <li key={b.last4} className="py-4 flex items-center gap-4">
              <div className="h-10 w-10 rounded-lg bg-brand-50 text-brand-700 flex items-center justify-center">
                <Banknote className="h-5 w-5" />
              </div>
              <div className="flex-1">
                <div className="font-medium">
                  {b.bank}{" "}
                  <span className="text-ink-500 font-normal">
                    · {b.nickname}
                  </span>
                </div>
                <div className="text-xs text-ink-500 font-mono">
                  •••• {b.last4} · avg revenue {b.avgRevenue6m}
                </div>
              </div>
              <div className="text-sm font-mono">{b.balance}</div>
              <Badge tone="success">
                <CheckCircle2 className="h-3 w-3" /> Linked
              </Badge>
            </li>
          ))}
        </ul>
      </CardBody>
      <Divider />
      <CardBody className="flex items-center justify-between bg-ink-50 rounded-b-xl">
        <div className="text-sm text-ink-500">
          Add another account to qualify for higher limits.
        </div>
        <Button variant="secondary" size="sm">
          <Plus className="h-4 w-4 mr-1" /> Connect another
        </Button>
      </CardBody>
    </Card>
  );
}

function WalletStep() {
  return (
    <Card>
      <CardHeader
        title="Connect a wallet for stablecoin disbursement"
        subtitle="Optional. Skip this if you only want fiat. We screen the wallet against tainted-fund sources before any USDC moves."
      />
      <CardBody>
        <div className="flex items-center gap-4 py-3">
          <div className="h-10 w-10 rounded-lg bg-blue-50 text-blue-700 flex items-center justify-center">
            <Wallet className="h-5 w-5" />
          </div>
          <div className="flex-1">
            <div className="font-medium font-mono">{wallet.address}</div>
            <div className="text-xs text-ink-500">
              {wallet.chain} · {wallet.txCount} txs since {wallet.oldestTx}
            </div>
          </div>
          <div className="text-sm font-mono">{wallet.balance}</div>
          <Badge tone="success">Risk · {wallet.riskScore}</Badge>
        </div>
      </CardBody>
      <Divider />
      <CardBody className="bg-ink-50 rounded-b-xl space-y-2">
        <div className="text-sm font-medium">On-chain screening (TRM Labs)</div>
        <ul className="text-sm text-ink-700 space-y-1">
          <li className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-brand-600" /> 0 sanctioned
            counterparties (OFAC, EU, UN)
          </li>
          <li className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-brand-600" /> 0 hops to mixer
            / known illicit cluster
          </li>
          <li className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-brand-600" /> Counterparties
            classified: 78% exchanges, 14% merchants, 8% other
          </li>
        </ul>
      </CardBody>
    </Card>
  );
}

function ReviewStep() {
  return (
    <div className="grid md:grid-cols-3 gap-6">
      <div className="md:col-span-2 space-y-6">
        <Card>
          <CardHeader title="Application summary" />
          <CardBody>
            <KV k="Legal entity" v={borrower.legalName} />
            <KV k="Country" v={`${borrower.state}, ${borrower.country}`} />
            <KV k="Industry" v={borrower.industry} />
            <KV k="Tax ID" v={borrower.ein} mono />
            <KV
              k="Beneficial owners"
              v={`${ubos.length} (${ubos.filter((u) => u.status === "Verified").length} verified)`}
            />
            <KV k="Bank accounts linked" v={bankAccounts.length} />
            <KV k="Wallet" v={wallet.address} mono />
            <KV k="Requested" v="USDC term loan · up to $75k" />
          </CardBody>
        </Card>

        <Card>
          <CardHeader title="Compliance checks" />
          <CardBody>
            <ul className="divide-y divide-ink-100">
              {complianceChecks.map((c) => (
                <li key={c.label} className="py-2.5 flex items-center gap-3">
                  {c.status === "pass" ? (
                    <CheckCircle2 className="h-4 w-4 text-brand-600 shrink-0" />
                  ) : (
                    <AlertCircle className="h-4 w-4 text-amber-600 shrink-0" />
                  )}
                  <div className="flex-1">
                    <div className="text-sm font-medium">{c.label}</div>
                    <div className="text-xs text-ink-500">{c.detail}</div>
                  </div>
                  {c.status === "pass" ? (
                    <Badge tone="success">Pass</Badge>
                  ) : (
                    <Badge tone="warn">Review</Badge>
                  )}
                </li>
              ))}
            </ul>
          </CardBody>
        </Card>
      </div>

      <div className="space-y-6">
        <Card>
          <CardHeader title="Indicative pre-qual" />
          <CardBody>
            <div className="text-3xl font-semibold">
              $50,000 <span className="text-ink-500 text-base">USDC</span>
            </div>
            <div className="mt-1 text-sm text-ink-500">
              12 mo · 14.0% APR · estimate
            </div>
            <Divider className="my-4" />
            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-2">
                <Circle className="h-3 w-3 text-ink-300" /> Final terms after
                review
              </li>
              <li className="flex items-center gap-2">
                <Circle className="h-3 w-3 text-ink-300" /> No hard credit pull
              </li>
              <li className="flex items-center gap-2">
                <Circle className="h-3 w-3 text-ink-300" /> You can decline
              </li>
            </ul>
          </CardBody>
        </Card>
      </div>
    </div>
  );
}
