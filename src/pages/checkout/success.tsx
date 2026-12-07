import * as React from "react";
import Head from "next/head";
import Link from "next/link";
import { useRouter } from "next/router";
import { Check, ArrowRight, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SITE_CONFIG } from "@/content/site-config";
import { getWebSession, isDesktopOrigin } from "@/lib/utils";

export default function CheckoutSuccessPage() {
  const router = useRouter();
  const [sessionEmail, setSessionEmail] = React.useState("");

  React.useEffect(() => {
    setSessionEmail(getWebSession()?.email || "");
  }, []);

  // Extract query parameters with clean fallbacks
  const query = router.query;
  const userEmail = (query.email as string) || sessionEmail || "your registered email";
  const paymentId = (query.pay_id as string) || "Confirmed";
  const amountPaid = (query.amount as string) || "₹1,999.00";

  const protocolHref = `ledgervouch://payment/success?plan=pro&payment_id=${encodeURIComponent(paymentId)}`;

  const executeHandoff = React.useCallback(() => {
    try {
      window.location.href = protocolHref;
    } catch {
      // Handled by browser
    }
  }, [protocolHref]);

  // Auto-open desktop app only when the buyer originated from the LedgerVouch desktop app;
  // web-first buyers click the explicit Open LedgerVouch or Download buttons without OS protocol popups.
  React.useEffect(() => {
    if (!router.isReady) return;
    if (query.source !== "desktop" && !isDesktopOrigin()) return;

    const timer = setTimeout(() => {
      executeHandoff();
    }, 400);

    return () => clearTimeout(timer);
  }, [router.isReady, query.source, executeHandoff]);

  const handleManualClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    executeHandoff();
  };

  return (
    <>
      <Head>
        <title key="title">{`Payment Successful · ${SITE_CONFIG.name}`}</title>
        <meta
          key="description"
          name="description"
          content="Your 30-day LedgerVouch Pro pass is active. Open LedgerVouch on Windows or download the installer."
        />
        <meta name="robots" content="noindex, nofollow" />
      </Head>

      <div className="min-h-screen bg-[#FAF9F6] text-slate-900 font-sans selection:bg-slate-200 flex flex-col items-center justify-center p-4 sm:p-6">
        <main className="max-w-md w-full">
          {/* Focused Stripe/Raycast-Style Confirmation Card */}
          <div className="bg-white rounded-2xl border border-slate-200/90 p-8 shadow-sm text-center">
            
            {/* Emerald Checkmark Badge */}
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-emerald-50 text-emerald-600 mb-5 border border-emerald-100">
              <Check className="h-6 w-6 stroke-[2.5]" />
            </div>

            {/* Primary Heading */}
            <h1 className="text-2xl font-bold text-slate-900 tracking-tight font-sans mb-2">
              Payment Successful
            </h1>

            {/* Reassurance Subtitle */}
            <p className="text-sm text-slate-600 font-sans leading-relaxed mb-6">
              Your 30-day non-recurring LedgerVouch Pro pass is now active for{" "}
              <span className="font-medium text-slate-900">{userEmail}</span>. Zero auto-debit mandates apply.
            </p>

            {/* Compact 4-Row Order Summary Pill */}
            <div className="bg-slate-50/80 rounded-xl border border-slate-200/60 p-4 mb-6 text-left space-y-2 text-xs font-sans">
              <div className="flex justify-between items-center text-slate-600">
                <span>Plan</span>
                <span className="font-semibold text-slate-900">LedgerVouch Pro (30-Day Pass)</span>
              </div>
              <div className="flex justify-between items-center text-slate-600">
                <span>Amount Paid</span>
                <span className="font-semibold text-slate-900">{amountPaid}</span>
              </div>
              <div className="flex justify-between items-center text-slate-600">
                <span>Status</span>
                <span className="inline-flex items-center gap-1.5 font-medium text-emerald-700">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                  Paid
                </span>
              </div>
              <div className="flex justify-between items-center text-slate-600">
                <span>Payment Reference</span>
                <span className="font-mono text-slate-700 font-medium">{paymentId}</span>
              </div>
            </div>

            {/* Clean Dual-Path Actions: Open Installed Desktop App OR Download Installer */}
            <div className="space-y-2.5">
              <a href={protocolHref} onClick={handleManualClick} className="block">
                <Button
                  type="button"
                  className="w-full h-11 text-xs font-semibold bg-slate-900 hover:bg-slate-800 text-white gap-2"
                >
                  <span>Open LedgerVouch on Windows</span>
                  <ArrowRight className="h-3.5 w-3.5 text-slate-400" />
                </Button>
              </a>

              <a href={SITE_CONFIG.installer.downloadPath} download className="block">
                <Button
                  type="button"
                  variant="outline"
                  className="w-full h-10 text-xs font-medium border-slate-200 hover:bg-slate-50 text-slate-700 gap-2"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Not installed yet? Download for Windows (.exe)</span>
                </Button>
              </a>
            </div>

            <p className="text-[11px] text-slate-400 font-sans leading-relaxed mt-4">
              Your desktop app unlocks automatically once signed in on Windows.
            </p>

          </div>

          {/* Clean Return Link */}
          <div className="mt-6 text-center">
            <Link 
              href="/" 
              className="text-xs text-slate-400 hover:text-slate-700 transition-colors"
            >
              ← Return to homepage
            </Link>
          </div>
        </main>
      </div>
    </>
  );
}
