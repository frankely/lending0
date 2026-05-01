"use client";

import clsx from "clsx";
import Link from "next/link";
import { ReactNode, ButtonHTMLAttributes, AnchorHTMLAttributes } from "react";

export function Card({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={clsx(
        "bg-white border border-ink-100 rounded-xl shadow-card",
        className
      )}
    >
      {children}
    </div>
  );
}

export function CardHeader({
  title,
  subtitle,
  right,
}: {
  title: ReactNode;
  subtitle?: ReactNode;
  right?: ReactNode;
}) {
  return (
    <div className="flex items-start justify-between gap-4 px-5 pt-5">
      <div>
        <h3 className="text-base font-semibold text-ink-900">{title}</h3>
        {subtitle && (
          <p className="text-sm text-ink-500 mt-0.5">{subtitle}</p>
        )}
      </div>
      {right}
    </div>
  );
}

export function CardBody({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={clsx("p-5", className)}>{children}</div>;
}

type BtnProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
};

const btnBase =
  "inline-flex items-center justify-center font-medium rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed select-none";
const btnSize = {
  sm: "h-8 px-3 text-sm",
  md: "h-10 px-4 text-sm",
  lg: "h-11 px-5 text-base",
};
const btnVariant = {
  primary: "bg-ink-900 text-white hover:bg-ink-700",
  secondary: "bg-white text-ink-900 border border-ink-200 hover:bg-ink-50",
  ghost: "bg-transparent text-ink-700 hover:bg-ink-100",
  danger: "bg-red-600 text-white hover:bg-red-700",
};

export function Button({
  variant = "primary",
  size = "md",
  className,
  ...rest
}: BtnProps) {
  return (
    <button
      className={clsx(btnBase, btnSize[size], btnVariant[variant], className)}
      {...rest}
    />
  );
}

export function ButtonLink({
  variant = "primary",
  size = "md",
  className,
  href,
  children,
  ...rest
}: AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  href: string;
  children: ReactNode;
}) {
  return (
    <Link
      href={href}
      className={clsx(btnBase, btnSize[size], btnVariant[variant], className)}
      {...rest}
    >
      {children}
    </Link>
  );
}

export function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <label className="block">
      <span className="block text-sm font-medium text-ink-900">{label}</span>
      {hint && <span className="block text-xs text-ink-500 mt-0.5">{hint}</span>}
      <div className="mt-1.5">{children}</div>
    </label>
  );
}

export function Input(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      {...props}
      className={clsx(
        "w-full h-10 px-3 rounded-lg border border-ink-200 bg-white text-sm",
        "placeholder:text-ink-300 focus:outline-none focus:ring-2 focus:ring-ink-900/10 focus:border-ink-700",
        props.className
      )}
    />
  );
}

export function Select(props: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select
      {...props}
      className={clsx(
        "w-full h-10 px-3 rounded-lg border border-ink-200 bg-white text-sm",
        "focus:outline-none focus:ring-2 focus:ring-ink-900/10 focus:border-ink-700",
        props.className
      )}
    />
  );
}

export function Badge({
  children,
  tone = "neutral",
}: {
  children: ReactNode;
  tone?: "neutral" | "success" | "warn" | "info" | "muted";
}) {
  const tones = {
    neutral: "bg-ink-100 text-ink-700",
    success: "bg-brand-50 text-brand-700",
    warn: "bg-amber-50 text-amber-800",
    info: "bg-blue-50 text-blue-800",
    muted: "bg-ink-50 text-ink-500",
  } as const;
  return (
    <span
      className={clsx(
        "inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium",
        tones[tone]
      )}
    >
      {children}
    </span>
  );
}

export function KV({
  k,
  v,
  mono,
}: {
  k: ReactNode;
  v: ReactNode;
  mono?: boolean;
}) {
  return (
    <div className="flex items-center justify-between py-2 border-b border-ink-100 last:border-0">
      <span className="text-sm text-ink-500">{k}</span>
      <span
        className={clsx(
          "text-sm text-ink-900 font-medium",
          mono && "font-mono"
        )}
      >
        {v}
      </span>
    </div>
  );
}

export function Divider({ className }: { className?: string }) {
  return <div className={clsx("h-px bg-ink-100", className)} />;
}

export function Stat({
  label,
  value,
  hint,
}: {
  label: string;
  value: ReactNode;
  hint?: ReactNode;
}) {
  return (
    <div>
      <div className="text-xs uppercase tracking-wide text-ink-500">{label}</div>
      <div className="text-2xl font-semibold text-ink-900 mt-0.5">{value}</div>
      {hint && <div className="text-xs text-ink-500 mt-0.5">{hint}</div>}
    </div>
  );
}
