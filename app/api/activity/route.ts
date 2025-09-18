export async function GET() {
  return Response.json({
    items: [
      { id: "1", title: "Jira AP-342 moved to Approved", time: "2m ago", color: "#22C55E", summary: "Provision project and bucket" },
      { id: "2", title: "MR !123 opened for env prod-eu", time: "12m ago", color: "#4F46E5", summary: "Terraform plan ready" },
      { id: "3", title: "Pipeline #948 succeeded", time: "1h ago", color: "#22C55E", summary: "Apply complete, 12 resources added" },
      { id: "4", title: "SLO error rate degraded", time: "3h ago", color: "#EF4444", summary: "Investigate service onboarding-api" },
    ],
  });
}

