import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AbnormalFinding } from "@/types/api";
import { StatusBadge } from "./StatusBadge";
import { CheckCircle2, AlertTriangle, Info } from "lucide-react";

interface NormalFindingsCardProps {
  findings: string[];
}

export function NormalFindingsCard({ findings }: NormalFindingsCardProps) {
  if (!findings || findings.length === 0) return null;
  
  return (
    <Card className="border-emerald-100 shadow-sm h-full">
      <CardHeader className="bg-emerald-50/50 pb-4">
        <CardTitle className="flex items-center gap-2 text-emerald-800">
          <CheckCircle2 className="w-5 h-5 text-emerald-500" />
          Normal Findings
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-6">
        <ul className="space-y-3">
          {findings.map((finding, idx) => (
            <li key={idx} className="flex items-start gap-3">
              <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-emerald-400 mt-2"></span>
              <p className="text-slate-700 text-sm leading-relaxed">{finding}</p>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}

interface AbnormalFindingsCardProps {
  findings: AbnormalFinding[];
}

export function AbnormalFindingsCard({ findings }: AbnormalFindingsCardProps) {
  if (!findings || findings.length === 0) return null;

  return (
    <Card className="border-amber-100 shadow-sm h-full">
      <CardHeader className="bg-amber-50/50 pb-4">
        <CardTitle className="flex items-center gap-2 text-amber-800">
          <AlertTriangle className="w-5 h-5 text-amber-500" />
          Abnormal Findings
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-6 space-y-6">
        {findings.map((finding, idx) => (
          <div key={idx} className="space-y-3 border-b border-slate-100 pb-5 last:border-0 last:pb-0">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h4 className="font-semibold text-slate-800">{finding.parameter}</h4>
              <StatusBadge status={finding.status} />
            </div>
            
            <div className="grid grid-cols-2 gap-4 text-sm bg-slate-50 p-3 rounded-lg">
              <div>
                <span className="text-slate-500 block text-xs uppercase tracking-wider mb-1">Value</span>
                <span className="font-medium text-slate-900">{finding.value}</span>
              </div>
              <div>
                <span className="text-slate-500 block text-xs uppercase tracking-wider mb-1">Reference Range</span>
                <span className="text-slate-700">{finding.reference_range}</span>
              </div>
            </div>

            <p className="text-sm text-slate-700 leading-relaxed">
              <span className="font-medium">Explanation: </span>
              {finding.explanation}
            </p>

            {finding.possible_causes && finding.possible_causes.length > 0 && (
              <div className="flex items-start gap-2 text-sm text-slate-600 bg-blue-50/50 p-3 rounded-lg border border-blue-100/50">
                <Info className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                <div>
                  <span className="font-medium text-blue-900 block mb-1">Possible Causes (Educational):</span>
                  <ul className="list-disc list-inside space-y-0.5">
                    {finding.possible_causes.map((cause, i) => (
                      <li key={i}>{cause}</li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
