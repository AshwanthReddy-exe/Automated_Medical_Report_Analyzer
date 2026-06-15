import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusBadge, ConfidenceBadge } from "./StatusBadge";
import { ReportMetadata, OverallStatus, Confidence } from "@/types/api";
import { Calendar, FileText, FlaskConical } from "lucide-react";

interface SummaryCardProps {
  metadata: ReportMetadata;
  overallStatus: OverallStatus;
  summary: string;
  confidence: Confidence;
}

export function SummaryCard({ metadata, overallStatus, summary, confidence }: SummaryCardProps) {
  return (
    <Card className="border-l-4 border-l-primary shadow-sm">
      <CardHeader className="bg-slate-50/50 pb-4">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div className="space-y-1">
            <CardTitle className="text-2xl text-slate-800">Report Summary</CardTitle>
            <div className="flex flex-wrap items-center gap-4 text-sm text-slate-500 pt-1">
              {metadata.report_type && (
                <div className="flex items-center gap-1.5">
                  <FileText className="w-4 h-4" />
                  <span>{metadata.report_type}</span>
                </div>
              )}
              {metadata.report_date && (
                <div className="flex items-center gap-1.5">
                  <Calendar className="w-4 h-4" />
                  <span>{metadata.report_date}</span>
                </div>
              )}
              {metadata.lab_name && (
                <div className="flex items-center gap-1.5">
                  <FlaskConical className="w-4 h-4" />
                  <span>{metadata.lab_name}</span>
                </div>
              )}
            </div>
          </div>
          <div className="flex flex-col items-end gap-2">
            <StatusBadge status={overallStatus} />
            <ConfidenceBadge confidence={confidence} />
          </div>
        </div>
      </CardHeader>
      <CardContent className="pt-6">
        <div className="prose prose-slate max-w-none">
          <p className="text-slate-700 text-lg leading-relaxed">{summary}</p>
        </div>
      </CardContent>
    </Card>
  );
}
