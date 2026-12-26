import { NextResponse } from "next/server";
import {
  BookingError,
  CLINIC_INFO,
  createAppointmentBooking,
  getAppointmentStatus,
  getAvailableSlots,
} from "@/lib/appointments";
import { AI_CORS_HEADERS, corsOptionsResponse, jsonWithCors } from "@/lib/cors";

interface JsonRpcRequest {
  jsonrpc?: string;
  id?: string | number | null;
  method?: string;
  params?: Record<string, unknown>;
}

const MCP_SERVER_INFO = {
  name: "dr-rrb-pain-care-mcp",
  version: "1.0.0",
};

const MCP_PROTOCOL_VERSION = "2024-11-05";

const MCP_TOOLS = [
  {
    name: "get_clinic_info",
    annotations: {
      readOnlyHint: true,
      destructiveHint: false,
      openWorldHint: false,
      idempotentHint: true,
    },
    description:
      "Get clinic details for Dr. RRB Pain Care including doctor credentials, clinic address, phone/WhatsApp, working hours (IST), and pain conditions treated.",
    inputSchema: {
      type: "object",
      properties: {},
      additionalProperties: false,
    },
  },
  {
    name: "check_availability",
    annotations: {
      readOnlyHint: true,
      destructiveHint: false,
      openWorldHint: false,
      idempotentHint: true,
    },
    description:
      "Check available 30-minute appointment slots for a given date at Dr. RRB Pain Care. Clinic is open Mon–Sat, 10:00–13:00 and 16:00–20:00 IST (closed Sundays).",
    inputSchema: {
      type: "object",
      properties: {
        date: {
          type: "string",
          description: "Date to check in YYYY-MM-DD format (e.g., 2026-12-28).",
        },
      },
      required: ["date"],
      additionalProperties: false,
    },
  },
  {
    name: "book_appointment",
    annotations: {
      readOnlyHint: false,
      destructiveHint: false,
      openWorldHint: false,
      idempotentHint: false,
    },
    description:
      "Submit an appointment request for a consultation with Dr. RajaRajan Balasubramanian at Dr. RRB Pain Care. Check availability first and obtain explicit confirmation of patient details (name, email, phone, date, time) before calling. A submitted request remains pending until the clinic confirms it.",
    inputSchema: {
      type: "object",
      properties: {
        name: {
          type: "string",
          description: "Patient's full name (minimum 2 characters).",
        },
        email: {
          type: "string",
          description: "Patient's email address for confirmation updates.",
        },
        phone: {
          type: "string",
          description: "Patient's phone number (at least 10 digits, e.g., +91 9876543210).",
        },
        date: {
          type: "string",
          description: "Appointment date in YYYY-MM-DD format (Mon–Sat).",
        },
        time: {
          type: "string",
          description:
            "Appointment time in 24-hour HH:MM format (e.g., 10:30 or 16:30). Choose an available 30-minute slot during clinic hours, 10:00–13:00 or 16:00–20:00 IST.",
        },
        message: {
          type: "string",
          description: "Optional brief description of the patient's pain condition or symptoms.",
        },
      },
      required: ["name", "email", "phone", "date", "time"],
      additionalProperties: false,
    },
  },
  {
    name: "get_appointment_status",
    annotations: {
      readOnlyHint: true,
      destructiveHint: false,
      openWorldHint: false,
      idempotentHint: true,
    },
    description:
      "Check the confirmation status (pending, accepted, or rejected) of an existing appointment using its appointment ID and the patient's email address.",
    inputSchema: {
      type: "object",
      properties: {
        appointmentId: {
          type: "string",
          description: "The appointment ID returned when the booking was created.",
        },
        email: {
          type: "string",
          description: "The email address used when booking the appointment.",
        },
      },
      required: ["appointmentId", "email"],
      additionalProperties: false,
    },
  },
];

function jsonRpcResult(id: string | number | null | undefined, result: unknown) {
  return {
    jsonrpc: "2.0",
    id: id ?? null,
    result,
  };
}

function jsonRpcError(
  id: string | number | null | undefined,
  code: number,
  message: string
) {
  return {
    jsonrpc: "2.0",
    id: id ?? null,
    error: { code, message },
  };
}

