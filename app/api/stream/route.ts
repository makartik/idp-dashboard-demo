export async function GET() {
  const encoder = new TextEncoder();
  const stream = new ReadableStream({
    start(controller) {
      let closed = false;
      const steps = [
        { id: "approvals", label: "Approvals (Jira)", status: "running" },
        { id: "infra", label: "Infra (Terraform)", status: "pending" },
        { id: "deploy", label: "App Deploy", status: "pending" },
        { id: "db", label: "DB Seeding", status: "pending" },
        { id: "fg", label: "Facility Group", status: "pending" },
        { id: "vm", label: "VM Configuration", status: "pending" },
        { id: "post", label: "Post-checks / Health", status: "pending" },
      ];

      let i = 0;
      const interval = setInterval(() => {
        if (i < steps.length) {
          try {
            const payload = { type: "step", data: steps[i] };
            controller.enqueue(encoder.encode(`data: ${JSON.stringify(payload)}\n\n`));
          } catch {
            closed = true;
            clearInterval(interval);
            return;
          }
          if (i > 0) {
            try {
              const donePayload = { type: "update", data: { id: steps[i - 1].id, status: "success" } };
              controller.enqueue(encoder.encode(`data: ${JSON.stringify(donePayload)}\n\n`));
            } catch {
              closed = true;
              clearInterval(interval);
              return;
            }
          }
          i++;
        } else {
          try {
            const done = { type: "complete" };
            controller.enqueue(encoder.encode(`data: ${JSON.stringify(done)}\n\n`));
            clearInterval(interval);
            controller.close();
          } catch {
            // controller may already be closed during dev hot reload
            closed = true;
            clearInterval(interval);
          }
        }
      }, 1200);
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
      Connection: "keep-alive",
    },
  });
}

