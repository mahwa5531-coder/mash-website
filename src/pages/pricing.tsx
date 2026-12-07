import * as React from "react";
import Head from "next/head";
import Link from "next/link";
import { useRouter } from "next/router";
import { Check, Download, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { SITE_CONFIG } from "@/content/site-config";
import { fetchPlanSku, formatInrFromPaise, getWebSession, markDesktopOrigin, startGoogleSignIn } from "@/lib/utils";

const PRO_SKU_ID = "plan_pro_1m";

export default function PricingPage() {
  const router = useRouter();
  const [proPrice, setProPrice] = React.useState("₹1,999");
  const [proPeriodDays, setProPeriodDays] = React.useState(30);

  React.useEffect(() => {
    if (router.isReady && router.query.source === "desktop") {
      markDesktopOrigin();
    }
  }, [router.isReady, router.query.source]);

  React.useEffect(() => {
    let active = true;
    fetchPlanSku(PRO_SKU_ID).then((sku) => {
      if (!active || !sku || sku.amount_paise <= 0) return;
      setProPrice(formatInrFromPaise(sku.amount_paise));
      if (sku.period_days > 0) setProPeriodDays(sku.period_days);
    });
    return () => {
      active = false;
    };
  }, []);

  const handleUpgradePro = () => {
    if (getWebSession()) {
      router.push("/checkout");
    } else {
      startGoogleSignIn("/checkout");
    }
  };

  const faqs = [
    {
      q: "Does LedgerVouch automate GSTR-2B and 26AS/AIS reconciliation?",
      a: "Yes. You can load purchase registers, GSTR-2B portal Excel/JSON exports, and Form 26AS or AIS files locally to run invoice-level ITC matching, TDS reconciliation, and variance schedules.",
    },
    {
      q: "Can LedgerVouch convert bank statement PDFs to Excel and prepare BRS?",
      a: "Yes. LedgerVouch reads digital and scanned bank statement PDFs locally, converts transactions into clean Excel tables, and reconciles them against your bank book to prepare audit-ready Bank Reconciliation Statements (BRS).",
    },
    {
      q: "Does it support Tally exports, Form 3CD (AY 2026-27), Section 43B(h) MSME, and CARO 2020 clauses?",
      a: "Yes. LedgerVouch works across exported Tally ledgers, trial balances, and Excel books to test CARO 2020 clauses, Form 3CD schedules for AY 2026-27, Section 43B(h) MSME 45-day overdue payments, and ICAI SA 230 working papers.",
    },
    {
      q: "Why does LedgerVouch have a strict No-Refund policy?",
      a: `Because LedgerVouch Pro unlocks immediate commercial license entitlements and allocates cloud reasoning capacity the moment payment is confirmed, all sales (${proPrice}) are final. We encourage you to test the full 64-bit Windows app on the Free Forever tier before upgrading.`,
    },
    {
      q: "Does LedgerVouch auto-renew or charge my UPI/card next month?",
      a: "No. Pro is a non-recurring 30-day pass with zero auto-debit mandates or cancellation traps. When 30 days end, your account naturally returns to the Free tier. You only pay again manually when you need another 30-day pass—and early renewals stack onto your remaining days.",
    },
    {
      q: "Do my client Excel or Tally files leave my computer?",
      a: "Raw workbooks stay locally on your Windows PC and are never uploaded to cloud storage. Only your prompt query and minimal cell context needed to compute an answer transit encrypted (TLS) over commercial non-training AI APIs without cloud file retention.",
    },
    {
      q: "Can I use my Pro license on more than one Windows PC?",
      a: "Yes, for your own practice. Your Pro pass is tied to your Google account (no hardware-locked license keys), so signing in with the same Google account on your office and home PC shares your active pass.",
    },
    {
      q: "What if money is debited during a network drop or charged twice?",
      a: "Uncaptured bank debits are auto-reversed by your bank/Razorpay within 5–7 business days (typically 24–48 hours for UPI). If an order is captured asynchronously via webhook, your desktop app unlocks automatically on next sync; verified duplicate captures reported within 48 hours are refunded within 5–7 business days.",
    },
  ];

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  return (
    <>
      <Head>
        <title key="title">{`Pricing & FAQ — ${SITE_CONFIG.name} Statutory & Tax Audit Software`}</title>
        <meta
          key="description"
          name="description"
          content="Simple pricing for LedgerVouch statutory & tax audit software in India. Start free forever on Windows for GSTR-2B, 26AS, Form 3CD, CARO 2020 & bank PDF to Excel; upgrade to Pro at ₹1,999/30 days."
        />
        <link rel="canonical" href={`${SITE_CONFIG.url}/pricing/`} />
        <meta key="og:title" property="og:title" content="LedgerVouch Pricing & FAQ — Free vs Pro Commercial License for CA Firms" />
        <meta key="og:description" property="og:description" content="Start free on Windows. Upgrade to a non-recurring 30-day Pro pass at ₹1,999 for GSTR-2B, Form 3CD, CARO 2020 & trial balance audits." />
        <meta key="og:url" property="og:url" content={`${SITE_CONFIG.url}/pricing/`} />
        <meta key="twitter:title" name="twitter:title" content="LedgerVouch Pricing & FAQ — Free vs Pro Commercial License for CA Firms" />
        <meta key="twitter:description" name="twitter:description" content="Transparent pricing for LedgerVouch. Free Forever plan and non-recurring ₹1,999 Pro pass via Razorpay." />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      </Head>

      <main className="pt-28 pb-20 md:pt-36 md:pb-28 bg-[#FAF9F6]">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-slate-900 mb-4 font-sans">
              Simple, transparent pricing.
            </h1>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-sans">
              Start free on Windows with local-first file isolation. Upgrade to a non-recurring 30-day Pro pass only when your audit practice needs higher capacity.
            </p>
          </div>

          {/* 2 Plans Side-by-Side */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch max-w-4xl mx-auto">
            {/* Plan 1: Free */}
            <Card className="rounded-2xl border border-slate-200/90 bg-white p-8 shadow-2xs flex flex-col justify-between">
              <div>
                <CardHeader className="p-0 mb-5">
                  <CardTitle className="text-xl font-semibold text-slate-900 font-sans mb-1.5">
                    Free
                  </CardTitle>
                  <CardDescription className="text-xs text-slate-600 leading-relaxed font-sans">
                    For individual practitioners evaluating LedgerVouch on everyday reconciliations.
                  </CardDescription>
                </CardHeader>

                <div className="flex items-baseline gap-1.5 pb-6 border-b border-slate-100">
                  <span className="text-4xl font-bold text-slate-900 tracking-tight font-sans">₹0</span>
                  <span className="text-xs text-slate-500 font-medium">/ forever</span>
                </div>

                <ul className="space-y-3 pt-6 text-xs text-slate-700 font-sans">
                  <li className="flex items-start gap-2.5">
                    <Check className="h-4 w-4 text-slate-900 shrink-0 mt-0.5" />
                    <span>Full Windows desktop audit workbench</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="h-4 w-4 text-slate-900 shrink-0 mt-0.5" />
                    <span>CARO 2020, Form 3CD, GSTR-2B &amp; SA 230 workflows</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="h-4 w-4 text-slate-900 shrink-0 mt-0.5" />
                    <span>Live Excel (.xlsx) &amp; Markdown working paper exports</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="h-4 w-4 text-slate-900 shrink-0 mt-0.5" />
                    <span>Limited agent usage per 5-hour &amp; weekly window</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="h-4 w-4 text-slate-900 shrink-0 mt-0.5" />
                    <span>Local-first privacy — client files stay on your PC</span>
                  </li>
                </ul>
              </div>

              <CardFooter className="p-0 mt-8 pt-6 border-t border-slate-100 flex flex-col gap-2">
                <a href={SITE_CONFIG.installer.downloadPath} download className="w-full">
                  <Button variant="secondary" className="w-full gap-2 text-xs font-semibold h-11 border-slate-200 hover:bg-slate-100">
                    <Download className="h-4 w-4" />
                    <span>Download for Windows</span>
                  </Button>
                </a>
                <span className="text-center text-[11px] text-slate-400">
                  No credit card required · Instant setup
                </span>
              </CardFooter>
            </Card>

            {/* Plan 2: Pro */}
            <Card className="relative rounded-2xl border-2 border-slate-900 bg-white p-8 shadow-sm flex flex-col justify-between">
              <div className="absolute -top-3 right-6">
                <span className="inline-flex items-center rounded-full bg-slate-900 px-3 py-0.5 text-[11px] font-medium text-white">
                  Recommended
                </span>
              </div>

              <div>
                <CardHeader className="p-0 mb-5">
                  <CardTitle className="text-xl font-semibold text-slate-900 font-sans mb-1.5">
                    Pro
                  </CardTitle>
                  <CardDescription className="text-xs text-slate-600 leading-relaxed font-sans">
                    For practicing Chartered Accountants, CPAs, and audit teams handling client engagements.
                  </CardDescription>
                </CardHeader>

                <div className="pb-6 border-b border-slate-100">
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-4xl font-bold text-slate-900 tracking-tight font-sans">
                      {proPrice}
                    </span>
                    <span className="text-xs text-slate-500 font-medium">
                      / {proPeriodDays} days
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 mt-1.5">
                    30-day non-recurring pass · No auto-debit
                  </p>
                </div>

                <ul className="space-y-3 pt-6 text-xs text-slate-700 font-sans">
                  <li className="flex items-start gap-2.5 font-medium text-slate-900">
                    <Check className="h-4 w-4 text-slate-900 shrink-0 mt-0.5" />
                    <span>Everything in Free, plus:</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="h-4 w-4 text-slate-900 shrink-0 mt-0.5" />
                    <span>More usage than Free — higher 5-hour &amp; weekly limits</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="h-4 w-4 text-slate-900 shrink-0 mt-0.5" />
                    <span>Extended capacity for large multi-tab ledgers &amp; batch reconciliations</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="h-4 w-4 text-slate-900 shrink-0 mt-0.5" />
                    <span>Commercial license for fee-earning firm engagements</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="h-4 w-4 text-slate-900 shrink-0 mt-0.5" />
                    <span>Use across your office &amp; home PC via Google sign-in</span>
                  </li>
                </ul>
              </div>

              <CardFooter className="p-0 mt-8 pt-6 border-t border-slate-100 flex flex-col gap-2">
                <Button
                  type="button"
                  onClick={handleUpgradePro}
                  className="w-full gap-2 text-xs font-semibold h-11 bg-slate-900 hover:bg-slate-800 text-white cursor-pointer"
                >
                  <span>Upgrade to Pro</span>
                  <ArrowRight className="h-4 w-4 text-slate-400" />
                </Button>
                <span className="text-center text-[11px] text-slate-400">
                  UPI, Cards &amp; NetBanking via Razorpay · Instant unlock
                </span>
              </CardFooter>
            </Card>
          </div>

          {/* Pricing & Billing FAQ */}
          <section className="mt-20 max-w-3xl mx-auto">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 font-sans mb-8">
              Frequently asked questions
            </h2>

            <div className="divide-y divide-slate-200/80 border-t border-b border-slate-200/80">
              {faqs.map((item) => (
                <div key={item.q} className="py-5">
                  <h3 className="text-sm font-semibold text-slate-900 font-sans mb-1.5">
                    {item.q}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed font-sans">
                    {item.a}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8 text-xs text-slate-500 font-sans">
              Full details in our{" "}
              <Link href="/policies" className="font-medium text-slate-900 underline hover:text-slate-700">
                Cancellation &amp; Refund Policy
              </Link>{" "}
              and{" "}
              <Link href="/terms" className="font-medium text-slate-900 underline hover:text-slate-700">
                Terms of Use
              </Link>
              .
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
