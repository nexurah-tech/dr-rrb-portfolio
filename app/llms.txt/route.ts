import { NextResponse } from "next/server";
import { CLINIC_INFO } from "@/lib/appointments";
import { AI_CORS_HEADERS } from "@/lib/cors";
import { getSiteUrl } from "@/lib/seo";

export async function GET() {
  const siteUrl = getSiteUrl();

  const content = `# ${CLINIC_INFO.name}

> ${CLINIC_INFO.specialty} led by ${CLINIC_INFO.doctor}.

## Clinic Information
- **Address:** ${CLINIC_INFO.address}
- **Phone / WhatsApp:** ${CLINIC_INFO.phone}
- **Working Hours:** ${CLINIC_INFO.workingHoursDisplay}
- **Timezone:** ${CLINIC_INFO.timezone}
- **Website:** ${siteUrl}
- **Booking Page:** ${siteUrl}/appointments

## AI Appointment Booking Endpoints
AI assistants (ChatGPT, Claude, Cursor, custom agents) can check availability, book appointments, and check booking status directly:

- **MCP Server (Streamable HTTP / JSON-RPC 2.0):** ${siteUrl}/api/mcp
  - Tools: \`get_clinic_info\`, \`check_availability\`, \`book_appointment\`, \`get_appointment_status\`
- **OpenAPI 3.1 Specification (ChatGPT Actions / REST):** ${siteUrl}/api/openapi.json
- **Check Availability (GET):** \`${siteUrl}/api/appointments/availability?date=YYYY-MM-DD\`
- **Book Appointment (POST):** \`${siteUrl}/api/appointments\`
  - JSON body: \`{ "name": string, "email": string, "phone": string, "date": "YYYY-MM-DD", "time": "HH:MM", "message"?: string }\`
- **Check Status (GET):** \`${siteUrl}/api/appointments/{id}?email=...\`
- **Pre-filled Web Booking Link:** \`${siteUrl}/appointments?date=YYYY-MM-DD&time=HH:MM&name=...&email=...&phone=...\`

## Conditions Treated
${CLINIC_INFO.conditionsTreated.map((c) => `- ${c}`).join("\n")}
`;

  return new NextResponse(content, {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      ...AI_CORS_HEADERS,
    },
  });
}
