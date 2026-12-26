import { CLINIC_INFO } from "@/lib/appointments";
import { corsOptionsResponse, jsonWithCors } from "@/lib/cors";
import { getSiteUrl } from "@/lib/seo";

export async function OPTIONS() {
  return corsOptionsResponse();
}

export async function GET() {
  const siteUrl = getSiteUrl();

  return jsonWithCors({
    schema_version: "v1",
    name_for_human: `${CLINIC_INFO.name} Appointments`,
    name_for_model: "drrrb_appointments",
    description_for_human: `Check availability and book non-surgical pain care appointments with ${CLINIC_INFO.doctor}.`,
    description_for_model: `Book appointments, check available 30-minute slots (${CLINIC_INFO.workingHoursDisplay}), and check appointment status at ${CLINIC_INFO.name}, ${CLINIC_INFO.address}.`,
    auth: {
      type: "none",
    },
    api: {
      type: "openapi",
      url: `${siteUrl}/api/openapi.json`,
    },
    logo_url: `${siteUrl}/assets/Dr.RRB%20Logo.png`,
    contact_email: "appointments@drrrbpaincare.com",
    legal_info_url: `${siteUrl}/terms`,
  });
}
