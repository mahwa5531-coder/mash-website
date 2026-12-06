import * as React from "react";
import Head from "next/head";
import Link from "next/link";
import { 
  FileSpreadsheet, 
  Search, 
  BarChart3, 
  CheckCircle2, 
  ShieldCheck, 
  Download, 
  ArrowRight,
  TrendingUp,
  Receipt,
  FileCheck
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { WindowMockup } from "@/components/layout/WindowMockup";
import { SITE_CONFIG } from "@/content/site-config";

export default function UseCasesPage() {
  const cases = [
    {
      id: "statutory-audit",
      badge: "STATUTORY AUDIT & CARO 2020",
      title: "Statutory Audit, CARO 2020 Clauses & Vouching",
      subtitle: "Statutory audit software in India: scan 100% of Tally & ERP journal vouchers, trial balances, and cut-offs.",
      problem:
        "Auditing company financial statements under the Companies Act, CARO 2020 clauses, or US GAAP requires substantive testing across tens of thousands of vouchers. Statistical 5% sampling leaves material misstatements, Schedule III classification errors, and inventory cut-off discrepancies undetected.",
      solution:
        "LedgerVouch ingests multi-tab trial balances, Tally ledger exports, and fixed asset registers locally. The autonomous agent executes 100% voucher substantive testing, maps trial balance to financial statements, validates CARO 2020 clauses, and flags year-end cut-off anomalies side-by-side on your screen.",
      screenshot: "/screenshots/ledgervouch_usecase_caro.png",
      alt: "CARO 2020 clauses statutory audit schedule showing compliant and disclosed audit checks in LedgerVouch",
      activeFile: "Audit_Deliverables / CARO_2020_Schedule.xlsx",
      metrics: [
        "100% substantive voucher coverage (Tally & Excel ledgers)",
        "Clause-by-clause CARO 2020 & Schedule III financial statement mapping",
        "Automated year-end revenue & inventory cut-off testing",
      ],
      promptExample:
        '"Perform substantive vouching across the FY26 General Ledger, verify zero debit/credit variance against the Trial Balance, and flag any inventory or revenue cut-off entries posted within 7 days of year-end into statutory_audit_fy26.xlsx."',
    },
    {
      id: "tax-audit-compliance",
      badge: "TAX AUDIT (AY 2026-27) & GST",
      title: "Form 3CD, GSTR-2B & 26AS Reconciliation",
      subtitle: "Tax audit software in India: automate Form 3CD for AY 2026-27, Section 43B(h) MSME compliance, GSTR-2B & 26AS matching.",
      problem:
        "Tax audits under Section 44AB require exhaustive verification across Form 3CD for AY 2026-27—including Section 43B(h) MSME compliance 45-day payment checks, TDS mismatches in Form 26AS / AIS, and GSTR-2B vs. purchase register reconciliations to prevent blocked ITC claims.",
      solution:
        "LedgerVouch works as a dedicated GSTR-2B reconciliation tool and 26AS reconciliation software locally on your PC. It cross-checks purchase registers, MSME vendor aging, Form 26AS/AIS exports, and GSTR-2B JSON/Excel files to produce ready-to-review Form 3CD schedules.",
      screenshot: "/screenshots/ledgervouch_usecase_form3cd.png",
      alt: "LedgerVouch dual-pane split verifying purchase registers against GSTR-2B, 26AS, and Form 3CD schedules",
      activeFile: "Audit_Deliverables / Form_3CD_GSTR2B_Reconciliation.xlsx",
      metrics: [
        "Section 43B(h) MSME compliance & 45-day overdue disallowance working",
        "GSTR-2B reconciliation tool for invoice-level ITC matching",
        "Form 26AS / AIS & Clause 34 TDS deduction reconciliation with books",
      ],
      promptExample:
        '"Reconcile the FY26 Purchase Register against GSTR-2B data, flag mismatched GSTINs and ineligible ITC, and test Section 43B(h) vendor aging for MSME payments exceeding 45 days."',
    },
    {
      id: "forensic-anomaly-detection",
      badge: "FORENSIC AUDIT & INVESTIGATION",
      title: "Benford's Law Digit Analysis & Anomaly Detection",
      subtitle: "Detect round-tripping, threshold evasion, ghost vendors, and duplicate billing.",
      problem:
        "Forensic audits, internal investigations, and NPA reviews require detecting deliberate evasion techniques—such as splitting invoices just below partner approval thresholds (e.g., ₹49,999 or $10,000), round-tripping transactions between related parties, or fake invoice runs.",
      solution:
        "LedgerVouch runs first- and second-digit Benford's Law distribution analysis across the entire ledger population. It flags clustered payments just beneath statutory or internal approval thresholds, highlights identical amounts paid to multiple vendor accounts, and isolates anomalous weekend or off-hour postings.",
      screenshot: "/screenshots/ledgervouch_usecase_benford.png",
      alt: "Forensic Benford's law first-digit anomaly distribution and split invoice detection",
      activeFile: "Audit_Deliverables / Benford_Forensic_Analysis.xlsx",
      metrics: [
        "First-digit & second-digit Benford's Law distribution checks",
        "Split billing detection below authorization limits",
        "Duplicate invoice & ghost vendor pattern identification",
      ],
      promptExample:
        '"Run Benford\'s Law distribution analysis on the AP disbursement register, flag all payments clustered between ₹48,000 and ₹49,999 for threshold evasion, and isolate any duplicate vendor invoices."',
    },
    {
      id: "sa230-working-papers",
      badge: "AUDIT WORKING PAPERS (ICAI SA 230)",
      title: "ICAI Audit Working Papers & Formula-Intact Workbooks",
      subtitle: "Audit working papers (ICAI SA 230) with native Excel formulas (=SUM, =XLOOKUP) and partner memos.",
      problem:
        "Under ICAI Standard on Auditing (SA) 230 and PCAOB rules, audit working papers must record procedures performed, evidence verified, and partner review conclusions. Static pasted numbers fail peer review and NFRA documentation scrutiny.",
      solution:
        "LedgerVouch compiles complete ICAI audit working papers locally. Every finding links back to exact voucher numbers and ledger coordinates, and final deliverables export as native .xlsx workbooks with live dynamic Excel formulas (=SUM, =AVERAGE, =XLOOKUP) plus executive audit memorandums.",
      screenshot: "/screenshots/ledgervouch_usecase_workpapers.png",
      alt: "Dual-pane interface displaying ICAI SA 230 Trial Balance Lead Schedule working paper with audit adjustments",
      activeFile: "Audit_Deliverables / SA230_Lead_Schedule_FY26.xlsx",
      metrics: [
        "ICAI SA 230 & NFRA peer-review ready audit working papers",
        "Native .xlsx workpaper exports with live dynamic formulas",
        "Partner-ready executive audit memorandums in markdown",
      ],
      promptExample:
        '"Compile the final Statutory Audit Working Paper file for partner review, write an executive audit memo summarizing key findings, and export a clean .xlsx workbook with dynamic =SUM and =XLOOKUP formulas."',
    },
  ];

  return (
    <>
      <Head>
        <title key="title">{`Statutory Audit, Form 3CD, GSTR-2B & Tally Audit Use Cases — ${SITE_CONFIG.name}`}</title>
        <meta
          key="description"
          name="description"
          content="See how CA firms use LedgerVouch for statutory audits, CARO 2020 clauses, Form 3CD for AY 2026-27, GSTR-2B & 26AS reconciliation, bank statement PDF to Excel, and ICAI audit working papers."
        />
        <link rel="canonical" href={`${SITE_CONFIG.url}/use-cases/`} />
        <meta key="og:title" property="og:title" content="LedgerVouch Use Cases — Statutory Audit, Form 3CD, GSTR-2B & Bank Statement AI" />
        <meta key="og:description" property="og:description" content="Explore real Indian CA & CPA workflows: CARO 2020, Form 3CD AY 2026-27, Section 43B(h) MSME, GSTR-2B & 26AS reconciliation, bank PDF to Excel, and Tally audit." />
        <meta key="og:url" property="og:url" content={`${SITE_CONFIG.url}/use-cases/`} />
        <meta key="twitter:title" name="twitter:title" content="LedgerVouch Use Cases — Statutory Audit, Form 3CD, GSTR-2B & Bank Statement AI" />
        <meta key="twitter:description" name="twitter:description" content="Automate CARO 2020, Form 3CD AY 2026-27, GSTR-2B & 26AS matching, bank statement PDF to Excel, and ICAI SA 230 audit working papers locally." />
      </Head>

      <main className="pt-28 pb-16 md:pt-36 md:pb-24 bg-[#FAF9F6]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto mb-20">
            <Badge variant="secondary" className="mb-3 text-[11px] font-mono uppercase tracking-wider font-semibold">
              ASSURANCE &amp; AUDIT WORKFLOWS
            </Badge>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-slate-900 mb-4 font-sans">
              Statutory audit, tax audit &amp; <br className="hidden sm:inline" />
              GST reconciliation workflows.
            </h1>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-sans">
              See how Chartered Accountants, CPAs, and audit teams use LedgerVouch for CARO 2020 scrutiny, Form 3CD for AY 2026-27, GSTR-2B &amp; 26AS matching, bank statement PDF to Excel extraction, and ICAI SA 230 working papers.
            </p>
          </div>

          {/* Use Case Blocks */}
          <div className="space-y-24 md:space-y-32">
            {cases.map((cs, idx) => (
              <div
                key={cs.id}
                className="rounded-3xl border border-slate-200/90 bg-white p-8 md:p-12 shadow-sm space-y-8"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-100">
                  <div>
                    <Badge
                      variant="secondary"
                      className="mb-2 text-[11px] font-mono uppercase tracking-wider font-semibold"
                    >
                      {cs.badge}
                    </Badge>
                    <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 font-sans">
                      {cs.title}
                    </h2>
                    <p className="text-xs text-slate-500 font-mono mt-1 font-medium">
                      {cs.subtitle}
                    </p>
                  </div>
                  <div className="shrink-0">
                    <span className="font-mono text-xs text-slate-400 bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-200/60">
                      Use Case 0{idx + 1}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
                  {/* Left: Problem & Solution Narrative */}
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-2 font-mono">
                        The Challenge
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-sans">
                        {cs.problem}
                      </p>
                    </div>

                    <div>
                      <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-2 font-mono">
                        The LedgerVouch Solution
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-sans">
                        {cs.solution}
                      </p>
                    </div>

                    {/* Example Prompt Box */}
                    <div className="rounded-xl border border-slate-200/80 bg-slate-50 p-4 space-y-2">
                      <div className="flex items-center gap-2 text-[11px] font-mono text-slate-500 font-semibold">
                        <span className="h-2 w-2 rounded-full bg-slate-700" />
                        <span>Example Audit Prompt</span>
                      </div>
                      <p className="text-xs font-mono text-slate-800 leading-relaxed select-all">
                        {cs.promptExample}
                      </p>
                    </div>

                    {/* Verified Metrics Checklist */}
                    <div className="space-y-2 pt-2">
                      {cs.metrics.map((metric, mIdx) => (
                        <div key={mIdx} className="flex items-center gap-2 text-xs font-medium text-slate-700">
                          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                          <span>{metric}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Right: Real App Visual Mockup */}
                  <div>
                    <WindowMockup
                      title={`LedgerVouch — ${cs.title}`}
                      activeFile={cs.activeFile}
                      badge={cs.badge}
                      src={cs.screenshot}
                      alt={cs.alt}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Everyday CA Automation Capabilities */}
          <section className="mt-20 grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="rounded-2xl border border-slate-200/90 bg-white p-7 shadow-2xs space-y-3">
              <div className="flex items-center gap-2.5 text-slate-900">
                <Receipt className="h-5 w-5" />
                <h2 className="text-lg font-bold tracking-tight font-sans">
                  Bank Statement PDF to Excel AI &amp; BRS
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-sans">
                Extract multi-page digital or scanned bank statement PDFs directly into structured Excel tables, classify narrations, and build Bank Reconciliation Statements (BRS) matching your cash book with zero manual retyping.
              </p>
            </Card>

            <Card className="rounded-2xl border border-slate-200/90 bg-white p-7 shadow-2xs space-y-3">
              <div className="flex items-center gap-2.5 text-slate-900">
                <FileSpreadsheet className="h-5 w-5" />
                <h2 className="text-lg font-bold tracking-tight font-sans">
                  Trial Balance to Financial Statements &amp; Tally Audit
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-sans">
                Use LedgerVouch as a local Tally audit tool to inspect exported ledgers, map trial balances to Schedule III financial statements, run year-on-year ratio analytics, and flag negative cash or suspense balances instantly.
              </p>
            </Card>
          </section>

          {/* Bottom CTA Card */}
          <div className="mt-24 rounded-2xl border border-slate-200/90 bg-white p-8 md:p-12 shadow-md text-center max-w-3xl mx-auto">
            <h2 className="text-2xl font-bold text-slate-900 mb-3 font-sans">
              Bring autonomous audit intelligence to your practice.
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 max-w-xl mx-auto mb-6 leading-relaxed font-sans">
              Install the desktop AI agent on Windows with 100% local-first file isolation.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <a href={SITE_CONFIG.installer.downloadPath} download>
                <Button size="lg" className="gap-2 text-xs font-semibold h-12 px-6 bg-slate-900 hover:bg-slate-800 text-white shadow-sm">
                  <Download className="h-4 w-4" />
                  <span>Download for Windows</span>
                </Button>
              </a>
              <Link href="/pricing">
                <Button variant="secondary" size="lg" className="gap-2 text-xs font-medium h-12 px-5 border-slate-200 hover:bg-slate-100">
                  <span>View Plans &amp; Pricing</span>
                  <ArrowRight className="h-4 w-4 text-slate-400" />
                </Button>
              </Link>
            </div>
          </div>

        </div>
      </main>
    </>
  );
}
