"use client";

import { useState } from "react";
import { ArrowUpRight, ChevronDown, Mail } from "lucide-react";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

type FooterLink = {
  label: string;
  href: string;
};

type FooterColumn = {
  title: string;
  links: FooterLink[];
};

interface WordmarkFooterProps {
  className?: string;
  name: string;
  legalName: string;
  year: number;
  description: string;
  status?: string;
  email?: string;
  columns: FooterColumn[];
}

export function WordmarkFooter({
  className,
  name,
  legalName,
  year,
  description,
  status,
  email,
  columns,
}: WordmarkFooterProps) {
  const [expandedColumns, setExpandedColumns] = useState<Record<number, boolean>>({});

  return (
    <footer
      className={twMerge(
        clsx("relative isolate overflow-hidden border-0 bg-background py-16 text-foreground sm:py-20"),
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-[-0.22em] z-0 select-none whitespace-nowrap bg-gradient-to-b from-primary/40 via-[#72513d]/25 to-background bg-clip-text text-center font-[var(--font-display)] text-[clamp(6rem,25vw,24rem)] leading-[0.8] tracking-[-0.08em] text-transparent"
      >
        {name}
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-[clamp(16px,3.2vw,40px)]">
        <div className="grid gap-12 pb-10 md:grid-cols-[1.2fr_2fr] md:gap-16 md:pb-14">
          <div className="max-w-md">
            <a href="/" className="inline-flex items-baseline font-[var(--font-display)] text-3xl font-semibold tracking-tight">
              {name}<span className="text-primary">.</span>
            </a>
            <p className="mt-4 text-sm leading-6 text-muted-foreground">{description}</p>
            {status && (
              <span className="mt-6 inline-flex items-center gap-2 rounded-full border border-solid border-foreground/15 bg-foreground/5 px-3 py-1.5 text-xs text-muted-foreground">
                <span aria-hidden="true" className="size-1.5 rounded-full bg-primary" />
                {status}
              </span>
            )}
            {email && (
              <a href={`mailto:${email}`} className="mt-4 flex w-fit items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground">
                <Mail aria-hidden="true" size={15} />
                {email}
              </a>
            )}
          </div>

          <nav aria-label="Footer navigation" className="grid gap-x-8 md:grid-cols-3">
            {columns.map((column, index) => {
              const isExpanded = Boolean(expandedColumns[index]);
              const linksId = `wordmark-footer-links-${index}`;
              return (
                <div key={column.title} className="border-0 border-b border-solid border-foreground/15 py-4 last:border-b-0 md:border-0 md:py-0">
                  <button
                    type="button"
                    aria-expanded={isExpanded}
                    aria-controls={linksId}
                    onClick={() => setExpandedColumns((current) => ({ ...current, [index]: !current[index] }))}
                    className="flex w-full items-center justify-between text-left font-medium md:hidden"
                  >
                    {column.title}
                    <ChevronDown aria-hidden="true" size={16} className={clsx("transition-transform", isExpanded && "rotate-180")} />
                  </button>
                  <h2 className="hidden text-sm font-semibold text-foreground md:block">{column.title}</h2>
                  <ul id={linksId} className={clsx("mt-4 space-y-3 md:block", isExpanded ? "block" : "hidden")}>
                    {column.links.map((link) => (
                      <li key={`${link.href}-${link.label}`}>
                        <a
                          href={link.href}
                          className="group/link inline-flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
                        >
                          {link.label}
                          <ArrowUpRight aria-hidden="true" size={13} className="opacity-60 transition-opacity group-hover/link:opacity-100" />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </nav>
        </div>

        <div className="flex flex-col gap-2 pt-5 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <span>© {year} {legalName}. All rights reserved.</span>
          <span>Learn smarter. Practise better. Get placed.</span>
        </div>
      </div>
    </footer>
  );
}
