import * as React from "react";
import Head from "next/head";
import Link from "next/link";
import { Download, ShieldCheck, ArrowRight, Copy, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { SITE_CONFIG } from "@/content/site-config";

export default function DownloadPage() {
  const [copiedHash, setCopiedHash] = React.useState(false);

  const handleCopySha256 = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.installer.sha256);
      setCopiedHash(true);
      setTimeout(() => setCopiedHash(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <>
      <Head>
        <title key="title">{`Download ${SITE_CONFIG.name} for Windows — Statutory & Tax Audit Software`}</title>
        <meta
          key="description"
          name="description"
          content="Download LedgerVouch for Windows. Local-first statutory audit software in India for CARO 2020 clauses, Form 3CD, GSTR-2B & 26AS reconciliation, and bank statement PDF to Excel."
        />
        <link rel="canonical" href={`${SITE_CONFIG.url}/download/`} />
        <meta key="og:title" property="og:title" content="Download LedgerVouch for Windows — Statutory & Tax Audit Software" />
        <meta key="og:description" property="og:description" content="Official Windows installer for LedgerVouch. Run statutory audits, Form 3CD, GSTR-2B & 26AS reconciliations locally with zero cloud file storage." />
        <meta key="og:url" property="og:url" content={`${SITE_CONFIG.url}/download/`} />
        <meta key="twitter:title" name="twitter:title" content="Download LedgerVouch for Windows — Statutory & Tax Audit Software" />
        <meta key="twitter:description" name="twitter:description" content="Official Windows installer for LedgerVouch. Automate CARO 2020, Form 3CD, GSTR-2B & 26AS reconciliations locally." />
      </Head>

      <main className="pt-28 pb-16 md:pt-36 md:pb-24 bg-[#FAF9F6]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 mb-4 font-sans">
              Download LedgerVouch for Windows
            </h1>
            <p className="text-base text-slate-600 leading-relaxed font-sans">
              Local-first statutory audit, tax audit, and GST reconciliation software for Chartered Accountants, CPAs, and audit firms.
            </p>
          </div>

          {/* Main Download Card */}
          <Card className="border-slate-200/90 shadow-sm p-8 sm:p-10 md:p-14 mb-12 bg-white text-center">
            <div className="max-w-xl mx-auto space-y-6">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-[11px] font-mono text-slate-600">
                  <span>v{SITE_CONFIG.version}</span>
                  <span>·</span>
                  <span>{SITE_CONFIG.installer.platform}</span>
                  <span>·</span>
                  <span>{SITE_CONFIG.installer.sizeDisplay}</span>
                </div>
                <h2 className="text-3xl font-bold text-slate-900 font-sans tracking-tight pt-1">
                  LedgerVouch for Windows
                </h2>
              </div>

              <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed font-sans">
                Install the standalone desktop application to audit financial ledgers, tax compliance schedules, and bank statement PDFs locally without uploading files to cloud storage.
              </p>

              <div className="pt-1">
                <a href={SITE_CONFIG.installer.downloadPath} download>
                  <Button size="lg" className="gap-2.5 text-sm px-8 h-13 font-semibold shadow-md bg-slate-900 hover:bg-slate-800 text-white w-full sm:w-auto">
                    <Download className="h-4 w-4" />
                    <span>Download for Windows ({SITE_CONFIG.installer.sizeDisplay})</span>
                  </Button>
                </a>
              </div>

              <div className="flex items-center justify-center gap-2 text-xs text-slate-500 font-sans">
                <ShieldCheck className="h-4 w-4 text-emerald-600 shrink-0" />
                <span>Local-first execution · Raw spreadsheets are never uploaded to cloud storage</span>
              </div>

              {/* Verification & SmartScreen Note */}
              <div className="pt-4 border-t border-slate-100 space-y-2.5 text-left">
                <div className="flex items-center justify-between gap-2 rounded-lg border border-slate-200/80 bg-slate-50/80 px-3 py-2">
                  <div className="min-w-0">
                    <div className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
                      SHA-256 Checksum ({SITE_CONFIG.installer.fileName})
                    </div>
                    <div className="text-[11px] font-mono text-slate-700 truncate">
                      {SITE_CONFIG.installer.sha256}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopySha256}
                    className="shrink-0 inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
                    aria-label="Copy SHA-256 checksum"
                  >
                    {copiedHash ? (
                      <>
                        <Check className="h-3 w-3 text-emerald-600" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3 text-slate-500" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <p className="text-[11px] text-slate-500 leading-relaxed font-sans">
                  Preview build v{SITE_CONFIG.version}: if Windows SmartScreen prompts before code signing, verify the SHA-256 above and click <span className="font-medium text-slate-700">More info → Run anyway</span>.
                </p>
              </div>
            </div>
          </Card>

          {/* 3 Simple Setup Steps */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="rounded-xl border border-slate-200/80 bg-white p-6 shadow-2xs space-y-2">
              <div className="h-7 w-7 rounded-full bg-slate-900 text-white font-mono text-xs flex items-center justify-center font-bold">
                1
              </div>
              <h3 className="text-sm font-semibold text-slate-900 font-sans">Download Installer</h3>
              <p className="text-xs text-slate-500 leading-relaxed font-sans">
                Save {SITE_CONFIG.installer.fileName} to your Windows PC.
              </p>
            </div>

            <div className="rounded-xl border border-slate-200/80 bg-white p-6 shadow-2xs space-y-2">
              <div className="h-7 w-7 rounded-full bg-slate-900 text-white font-mono text-xs flex items-center justify-center font-bold">
                2
              </div>
              <h3 className="text-sm font-semibold text-slate-900 font-sans">Run Setup</h3>
              <p className="text-xs text-slate-500 leading-relaxed font-sans">
                Launch the installer to complete setup in seconds.
              </p>
            </div>

            <div className="rounded-xl border border-slate-200/80 bg-white p-6 shadow-2xs space-y-2">
              <div className="h-7 w-7 rounded-full bg-slate-900 text-white font-mono text-xs flex items-center justify-center font-bold">
                3
              </div>
              <h3 className="text-sm font-semibold text-slate-900 font-sans">Open LedgerVouch</h3>
              <p className="text-xs text-slate-500 leading-relaxed font-sans">
                Open any Excel workbook, bank statement PDF, or ERP dump and audit locally.
              </p>
            </div>
          </div>

          {/* Need help or commercial licensing link */}
          <div className="text-center pt-4">
            <Link href="/pricing" className="inline-flex items-center gap-1.5 text-xs text-slate-600 hover:text-slate-900 font-medium">
              <span>Looking for commercial firm licensing? View Plans &amp; Pricing</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </main>
    </>
  );
}
