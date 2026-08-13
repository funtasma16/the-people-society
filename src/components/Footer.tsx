"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Instagram } from "lucide-react";
import { brand } from "@/config/brand";
import { PolicyModal } from "@/components/PolicyModal";

export function Footer() {
  const year = new Date().getFullYear();
  const [policiesOpen, setPoliciesOpen] = useState(false);

  return (
    <>
      <footer className="border-t border-border">
        <div className="mx-auto max-w-7xl px-5 py-14 md:px-8 md:py-20">
          <div className="grid gap-10 md:grid-cols-[1.2fr_1fr_1fr] md:gap-12">
            <div>
              <Link href="#top" aria-label={brand.brandName}>
                <Image
                  src={brand.logoSrc}
                  alt={brand.brandName}
                  width={599}
                  height={512}
                  className="h-10 w-auto max-w-[11rem] object-contain object-left md:h-14 md:max-w-none"
                />
              </Link>
              <p className="mt-5 text-sm text-muted">
                Next event — {brand.nextEventDate}
              </p>
              <p className="mt-1 text-sm text-muted">{brand.nextEventName}</p>
            </div>

            <div>
              <p className="label mb-5">Menu</p>
              <ul className="space-y-3">
                {brand.navigation.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-sm text-muted transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
                <li>
                  <button
                    type="button"
                    onClick={() => setPoliciesOpen(true)}
                    className="text-sm text-muted transition-colors hover:text-foreground"
                  >
                    Políticas
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <p className="label mb-5">Contact</p>
              <ul className="space-y-3">
                <li>
                  <a
                    href={brand.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-foreground"
                  >
                    <Instagram size={16} strokeWidth={1.5} aria-hidden="true" />
                    Instagram
                  </a>
                </li>
                <li>
                  <a
                    href={brand.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-muted transition-colors hover:text-foreground"
                  >
                    {brand.contactPhoneDisplay}
                  </a>
                </li>
                <li>
                  <p className="text-sm text-muted">{brand.location}</p>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-border pt-6 text-xs text-muted sm:mt-16 sm:flex-row sm:items-center sm:gap-4 sm:text-sm">
            <p>
              © {year} {brand.brandName}. All rights reserved.
            </p>
            <p className="text-[10px] font-medium uppercase tracking-[0.12em] text-muted sm:text-[11px] sm:tracking-label">
              A Vocal HQ Company - Reserved for the People.
            </p>
          </div>

        </div>
      </footer>

      <PolicyModal open={policiesOpen} onClose={() => setPoliciesOpen(false)} />
    </>
  );
}
