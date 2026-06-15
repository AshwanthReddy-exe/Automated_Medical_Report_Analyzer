import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, XCircle, Utensils, MessageCircleQuestion } from "lucide-react";

interface RecommendationCardProps {
  title: string;
  items: string[];
  type: "dos" | "donts" | "food" | "questions";
}

export function RecommendationCard({ title, items, type }: RecommendationCardProps) {
  if (!items || items.length === 0) return null;

  const config = {
    dos: {
      icon: CheckCircle,
      color: "text-emerald-600",
      bg: "bg-emerald-50/50",
      border: "border-emerald-100",
      bullet: "bg-emerald-400"
    },
    donts: {
      icon: XCircle,
      color: "text-rose-600",
      bg: "bg-rose-50/50",
      border: "border-rose-100",
      bullet: "bg-rose-400"
    },
    food: {
      icon: Utensils,
      color: "text-orange-600",
      bg: "bg-orange-50/50",
      border: "border-orange-100",
      bullet: "bg-orange-400"
    },
    questions: {
      icon: MessageCircleQuestion,
      color: "text-blue-600",
      bg: "bg-blue-50/50",
      border: "border-blue-100",
      bullet: "bg-blue-400"
    }
  };

  const style = config[type];
  const Icon = style.icon;

  return (
    <Card className={`${style.border} shadow-sm h-full`}>
      <CardHeader className={`${style.bg} pb-4`}>
        <CardTitle className={`flex items-center gap-2 ${style.color}`}>
          <Icon className="w-5 h-5" />
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-6">
        <ul className="space-y-3">
          {items.map((item, idx) => (
            <li key={idx} className="flex items-start gap-3">
              <span className={`flex-shrink-0 w-1.5 h-1.5 rounded-full ${style.bullet} mt-2`}></span>
              <p className="text-slate-700 text-sm leading-relaxed">{item}</p>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
