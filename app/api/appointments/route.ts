import { BookingError, createAppointmentBooking } from "@/lib/appointments";
import { corsOptionsResponse, jsonWithCors } from "@/lib/cors";

export async function OPTIONS() {
  return corsOptionsResponse();
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const result = await createAppointmentBooking(body);
    return jsonWithCors(result, 201);
  } catch (error) {
    if (error instanceof BookingError) {
      return jsonWithCors({ message: error.message }, error.status);
    }
    console.error("Booking error:", error);
    return jsonWithCors({ message: "Internal server error" }, 500);
  }
}
