import { Badge } from "@/components/ui/badge";
import { OverallStatus, Confidence, AbnormalStatus } from "@/types/api";

export function StatusBadge({ status }: { status: string }) {
  if (status === OverallStatus.ALL_PARAMETERS_NORMAL || status === "Normal") {
    return <Badge variant="success">{status.replace(/_/g, " ")}</Badge>;
  }
  if (status === OverallStatus.SOME_ABNORMALITIES_FOUND || status === AbnormalStatus.LOW || status === AbnormalStatus.HIGH) {
    return <Badge variant="warning">{status.replace(/_/g, " ")}</Badge>;
  }
  if (status === OverallStatus.CONSULT_DOCTOR_RECOMMENDED || status === AbnormalStatus.ABNORMAL) {
    return <Badge variant="destructive">{status.replace(/_/g, " ")}</Badge>;
  }
  return <Badge variant="secondary">{status}</Badge>;
}

export function ConfidenceBadge({ confidence }: { confidence: Confidence }) {
  if (confidence === Confidence.HIGH) {
    return <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-200">High Confidence</Badge>;
  }
  if (confidence === Confidence.MEDIUM) {
    return <Badge className="bg-slate-100 text-slate-800 hover:bg-slate-200">Medium Confidence</Badge>;
  }
  return <Badge variant="destructive">Low Confidence</Badge>;
}
