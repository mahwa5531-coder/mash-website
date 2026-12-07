import * as React from "react";
import Head from "next/head";
import Link from "next/link";
import { useRouter } from "next/router";
import {
  Check,
  ArrowLeft,
  Lock,
  AlertCircle,
  ShieldCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { SITE_CONFIG } from "@/content/site-config";
import {
  ApiError,
  WebSession,
  apiJson,
  clearWebSession,
  fetchPlanSku,
  formatInrFromPaise,
  getWebSession,
  startGoogleSignIn,
} from "@/lib/utils";

interface RazorpayHandlerResponse {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
}

interface RazorpayInstance {
  open: () => void;
  on: (event: string, cb: (resp: { error?: { description?: string } }) => void) => void;
}

declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => RazorpayInstance;
  }
}

interface CheckoutOrderView {
  order_id: string;
  provider: string;
  provider_order_id: string;
  provider_payment_id?: string;
  amount_paise: number;
  currency: string;
  status: string;
}

interface CheckoutResponse {
  order: CheckoutOrderView;
  key_id: string;
  provider: string;
  provider_order_id: string;
  redirect_url?: string;
}

const PRO_SKU_ID = "plan_pro_1m";

const OAUTH_ERROR_MESSAGES: Record<string, string> = {
  OAUTH_STATE_INVALID: "Your Google sign-in session expired. Please try again.",
  OAUTH_EMAIL_UNVERIFIED: "Please use a Google account with a verified email address.",
  OAUTH_PROVIDER_ERROR: "Google sign-in was cancelled or could not be completed.",
  OAUTH_DISABLED: "Google sign-in is temporarily unavailable. Please try again later.",
};

