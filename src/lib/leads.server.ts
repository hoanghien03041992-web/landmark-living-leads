import type { Lead } from "./lead-schema";

/**
 * Gửi khách về Google Sheet và Telegram.
 *
 * Chạy trên Cloudflare, không qua Lovable. Các biến môi trường (đặt trong Cloudflare,
 * không ghi vào code):
 *   SHEETS_WEBHOOK_URL   địa chỉ Web App của Google Apps Script
 *   SHEETS_WEBHOOK_SECRET chuỗi bí mật, trùng với WEBHOOK_SECRET trong Apps Script
 *   TELEGRAM_BOT_TOKEN   token của bot từ @BotFather
 *   LEADS_TELEGRAM_CHAT_ID  id người hoặc nhóm nhận tin
 */

function requireEnv(name: string) {
  const value = process.env[name];
  if (!value) throw new Error(`${name} is not configured`);
  return value;
}

async function saveToSheet(lead: Lead, time: string) {
  const response = await fetch(requireEnv("SHEETS_WEBHOOK_URL"), {
    method: "POST",
    // Apps Script chuyển hướng sau khi nhận; fetch tự theo dõi.
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify({
      secret: requireEnv("SHEETS_WEBHOOK_SECRET"),
      time,
      name: lead.name,
      phone: lead.phone,
      need: lead.need,
    }),
  });
  const text = await response.text();
  if (!response.ok) throw new Error(`sheets failed [${response.status}]: ${text.slice(0, 200)}`);
  // Apps Script trả 200 kể cả khi từ chối, nên đọc nội dung.
  let ok = false;
  try {
    ok = JSON.parse(text).ok === true;
  } catch {
    // không phải JSON
  }
  if (!ok) throw new Error(`sheets rejected: ${text.slice(0, 200)}`);
}

async function notifyTelegram(lead: Lead, time: string) {
  const lines = ["🔔 Khách mới từ chungcutot.net", `Tên: ${lead.name}`, `SĐT: ${lead.phone}`];
  if (lead.need) lines.push(`Nhu cầu: ${lead.need}`);
  lines.push(time);
  const token = requireEnv("TELEGRAM_BOT_TOKEN");
  const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ chat_id: requireEnv("LEADS_TELEGRAM_CHAT_ID"), text: lines.join("\n") }),
  });
  if (!response.ok) {
    throw new Error(`telegram failed [${response.status}]: ${await response.text()}`);
  }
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
