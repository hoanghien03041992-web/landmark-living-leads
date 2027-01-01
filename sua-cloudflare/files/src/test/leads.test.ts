import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { leadSchema } from "@/lib/lead-schema";
import { deliverLead } from "@/lib/leads.server";

const lead = { name: "Lan", phone: "0941491340", need: "2 phòng ngủ", website: "" };

function stubServices(status: { sheets: number; telegram: number }) {
  const calls: { url: string; body: string }[] = [];
  vi.stubGlobal("fetch", async (url: string, init: RequestInit) => {
    calls.push({ url, body: String(init.body) });
    if (url.includes("telegram")) return new Response("{}", { status: status.telegram });
    return new Response(JSON.stringify({ ok: status.sheets === 200 }), { status: status.sheets });
  });
  return calls;
}

describe("customer enquiries", () => {
  beforeEach(() => {
    vi.stubEnv("SHEETS_WEBHOOK_URL", "https://script.google.com/macros/s/test/exec");
    vi.stubEnv("SHEETS_WEBHOOK_SECRET", "test");
    vi.stubEnv("TELEGRAM_BOT_TOKEN", "test");
    vi.stubEnv("LEADS_TELEGRAM_CHAT_ID", "test");
    vi.spyOn(console, "error").mockImplementation(() => {});
  });

  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it("sends each enquiry to both Google Sheets and Telegram", async () => {
    const calls = stubServices({ sheets: 200, telegram: 200 });
    expect(await deliverLead(lead)).toBe(true);
    expect(calls).toHaveLength(2);
    for (const call of calls) expect(call.body).toContain("0941491340");
  });

  it("confirms to the customer only when the owner will see the enquiry", async () => {
    stubServices({ sheets: 500, telegram: 200 });
    expect(await deliverLead(lead)).toBe(true);
    stubServices({ sheets: 500, telegram: 500 });
    expect(await deliverLead(lead)).toBe(false);
  });

  it("accepts real phone numbers and refuses incomplete ones", () => {
    const phone = (value: string) => leadSchema.safeParse({ ...lead, phone: value }).success;
    expect(phone("0941 491 340")).toBe(true);
    expect(phone("+84 941.491.340")).toBe(true);
    expect(phone("0941 491")).toBe(false);
    expect(phone("khong co so")).toBe(false);
  });
});
