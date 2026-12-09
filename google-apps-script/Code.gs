/**
 * Google Apps Script cho thiệp cưới — dán vào Extensions > Apps Script của Google Sheet.
 * Tự tạo 3 tab: "Khach", "RSVP" và "LoiChuc".
 *
 * Tab Khach: chỉ cần gõ cột "Tên" và "Bên" (trai/gai) → cột Slug và Link tự điền.
 *   Muốn link khác thì sửa Slug (chữ thường, không dấu, nối bằng "-").
 *   Lần đầu: chọn hàm "setup" ở thanh trên → Run để tạo tab Khach.
 * Tab LoiChuc có cột "Hiển thị" — đổi thành FALSE để ẩn lời chúc khỏi web.
 */

const SITE_URL = "https://ductu-thanhhai.vercel.app"; // domain thật của web (để cột Link đúng)

const GUEST_HEADERS = ["Slug", "Tên", "Bên", "Link"];
const RSVP_HEADERS = ["Thời gian", "Tên", "Tham dự", "Số người", "Khách bên", "Ghi chú", "Link (slug)"];
const WISH_HEADERS = ["Thời gian", "Tên", "Lời chúc", "Hiển thị", "Link (slug)"];

function getSheet_(name, headers) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(name);
  if (!sh) {
    sh = ss.insertSheet(name);
    sh.appendRow(headers);
    sh.getRange(1, 1, 1, headers.length).setFontWeight("bold");
    sh.setFrozenRows(1);
  }
  return sh;
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

// ---------- Khách ----------

function setup() {
  const sh = getSheet_("Khach", GUEST_HEADERS);
  if (sh.getLastRow() === 1) {
    sh.appendRow(["", "Anh Nam & Người thương", "trai", ""]);
    fillGuests_(sh);
  }
  SpreadsheetApp.getActiveSpreadsheet().setActiveSheet(sh);
}

function slugify_(s) {
  return String(s)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[đĐ]/g, "d")
    .toLowerCase()
    .replace(/&/g, " va ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function side_(v) {
  const s = slugify_(v);
  if (s.indexOf("trai") >= 0) return "trai";
  if (s.indexOf("gai") >= 0) return "gai";
  return "";
}

/** Điền Slug (không trùng) và Link cho các dòng có Tên mà chưa có Slug. */
function fillGuests_(sh) {
  const last = sh.getLastRow();
  if (last < 2) return;
  const range = sh.getRange(2, 1, last - 1, 4);
  const rows = range.getValues();
  const used = {};
  rows.forEach((r) => { if (r[0]) used[String(r[0]).trim().toLowerCase()] = true; });
  let changed = false;
  rows.forEach((r) => {
    if (!r[1]) return;
    if (!r[0]) {
      const base = slugify_(r[1]) || "khach";
      let slug = base, i = 2;
      while (used[slug]) slug = base + "-" + i++;
      used[slug] = true;
      r[0] = slug;
      changed = true;
    }
    const link = SITE_URL + "/" + String(r[0]).trim().toLowerCase();
    if (r[3] !== link) { r[3] = link; changed = true; }
  });
  if (changed) range.setValues(rows);
}

/** Chạy tự động khi bạn sửa Sheet. */
function onEdit(e) {
  const sh = e.range.getSheet();
  if (sh.getName() === "Khach" && e.range.getLastRow() > 1) fillGuests_(sh);
}

// ---------- Web ----------

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const d = JSON.parse(e.postData.contents);
    const now = new Date();
    if (d.type === "rsvp") {
      getSheet_("RSVP", RSVP_HEADERS).appendRow([now, d.name, d.attending, d.count, d.side, d.note, d.slug]);
    } else if (d.type === "wish") {
      getSheet_("LoiChuc", WISH_HEADERS).appendRow([now, d.name, d.message, true, d.slug]);
    } else {
      return json_({ ok: false, error: "type không hợp lệ" });
    }
    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

function doGet(e) {
  if (e.parameter.action === "guests") {
    const sh = getSheet_("Khach", GUEST_HEADERS);
    fillGuests_(sh);
    const guests = sh.getDataRange().getValues().slice(1)
      .filter((r) => r[0] && r[1])
      .map((r) => ({ slug: String(r[0]).trim().toLowerCase(), name: String(r[1]).trim(), side: side_(r[2]) }));
    return json_({ guests: guests });
  }
  if (e.parameter.action === "wishes") {
    const rows = getSheet_("LoiChuc", WISH_HEADERS).getDataRange().getValues().slice(1);
    const wishes = rows
      .filter((r) => r[3] === true || String(r[3]).toUpperCase() === "TRUE")
      .map((r) => ({ time: new Date(r[0]).toISOString(), name: String(r[1]), message: String(r[2]) }))
      .reverse()
      .slice(0, 200);
    return json_({ wishes: wishes });
  }
  return json_({ ok: true });
}
