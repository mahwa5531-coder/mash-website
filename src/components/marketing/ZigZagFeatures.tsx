import * as React from "react";
import { 
  Layers, 
  Table, 
  Brain, 
  MessageSquare, 
  CheckCircle2, 
  Search, 
  ShieldCheck,
  FileSpreadsheet,
  FileCheck2,
  FileSearch,
  Scale
} from "lucide-react";
import { WindowMockup } from "@/components/layout/WindowMockup";
import { Badge } from "@/components/ui/badge";

interface ZigZagItem {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  description: string;
  proofPoints: { icon: React.ReactNode; label: string; detail: string }[];
  screenshot: string;
  alt: string;
  activeFile: string;
  windowBadge: string;
  reverseLayout: boolean;
}

const ZIGZAG_ITEMS: ZigZagItem[] = [
  {
    id: "dual-pane",
    badge: "DESKTOP WORKBENCH",
    title: "Your financial data on the right. Your autonomous agent on the left.",
    subtitle: "Review flagged voucher lines, bank PDF feeds, and audit findings directly beside your sheet.",
    description:
      "LedgerVouch docks beside your active Excel workbook, Tally export, or bank statement PDF. Convert bank statements to Excel automatically, reconcile trial balances to Schedule III financial statements, and audit GSTR-2B or Form 26AS variances while watching your workpaper update live.",
    proofPoints: [
      {
        icon: <Layers className="h-4 w-4 text-slate-800" />,
        label: "Bank Statement PDF to Excel & BRS",
        detail: "Extract multi-page scanned or digital bank statements into clean Excel schedules and automated BRS.",
      },
      {
        icon: <CheckCircle2 className="h-4 w-4 text-emerald-600" />,
        label: "Trial Balance to Financial Statements",
        detail: "Map Tally and ERP trial balances to Schedule III groupings with live formula integrity.",
      },
      {
        icon: <Search className="h-4 w-4 text-slate-800" />,
        label: "GSTR-2B & 26AS/AIS Reconciliation",
        detail: "Cross-reference GST portal JSON/Excel dumps, Form 26AS, and AIS against books automatically.",
      },
    ],
    screenshot: "/screenshots/ledgervouch_hero_dual_pane.png",
    alt: "LedgerVouch dual-pane split workspace showing agent on left and Excel workbook with reconciliation table on right",
    activeFile: "Audit_Deliverables / FY26_Statutory_Audit_Workpaper.xlsx",
    windowBadge: "Live Audit Execution",
    reverseLayout: false,
  },
  {
    id: "full-scope-audit",
    badge: "100% RECONCILIATION",
    title: "Audit 100% of transactions. Stop guessing with 5% sampling.",
    subtitle: "Scan every journal voucher across multi-tab workbooks, bank feeds, and ERP dumps in seconds.",
    description:
      "Manual 5% sampling leaves material errors and fraud risks undetected. LedgerVouch scans every transaction across multiple ledger tabs, bank feeds, and CSV dumps—checking debit/credit balancing, invoice matching, and Benford's Law anomaly checks in seconds.",
    proofPoints: [
      {
        icon: <Scale className="h-4 w-4 text-slate-800" />,
        label: "100% Ledger Coverage",
        detail: "Audit every transaction voucher rather than taking statistical sample guesses.",
      },
      {
        icon: <Table className="h-4 w-4 text-slate-800" />,
        label: "Multi-Tab Workpaper Sync",
        detail: "Reconcile trial balances, revenue schedules, and ledger voucher listings simultaneously.",
      },
      {
        icon: <CheckCircle2 className="h-4 w-4 text-emerald-600" />,
        label: "Automated Anomaly Detection",
        detail: "Instantly flags duplicate invoice numbers, threshold breaches, and uncredited deposits.",
      },
    ],
    screenshot: "/screenshots/ledgervouch_ledger_testing.png",
    alt: "Maximized light mode Excel workbook showing 100% substantive ledger testing with verified and flagged vouchers",
    activeFile: "Audit_Deliverables / FY26_Statutory_Audit_Workpaper.xlsx",
    windowBadge: "Substantive Voucher Vouching",
    reverseLayout: true,
  },
  {
    id: "audit-trace",
    badge: "AUDIT INTEGRITY",
    title: "Every calculation cited. Ready for senior partner review.",
    subtitle: "Every calculation is backed by an auditable step-by-step reasoning trail.",
    description:
      "Black-box AI is unacceptable in statutory audits. LedgerVouch details every voucher checked, every formula verified, and every intermediate ledger step. Review partners can inspect the exact reasoning trail before signing off on working papers.",
    proofPoints: [
      {
        icon: <Brain className="h-4 w-4 text-slate-800" />,
        label: "Verifiable Deduction Trail",
        detail: "Complete transparency into how variances were computed and which voucher rows were tested.",
      },
      {
        icon: <FileSearch className="h-4 w-4 text-slate-800" />,
        label: "Zero Silent Overwrites",
        detail: "Suggested journal adjustments and ledger corrections require explicit auditor confirmation.",
      },
      {
        icon: <ShieldCheck className="h-4 w-4 text-emerald-600" />,
        label: "Compliance Review Ready",
        detail: "Audit trails are formatted for external peer reviews, tax inspections, and permanent workpapers.",
      },
    ],
    screenshot: "/screenshots/ledgervouch_audit_trail.png",
    alt: "Agent session showing expanded thought steps and audit verification checkpoints",
    activeFile: "Audit_Reports / MSME_43Bh_Exception_Trail.log",
    windowBadge: "Audit Trail Trace",
    reverseLayout: false,
  },
  {
    id: "focused-chat",
    badge: "CLIENT DELIVERABLES",
    title: "Export formula-intact Excel workpapers, visual charts, and client-ready PDFs.",
    subtitle: "Interactive financial bridges and A4 deliverables ready for partner sign-off.",
    description:
      "Turn raw GST reconciliations, Section 43B(h) ageing schedules, and bank tie-outs into native .xlsx workbooks with live formulas (=SUM, =XLOOKUP) alongside interactive ECharts waterfalls and executive SA 230 memos—exportable in one click to 300-DPI A4 PDF or Portable Markdown.",
    proofPoints: [
      {
        icon: <FileSpreadsheet className="h-4 w-4 text-slate-800" />,
        label: "Working Formula Integrity",
        detail: "Exported .xlsx workbooks retain real Excel formulas across Summary, GST Recon, MSME, BRS, and Proposed AJE tabs.",
      },
      {
        icon: <FileCheck2 className="h-4 w-4 text-emerald-600" />,
        label: "Interactive Charts & One-Click A4 PDF",
        detail: "Interactive ECharts reconciliation bridges render cleanly in-app and export automatically as crisp 300-DPI A4 PDFs.",
      },
      {
        icon: <ShieldCheck className="h-4 w-4 text-emerald-600" />,
        label: "Local-First Privacy",
        detail: "Raw client spreadsheets and PDFs stay strictly on your local PC with zero cloud file storage.",
      },
    ],
    screenshot: "/screenshots/ledgervouch_echarts_analytics.png",
    alt: "Dual-pane view showing GST Reconciliation Bridge ECharts waterfall in chat and executive statutory audit memo on the right",
    activeFile: "Audit_Deliverables / FY26_Statutory_Audit_Memo.md",
    windowBadge: "Visual Audit Memos & PDF Export",
    reverseLayout: true,
  },
];

