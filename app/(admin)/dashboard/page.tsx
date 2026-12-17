import DashboardStats from "@/components/dashboard/DashboardStats";
import RecentApplications from "@/components/dashboard/RecentApplications";
import { CandidateData } from "@/data/CandidateData";
import { JobsData } from "@/data/JobsData";

function DashboardPage() {
  const interviews = CandidateData.filter(
    (candidate) => candidate.status === "INTERVIEW",
  ).length;

  const avgScore = (
    CandidateData.reduce((score, candidate) => score + candidate.aiScore, 0) /
    CandidateData.length
  ).toFixed(1);

  return (
    <>
      <h1 className="text-4xl font-heading font-bold">OVERVIEW</h1>
      <p className="mt-1 font-mono text-sm text-muted-foreground">
        ADMIN DASHBOARD
      </p>

      <DashboardStats
        activeJobs={JobsData.length}
        totalCandidates={CandidateData.length}
        avgScore={avgScore}
        interviews={interviews}
      />
      <RecentApplications candidates={CandidateData} />
    </>
  );
}

export default DashboardPage