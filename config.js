/**
 * GAT Lucky Roulette — Global Configuration
 *
 * 1. Deploy apps-script/Code.gs as a Google Apps Script Web App.
 * 2. Paste your Web App URL below inside APPS_SCRIPT_URL.
 *    Example: "https://script.google.com/macros/s/AKfycb.../exec"
 * 3. While APPS_SCRIPT_URL is empty (""), the app runs in Local Demo Mode
 *    using your browser's localStorage so you can preview and test everything.
 */
window.APP_CONFIG = {
  APPS_SCRIPT_URL: "https://script.google.com/macros/s/AKfycbyewsy4sK7bz4Wo7LoG0del_LsKIhSeIDATHuQ0KUuoEaVs9BQ1nKxmzmkzSnxdad4/exec",
  MESSENGER_URL: "https://m.me/1492808077705478",
  EVENT_INFO: {
    thBadge: "DECEMBER X-MAS SPECIAL",
    koBadge: "DECEMBER X-MAS SPECIAL",
    thBrand: "🎅 GAT GLOBAL • THANK YOU GIFT",
    koBrand: "🎅 GAT GLOBAL • 구매 감사 크리스마스 이벤트",
    thTitle: "GAT Lucky Roulette",
    thSubTitle: "วงล้อนำโชคคริสต์มาส 🎁",
    koTitle: "GAT Lucky Roulette",
    koSubTitle: "100% 당첨 크리스마스 이벤트 🎁",
    thDesc: "ขอบคุณลูกค้าที่ซื้อสินค้ากับเราในเดือนธันวาคม<br />กรอกข้อมูลเพื่อรับสิทธิ์หมุนวงล้อ 100% ได้รับรางวัล!",
    koDesc: "12월 구매 고객님을 위한 특별 감사 룰렛 이벤트<br />정보 입력 후 100% 당첨 행운을 받아보세요!"
  },
  DEFAULT_GIFTS: [
    {
      id: "cu_5000",
      captureText: "[voucher] CU 5,000",
      wheelLabel: "CU 5,000",
      thName: "คูปองเงินสด CU 5,000 วอน",
      koName: "CU 편의점 5,000원 쿠폰",
      type: "voucher",
      totalQty: 13,
      remainingQty: 13,
      weight: 26,
      emoji: "🏪",
      color: "#dc2626",
      textColor: "#ffffff",
      active: true
    },
    {
      id: "cu_10000",
      captureText: "[voucher] CU 10,000",
      wheelLabel: "CU 10,000",
      thName: "คูปองเงินสด CU 10,000 วอน",
      koName: "CU 편의점 10,000원 쿠폰",
      type: "voucher",
      totalQty: 6,
      remainingQty: 6,
      weight: 12,
      emoji: "💳",
      color: "#fef3c7",
      textColor: "#7f1d1d",
      active: true
    },
    {
      id: "daiso_10000",
      captureText: "[voucher] Daiso 10,000",
      wheelLabel: "Daiso 10,000",
      thName: "คูปองเงินสด Daiso 10,000 วอน",
      koName: "다이소 10,000원 쿠폰",
      type: "voucher",
      totalQty: 5,
      remainingQty: 5,
      weight: 10,
      emoji: "🛍️",
      color: "#15803d",
      textColor: "#ffffff",
      active: true
    },
    {
      id: "gs_5000",
      captureText: "[voucher] GS 5,000",
      wheelLabel: "GS 5,000",
      thName: "คูปองเงินสด GS25 5,000 วอน",
      koName: "GS25 5,000원 쿠폰",
      type: "voucher",
      totalQty: 12,
      remainingQty: 12,
      weight: 24,
      emoji: "🏪",
      color: "#fde047",
      textColor: "#7f1d1d",
      active: true
    },
    {
      id: "gs_10000",
      captureText: "[voucher] GS 10,000",
      wheelLabel: "GS 10,000",
      thName: "คูปองเงินสด GS25 10,000 วอน",
      koName: "GS25 10,000원 쿠폰",
      type: "voucher",
      totalQty: 5,
      remainingQty: 5,
      weight: 10,
      emoji: "🎁",
      color: "#b91c1c",
      textColor: "#ffffff",
      active: true
    },
    {
      id: "oliveyoung_10000",
      captureText: "[voucher] 올리브영 10,000",
      wheelLabel: "올리브영 10,000",
      thName: "คูปองเงินสด Olive Young 10,000 วอน",
      koName: "올리브영 10,000원 쿠폰",
      type: "voucher",
      totalQty: 5,
      remainingQty: 5,
      weight: 10,
      emoji: "💄",
      color: "#ecfdf5",
      textColor: "#065f46",
      active: true
    },
    {
      id: "rice_cooker",
      captureText: "[direct] Rice Cooker (2P)",
      wheelLabel: "Rice Cooker",
      thName: "หม้อหุงข้าวไฟฟ้า (Rice Cooker)",
      koName: "전기밥솥 (Rice Cooker)",
      type: "direct",
      totalQty: 2,
      remainingQty: 2,
      weight: 4,
      emoji: "🍚",
      color: "#166534",
      textColor: "#fef08a",
      active: true
    },
    {
      id: "thai_ramen",
      captureText: "[direct] Thai Ramen 30Pcs",
      wheelLabel: "Thai Ramen",
      thName: "มาม่าไทยยกกล่อง 30 ซอง",
      koName: "태국 라면 1박스 (30입)",
      type: "direct",
      totalQty: 1,
      remainingQty: 1,
      weight: 2,
      emoji: "🍜",
      color: "#f59e0b",
      textColor: "#451a03",
      active: true
    },
    {
      id: "air_fryer",
      captureText: "[direct] Air Fryer",
      wheelLabel: "Air Fryer",
      thName: "หม้อทอดไร้น้ำมัน (Air Fryer)",
      koName: "에어프라이기 (Air Fryer)",
      type: "direct",
      totalQty: 1,
      remainingQty: 1,
      weight: 2,
      emoji: "🍗",
      color: "#991b1b",
      textColor: "#fde047",
      active: true
    }
  ]
};
