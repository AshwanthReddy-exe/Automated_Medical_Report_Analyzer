import { AnalysisResponse } from "@/types/api";
import { SummaryCard } from "./SummaryCard";
import { NormalFindingsCard, AbnormalFindingsCard } from "./FindingsCard";
import { RecommendationCard } from "./RecommendationCard";

interface ResultsDashboardProps {
  data: AnalysisResponse;
}

export function ResultsDashboard({ data }: ResultsDashboardProps) {
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-12">
      {/* Overview Section */}
      <SummaryCard 
        metadata={data.report_metadata}
        overallStatus={data.overall_status}
        summary={data.summary}
        confidence={data.confidence}
      />

      {/* Findings Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <AbnormalFindingsCard findings={data.abnormal_findings} />
        <NormalFindingsCard findings={data.normal_findings} />
      </div>

      {/* Recommendations Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <RecommendationCard 
          title="Dos (Actionable Advice)"
          items={data.dos}
          type="dos"
        />
        <RecommendationCard 
          title="Don'ts (Things to Avoid)"
          items={data.donts}
          type="donts"
        />
        <RecommendationCard 
          title="Dietary Recommendations"
          items={data.food_recommendations}
          type="food"
        />
        <RecommendationCard 
          title="Questions for your Doctor"
          items={data.questions_for_doctor}
          type="questions"
        />
      </div>

      {/* Disclaimer */}
      <div className="bg-slate-100 p-4 rounded-lg border border-slate-200 text-sm text-slate-500 text-center max-w-3xl mx-auto mt-8">
        <strong className="block text-slate-700 mb-1">Disclaimer</strong>
        {data.disclaimer}
      </div>
    </div>
  );
}