function generateIdempotencyKey(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `idem_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
}

function loadRazorpayCheckoutScript(): Promise<boolean> {
  if (typeof window === "undefined") return Promise.resolve(false);
  if (window.Razorpay) return Promise.resolve(true);

  return new Promise((resolve) => {
    const existing = document.querySelector<HTMLScriptElement>(
      'script[src="https://checkout.razorpay.com/v1/checkout.js"]'
    );
    if (existing) {
      existing.addEventListener("load", () => resolve(Boolean(window.Razorpay)), { once: true });
      existing.addEventListener("error", () => resolve(false), { once: true });
      return;
    }
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    script.onload = () => resolve(Boolean(window.Razorpay));
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

function GoogleIcon({ className }: { className?: string }) {
  return (
    <svg className={className || "h-4 w-4"} viewBox="0 0 24 24">
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
      />
    </svg>
  );
}

export default function CheckoutPage() {
  const router = useRouter();
  const [session, setSession] = React.useState<WebSession | null>(null);
  const [sessionChecked, setSessionChecked] = React.useState(false);
  const [isProcessing, setIsProcessing] = React.useState(false);
  const [paymentError, setPaymentError] = React.useState<string | null>(null);
  const [proPrice, setProPrice] = React.useState("₹1,999");
  const idempotencyKeyRef = React.useRef<string | null>(null);

  React.useEffect(() => {
    let active = true;
    fetchPlanSku(PRO_SKU_ID).then((sku) => {
      if (active && sku && sku.amount_paise > 0) {
        setProPrice(formatInrFromPaise(sku.amount_paise));
      }
    });
    return () => {
      active = false;
    };
  }, []);

  React.useEffect(() => {
    if (!router.isReady) return;
    setSession(getWebSession());
    setSessionChecked(true);

    const errCode = router.query.error as string | undefined;
    if (errCode) {
      setPaymentError(
        OAUTH_ERROR_MESSAGES[errCode] ||
          "Sign-in could not be completed. Please continue with Google to check out."
      );
    }
  }, [router.isReady, router.query.error]);

  const navigateSuccess = React.useCallback(
    (order: CheckoutOrderView, payId: string, email: string) => {
      idempotencyKeyRef.current = null;
      const inr = `₹${(order.amount_paise / 100).toLocaleString("en-IN", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })}`;
      router.push(
        `/checkout/success?order_id=${encodeURIComponent(order.order_id)}&pay_id=${encodeURIComponent(payId)}&email=${encodeURIComponent(email)}&amount=${encodeURIComponent(inr)}`
      );
    },
    [router]
  );

  const handlePay = async () => {
    const activeSession = getWebSession();
    if (!activeSession) {
      setSession(null);
      startGoogleSignIn("/checkout");
      return;
    }

    setPaymentError(null);
    setIsProcessing(true);

    if (!idempotencyKeyRef.current) {
      idempotencyKeyRef.current = generateIdempotencyKey();
    }

    try {
      const checkout = await apiJson<CheckoutResponse>("/v1/payments/checkout", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${activeSession.access_token}`,
          "Idempotency-Key": idempotencyKeyRef.current,
        },
        body: JSON.stringify({ sku_id: PRO_SKU_ID }),
      });

      if (checkout.order.status === "paid") {
        setIsProcessing(false);
        navigateSuccess(
          checkout.order,
          checkout.order.provider_payment_id || checkout.order.order_id,
          activeSession.email
        );
        return;
      }

      if (checkout.order.status === "expired" || checkout.order.status === "failed") {
        idempotencyKeyRef.current = null;
        setIsProcessing(false);
        setPaymentError("Previous checkout attempt expired. Please click Pay again.");
        return;
      }

      if (checkout.redirect_url) {
        window.location.href = checkout.redirect_url;
        return;
      }

      if (checkout.provider === "razorpay") {
        const loaded = await loadRazorpayCheckoutScript();
        if (!loaded || !window.Razorpay) {
          setIsProcessing(false);
          setPaymentError("Could not load Razorpay Checkout. Check your network and try again.");
          return;
        }

        const rzp = new window.Razorpay({
          key: checkout.key_id,
          order_id: checkout.provider_order_id,
          amount: checkout.order.amount_paise,
          currency: checkout.order.currency || "INR",
          name: SITE_CONFIG.name,
          description: "LedgerVouch Pro — 30-Day Non-Recurring Pass",
          prefill: {
            email: activeSession.email,
            name: activeSession.display_name || undefined,
          },
          theme: { color: "#0f172a" },
          modal: {
            ondismiss: () => {
              setIsProcessing(false);
            },
          },
          handler: async (response: RazorpayHandlerResponse) => {
            try {
              const confirmed = await apiJson<{ order: CheckoutOrderView }>(
                "/v1/payments/confirm",
                {
                  method: "POST",
                  headers: {
                    Authorization: `Bearer ${activeSession.access_token}`,
                  },
                  body: JSON.stringify({
                    razorpay_order_id: response.razorpay_order_id,
                    razorpay_payment_id: response.razorpay_payment_id,
                    razorpay_signature: response.razorpay_signature,
                  }),
                }
              );
              setIsProcessing(false);
              navigateSuccess(
                confirmed.order,
                response.razorpay_payment_id,
                activeSession.email
              );
            } catch (confirmErr) {
              setIsProcessing(false);
              const msg =
                confirmErr instanceof Error
                  ? confirmErr.message
                  : "Payment confirmation failed.";
              setPaymentError(
                `${msg} If funds were debited, your Pro pass will activate automatically via webhook within a few minutes.`
              );
            }
          },
        });

        rzp.on("payment.failed", (resp) => {
          idempotencyKeyRef.current = null;
          setIsProcessing(false);
          setPaymentError(
            resp?.error?.description || "Payment was declined or cancelled. Please try again."
          );
        });

        rzp.open();
        return;
      }

      if (checkout.provider === "mock") {
        for (let i = 0; i < 6; i++) {
          const statusRes = await apiJson<{ order: CheckoutOrderView }>(
            `/v1/payments/orders/${encodeURIComponent(checkout.order.order_id)}`,
            {
              headers: { Authorization: `Bearer ${activeSession.access_token}` },
            }
          );
          if (statusRes.order.status === "paid") {
            setIsProcessing(false);
            navigateSuccess(
              statusRes.order,
              statusRes.order.provider_payment_id || statusRes.order.order_id,
              activeSession.email
            );
            return;
          }
          await new Promise((r) => setTimeout(r, 1000));
        }
        setIsProcessing(false);
        setPaymentError("Order created, awaiting confirmation. Please check again shortly.");
        return;
      }

      setIsProcessing(false);
      setPaymentError(`Unsupported payment provider configuration: ${checkout.provider}`);
    } catch (err) {
      setIsProcessing(false);
      if (err instanceof ApiError) {
        if (err.status === 401) {
          clearWebSession();
          setSession(null);
          idempotencyKeyRef.current = null;
          setPaymentError("Your checkout session expired. Please sign in with Google again.");
          return;
        }
        if (err.code === "IDEMPOTENCY_KEY_REUSE") {
          idempotencyKeyRef.current = null;
        }
        if (err.code === "PAYMENTS_DISABLED") {
          setPaymentError("Online checkout is not enabled yet. Please check back shortly.");
          return;
        }
        setPaymentError(err.message);
        return;
      }
      setPaymentError("Unable to reach the payment server. Please check your connection and try again.");
    }
  };

  return (
    <>
      <Head>
        <title key="title">{`Checkout · LedgerVouch Pro · ${SITE_CONFIG.name}`}</title>
        <meta
          key="description"
          name="description"
          content="Get a 30-day non-recurring LedgerVouch Pro pass for ₹1,999. No auto-debit. Instant UPI and Card payment via Razorpay."
        />
        <meta name="robots" content="noindex, nofollow" />
      </Head>

      <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-slate-200">
        <main className="max-w-lg mx-auto px-4 sm:px-6 pt-24 pb-20 md:pt-32 md:pb-24">
          {/* Back Navigation */}
          <div className="mb-6 flex items-center justify-between">
            <Link
              href="/pricing"
              className="inline-flex items-center gap-2 text-xs font-medium text-slate-500 hover:text-slate-900 transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Plans</span>
            </Link>
            <div className="flex items-center gap-1.5 text-xs text-slate-400">
              <Lock className="h-3.5 w-3.5 text-slate-500" />
              <span>Encrypted Checkout</span>
            </div>
          </div>

          {/* Payment Error Alert Banner */}
          {paymentError && (
            <div className="mb-6 p-4 bg-rose-50 border border-rose-200 text-rose-800 rounded-xl text-xs font-medium flex items-center justify-between shadow-xs">
              <div className="flex items-center gap-2.5">
                <AlertCircle className="h-4 w-4 text-rose-600 shrink-0" />
                <span>{paymentError}</span>
              </div>
              <button
                type="button"
                onClick={() => setPaymentError(null)}
                className="text-rose-500 hover:text-rose-800 text-xs font-semibold px-2 py-0.5 cursor-pointer"
                aria-label="Dismiss error"
              >
                ✕
              </button>
            </div>
          )}

          {/* Clean Modern Checkout Card */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
            {/* Header: Plan & Price */}
            <div className="pb-6 border-b border-slate-100">
              <div className="flex items-center justify-between mb-1">
                <h1 className="text-xl font-bold text-slate-900 tracking-tight">LedgerVouch Pro</h1>
                <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                  30-Day License
                </span>
              </div>
              <p className="text-xs text-slate-500 mb-5">
                Full-featured AI workbench for spreadsheets &amp; audit reconciliations.
              </p>

              <div className="flex items-baseline gap-1.5">
                <span className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                  {proPrice}
                </span>
                <span className="text-xs text-slate-500 font-medium">/ 30 days</span>
                <span className="text-[11px] text-slate-400 ml-auto">Flat pass · No auto-debit</span>
              </div>
            </div>

            {/* Account Context */}
            <div className="py-4 border-b border-slate-100 flex items-center justify-between gap-3 text-xs">
              <span className="text-slate-500">Account</span>
              {session ? (
                <div className="flex items-center gap-2 min-w-0">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
                  <span className="font-medium text-slate-900 truncate max-w-[200px]">
                    {session.email}
                  </span>
                  <button
                    type="button"
                    onClick={() => startGoogleSignIn("/checkout")}
                    className="text-[11px] text-slate-400 hover:text-slate-800 underline ml-1 cursor-pointer"
                  >
                    Switch
                  </button>
                </div>
              ) : (
                <span className="text-amber-700 font-medium">
                  {sessionChecked ? "Sign-in required" : "Loading..."}
                </span>
              )}
            </div>

            {/* Included Benefits (Clean, Plain English) */}
            <div className="py-5 space-y-3 border-b border-slate-100 text-xs text-slate-700">
              <div className="flex items-start gap-2.5">
                <Check className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                <span className="font-medium text-slate-900">
                  More usage than Free — higher 5-hour &amp; weekly limits
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <Check className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>Extended capacity for large multi-tab ledgers &amp; batch reconciliations</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Check className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>All audit tools included (CARO 2020, Form 3CD, GSTR-2B, SA 230)</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Check className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>Local-first privacy — client files stay on your PC</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Check className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>Commercial license for fee-earning firm engagements</span>
              </div>
            </div>

            {/* Action Button */}
            <div className="pt-6">
              {session ? (
                <Button
                  type="button"
                  onClick={handlePay}
                  disabled={isProcessing}
                  className="w-full h-12 text-sm font-semibold bg-slate-900 hover:bg-slate-800 text-white rounded-xl shadow-xs gap-2 cursor-pointer transition-all"
                >
                  <span>{isProcessing ? "Opening Payment..." : `Pay ${proPrice}`}</span>
                </Button>
              ) : (
                <div className="space-y-2.5">
                  <Button
                    type="button"
                    onClick={() => startGoogleSignIn("/checkout")}
                    className="w-full h-12 text-sm font-semibold bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 rounded-xl shadow-xs gap-2.5 cursor-pointer transition-all"
                  >
                    <GoogleIcon className="h-4 w-4 shrink-0" />
                    <span>Continue with Google</span>
                  </Button>
                  <p className="text-center text-[11px] text-slate-400">
                    Sign in with the Google account you use in the LedgerVouch desktop app.
                  </p>
                </div>
              )}

              <p className="mt-3 text-center text-[11px] text-slate-400 leading-relaxed">
                By continuing, you agree to our{" "}
                <Link href="/terms" className="underline hover:text-slate-600">
                  Terms of Use
                </Link>{" "}
                and{" "}
                <Link href="/policies" className="underline hover:text-slate-600">
                  Cancellation &amp; Refund Policy
                </Link>
                .
              </p>
            </div>

            {/* Subtle Trust Footer */}
            <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-center gap-1.5 text-[11px] text-slate-400">
              <ShieldCheck className="h-3.5 w-3.5 text-slate-500" />
              <span>Processed securely by Razorpay · UPI, Cards, Netbanking</span>
            </div>
          </div>
        </main>
      </div>
    </>
  );
}
