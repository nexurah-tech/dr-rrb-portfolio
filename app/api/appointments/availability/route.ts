import { BookingError, getAvailableSlots } from "@/lib/appointments";
import { corsOptionsResponse, jsonWithCors } from "@/lib/cors";

export async function OPTIONS() {
  return corsOptionsResponse();
}

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const date = searchParams.get("date");

    if (!date) {
      return jsonWithCors(
        { message: "Query parameter 'date' (YYYY-MM-DD) is required." },
        400
      );
    }

    const result = await getAvailableSlots(date);
    return jsonWithCors(result, 200);
  } catch (error) {
    if (error instanceof BookingError) {
      return jsonWithCors({ message: error.message }, error.status);
    }
    console.error("Availability error:", error);
    return jsonWithCors({ message: "Internal server error" }, 500);
  }
}