export function ZigZagFeatures() {
  return (
    <section id="features" className="py-24 border-t border-slate-200/80 bg-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <Badge variant="secondary" className="mb-3 text-[11px] font-mono uppercase tracking-wider">
            AUDIT CAPABILITIES
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 mb-4 font-sans">
            Engineered for practicing CAs, CPAs, and auditors.
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-sans">
            Explore the real software interfaces designed to audit general ledgers, reconcile statutory tax returns, and automate workpaper verification.
          </p>
        </div>

        {/* Alternating Zig-Zag Rows */}
        <div className="space-y-28 md:space-y-36">
          {ZIGZAG_ITEMS.map((item) => (
            <div
              key={item.id}
              className={`flex flex-col lg:flex-row items-center gap-10 lg:gap-14 ${
                item.reverseLayout ? "lg:flex-row-reverse" : ""
              }`}
            >
              {/* Visual Column */}
              <div className="w-full lg:w-7/12">
                <div className="relative group transition-transform duration-300 hover:scale-[1.01]">
                  <WindowMockup
                    title={`LedgerVouch — ${item.windowBadge}`}
                    activeFile={item.activeFile}
                    badge={item.windowBadge}
                    src={item.screenshot}
                    alt={item.alt}
                  />
                </div>
              </div>

              {/* Text Description Column */}
              <div className="w-full lg:w-5/12 space-y-5">
                <div>
                  <Badge
                    variant="secondary"
                    className="mb-3 text-[11px] font-mono uppercase tracking-wider font-semibold"
                  >
                    {item.badge}
                  </Badge>
                  <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 leading-snug font-sans">
                    {item.title}
                  </h3>
                  <p className="text-xs font-semibold text-slate-400 mt-1 uppercase tracking-wider font-mono">
                    {item.subtitle}
                  </p>
                </div>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-sans">
                  {item.description}
                </p>

                {/* Proof Point Cards */}
                <div className="space-y-3 pt-2">
                  {item.proofPoints.map((point, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3.5 space-y-1 hover:bg-white hover:shadow-2xs transition-all"
                    >
                      <div className="flex items-center gap-2 text-xs font-semibold text-slate-900 font-sans">
                        {point.icon}
                        <span>{point.label}</span>
                      </div>
                      <p className="text-[11px] text-slate-500 leading-relaxed font-sans pl-6">
                        {point.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
