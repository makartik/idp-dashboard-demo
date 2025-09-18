export async function GET() {
  return Response.json({
    cards: [
      { label: "Environments", value: 42, delta: "+6 this month" },
      { label: "Success rate", value: "96.2%", delta: "+1.1%" },
      { label: "Avg lead time", value: "2.3d", delta: "-0.4d" },
      { label: "Cost (MTD)", value: "$12,340", delta: "+$820" },
    ],
    myWork: [
      { id: "ap-101", title: "Approve: GCS bucket for Smart Onboarding", href: "/approvals" },
      { id: "env-231", title: "Review MR: Diagnostic Suite staging", href: "/requests" },
    ],
  });
}

