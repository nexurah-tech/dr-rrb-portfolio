import { BookingError, getAppointmentStatus } from "@/lib/appointments";
import { corsOptionsResponse, jsonWithCors } from "@/lib/cors";

export async function OPTIONS() {
  return corsOptionsResponse();
}

export async function GET(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const { searchParams } = new URL(req.url);
    const email = searchParams.get("email") || "";

    const result = await getAppointmentStatus(id, email);
    return jsonWithCors(result, 200);
  } catch (error) {
    if (error instanceof BookingError) {
      return jsonWithCors({ message: error.message }, error.status);
    }
    console.error("Appointment status error:", error);
    return jsonWithCors({ message: "Internal server error" }, 500);
  }
}