function toolTextResult(data: unknown, isError = false) {
  return {
    content: [
      {
        type: "text",
        text: typeof data === "string" ? data : JSON.stringify(data, null, 2),
      },
    ],
    ...(isError ? { isError: true } : {}),
  };
}

async function handleToolCall(
  name: string,
  args: Record<string, unknown> = {}
) {
  try {
    switch (name) {
      case "get_clinic_info":
        return toolTextResult(CLINIC_INFO);

      case "check_availability": {
        const date = String(args.date ?? "");
        const availability = await getAvailableSlots(date);
        return toolTextResult(availability);
      }

      case "book_appointment": {
        const booking = await createAppointmentBooking({
          name: String(args.name ?? ""),
          email: String(args.email ?? ""),
          phone: String(args.phone ?? ""),
          date: String(args.date ?? ""),
          time: String(args.time ?? ""),
          message: args.message ? String(args.message) : undefined,
        });
        return toolTextResult(booking.confirmation);
      }

      case "get_appointment_status": {
        const appointmentId = String(args.appointmentId ?? "");
        const email = String(args.email ?? "");
        const status = await getAppointmentStatus(appointmentId, email);
        return toolTextResult(status);
      }

      default:
        return toolTextResult(`Unknown tool: ${name}`, true);
    }
  } catch (error) {
    if (error instanceof BookingError) {
      return toolTextResult(error.message, true);
    }
    console.error(`MCP tool error (${name}):`, error);
    return toolTextResult("Internal server error while executing tool.", true);
  }
}

async function processRpcMessage(msg: JsonRpcRequest) {
  const { id, method, params } = msg;

  if (!method) {
    return jsonRpcError(id, -32600, "Invalid Request: missing method.");
  }

  switch (method) {
    case "initialize":
      return jsonRpcResult(id, {
        protocolVersion: MCP_PROTOCOL_VERSION,
        capabilities: {
          tools: { listChanged: false },
        },
        serverInfo: MCP_SERVER_INFO,
        instructions:
          "Use these tools to help patients check clinic hours, find available slots, book appointments, or check appointment status at Dr. RRB Pain Care (Singaperumal Koil, GST Road, Tamil Nadu). All times are in Asia/Kolkata (IST).",
      });

    case "notifications/initialized":
    case "notifications/cancelled":
      return null;

    case "ping":
      return jsonRpcResult(id, {});

    case "tools/list":
      return jsonRpcResult(id, { tools: MCP_TOOLS });

    case "tools/call": {
      const toolName = String(params?.name ?? "");
      const toolArgs = (params?.arguments ?? {}) as Record<string, unknown>;
      if (!toolName) {
        return jsonRpcError(id, -32602, "Invalid params: missing tool name.");
      }
      const result = await handleToolCall(toolName, toolArgs);
      return jsonRpcResult(id, result);
    }

    default:
      return jsonRpcError(id, -32601, `Method not found: ${method}`);
  }
}

export async function OPTIONS() {
  return corsOptionsResponse();
}

export async function GET() {
  return jsonWithCors({
    name: MCP_SERVER_INFO.name,
    version: MCP_SERVER_INFO.version,
    protocolVersion: MCP_PROTOCOL_VERSION,
    transport: "streamable-http",
    description:
      "Remote MCP server for booking appointments at Dr. RRB Pain Care.",
    tools: MCP_TOOLS.map((t) => ({ name: t.name, description: t.description })),
  });
}

export async function POST(req: Request) {
  try {
    const body = await req.json();

    if (Array.isArray(body)) {
      const responses = (
        await Promise.all(body.map((item) => processRpcMessage(item)))
      ).filter((r) => r !== null);

      if (responses.length === 0) {
        return new NextResponse(null, { status: 202, headers: AI_CORS_HEADERS });
      }
      return jsonWithCors(responses, 200);
    }

    const response = await processRpcMessage(body as JsonRpcRequest);
    if (response === null) {
      return new NextResponse(null, { status: 202, headers: AI_CORS_HEADERS });
    }
    return jsonWithCors(response, 200);
  } catch (error) {
    console.error("MCP endpoint error:", error);
    return jsonWithCors(
      jsonRpcError(null, -32700, "Parse error: invalid JSON."),
      400
    );
  }
}
