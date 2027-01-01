// หน้าตาเว็บไซต์ของแต่ละ สกร. (ชื่อ โลโก้ สี ฟอนต์ ภาพพื้นหลัง ธีมแถบเมนู)
// ผู้ดูแลตั้งค่าได้ที่เมนู "หน้าตาเว็บไซต์" · เก็บใน Firestore: settings/brand และ settings/brandBg (ภาพพื้นหลัง)
// เครื่องจำค่าไว้ (localStorage) จึงแสดงหน้าตาที่ถูกต้องได้ทันทีตอนเปิดเว็บ
import { CONFIG } from "./config.js";

const KEY = "itw51:brand", BGKEY = "itw51:brandBg";
const DEF_NAME = CONFIG.schoolName, DEF_SUB = CONFIG.schoolSub;

export const FONTS = [
  ["K2D", "K2D (ค่าเริ่มต้น)"], ["Prompt", "Prompt"], ["Kanit", "Kanit"], ["Sarabun", "Sarabun (สารบรรณ)"], ["Mitr", "Mitr"],
  ["Noto Sans Thai", "Noto Sans Thai"], ["IBM Plex Sans Thai", "IBM Plex Sans Thai"], ["Anuphan", "Anuphan"], ["Bai Jamjuree", "Bai Jamjuree"],
  ["Chakra Petch", "Chakra Petch"], ["Niramit", "Niramit"], ["Krub", "Krub"], ["Athiti", "Athiti"], ["Mali", "Mali (น่ารัก)"],
  ["Pridi", "Pridi (มีหัว)"], ["Taviraj", "Taviraj (มีหัว ทางการ)"],
];
export const PRESETS = [
  { id: "green", name: "เขียว–ทอง", bp: "#17624a", gp: "#d4a72c" },
  { id: "navy", name: "น้ำเงิน–ทอง", bp: "#1e3a8a", gp: "#d4a72c" },
  { id: "sky", name: "ฟ้า–เหลือง", bp: "#0369a1", gp: "#f5b700" },
  { id: "purple", name: "ม่วง–ทอง", bp: "#5b2a86", gp: "#e0b032" },
  { id: "maroon", name: "เลือดหมู–ทอง", bp: "#8b1e2d", gp: "#d9a441" },
  { id: "orange", name: "ส้ม–ครีม", bp: "#b45309", gp: "#f2c14e" },
  { id: "pink", name: "ชมพู–ทอง", bp: "#be185d", gp: "#f4b942" },
  { id: "teal", name: "เขียวหัวเป็ด–ฟ้า", bp: "#0f766e", gp: "#38bdf8" },
  { id: "slate", name: "เทาเข้ม–ทอง", bp: "#334155", gp: "#e0b032" },
];
export const TOPBARS = [["", "ค่าเริ่มต้น (สีหลักเข้ม)"], ["brand", "สีหลัก"], ["gradient", "ไล่เฉดสี"], ["white", "ขาว"], ["dark", "เทาเข้ม"]];
export const SIDES = [["", "ค่าเริ่มต้น (โปร่ง)"], ["card", "การ์ดขาว"], ["pill", "แคปซูล"], ["brand", "พื้นสีหลัก"], ["dark", "พื้นเข้ม"]];
export const DEFAULT = { name: "", sub: "", bp: "#17624a", gp: "#d4a72c", font: "K2D", topbar: "", side: "", logo: "", bgVer: 0 };

const read = k => { try { return JSON.parse(localStorage.getItem(k) || "null"); } catch { return null; } };
const write = (k, v) => { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v)); } catch {} };

let current = { ...DEFAULT, ...(read(KEY) || {}) };
let currentBg = read(BGKEY)?.bg || "";
export const brand = () => ({ ...current });
export const brandBg = () => currentBg;

