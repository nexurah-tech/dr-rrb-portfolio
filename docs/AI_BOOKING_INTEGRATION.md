# AI Appointment Booking Integration Guide

Dr. RRB Pain Care supports direct appointment discovery, slot availability checking, booking, and status lookup from **Claude**, **ChatGPT**, **Cursor**, and any **MCP** or **OpenAPI/REST** AI tool.

---

## Endpoints Overview

Replace `https://www.drrrbpaincare.com` with your local URL (e.g., `http://localhost:3000`) when testing locally.

| Purpose | URL |
| --- | --- |
| **Remote MCP Server** (Streamable HTTP / JSON-RPC 2.0) | `https://www.drrrbpaincare.com/api/mcp` |
| **OpenAPI 3.1 Specification** (ChatGPT Actions / REST) | `https://www.drrrbpaincare.com/api/openapi.json` |
| **Check Availability** (`GET ?date=YYYY-MM-DD`) | `https://www.drrrbpaincare.com/api/appointments/availability` |
| **Book Appointment** (`POST`) | `https://www.drrrbpaincare.com/api/appointments` |
| **Check Appointment Status** (`GET ?email=...`) | `https://www.drrrbpaincare.com/api/appointments/{id}` |
| **AI Discovery (`llms.txt`)** | `https://www.drrrbpaincare.com/llms.txt` |
| **MCP Discovery Manifest** | `https://www.drrrbpaincare.com/.well-known/mcp.json` |
| **AI Plugin Manifest** | `https://www.drrrbpaincare.com/.well-known/ai-plugin.json` |

---

## 1. Connect via Claude (Claude.ai / Claude Desktop / Claude Code)

### Claude.ai (Web / Mobile Connectors)
1. Go to **Settings → Connectors → Add custom connector**.
2. Enter:
   - **Name:** `Dr. RRB Pain Care Appointments`
   - **Remote MCP server URL:** `https://www.drrrbpaincare.com/api/mcp`
3. Save and start chatting:
   > *"Check available slots for Dr. RRB Pain Care on Monday and book 10:30 AM for Varun (varun@example.com, +91 9876543210) for low back pain."*

### Claude Desktop (`claude_desktop_config.json`)
Add to `mcpServers` using `mcp-remote` (if your desktop version uses stdio bridge) or direct URL:

```json
{
  "mcpServers": {
    "dr-rrb-pain-care": {
      "command": "npx",
      "args": ["-y", "mcp-remote", "https://www.drrrbpaincare.com/api/mcp"]
    }
  }
}
```

---

## 2. Connect via ChatGPT

### Option A: ChatGPT Custom GPT (Actions)
1. Open **ChatGPT → Explore GPTs → Create**.
2. Under **Configure → Actions → Create new action**, click **Import from URL**.
3. Paste: `https://www.drrrbpaincare.com/api/openapi.json`
4. Authentication: **None**.
5. Save/Publish the GPT. Users can now ask ChatGPT to check clinic hours, find open slots, book an appointment, and check booking status.

### Option B: ChatGPT Connectors (MCP)
If your ChatGPT plan supports custom MCP connectors, add the remote MCP URL:
- `https://www.drrrbpaincare.com/api/mcp`

---

## 3. Connect via Cursor, Windsurf, or Antigravity

Add the server to your MCP configuration:

```json
{
  "mcpServers": {
    "dr-rrb-pain-care": {
      "url": "https://www.drrrbpaincare.com/api/mcp"
    }
  }
}
```

---

## 4. Quick Verification (`curl`)

### Test MCP `tools/list`
```bash
curl -X POST https://www.drrrbpaincare.com/api/mcp \
  -H "Content-Type: application/json" \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/list"}'
```

### Test Availability
```bash
curl "https://www.drrrbpaincare.com/api/appointments/availability?date=2026-12-28"
```
