import Link from "next/link";

export function ProtoBanner() {
  return (
    <div className="border-b border-amber-200 bg-amber-50 text-amber-900 text-xs">
      <div className="max-w-6xl mx-auto px-4 py-1.5 flex items-center justify-between">
        <span>
          <strong className="font-semibold">Prototype</strong> · visual only · all
          numbers, names, and statuses are fake
        </span>
        <nav className="flex gap-3">
          <Link href="/" className="hover:underline">Landing</Link>
          <Link href="/apply" className="hover:underline">Apply</Link>
          <Link href="/offer" className="hover:underline">Offer</Link>
          <Link href="/sign" className="hover:underline">Sign</Link>
          <Link href="/dashboard" className="hover:underline">Dashboard</Link>
        </nav>
      </div>
    </div>
  );
}