// ---------- นำค่ามาใช้กับหน้าเว็บ ----------
let obs = null;
export function applyBrand(b = current, bg = currentBg) {
  const root = document.documentElement;
  CONFIG.schoolName = b.name?.trim() || DEF_NAME;
  CONFIG.schoolSub = b.sub?.trim() || DEF_SUB;
  root.style.setProperty("--bp", /^#[0-9a-f]{6}$/i.test(b.bp) ? b.bp : DEFAULT.bp);
  root.style.setProperty("--gp", /^#[0-9a-f]{6}$/i.test(b.gp) ? b.gp : DEFAULT.gp);
  // ฟอนต์จาก Google Fonts
  const font = FONTS.some(f => f[0] === b.font) ? b.font : "K2D";
  let link = document.getElementById("brandFont");
  if (font !== "K2D") {
    const href = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(font).replace(/%20/g, "+")}:wght@400;500;600;700&display=swap`;
    if (!link) { link = document.createElement("link"); link.id = "brandFont"; link.rel = "stylesheet"; document.head.appendChild(link); }
    if (link.href !== href) link.href = href;
    root.style.setProperty("--bf", `"${font}"`);
  } else { link?.remove(); root.style.removeProperty("--bf"); }
  // ธีมแถบเมนู
  b.topbar ? root.setAttribute("data-topbar", b.topbar) : root.removeAttribute("data-topbar");
  b.side ? root.setAttribute("data-side", b.side) : root.removeAttribute("data-side");
  // ภาพพื้นหลังหน้าเข้าสู่ระบบ
  bg ? root.style.setProperty("--login-bg", `url("${bg}")`) : root.style.removeProperty("--login-bg");
  // โลโก้ (เปลี่ยนทุกรูปโลโก้ในหน้า + ไอคอนแท็บ)
  const logo = b.logo || "";
  const swap = () => document.querySelectorAll('img[src="assets/img/logo.png"], img[data-brand-logo]').forEach(img => {
    img.setAttribute("data-brand-logo", "1");
    const want = logo || "assets/img/logo.png";
    if (img.getAttribute("src") !== want) img.setAttribute("src", want);
  });
  swap();
  if (!obs && document.body) { obs = new MutationObserver(swap); obs.observe(document.body, { childList: true, subtree: true }); }
  else if (obs) { obs.disconnect(); obs = new MutationObserver(swap); obs.observe(document.body, { childList: true, subtree: true }); }
  const fav = document.querySelector('link[rel="icon"]');
  if (fav) fav.href = logo || "assets/img/favicon.png";
  if (document.title.includes(DEF_NAME)) document.title = document.title.replace(DEF_NAME, CONFIG.schoolName);
}

// ---------- โหลดค่าล่าสุดจากฐานข้อมูล (หลังเปิดหน้าเว็บ) ----------
// คืนค่า true ถ้าชื่อเปลี่ยน (หน้าเว็บควรวาดใหม่)
export async function loadBrand(store) {
  try {
    const fresh = { ...DEFAULT, ...((await store.get("settings/brand")) || {}) };
    delete fresh.updatedAt;
    let bg = currentBg;
    if ((fresh.bgVer || 0) !== (current.bgVer || 0) || (fresh.bgVer && !currentBg)) {
      bg = fresh.bgVer ? ((await store.get("settings/brandBg"))?.bg || "") : "";
      write(BGKEY, bg ? { bg } : null);
    }
    const nameChanged = fresh.name !== current.name || fresh.sub !== current.sub || fresh.logo !== current.logo;
    const changed = JSON.stringify(fresh) !== JSON.stringify(current) || bg !== currentBg;
    current = fresh; currentBg = bg; write(KEY, fresh);
    if (changed) applyBrand();
    return nameChanged;
  } catch { return false; }
}

// ---------- บันทึก (ผู้ดูแล) ----------
// bg: undefined = ไม่เปลี่ยน · "" = ใช้ภาพเริ่มต้น · dataURL = ภาพใหม่
export async function saveBrand(store, b, bg) {
  const data = { ...DEFAULT, ...b };
  if (bg !== undefined) {
    data.bgVer = bg ? Date.now() : 0;
    if (bg) await store.set("settings/brandBg", { bg });
    else await store.set("settings/brandBg", { bg: "" });
    currentBg = bg; write(BGKEY, bg ? { bg } : null);
  }
  await store.set("settings/brand", { ...data, updatedAt: store.serverTime() });
  current = data; write(KEY, data); applyBrand();
}

// ---------- ย่อรูปที่อัปโหลด ----------
export async function shrinkImage(file, maxW, maxH, type = "image/jpeg", limit = 450000) {
  const url = URL.createObjectURL(file);
  try {
    const img = await new Promise((ok, bad) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => bad(new Error("เปิดรูปไม่ได้ ลองใช้ไฟล์ .jpg หรือ .png")); i.src = url; });
    const s = Math.min(1, maxW / img.width, maxH / img.height);
    const cv = document.createElement("canvas"); cv.width = Math.round(img.width * s); cv.height = Math.round(img.height * s);
    const ctx = cv.getContext("2d");
    if (type === "image/jpeg") { ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, cv.width, cv.height); }
    ctx.drawImage(img, 0, 0, cv.width, cv.height);
    let q = 0.85, out = cv.toDataURL(type, q);
    if (type === "image/png" && out.length > limit) { type = "image/webp"; out = cv.toDataURL(type, q); }
    while (out.length > limit && q > 0.4) { q -= 0.08; out = cv.toDataURL(type === "image/png" ? "image/webp" : type, q); }
    if (out.length > limit) throw new Error("รูปใหญ่เกินไป ลองใช้รูปที่เล็กลง");
    return out;
  } finally { URL.revokeObjectURL(url); }
}

// ใช้ค่าที่เครื่องจำไว้ทันทีตอนโหลดไฟล์นี้ (ก่อนวาดหน้าเว็บ)
if (typeof document !== "undefined") {
  applyBrand();
  if (!document.body) document.addEventListener("DOMContentLoaded", () => applyBrand(), { once: true });
}
