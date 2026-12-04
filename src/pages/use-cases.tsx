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
      badge: "STATUTORY AUDIT & ASSURANCE",
      title: "Statutory Vouching & CARO 2020 Scrutiny",
      subtitle: "Scan 100% of journal vouchers across general ledgers, trial balances, and inventory cut-offs.",
      problem:
        "Auditing enterprise financial statements under Companies Act / CARO 2020 or US GAAP requires substantive testing across tens of thousands of vouchers. Statistical 5% sampling leaves material misstatements, unrecorded liabilities, and inventory cut-off discrepancies undetected.",
      solution:
        "LedgerVouch ingests multi-tab ledgers, trial balances, and fixed asset registers locally. The autonomous agent executes 100% voucher substantive testing, verifies debit/credit integrity, validates CARO 2020 clause disclosures, and flags year-end cut-off anomalies side-by-side on your screen.",
      screenshot: "/screenshots/excel_pw_light_maximized_sheet3.png",
      alt: "Maximized general ledger voucher testing showing verified, matched, and flagged transaction badges",
      activeFile: "Audit_Workpapers / general_ledger_substantive_testing.xlsx",
      metrics: [
        "100% substantive voucher coverage (zero sample-guessing)",
        "CARO 2020 & Schedule III disclosure checks",
        "Automated year-end revenue & inventory cut-off testing",
      ],
      promptExample:
        '"Perform substantive vouching across the FY26 General Ledger, verify zero debit/credit variance against the Trial Balance, and flag any inventory or revenue cut-off entries posted within 7 days of year-end into statutory_audit_fy26.xlsx."',
    },
    {
      id: "tax-audit-compliance",
      badge: "TAX AUDIT & REGULATORY COMPLIANCE",
      title: "Form 3CD Clause Testing & GSTR-2B ITC Reconciliation",
      subtitle: "Automate Section 43B(h) MSME compliance, 26AS/AIS matching, and tax audit reporting.",
      problem:
        "Tax audits demand meticulous clause-by-clause documentation under Form 3CD—including Section 43B(h) micro & small enterprise 45-day payment rules, TDS defaults (Section 40(a)(ia)), and cross-reconciling GSTR-2B purchase registers against accounting books to prevent inadmissible input tax credit (ITC).",
      solution:
        "LedgerVouch parses purchase registers, vendor MSME certificates, bank payment debits, and GSTR-2B data files side-by-side. The agent flags overdue MSME payables subject to interest disallowance, matches invoice-level GST ITC, and produces structured clause schedules for tax audit reports.",
      screenshot: "/screenshots/mash_real_llm_hero_dual_pane_top_light.png",
      alt: "LedgerVouch dual-pane split verifying purchase registers against GSTR-2B and Form 3CD schedules",
      activeFile: "Tax_Audit / form_3cd_clause_testing.xlsx",
      metrics: [
        "Section 43B(h) MSME 45-day payment tracking & disallowance computation",
        "GSTR-2B vs. Books 100% invoice-level ITC matching",
        "Clause 34 TDS deduction & deposit reconciliation",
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
      screenshot: "/screenshots/mash_single_pane_chat_thought_expanded_light.png",
      alt: "Forensic deduction checkpoints showing Benford's law anomaly detection",
      activeFile: "Forensic_Audit / benfords_law_threshold_evasion.log",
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
      badge: "AUDIT WORKING PAPERS (SA 230)",
      title: "Partner-Ready Deliverables & Formula-Intact Workpapers",
      subtitle: "Complete documentation trail with native Excel formulas (=SUM, =XLOOKUP) and audit memos.",
      problem:
        "Under Standard on Auditing (SA) 230 and PCAOB documentation rules, auditors must preserve the record of procedures performed, evidence obtained, and conclusions reached. Static AI outputs or copied numbers cannot be verified by signing audit partners or peer reviewers.",
      solution:
        "LedgerVouch compiles transparent audit documentation. Every finding is accompanied by a step-by-step reasoning trail citing exact voucher numbers and workbook coordinates. Final deliverable workpapers render as executive markdown audit memos and export as native .xlsx files containing live, dynamic Excel formulas (=SUM, =AVERAGE, =XLOOKUP) for immediate client presentation.",
      screenshot: "/screenshots/mash_real_dual_pane_markdown_memo_light.png",
      alt: "Dual-pane interface displaying autonomous agent beside rendered CARO 2020 audit memorandum markdown working paper",
      activeFile: "Audit_Workpapers / CARO_2020_Audit_Memorandum.md",
      metrics: [
        "SA 230 / PCAOB compliant audit documentation trail",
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
        <title>Use Cases — {SITE_CONFIG.name} for CAs, CPAs &amp; Auditors</title>
        <meta
          name="description"
          content="Explore real-world assurance workflows for LedgerVouch: Statutory CARO 2020 audits, Form 3CD tax clause testing, Benford's Law forensic checks, and SA 230 working papers."
        />
        <link rel="canonical" href={`${SITE_CONFIG.url}/use-cases/`} />
        <meta property="og:title" content="LedgerVouch Use Cases — Statutory, Tax, Forensic &amp; SA 230 Working Papers" />
        <meta property="og:description" content="Explore real-world audit workflows for LedgerVouch on Windows with local-first file isolation." />
        <meta property="og:url" content={`${SITE_CONFIG.url}/use-cases/`} />
      </Head>

      <main className="pt-28 pb-16 md:pt-36 md:pb-24 bg-[#FAF9F6]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto mb-20">
            <Badge variant="secondary" className="mb-3 text-[11px] font-mono uppercase tracking-wider font-semibold">
              ASSURANCE &amp; AUDIT WORKFLOWS
            </Badge>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-slate-900 mb-4 font-sans">
              Engineered for high-stakes <br className="hidden sm:inline" />
              audit &amp; assurance practice.
            </h1>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-sans">
              See how Chartered Accountants, CPAs, statutory auditors, and tax practitioners use LedgerVouch to automate substantive vouching, regulatory compliance, and partner-ready deliverables.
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
