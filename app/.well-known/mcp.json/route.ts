import { CLINIC_INFO } from "@/lib/appointments";
import { corsOptionsResponse, jsonWithCors } from "@/lib/cors";
import { getSiteUrl } from "@/lib/seo";

export async function OPTIONS() {
  return corsOptionsResponse();
}

export async function GET() {
  const siteUrl = getSiteUrl();

  return jsonWithCors({
    name: "dr-rrb-pain-care-mcp",
    description: `Book appointments and check slot availability at ${CLINIC_INFO.name}.`,
    transport: "streamable-http",
    url: `${siteUrl}/api/mcp`,
    tools: [
      "get_clinic_info",
      "check_availability",
      "book_appointment",
      "get_appointment_status",
    ],
  });
}
