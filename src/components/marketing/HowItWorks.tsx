import * as React from "react";
import { FileSpreadsheet, Cpu, FileCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export function HowItWorks() {
  const steps = [
    {
      number: "01",
      icon: <FileSpreadsheet className="h-5 w-5 text-slate-800" />,
      title: "Connect Local Workbooks",
      description:
        "Select client .xlsx, .xls, or .csv files directly from your computer. The agent inspects sheets, column headers, and transaction tables in seconds with zero cloud file storage.",
    },
    {
      number: "02",
      icon: <Cpu className="h-5 w-5 text-slate-800" />,
      title: "Autonomous Multi-Step Audit",
      description:
        "Assign an audit objective—such as spotting trial balance discrepancies, matching purchase registers against bank feeds, or checking Benford's Law anomalies. The agent tests 100% of transactions.",
    },
    {
      number: "03",
      icon: <FileCheck className="h-5 w-5 text-slate-800" />,
      title: "Verified Working Papers",
      description:
        "Review highlighted variance rows on the spreadsheet canvas. The agent writes executive audit memorandums and exports native Excel workpapers with live, working formulas intact.",
    },
  ];

  return (
    <section id="how-it-works" className="py-20 border-t border-slate-200/80 bg-[#FAF9F6]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <Badge variant="secondary" className="mb-3 text-[11px] font-mono uppercase tracking-wider font-semibold">
            AUTONOMOUS AGENT WORKFLOW
          </Badge>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 mt-2 mb-3 font-sans">
            How the Mash agent audits your spreadsheets.
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed font-sans">
            From local workbook ingestion to verified deliverables, the agent executes full-scope audit routines autonomously.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {steps.map((step, idx) => (
            <div
              key={idx}
              className="relative rounded-2xl border border-slate-200/90 bg-white p-6 shadow-2xs hover:shadow-sm hover:border-slate-300 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="p-2.5 rounded-lg bg-white border border-slate-200/80 shadow-2xs">
                    {step.icon}
                  </div>
                  <span className="font-mono text-2xl font-bold text-slate-300">
                    {step.number}
                  </span>
                </div>
                <h3 className="text-base font-bold text-slate-900 mb-2 font-sans">
                  {step.title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed font-sans">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
