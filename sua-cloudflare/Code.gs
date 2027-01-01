/**
 * Nhận khách từ trang chungcutot.net và ghi vào Google Sheet.
 * Bí mật đặt ở Project Settings > Script properties (KHÔNG ghi vào code):
 *   WEBHOOK_SECRET  chuỗi bí mật, trùng với SHEETS_WEBHOOK_SECRET trong Cloudflare
 *   SHEET_ID        id của Google Sheet
 * Telegram do trang gửi trực tiếp, script này chỉ ghi Sheet.
 */
function doPost(e) {
  const p = PropertiesService.getScriptProperties();
  let d;
  try { d = JSON.parse(e.postData.contents); } catch (err) { return out({ok:false, error:'bad json'}); }
  if (!d.secret || d.secret !== p.getProperty('WEBHOOK_SECRET')) return out({ok:false, error:'unauthorized'});

  // Chống công thức độc hại trong Sheet và giữ số 0 đầu của số điện thoại.
  const clean = v => String(v || '').slice(0, 1000).replace(/^[=+\-@]/, "'$&");
  const sh = SpreadsheetApp.openById(p.getProperty('SHEET_ID')).getSheets()[0];
  const row = sh.getLastRow() + 1;
  const range = sh.getRange(row, 1, 1, 4);
  range.setNumberFormat('@');
  range.setValues([[clean(d.time), clean(d.name), String(d.phone || '').slice(0, 30), clean(d.need)]]);
  return out({ok:true});
}
function out(o){ return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
