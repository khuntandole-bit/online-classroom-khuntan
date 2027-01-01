// =====================================================================
//  ตั้งค่าระบบห้องเรียนออนไลน์ (สร้างจากคู่มือติดตั้ง)
// =====================================================================
export const CONFIG = {
  firebase: {
    apiKey: "AIzaSyA9nacsCxapfzah9gWyTh7Y73E9KY5aXRo",
    authDomain: "online-classroom-khuntan.firebaseapp.com",
    projectId: "online-classroom-khuntan",
    storageBucket: "online-classroom-khuntan.firebasestorage.app",
    messagingSenderId: "614552491769",
    appId: "1:614552491769:web:faa8fdc91e50a3e94c7428",
    measurementId: "G-Y2L4E6CVE1",
  },

  // ชื่อสถานศึกษาที่แสดงบนหน้าเว็บ
  schoolName: "ศูนย์ส่งเสริมการเรียนรู้ระดับอำเภอขุนตาล",
  schoolSub: "ห้องเรียนออนไลน์",
  schoolCode: "", // รหัสสถานศึกษาใน ITW51 (ใส่ภายหลังได้ ไม่บังคับ),

  // อีเมลเจ้าของระบบ (ต้องตรงกับ isOwner() ในไฟล์ firestore.rules)
  // admin คนอื่นเพิ่มได้ในระบบ: หน้า "ครูผู้สอน" → แก้ไข → ติ๊ก "ผู้ดูแลระบบ (admin)"
  adminEmails: ["khuntandole@gmail.com"],

  // ค่าลับสำหรับสร้างรหัสเข้าระบบของนักศึกษา — ห้ามเปลี่ยนหลังนำเข้าข้อมูล
  keySalt: "khuntan-9025e0f028c0d4951db9306c",

  // คะแนนเต็มของแต่ละส่วน (วิดีโอ 5 + แบบทดสอบ 5 = 10)
  videoFull: 5,
  quizFull: 5,
};
