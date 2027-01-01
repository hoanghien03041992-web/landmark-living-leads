import type { Lead } from "./lead-schema";

const GATEWAY_URL = "https://connector-gateway.lovable.dev";

function requireEnv(name: string) {
  const value = process.env[name];
  if (!value) throw new Error(`${name} is not configured`);
  return value;
}

async function callGateway(path: string, connectionKeyName: string, body: unknown) {
  const response = await fetch(`${GATEWAY_URL}${path}`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${requireEnv("LOVABLE_API_KEY")}`,
      "X-Connection-Api-Key": requireEnv(connectionKeyName),
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });
  if (!response.ok) {
    throw new Error(`${path.split("/")[1]} failed [${response.status}]: ${await response.text()}`);
  }
}

async function saveToSheet(lead: Lead, time: string) {
  const sheetId = requireEnv("LEADS_SHEET_ID");
  // RAW keeps the leading 0 of phone numbers and never runs visitor text as a formula.
  await callGateway(
    `/google_sheets/v4/spreadsheets/${sheetId}/values/A:D:append?valueInputOption=RAW&insertDataOption=INSERT_ROWS`,
    "GOOGLE_SHEETS_API_KEY",
    { values: [[time, lead.name, lead.phone, lead.need]] },
  );
}

async function notifyTelegram(lead: Lead, time: string) {
  const lines = ["🔔 Khách mới từ chungcutot.net", `Tên: ${lead.name}`, `SĐT: ${lead.phone}`];
  if (lead.need) lines.push(`Nhu cầu: ${lead.need}`);
  lines.push(time);
  await callGateway("/telegram/sendMessage", "TELEGRAM_API_KEY", {
    chat_id: requireEnv("LEADS_TELEGRAM_CHAT_ID"),
    text: lines.join("\n"),
  });
}

/** True when the owner will see the lead in at least one place. */
export async function deliverLead(lead: Lead): Promise<boolean> {
  const time = new Date().toLocaleString("vi-VN", { timeZone: "Asia/Ho_Chi_Minh" });
  const results = await Promise.allSettled([saveToSheet(lead, time), notifyTelegram(lead, time)]);
  for (const result of results) {
    if (result.status === "rejected") console.error("Lead delivery:", result.reason);
  }
  return results.some((result) => result.status === "fulfilled");
}
